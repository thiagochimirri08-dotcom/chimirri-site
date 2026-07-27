import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { conversationId, to, text } = await req.json();

  if (!conversationId || !to || !text) {
    return NextResponse.json({ error: "Campos obrigatórios: conversationId, to, text" }, { status: 400 });
  }

  try {
    const result = await sendWhatsAppMessage({ conversationId, waId: to, text });
    return NextResponse.json({ ok: true, result });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
