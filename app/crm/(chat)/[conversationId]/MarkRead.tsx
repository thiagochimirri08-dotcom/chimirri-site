"use client";

import { useEffect } from "react";
import { markConversationReadAction } from "../../actions";

// Marca a conversa como lida quando ela é realmente aberta no navegador
// (não em prefetch/render), limpando o indicador de "não lido" na lista.
export default function MarkRead({ conversationId }: { conversationId: string }) {
  useEffect(() => {
    markConversationReadAction(conversationId);
  }, [conversationId]);
  return null;
}
