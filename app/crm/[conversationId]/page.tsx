import { createClient } from "@/lib/supabase/server";
import { sendMessageAction, toggleAiPausedAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function ConversationPage({
  params,
}: {
  params: { conversationId: string };
}) {
  const supabase = createClient();

  const { data: conversation } = await supabase
    .from("conversations")
    .select("id, ai_paused, contacts ( id, name, wa_id )")
    .eq("id", params.conversationId)
    .single();

  const { data: messages } = await supabase
    .from("messages")
    .select("id, direction, source, body, created_at, status")
    .eq("conversation_id", params.conversationId)
    .order("created_at", { ascending: true });

  const contact = (conversation as any)?.contacts;
  const boundSend = sendMessageAction.bind(null, params.conversationId, contact?.wa_id || "");
  const isPaused = (conversation as any)?.ai_paused ?? false;

  async function toggleAi() {
    "use server";
    await toggleAiPausedAction(params.conversationId, !isPaused);
  }

  const sourceLabel = (s: string) => (s === "ai" ? "IA" : s === "app" ? "app" : "api");

  return (
    <div className="max-w-3xl mx-auto p-4 flex flex-col h-[calc(100vh-56px)]">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-slate-800">{contact?.name || contact?.wa_id}</h1>
          <p className="text-xs text-slate-400">{contact?.wa_id}</p>
        </div>
        <form action={toggleAi}>
          <button
            type="submit"
            className={`text-xs px-3 py-1.5 rounded-full border ${
              isPaused
                ? "border-slate-300 text-slate-500 bg-white"
                : "border-emerald-300 text-emerald-700 bg-emerald-50"
            }`}
          >
            {isPaused ? "IA pausada nesta conversa" : "IA ativa nesta conversa"}
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 bg-white border border-slate-200 rounded-lg p-4 mb-3">
        {messages?.map((m) => (
          <div
            key={m.id}
            className={`max-w-[75%] rounded-lg px-3 py-2 text-sm ${
              m.direction === "outbound"
                ? "ml-auto bg-[#0C447C] text-white"
                : "bg-slate-100 text-slate-800"
            }`}
          >
            <p>{m.body}</p>
            <p
              className={`text-[10px] mt-1 ${
                m.direction === "outbound" ? "text-white/70" : "text-slate-400"
              }`}
            >
              {new Date(m.created_at).toLocaleString("pt-BR")}
              {m.direction === "outbound" ? ` · ${sourceLabel(m.source)}` : ""}
            </p>
          </div>
        ))}
        {(!messages || messages.length === 0) && (
          <p className="text-sm text-slate-400">Sem mensagens ainda.</p>
        )}
      </div>

      <form action={boundSend} className="flex gap-2">
        <input
          type="text"
          name="body"
          placeholder="Escreva uma mensagem..."
          required
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C447C]"
        />
        <button
          type="submit"
          className="bg-[#0C447C] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#0a3966] transition"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
