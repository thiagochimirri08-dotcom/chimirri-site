import { createAdminClient } from "@/lib/supabase/admin";

// Preço por 1.000.000 (1M) de tokens, em USD.
// ATENÇÃO: ajustar conforme tabela de preços vigente da OpenAI
// (https://openai.com/api/pricing/).
const MODEL_PRICING: Record<string, { input: number; output: number }> = {
  "gpt-4o-mini": { input: 0.15, output: 0.6 },
  "gpt-4o": { input: 2.5, output: 10 },
};

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

/**
 * Gera a resposta automática da IA para uma conversa.
 * Retorna o texto da resposta, ou `null` se a IA estiver desligada
 * globalmente ou se ocorrer qualquer erro (nunca lança exceção para
 * não quebrar o webhook do WhatsApp).
 */
export async function generateAiReply(conversationId: string): Promise<string | null> {
  const admin = createAdminClient();

  try {
    const { data: settings, error: settingsError } = await admin
      .from("ai_settings")
      .select("system_prompt, model, temperature, enabled")
      .eq("id", 1)
      .single();

    if (settingsError || !settings) {
      console.error("Erro ao buscar ai_settings:", settingsError);
      return null;
    }

    if (!settings.enabled) {
      return null;
    }

    const { data: history, error: historyError } = await admin
      .from("messages")
      .select("direction, body, created_at")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })
      .limit(15);

    if (historyError) {
      console.error("Erro ao buscar histórico de mensagens:", historyError);
      return null;
    }

    const messages: ChatMessage[] = [
      { role: "system", content: settings.system_prompt },
      ...(history || [])
        .filter((m) => m.body)
        .map((m): ChatMessage => ({
          role: m.direction === "inbound" ? "user" : "assistant",
          content: m.body as string,
        })),
    ];

    const model = settings.model as string;

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: Number(settings.temperature),
        messages,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Erro na API da OpenAI:", JSON.stringify(data));
      return null;
    }

    const text: string | undefined = data?.choices?.[0]?.message?.content;
    if (!text) {
      console.error("Resposta da OpenAI sem conteúdo:", JSON.stringify(data));
      return null;
    }

    const promptTokens: number = data?.usage?.prompt_tokens ?? 0;
    const completionTokens: number = data?.usage?.completion_tokens ?? 0;

    const pricing = MODEL_PRICING[model] ?? { input: 0, output: 0 };
    const costEstimate =
      (promptTokens / 1_000_000) * pricing.input +
      (completionTokens / 1_000_000) * pricing.output;

    await admin.from("ai_usage_log").insert({
      conversation_id: conversationId,
      model,
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      cost_estimate_usd: costEstimate,
    });

    return text.trim();
  } catch (err) {
    console.error("Erro inesperado em generateAiReply:", err);
    return null;
  }
}
