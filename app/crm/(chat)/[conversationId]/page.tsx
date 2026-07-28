import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { sendMessageAction, toggleAiPausedAction } from "../../actions";
import MarkRead from "./MarkRead";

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
    <div className="flex h-full flex-col">
      <MarkRead conversationId={params.conversationId} />

      {/* Cabeçalho da conversa */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/crm"
            className="md:hidden -ml-1 rounded p-1 text-slate-500 hover:bg-slate-100"
            aria-label="Voltar para a lista"
          >
            ←
          </Link>
          <div className="min-w-0">
            <h1 className="truncate font-semibold text-slate-800">
              {contact?.name || contact?.wa_id}
            </h1>
            <p className="truncate text-xs text-slate-400">{contact?.wa_id}</p>
          </div>
        </div>
        <form action={toggleAi}>
          <button
            type="submit"
            className={`shrink-0 text-xs px-3 py-1.5 rounded-full border ${
              isPaused
                ? "border-slate-300 text-slate-500 bg-white"
                : "border-emerald-300 text-emerald-700 bg-emerald-50"
            }`}
          >
            {isPaused ? "IA pausada nesta conversa" : "IA ativa nesta conversa"}
          </button>
        </form>
      </div>

      {/* Mensagens */}
      <div className="flex-1 overflow-y-auto space-y-2 p-4">
        {messages?.map((m) => (
          <div
            key={m.id}
            className={`max-w-[75%] rounded-lg px-3 py-2 text-sm shadow-sm ${
              m.direction === "outbound"
                ? "ml-auto bg-[#0C447C] text-white"
                : "bg-white text-slate-800"
            }`}
          >
            <p className="whitespace-pre-wrap break-words">{m.body}</p>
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

      {/* Campo de envio */}
      <form action={boundSend} className="flex gap-2 border-t border-slate-200 bg-white p-3">
        <input
          type="text"
          name="body"
          placeholder="Escreva uma mensagem..."
          required
          autoComplete="off"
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
