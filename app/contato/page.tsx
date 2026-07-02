import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { company, waMessage } from "@/lib/company";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Chimirri Transportes em São Carlos - SP. WhatsApp, e-mail, endereço e horário de atendimento.",
  alternates: { canonical: "/contato" },
};

export default function Contato() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-dark to-brand-blue py-12 text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="font-display text-3xl font-semibold">Contato</h1>
          <p className="mt-3 text-white/85">Estamos à disposição para atender você.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-brand-blue">Fale conosco</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-brand-gold" size={20} />
              {company.address.full}
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-brand-gold" size={20} /> {company.phone}
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-brand-gold" size={20} />
              <a href={`mailto:${company.email}`} className="hover:text-brand-blue">{company.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="text-brand-gold" size={20} /> {company.hours}
            </li>
          </ul>
          <a
            href={company.whatsappUrl + waMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-medium text-white transition-transform hover:scale-105"
          >
            <MessageCircle size={20} /> Falar no WhatsApp
          </a>
        </div>

        <div>
          <h2 className="mb-4 font-display text-xl font-semibold text-brand-blue">
            Envie uma mensagem
          </h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
