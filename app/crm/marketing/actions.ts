"use server";

import { revalidatePath } from "next/cache";
import { updateCampaignStatus } from "@/lib/meta-marketing";

export async function toggleCampaignAction(campaignId: string, currentStatus: string) {
  const next = currentStatus === "ACTIVE" ? "PAUSED" : "ACTIVE";
  await updateCampaignStatus(campaignId, next);
  revalidatePath("/crm/marketing");
}
