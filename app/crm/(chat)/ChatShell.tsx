"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type ConversationItem = {
  id: string;
  name: string;
  waId: string;
  lastMessageAt: string | null;
  unread: boolean;
  neverOpened: boolean;
};

export default function ChatShell({
  conversations,
  children,
}: {
  conversations: ConversationItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // Ativo quando a rota é /crm/<id> (ignora /crm e /crm/configuracoes).
  const segment = pathname.split("/")[2] || null;
  const activeId = segment && segment !== "configuracoes" ? segment : null;
  const isConversationOpen = !!activeId;

  return (
    <div className="flex h-[calc(100vh-56px)]">
      {/* Lista de conversas (esquerda) */}
      <aside
        className={`${
          isConversationOpen ? "hidden md:flex" : "flex"
        } w-full md:w-80 shrink-0 flex-col border-r border-slate-200 bg-white`}
      >
        <div className="px-4 py-3 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-800">Conversas</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.length === 0 && (
            <p className="p-4 text-sm text-slate-500">
              Nenhuma conversa ainda. Assim que uma mensagem chegar pelo WhatsApp, ela aparece
              aqui.
            </p>
          )}
          <ul>
            {conversations.map((c) => {
              const active = c.id === activeId;
              return (
                <li key={c.id}>
                  <Link
                    href={`/crm/${c.id}`}
                    className={`flex items-center gap-3 px-4 py-3 border-b border-slate-100 transition ${
                      active ? "bg-slate-100" : "hover:bg-slate-50"
                    }`}
                  >
                    {/* Bolinha de não lido */}
                    <span
                      className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                        c.unread ? "bg-emerald-500" : "bg-transparent"
                      }`}
                      aria-hidden
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`truncate text-sm ${
                            c.unread
                              ? "font-semibold text-slate-900"
                              : "font-medium text-slate-700"
                          }`}
                        >
                          {c.name || c.waId}
                        </span>
                        <span className="shrink-0 text-[10px] text-slate-400">
                          {c.lastMessageAt
                            ? new Date(c.lastMessageAt).toLocaleDateString("pt-BR")
                            : ""}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <span className="truncate text-xs text-slate-400">{c.waId}</span>
                        {c.neverOpened && (
                          <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                            Não aberta
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* Conversa (centro/direita) */}
      <section
        className={`${
          isConversationOpen ? "flex" : "hidden md:flex"
        } min-w-0 flex-1 flex-col bg-slate-50`}
      >
        {children}
      </section>
    </div>
  );
}
