import type { Metadata } from "next";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { company } from "@/lib/company";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Chimirri Transportes: missão, valores e dados da empresa de transporte escolar e de eventos em São Carlos - SP.",
  alternates: { canonical: "/sobre" },
};

const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  company.address.full
)}&output=embed`;

export default function Sobre() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-dark to-brand-blue py-12 text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="font-display text-3xl font-semibold">Sobre a Chimirri Transportes</h1>
          <p className="mt-3 max-w-2xl text-white/85">
            Transporte escolar e de eventos feito com responsabilidade e confiança em São Carlos - SP.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-12">
        <div className="space-y-4 text-gray-700">
          <h2 className="font-display text-2xl font-semibold text-brand-blue">Nossa história</h2>
          <p>
            A Chimirri Transportes nasceu do compromisso de oferecer às famílias de São Carlos um
            transporte escolar seguro e pontual. Ao longo dos anos, conquistamos a confiança de
            pais e escolas por meio de um serviço atencioso e responsável.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card p-5">
            <Target className="mb-2 text-brand-gold" size={26} />
            <h3 className="font-display font-medium text-brand-ink">Missão</h3>
            <p className="mt-1 text-sm text-gray-600">
              Transportar com segurança e pontualidade, cuidando de cada passageiro como família.
            </p>
          </div>
          <div className="card p-5">
            <Eye className="mb-2 text-brand-gold" size={26} />
            <h3 className="font-display font-medium text-brand-ink">Visão</h3>
            <p className="mt-1 text-sm text-gray-600">
              Ser referência em transporte escolar e de eventos na região de São Carlos.
            </p>
          </div>
          <div className="card p-5">
            <HeartHandshake className="mb-2 text-brand-gold" size={26} />
            <h3 className="font-display font-medium text-brand-ink">Valores</h3>
            <p className="mt-1 text-sm text-gray-600">
              Segurança, confiança, respeito e cuidado com cada família.
            </p>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="mb-3 font-display text-xl font-semibold text-brand-blue">Dados legais</h2>
          <ul className="space-y-1 text-sm text-gray-700">
            <li><strong>Razão social:</strong> {company.legalName}</li>
            <li><strong>Nome fantasia:</strong> {company.name}</li>
            <li><strong>CNPJ:</strong> {company.cnpj}</li>
            <li><strong>Endereço:</strong> {company.address.full}</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-display text-xl font-semibold text-brand-blue">Onde estamos</h2>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <iframe
              title="Mapa - Chimirri Transportes"
              src={mapsSrc}
              width="100%"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
