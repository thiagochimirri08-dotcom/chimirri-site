import { createAdminClient } from "@/lib/supabase/admin";

const GRAPH_VERSION = "v21.0";

function graphUrl(path: string) {
  return `https://graph.facebook.com/${GRAPH_VERSION}/${path}`;
}

/**
 * Envia mensagem de texto via WhatsApp Cloud API e grava no Supabase.
 * Funciona junto com a coexistência: mensagens enviadas por aqui aparecem
 * também no app WhatsApp Business, já que dividem o mesmo número.
 */
export async function sendWhatsAppMessage(params: {
  conversationId: string;
  waId: string;
  text: string;
  source?: "api" | "ai";
}) {
  const { conversationId, waId, text, source = "api" } = params;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID!;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN!;

  const res = await fetch(graphUrl(`${phoneNumberId}/messages`), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: waId,
      type: "text",
      text: { body: text },
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(`WhatsApp API error: ${JSON.stringify(data)}`);
  }

  const waMessageId = data?.messages?.[0]?.id ?? null;

  const admin = createAdminClient();
  await admin.from("messages").insert({
    conversation_id: conversationId,
    wa_message_id: waMessageId,
    direction: "outbound",
    source,
    body: text,
    message_type: "text",
    status: "sent",
    raw: data,
  });
  await admin
    .from("conversations")
    .update({ last_message_at: new Date().toISOString() })
    .eq("id", conversationId);

  return data;
}
