import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const GRAPH_VERSION = "v21.0";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.META_LEADGEN_VERIFY_TOKEN) {
    return new NextResponse(challenge, { status: 200 });
  }
  return new NextResponse("Forbidden", { status: 403 });
}

// Normaliza telefone para o formato usado em contacts.wa_id: só dígitos, com DDI 55.
function normalizeWaId(raw: string): string | null {
  let digits = (raw || "").replace(/\D/g, "");
  if (!digits) return null;
  // Remove zeros à esquerda (ex.: 0 antes do DDD)
  digits = digits.replace(/^0+/, "");
  if (!digits.startsWith("55")) {
    digits = "55" + digits;
  }
  // Número BR plausível: 55 + DDD(2) + 8/9 dígitos = 12 ou 13
  if (digits.length < 12 || digits.length > 13) return null;
  return digits;
}

function extractFromFieldData(fieldData: any[]): { phone: string | null; name: string | null } {
  let phone: string | null = null;
  let name: string | null = null;

  for (const field of fieldData || []) {
    const fname = String(field?.name || "").toLowerCase();
    const value = Array.isArray(field?.values) ? field.values[0] : field?.values;
    if (!value) continue;

    if (!phone && /(phone|telefone|celular|whats)/.test(fname)) {
      phone = String(value);
    }
    if (!name && /(name|nome)/.test(fname) && !/(company|empresa|username)/.test(fname)) {
      name = String(value);
    }
  }
  return { phone, name };
}

async function processLead(leadgenId: string) {
  const admin = createAdminClient();
  const accessToken = process.env.META_SYSTEM_USER_TOKEN;

  // 1. Buscar dados completos do lead na Graph API.
  let lead: any = {};
  try {
    const url =
      `https://graph.facebook.com/${GRAPH_VERSION}/${leadgenId}` +
      `?fields=field_data,ad_id,ad_name,form_id,campaign_name&access_token=${accessToken}`;
    const res = await fetch(url, { cache: "no-store" });
    lead = await res.json();
    if (lead?.error) {
      console.error("Erro ao buscar lead na Graph API:", lead.error?.message);
    }
  } catch (err) {
    console.error("Falha de rede ao buscar lead:", err);
  }

  const fieldData: any[] = lead?.field_data || [];
  const { phone, name } = extractFromFieldData(fieldData);

  // 2 + 3. Se achou telefone, upsert do contato.
  let contactId: string | null = null;
  const waId = phone ? normalizeWaId(phone) : null;
  if (waId) {
    const { data: contact, error } = await admin
      .from("contacts")
      .upsert({ wa_id: waId, ...(name ? { name } : {}) }, { onConflict: "wa_id" })
      .select("id")
      .single();
    if (error) {
      console.error("Erro no upsert de contato do lead:", error.message);
    } else {
      contactId = contact?.id ?? null;
    }
  }

  // 4. Upsert do lead (idempotente por meta_leadgen_id).
  const { error: leadErr } = await admin.from("leads").upsert(
    {
      meta_leadgen_id: leadgenId,
      form_id: lead?.form_id ?? null,
      ad_id: lead?.ad_id ?? null,
      ad_name: lead?.ad_name ?? null,
      campaign_name: lead?.campaign_name ?? null,
      field_data: fieldData.length ? fieldData : null,
      contact_id: contactId,
    },
    { onConflict: "meta_leadgen_id" }
  );
  if (leadErr) {
    console.error("Erro ao gravar lead:", leadErr.message);
  }
}

export async function POST(req: NextRequest) {
  let payload: any;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ received: true });
  }

  try {
    for (const entry of payload?.entry || []) {
      for (const change of entry?.changes || []) {
        const leadgenId = change?.value?.leadgen_id;
        if (leadgenId) {
          await processLead(String(leadgenId));
        }
      }
    }
  } catch (err) {
    // Nunca deixar a Meta reenviando em loop: sempre 200.
    console.error("Erro processando webhook de leadgen:", err);
  }

  return NextResponse.json({ received: true });
}
