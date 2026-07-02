"use client";

import { useState } from "react";
import { company } from "@/lib/company";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Contato pelo site - ${name}`);
    const body = encodeURIComponent(`Nome: ${name}\nE-mail: ${email}\n\n${message}`);
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">Nome</label>
        <input id="name" name="name" required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">E-mail</label>
        <input id="email" name="email" type="email" required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">Mensagem</label>
        <textarea id="message" name="message" rows={4} required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" />
      </div>
      <button type="submit"
        className="w-full rounded-lg bg-brand-blue px-4 py-2.5 font-medium text-white transition-colors hover:bg-brand-dark">
        Enviar mensagem
      </button>
      {sent && (
        <p className="text-sm text-green-700">
          Abrimos seu aplicativo de e-mail. Se preferir, fale conosco pelo WhatsApp.
        </p>
      )}
    </form>
  );
}
