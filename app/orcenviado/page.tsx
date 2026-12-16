import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { company, waOrcamento } from "@/lib/company";
import OrcEnviadoClient from "@/components/OrcEnviadoClient";

// Página de confirmação usada como conversão do Google Ads.
// Fica fora do sitemap e com noindex para não aparecer na busca.
export const metadata: Metadata = {
  title: "Pedido de orçamento enviado",
  description: "Recebemos seu contato. A Chimirri Transportes vai responder pelo WhatsApp.",
  alternates: { canonical: "/orcenviado" },
  robots: { index: false, follow: false },
};

const waHref = company.whatsappUrl + waOrcamento;

export default function OrcEnviado() {
  return (
    <section className="bg-gradient-to-b from-brand-dark to-brand-blue text-white">
      <OrcEnviadoClient waHref={waHref} />
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-16 text-center sm:py-24">
        <Image
          src="/logo-chimirri.png"
          alt="Chimirri Transportes"
          width={120}
          height={120}
          className="h-20 w-auto rounded-2xl bg-white p-2 shadow-lg"
          priority
        />
        <CheckCircle2 className="text-brand-gold" size={64} strokeWidth={1.75} aria-hidden="true" />
        <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          Pedido de orçamento enviado!
        </h1>
        <p className="max-w-xl text-base text-white/85 sm:text-lg">
          Estamos abrindo o seu WhatsApp para você falar com a{" "}
          <strong className="font-semibold text-brand-gold">{company.name}</strong>. É só enviar a
          mensagem que já vem escrita.
        </p>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle size={22} /> Abrir o WhatsApp
        </a>
        <p className="text-sm text-white/70">
          O WhatsApp não abriu? Toque no botão acima ou chame no {company.phone}.
        </p>
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm text-white/85">
          <Clock size={18} className="shrink-0 text-brand-gold" />
          Respondemos o mais rápido possível, {company.hours.toLowerCase()}.
        </div>
      </div>
    </section>
  );
}
