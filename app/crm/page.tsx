import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function InboxPage() {
  const supabase = createClient();

  const { data: conversations, error } = await supabase
    .from("conversations")
    .select("id, status, last_message_at, contacts ( id, name, wa_id )")
    .order("last_message_at", { ascending: false, nullsFirst: false });

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-lg font-semibold text-slate-800 mb-4">Conversas</h1>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3 mb-4">
          Erro ao carregar conversas: {error.message}
        </div>
      )}

      {!error && (!conversations || conversations.length === 0) && (
        <p className="text-sm text-slate-500">
          Nenhuma conversa ainda. Assim que uma mensagem chegar pelo WhatsApp, ela aparece aqui.
        </p>
      )}

      <ul className="space-y-2">
        {conversations?.map((c: any) => (
          <li key={c.id}>
            <Link
              href={`/crm/${c.id}`}
              className="block bg-white border border-slate-200 rounded-lg px-4 py-3 hover:border-[#0C447C] transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-800">
                  {c.contacts?.name || c.contacts?.wa_id}
                </span>
                <span className="text-xs text-slate-400">
                  {c.last_message_at ? new Date(c.last_message_at).toLocaleString("pt-BR") : ""}
                </span>
              </div>
              <div className="text-xs text-slate-400">{c.contacts?.wa_id}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
