"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function saveAiSettingsAction(formData: FormData) {
  const enabled = formData.get("enabled") === "on";
  const model = String(formData.get("model") || "gpt-4o-mini");
  const temperature = Number(formData.get("temperature") || 0.4);
  const systemPrompt = String(formData.get("system_prompt") || "").trim();

  const supabase = createClient();
  await supabase.from("ai_settings").upsert({
    id: 1,
    enabled,
    model,
    temperature,
    system_prompt: systemPrompt,
    updated_at: new Date().toISOString(),
  });

  revalidatePath("/crm/configuracoes");
}
