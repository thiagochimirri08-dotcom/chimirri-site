// Client fino sobre a Graph API da Meta (Marketing / Insights / Lead Ads).
// Todas as funções capturam erro e retornam { error } em vez de lançar,
// para as páginas do CRM continuarem renderizando mesmo com token/permissão inválidos.

const GRAPH_VERSION = "v21.0";
const BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;

function token() {
  return process.env.META_SYSTEM_USER_TOKEN || "";
}

type GraphResult<T> = { ok: true; data: T } | { ok: false; error: string };

async function graphGet<T = any>(
  path: string,
  params: Record<string, string> = {}
): Promise<GraphResult<T>> {
  if (!token()) {
    return { ok: false, error: "META_SYSTEM_USER_TOKEN não configurado." };
  }
  const qs = new URLSearchParams({ ...params, access_token: token() });
  try {
    const res = await fetch(`${BASE}/${path}?${qs.toString()}`, { cache: "no-store" });
    const data = await res.json();
    if (!res.ok || data?.error) {
      return { ok: false, error: data?.error?.message || `Graph API HTTP ${res.status}` };
    }
    return { ok: true, data };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Falha de rede ao chamar a Graph API." };
  }
}

export type InsightsCard = { key: string; label: string; value: number | string };

// ---------- Página do Facebook ----------

const PAGE_METRIC_LABELS: Record<string, string> = {
  page_impressions: "Impressões",
  page_engaged_users: "Usuários engajados",
  page_fans: "Seguidores da página",
};

export async function getPageInsights(
  period: "day" | "week" | "days_28" = "days_28",
  datePreset = "last_30d"
): Promise<{ cards: InsightsCard[]; error?: string }> {
  const pageId = process.env.META_PAGE_ID;
  if (!pageId) return { cards: [], error: "META_PAGE_ID não configurado." };

  const res = await graphGet<{ data: any[] }>(`${pageId}/insights`, {
    metric: "page_impressions,page_engaged_users,page_fans",
    period,
    date_preset: datePreset,
  });
  if (!res.ok) return { cards: [], error: res.error };

  const cards: InsightsCard[] = (res.data.data || []).map((m: any) => {
    const values = m.values || [];
    const last = values[values.length - 1];
    return {
      key: m.name,
      label: PAGE_METRIC_LABELS[m.name] || m.title || m.name,
      value: typeof last?.value === "number" ? last.value : last?.value ?? "—",
    };
  });
  return { cards };
}

// ---------- Instagram ----------

const IG_METRIC_LABELS: Record<string, string> = {
  reach: "Alcance",
  profile_views: "Visitas ao perfil",
  follower_count: "Novos seguidores",
};

export async function getInstagramInsights(
  datePreset = "last_30d"
): Promise<{ cards: InsightsCard[]; error?: string }> {
  const igId = process.env.META_IG_BUSINESS_ID;
  if (!igId) return { cards: [], error: "META_IG_BUSINESS_ID não configurado." };

  // Começa com todas as métricas; se a API rejeitar alguma, remove e tenta de novo.
  let metrics = ["reach", "profile_views", "follower_count"];
  let lastError = "";

  for (let attempt = 0; attempt < metrics.length + 1 && metrics.length > 0; attempt++) {
    const res = await graphGet<{ data: any[] }>(`${igId}/insights`, {
      metric: metrics.join(","),
      period: "day",
      metric_type: "total_value",
      date_preset: datePreset,
    });

    if (res.ok) {
      const cards: InsightsCard[] = (res.data.data || []).map((m: any) => {
        const total = m.total_value?.value;
        const values = m.values || [];
        const last = values[values.length - 1];
        const value = total ?? last?.value ?? "—";
        return {
          key: m.name,
          label: IG_METRIC_LABELS[m.name] || m.title || m.name,
          value: typeof value === "number" ? value : value,
        };
      });
      return { cards };
    }

    lastError = res.error;
    // Remove a métrica citada na mensagem de erro, se houver.
    const offending = metrics.find((m) => res.error.toLowerCase().includes(m));
    if (offending) {
      metrics = metrics.filter((m) => m !== offending);
    } else {
      break; // erro não é sobre uma métrica específica (token, permissão, etc.)
    }
  }

  return { cards: [], error: lastError || "Não foi possível carregar as métricas do Instagram." };
}

// ---------- Anúncios ----------

export type Campaign = {
  id: string;
  name: string;
  status: string;
  objective?: string;
  spend?: string;
  impressions?: string;
  clicks?: string;
  cpc?: string;
  results?: number | null;
  costPerResult?: number | null;
};

export async function getAdCampaigns(): Promise<{
  configured: boolean;
  campaigns: Campaign[];
  error?: string;
}> {
  const adAccount = process.env.META_AD_ACCOUNT_ID;
  if (!adAccount) {
    return { configured: false, campaigns: [] };
  }

  const res = await graphGet<{ data: any[] }>(`act_${adAccount}/campaigns`, {
    fields: "id,name,status,objective,insights{spend,impressions,clicks,cpc,actions}",
  });
  if (!res.ok) return { configured: true, campaigns: [], error: res.error };

  const campaigns: Campaign[] = (res.data.data || []).map((c: any) => {
    const ins = c.insights?.data?.[0];
    // "Resultado" = soma de ações relevantes (leads / mensagens / conversões).
    let results: number | null = null;
    if (ins?.actions?.length) {
      const relevant = ins.actions.filter((a: any) =>
        /lead|messaging|onsite_conversion|purchase|complete_registration/i.test(a.action_type)
      );
      const pool = relevant.length ? relevant : ins.actions;
      results = pool.reduce((acc: number, a: any) => acc + Number(a.value || 0), 0);
    }
    const spend = ins?.spend ? Number(ins.spend) : null;
    const costPerResult = results && spend ? Number((spend / results).toFixed(2)) : null;

    return {
      id: c.id,
      name: c.name,
      status: c.status,
      objective: c.objective,
      spend: ins?.spend,
      impressions: ins?.impressions,
      clicks: ins?.clicks,
      cpc: ins?.cpc,
      results,
      costPerResult,
    };
  });

  return { configured: true, campaigns };
}

export async function updateCampaignStatus(
  campaignId: string,
  status: "ACTIVE" | "PAUSED"
): Promise<{ ok: boolean; error?: string }> {
  if (!token()) return { ok: false, error: "META_SYSTEM_USER_TOKEN não configurado." };

  const qs = new URLSearchParams({ status, access_token: token() });
  try {
    const res = await fetch(`${BASE}/${campaignId}?${qs.toString()}`, { method: "POST" });
    const data = await res.json();
    if (!res.ok || data?.error) {
      return { ok: false, error: data?.error?.message || `Graph API HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Falha de rede ao atualizar a campanha." };
  }
}
