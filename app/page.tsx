import Image from "next/image";
import { MessageCircle, ShieldCheck, Clock, Heart, Bus } from "lucide-react";
import { company, waMessage, differentials } from "@/lib/company";
import SchoolsList from "@/components/SchoolsList";
import RoadDivider from "@/components/RoadDivider";
import CtaBand from "@/components/CtaBand";

const icons = { ShieldCheck, Clock, Heart, Bus } as const;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-dark to-brand-blue text-white">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-16 text-center sm:py-20">
          <Image
            src="/logo-chimirri.png"
            alt="Chimirri Transportes"
            width={180}
            height={180}
            className="h-40 w-auto rounded-2xl bg-white p-3 shadow-lg sm:h-48"
            priority
          />
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">
            Chimirri Transportes
          </h1>
          <p className="max-w-2xl text-lg text-white/85">
            Transporte escolar e de eventos em São Carlos com segurança, pontualidade e o cuidado
            que sua família merece.
          </p>
          <a
            href={company.whatsappUrl + waMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 font-medium text-brand-dark transition-transform hover:scale-105"
          >
            <MessageCircle size={20} /> Falar no WhatsApp
          </a>
        </div>
      </section>

      <RoadDivider />

      {/* Sobre a atividade */}
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="mb-4 font-display text-2xl font-semibold text-brand-blue">
          Quem somos
        </h2>
        <div className="space-y-4 text-gray-700">
          <p>
            A <strong>Chimirri Transportes</strong> é especializada em transporte escolar em
            São Carlos - SP, levando estudantes de casa para a escola e da escola para casa com
            total segurança e tranquilidade para os pais.
          </p>
          <p>
            Além do transporte escolar, atendemos eventos e ocasiões especiais, sempre com veículos
            revisados, motoristas experientes e um atendimento próximo a cada família.
          </p>
        </div>
      </section>

      {/* Escolas */}
      <section className="bg-white/60 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-6 font-display text-2xl font-semibold text-brand-blue">
            Escolas que atendemos
          </h2>
          <SchoolsList />
        </div>
      </section>

      {/* Diferenciais */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 font-display text-2xl font-semibold text-brand-blue">
          Por que nos escolher
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {differentials.map((d) => {
            const Icon = icons[d.icon as keyof typeof icons];
            return (
              <div key={d.title} className="card flex flex-col gap-2 p-5">
                <Icon className="text-brand-gold" size={28} />
                <h3 className="font-display text-base font-medium text-brand-ink">{d.title}</h3>
                <p className="text-sm text-gray-600">{d.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
