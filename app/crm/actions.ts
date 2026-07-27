"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function sendMessageAction(conversationId: string, waId: string, formData: FormData) {
  const body = String(formData.get("body") || "").trim();
  if (!body) return;

  await sendWhatsAppMessage({ conversationId, waId, text: body });
  revalidatePath(`/crm/${conversationId}`);
}

export async function toggleAiPausedAction(conversationId: string, paused: boolean) {
  const supabase = createClient();
  await supabase.from("conversations").update({ ai_paused: paused }).eq("id", conversationId);
  revalidatePath(`/crm/${conversationId}`);
}
