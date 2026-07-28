import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  getAdCampaigns,
  getPageInsights,
  getInstagramInsights,
  type InsightsCard,
} from "@/lib/meta-marketing";
import { toggleCampaignAction } from "./actions";

export const dynamic = "force-dynamic";

function extractLead(fieldData: any): { name: string | null; phone: string | null } {
  let name: string | null = null;
  let phone: string | null = null;
  for (const f of Array.isArray(fieldData) ? fieldData : []) {
    const n = String(f?.name || "").toLowerCase();
    const v = Array.isArray(f?.values) ? f.values[0] : f?.values;
    if (!v) continue;
    if (!phone && /(phone|telefone|celular|whats)/.test(n)) phone = String(v);
    if (!name && /(name|nome)/.test(n) && !/(company|empresa|username)/.test(n)) name = String(v);
  }
  return { name, phone };
}

export default async function MarketingPage() {
  const supabase = createClient();

  const [ads, page, ig, leadsRes] = await Promise.all([
    getAdCampaigns(),
    getPageInsights(),
    getInstagramInsights(),
    supabase
      .from("leads")
      .select("id, ad_name, campaign_name, field_data, created_at, contact_id, contacts ( name, wa_id )")
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  const leads = leadsRes.data ?? [];

  // Mapa contact_id -> conversation_id (para linkar à conversa no CRM).
  const contactIds = Array.from(
    new Set(leads.filter((l: any) => l.contact_id).map((l: any) => l.contact_id))
  );
  const convMap: Record<string, string> = {};
  if (contactIds.length) {
    const { data: convs } = await supabase
      .from("conversations")
      .select("id, contact_id")
      .in("contact_id", contactIds as string[]);
    for (const c of convs ?? []) {
      if (!convMap[(c as any).contact_id]) convMap[(c as any).contact_id] = (c as any).id;
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <h1 className="text-lg font-semibold text-slate-800">Marketing</h1>

      {/* Seção 1 — Anúncios */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="font-semibold text-slate-800 mb-4">Anúncios</h2>

        {!ads.configured && (
          <div className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-md p-4">
            Nenhuma conta de anúncios conectada ainda — configure a variável{" "}
            <code className="px-1 rounded bg-slate-200 text-slate-800">META_AD_ACCOUNT_ID</code>{" "}
            quando começar a anunciar.
          </div>
        )}

        {ads.configured && ads.error && (
          <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-md p-3">
            Não foi possível carregar as campanhas: {ads.error}
          </div>
        )}

        {ads.configured && !ads.error && ads.campaigns.length === 0 && (
          <p className="text-sm text-slate-500">Nenhuma campanha encontrada nesta conta.</p>
        )}

        {ads.configured && !ads.error && ads.campaigns.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-slate-500">
                <tr className="border-b border-slate-200">
                  <th className="py-2 pr-3 font-medium">Campanha</th>
                  <th className="py-2 px-3 font-medium">Status</th>
                  <th className="py-2 px-3 font-medium">Gasto</th>
                  <th className="py-2 px-3 font-medium">Resultados</th>
                  <th className="py-2 px-3 font-medium">Custo/result.</th>
                  <th className="py-2 pl-3 font-medium">Ação</th>
                </tr>
              </thead>
              <tbody>
                {ads.campaigns.map((c) => {
                  const isActive = c.status === "ACTIVE";
                  const toggle = toggleCampaignAction.bind(null, c.id, c.status);
                  return (
                    <tr key={c.id} className="border-b border-slate-100">
                      <td className="py-2 pr-3 text-slate-800">{c.name}</td>
                      <td className="py-2 px-3">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs ${
                            isActive
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-slate-100 text-slate-500 border border-slate-200"
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-slate-700">
                        {c.spend ? `R$ ${c.spend}` : "—"}
                      </td>
                      <td className="py-2 px-3 text-slate-700">{c.results ?? "—"}</td>
                      <td className="py-2 px-3 text-slate-700">
                        {c.costPerResult != null ? `R$ ${c.costPerResult}` : "—"}
                      </td>
                      <td className="py-2 pl-3">
                        <form action={toggle}>
                          <button
                            type="submit"
                            className={`text-xs px-3 py-1.5 rounded-full border ${
                              isActive
                                ? "border-slate-300 text-slate-600 bg-white hover:bg-slate-50"
                                : "border-emerald-300 text-emerald-700 bg-emerald-50"
                            }`}
                          >
                            {isActive ? "Pausar" : "Ativar"}
                          </button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Seção 2 — Leads de anúncio */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="font-semibold text-slate-800 mb-4">Leads de anúncio</h2>

        {leads.length === 0 && (
          <p className="text-sm text-slate-500">
            Nenhum lead ainda. Quando alguém preencher um formulário de anúncio (Lead Ads), ele
            aparece aqui automaticamente.
          </p>
        )}

        {leads.length > 0 && (
          <ul className="divide-y divide-slate-100">
            {leads.map((l: any) => {
              const fallback = extractLead(l.field_data);
              const name = l.contacts?.name || fallback.name || "Sem nome";
              const phone = l.contacts?.wa_id || fallback.phone || "—";
              const convId = l.contact_id ? convMap[l.contact_id] : undefined;
              return (
                <li key={l.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800">{name}</p>
                    <p className="truncate text-xs text-slate-500">
                      {phone}
                      {l.campaign_name ? ` · ${l.campaign_name}` : l.ad_name ? ` · ${l.ad_name}` : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-xs text-slate-400">
                      {new Date(l.created_at).toLocaleDateString("pt-BR")}
                    </span>
                    {convId && (
                      <Link
                        href={`/crm/${convId}`}
                        className="text-xs px-3 py-1.5 rounded-full border border-[#0C447C] text-[#0C447C] hover:bg-[#0C447C]/5"
                      >
                        Ver conversa
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Seção 3 — Página & Instagram */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="font-semibold text-slate-800 mb-4">Página &amp; Instagram</h2>

        <div className="space-y-4">
          <InsightsBlock title="Página do Facebook" cards={page.cards} error={page.error} />
          <InsightsBlock title="Instagram" cards={ig.cards} error={ig.error} />
        </div>
      </section>
    </div>
  );
}

function InsightsBlock({
  title,
  cards,
  error,
}: {
  title: string;
  cards: InsightsCard[];
  error?: string;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-slate-700 mb-2">{title}</p>
      {error && (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-md p-3">
          {error}
        </div>
      )}
      {!error && cards.length === 0 && (
        <p className="text-sm text-slate-500">Sem dados no período.</p>
      )}
      {!error && cards.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {cards.map((c) => (
            <div key={c.key} className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs text-slate-400">{c.label}</p>
              <p className="text-lg font-semibold text-[#0C447C]">
                {typeof c.value === "number" ? c.value.toLocaleString("pt-BR") : c.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
