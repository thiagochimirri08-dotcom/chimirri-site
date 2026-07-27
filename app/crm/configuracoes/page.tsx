import { createClient } from "@/lib/supabase/server";
import { saveAiSettingsAction } from "./actions";

export const dynamic = "force-dynamic";

const GRAPH_VERSION = "v21.0";

type MetaPanel = {
  wabaName: string | null;
  qualityRating: string | null;
  messagingLimitTier: string | null;
  templates: { name: string; status: string }[] | null;
  error: string | null;
};

async function fetchMetaPanel(): Promise<MetaPanel> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const wabaId = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;

  if (!token || !phoneNumberId || !wabaId) {
    return {
      wabaName: null,
      qualityRating: null,
      messagingLimitTier: null,
      templates: null,
      error:
        "Variáveis de ambiente faltando (WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID ou WHATSAPP_BUSINESS_ACCOUNT_ID).",
    };
  }

  const authHeader = { Authorization: `Bearer ${token}` };
  const base = `https://graph.facebook.com/${GRAPH_VERSION}`;

  try {
    const [phoneRes, wabaRes, templatesRes] = await Promise.all([
      fetch(`${base}/${phoneNumberId}?fields=quality_rating,messaging_limit_tier`, {
        headers: authHeader,
        cache: "no-store",
      }),
      fetch(`${base}/${wabaId}?fields=name`, { headers: authHeader, cache: "no-store" }),
      fetch(`${base}/${wabaId}/message_templates?fields=name,status&limit=10`, {
        headers: authHeader,
        cache: "no-store",
      }),
    ]);

    const phoneData = await phoneRes.json();
    const wabaData = await wabaRes.json();
    const templatesData = await templatesRes.json();

    if (!phoneRes.ok || !wabaRes.ok || !templatesRes.ok) {
      const firstError =
        phoneData?.error?.message ||
        wabaData?.error?.message ||
        templatesData?.error?.message ||
        "Erro ao consultar a Graph API da Meta.";
      return {
        wabaName: wabaData?.name ?? null,
        qualityRating: phoneData?.quality_rating ?? null,
        messagingLimitTier: phoneData?.messaging_limit_tier ?? null,
        templates: null,
        error: firstError,
      };
    }

    return {
      wabaName: wabaData?.name ?? null,
      qualityRating: phoneData?.quality_rating ?? null,
      messagingLimitTier: phoneData?.messaging_limit_tier ?? null,
      templates: (templatesData?.data ?? []).map((t: any) => ({
        name: t.name,
        status: t.status,
      })),
      error: null,
    };
  } catch (err: any) {
    return {
      wabaName: null,
      qualityRating: null,
      messagingLimitTier: null,
      templates: null,
      error: `Falha na chamada à Meta: ${err?.message ?? String(err)}`,
    };
  }
}

export default async function ConfiguracoesPage() {
  const supabase = createClient();

  const { data: settings } = await supabase
    .from("ai_settings")
    .select("system_prompt, model, temperature, enabled")
    .eq("id", 1)
    .single();

  const enabled = settings?.enabled ?? false;
  const model = settings?.model ?? "gpt-4o-mini";
  const temperature = settings?.temperature ?? 0.4;
  const systemPrompt = settings?.system_prompt ?? "";

  // Custos do mês corrente
  const now = new Date();
  const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const { data: usage } = await supabase
    .from("ai_usage_log")
    .select("prompt_tokens, completion_tokens, cost_estimate_usd")
    .gte("created_at", firstOfMonth);

  const totalCost = (usage ?? []).reduce(
    (acc, u: any) => acc + Number(u.cost_estimate_usd || 0),
    0
  );
  const totalPromptTokens = (usage ?? []).reduce(
    (acc, u: any) => acc + Number(u.prompt_tokens || 0),
    0
  );
  const totalCompletionTokens = (usage ?? []).reduce(
    (acc, u: any) => acc + Number(u.completion_tokens || 0),
    0
  );

  const meta = await fetchMetaPanel();

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-lg font-semibold text-slate-800">Configurações</h1>

      {/* Seção 1 — Atendimento por IA */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="font-semibold text-slate-800 mb-4">Atendimento por IA</h2>
        <form action={saveAiSettingsAction} className="space-y-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="enabled"
              defaultChecked={enabled}
              className="h-4 w-4 rounded border-slate-300 text-[#0C447C] focus:ring-[#0C447C]"
            />
            <span className="text-sm text-slate-700">
              Ativar respostas automáticas da IA (global)
            </span>
          </label>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Modelo</label>
            <select
              name="model"
              defaultValue={model}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C447C]"
            >
              <option value="gpt-4o-mini">gpt-4o-mini</option>
              <option value="gpt-4o">gpt-4o</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Temperatura (0 a 1)
            </label>
            <input
              type="number"
              name="temperature"
              min={0}
              max={1}
              step={0.1}
              defaultValue={temperature}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C447C]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              System prompt
            </label>
            <textarea
              name="system_prompt"
              rows={6}
              defaultValue={systemPrompt}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C447C]"
            />
          </div>

          <button
            type="submit"
            className="bg-[#0C447C] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#0a3966] transition"
          >
            Salvar
          </button>
        </form>
      </section>

      {/* Seção 2 — Custos OpenAI */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="font-semibold text-slate-800 mb-4">Custos OpenAI (mês corrente)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-400">Custo estimado</p>
            <p className="text-lg font-semibold text-[#0C447C]">
              US$ {totalCost.toFixed(4)}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-400">Tokens de entrada</p>
            <p className="text-lg font-semibold text-slate-800">
              {totalPromptTokens.toLocaleString("pt-BR")}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-400">Tokens de saída</p>
            <p className="text-lg font-semibold text-slate-800">
              {totalCompletionTokens.toLocaleString("pt-BR")}
            </p>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          Estimativa local calculada pelos tokens usados — a chave de projeto da OpenAI não
          expõe o crédito real da conta; para ver o saldo exato use{" "}
          <a
            href="https://platform.openai.com/usage"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0C447C] underline"
          >
            platform.openai.com/usage
          </a>
          .
        </p>
      </section>

      {/* Seção 3 — Painel Meta */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="font-semibold text-slate-800 mb-4">Painel Meta (WhatsApp)</h2>

        {meta.error && (
          <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-md p-3 mb-4">
            {meta.error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-400">Conta (WABA)</p>
            <p className="text-sm font-semibold text-slate-800">{meta.wabaName ?? "—"}</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-400">Quality rating</p>
            <p className="text-sm font-semibold text-slate-800">
              {meta.qualityRating ?? "—"}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-400">Messaging limit tier</p>
            <p className="text-sm font-semibold text-slate-800">
              {meta.messagingLimitTier ?? "—"}
            </p>
          </div>
        </div>

        {meta.templates && meta.templates.length > 0 && (
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">Templates de mensagem</p>
            <table className="w-full text-sm border border-slate-200 rounded-md overflow-hidden">
              <thead className="bg-slate-50 text-slate-500 text-xs">
                <tr>
                  <th className="text-left px-3 py-2 font-medium">Nome</th>
                  <th className="text-left px-3 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {meta.templates.map((t) => (
                  <tr key={t.name} className="border-t border-slate-100">
                    <td className="px-3 py-2 text-slate-800">{t.name}</td>
                    <td className="px-3 py-2 text-slate-600">{t.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {meta.templates && meta.templates.length === 0 && (
          <p className="text-sm text-slate-500">Nenhum template encontrado.</p>
        )}
      </section>
    </div>
  );
}
