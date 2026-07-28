import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { company, waOrcamento } from "@/lib/company";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/90">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {/* Marca */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Image
              src="/logo-chimirri.png"
              alt="Chimirri Transportes"
              width={36}
              height={36}
              className="h-9 w-auto rounded bg-white p-0.5"
            />
            <span className="font-display font-bold">
              Chimirri <span className="text-brand-gold">Transportes</span>
            </span>
          </div>
          <p className="max-w-xs text-sm text-white/70">
            Transporte escolar, viagens e turismo com segurança, pontualidade e conforto para toda
            a família.
          </p>
          <p className="mt-3 text-xs text-white/50">
            {company.legalName}
            <br />
            CNPJ: {company.cnpj}
          </p>
        </div>

        {/* Links rápidos */}
        <div className="space-y-2 text-sm">
          <h3 className="font-display font-semibold text-brand-gold">Links Rápidos</h3>
          <ul className="space-y-1.5">
            <li>
              <Link href="/#servicos" className="hover:text-brand-gold">
                Serviços
              </Link>
            </li>
            <li>
              <Link href="/#como-funciona" className="hover:text-brand-gold">
                Como Funciona
              </Link>
            </li>
            <li>
              <a
                href={company.whatsappUrl + waOrcamento}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-gold"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <Link href="/contato" className="hover:text-brand-gold">
                Contato
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="hover:text-brand-gold">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link href="/termos" className="hover:text-brand-gold">
                Termos de Uso
              </Link>
            </li>
          </ul>
        </div>

        {/* Contato */}
        <div className="space-y-2 text-sm">
          <h3 className="font-display font-semibold text-brand-gold">Contato</h3>
          <p className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0" /> {company.address.full}
          </p>
          <p className="flex items-center gap-2">
            <Phone size={16} /> {company.phone}
          </p>
          <p className="flex items-center gap-2 break-all">
            <Mail size={16} className="shrink-0" /> {company.email}
          </p>
          <p className="flex items-center gap-2">
            <Clock size={16} /> {company.hours}
          </p>
          <a
            href={company.whatsappUrl + waOrcamento}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-brand-gold px-4 py-2 font-semibold text-brand-dark transition hover:brightness-105"
          >
            <MessageCircle size={16} /> Fale no WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Chimirri Transportes. Todos os direitos reservados. Compromisso
        com a segurança e o profissionalismo em cada viagem.
      </div>
    </footer>
  );
}
