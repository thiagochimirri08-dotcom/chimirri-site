import { MessageCircle } from "lucide-react";
import { company, waMessage } from "@/lib/company";

export default function CtaBand() {
  return (
    <section className="bg-brand-gold">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">
          Precisa de transporte escolar ou para eventos?
        </h2>
        <p className="text-brand-dark/80">Fale agora com a Chimirri Transportes.</p>
        <a
          href={company.whatsappUrl + waMessage}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 font-medium text-white transition-transform hover:scale-105"
        >
          <MessageCircle size={20} /> Falar no WhatsApp
        </a>
      </div>
    </section>
  );
}
