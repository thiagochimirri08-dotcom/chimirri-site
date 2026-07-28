import Image from "next/image";
import {
  MessageCircle,
  ShieldCheck,
  Clock,
  Bus,
  Route,
} from "lucide-react";
import { company, waOrcamento, services, steps } from "@/lib/company";
import SchoolMarquee from "@/components/SchoolMarquee";

const icons = { ShieldCheck, Clock, Bus, Route } as const;

const ctaHref = company.whatsappUrl + waOrcamento;
const ctaLabel = "Consulte Vagas e Orçamentos via WhatsApp";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-dark to-brand-blue text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-16 text-center sm:py-24">
          <Image
            src="/logo-chimirri.png"
            alt="Chimirri Transportes"
            width={140}
            height={140}
            className="h-24 w-auto rounded-2xl bg-white p-2.5 shadow-lg sm:h-28"
            priority
          />
          <h1 className="max-w-3xl font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            O caminho mais seguro, pontual e confortável para o futuro do seu filho.
          </h1>
          <p className="max-w-2xl text-base text-white/80 sm:text-lg">
            Também realizamos{" "}
            <strong className="font-semibold text-brand-gold">
              Viagens, Eventos, Turismo e Translados
            </strong>{" "}
            com total conforto e segurança.
          </p>
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3.5 text-sm font-semibold text-brand-dark shadow-lg transition-transform hover:scale-105 sm:text-base"
          >
            <MessageCircle size={20} /> {ctaLabel}
          </a>

          <SchoolMarquee />
        </div>
      </section>

      {/* Diferenciais / Serviços */}
      <section id="servicos" className="scroll-mt-20 bg-brand-bg py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            Nossos Diferenciais
          </p>
          <h2 className="mx-auto mt-2 max-w-2xl text-center font-display text-2xl font-extrabold text-brand-dark sm:text-4xl">
            Feito para dar tranquilidade à sua família
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => {
              const Icon = icons[s.icon as keyof typeof icons];
              return (
                <div key={s.title} className="card flex flex-col gap-3 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-display text-base font-bold text-brand-ink">{s.title}</h3>
                  <p className="text-sm text-slate-600">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            Simples Assim
          </p>
          <h2 className="mt-2 text-center font-display text-2xl font-extrabold text-brand-dark sm:text-4xl">
            Como funciona
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.n}
                className="card flex flex-col items-center gap-3 p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold font-display text-xl font-extrabold text-brand-dark">
                  {step.n}
                </div>
                <h3 className="font-display text-base font-bold text-brand-ink">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-gradient-to-r from-brand-dark to-brand-blue text-white">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 py-16 text-center">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
            Garanta já o transporte do seu filho
          </h2>
          <p className="max-w-xl text-white/80">
            Fale agora com nossa equipe e receba seu orçamento em minutos.
          </p>
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3.5 text-sm font-semibold text-brand-dark shadow-lg transition-transform hover:scale-105 sm:text-base"
          >
            <MessageCircle size={20} /> {ctaLabel}
          </a>
        </div>
      </section>
    </>
  );
}
