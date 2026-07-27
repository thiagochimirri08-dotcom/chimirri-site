import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendWhatsAppMessage } from "@/lib/whatsapp";
import { generateAiReply } from "@/lib/ai";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new NextResponse(challenge, { status: 200 });
  }

  return new NextResponse("Forbidden", { status: 403 });
}

export async function POST(req: NextRequest) {
  const payload = await req.json();
  const admin = createAdminClient();

  try {
    const entries = payload.entry || [];

    for (const entry of entries) {
      for (const change of entry.changes || []) {
        const value = change.value;

        for (const msg of value?.messages || []) {
          const waId = msg.from;
          const contactName = value?.contacts?.[0]?.profile?.name || null;

          const { data: contact } = await admin
            .from("contacts")
            .upsert({ wa_id: waId, name: contactName }, { onConflict: "wa_id" })
            .select()
            .single();

          const { data: existingConv } = await admin
            .from("conversations")
            .select("id, ai_paused")
            .eq("contact_id", contact!.id)
            .eq("status", "open")
            .maybeSingle();

          const conversationId =
            existingConv?.id ??
            (
              await admin
                .from("conversations")
                .insert({ contact_id: contact!.id, status: "open" })
                .select()
                .single()
            ).data?.id;

          const body =
            msg.text?.body ||
            msg.button?.text ||
            msg.interactive?.button_reply?.title ||
            `[${msg.type}]`;

          await admin.from("messages").insert({
            conversation_id: conversationId,
            wa_message_id: msg.id,
            direction: "inbound",
            source: "api",
            body,
            message_type: msg.type,
            status: "received",
            raw: msg,
          });

          await admin
            .from("conversations")
            .update({ last_message_at: new Date().toISOString() })
            .eq("id", conversationId);

          // Resposta automática da IA (se ligada globalmente e não pausada nesta conversa)
          try {
            const isPaused = existingConv?.ai_paused ?? false;
            if (!isPaused && conversationId) {
              const aiText = await generateAiReply(conversationId);
              if (aiText) {
                await sendWhatsAppMessage({
                  conversationId,
                  waId,
                  text: aiText,
                  source: "ai",
                });
              }
            }
          } catch (aiErr) {
            console.error("Erro ao gerar/enviar resposta da IA:", aiErr);
          }
        }

        for (const echo of value?.message_echoes || []) {
          const waId = echo.to;
          const { data: contact } = await admin
            .from("contacts")
            .upsert({ wa_id: waId }, { onConflict: "wa_id" })
            .select()
            .single();

          const { data: existingConv } = await admin
            .from("conversations")
            .select("id")
            .eq("contact_id", contact!.id)
            .eq("status", "open")
            .maybeSingle();

          const conversationId =
            existingConv?.id ??
            (
              await admin
                .from("conversations")
                .insert({ contact_id: contact!.id, status: "open" })
                .select()
                .single()
            ).data?.id;

          await admin.from("messages").insert({
            conversation_id: conversationId,
            wa_message_id: echo.id,
            direction: "outbound",
            source: "app",
            body: echo.text?.body || `[${echo.type}]`,
            message_type: echo.type,
            status: "sent",
            raw: echo,
          });
        }

        for (const status of value?.statuses || []) {
          await admin
            .from("messages")
            .update({ status: status.status })
            .eq("wa_message_id", status.id);
        }
      }
    }
  } catch (err) {
    console.error("Erro processando webhook do WhatsApp:", err);
  }

  return NextResponse.json({ received: true });
}
