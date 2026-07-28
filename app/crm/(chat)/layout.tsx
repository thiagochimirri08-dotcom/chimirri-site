import { createClient } from "@/lib/supabase/server";
import ChatShell from "./ChatShell";

export const dynamic = "force-dynamic";

export default async function ChatLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();

  const { data: conversations } = await supabase
    .from("conversations")
    .select("id, last_message_at, last_read_at, contacts ( name, wa_id )")
    .order("last_message_at", { ascending: false, nullsFirst: false });

  const items = (conversations ?? []).map((c: any) => {
    const lastMessageAt: string | null = c.last_message_at ?? null;
    const lastReadAt: string | null = c.last_read_at ?? null;
    const neverOpened = !lastReadAt && !!lastMessageAt;
    const unread =
      !!lastMessageAt && (!lastReadAt || new Date(lastMessageAt) > new Date(lastReadAt));

    return {
      id: c.id as string,
      name: (c.contacts?.name as string) || "",
      waId: (c.contacts?.wa_id as string) || "",
      lastMessageAt,
      unread,
      neverOpened,
    };
  });

  return <ChatShell conversations={items}>{children}</ChatShell>;
}
