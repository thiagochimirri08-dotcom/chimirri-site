import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { company } from "@/lib/company";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/90">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Image
              src="/logo-chimirri.png"
              alt="Chimirri Transportes"
              width={32}
              height={32}
              className="h-8 w-auto rounded bg-white p-0.5"
            />
            <span className="font-display font-medium">Chimirri Transportes</span>
          </div>
          <p className="text-sm text-white/70">{company.segment} em São Carlos - SP.</p>
          <p className="mt-2 text-xs text-white/50">
            {company.legalName}
            <br />
            CNPJ: {company.cnpj}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h3 className="font-display font-medium text-brand-gold">Contato</h3>
          <p className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0" /> {company.address.full}
          </p>
          <p className="flex items-center gap-2">
            <Phone size={16} /> {company.phone}
          </p>
          <p className="flex items-center gap-2">
            <Mail size={16} /> {company.email}
          </p>
          <p className="flex items-center gap-2">
            <Clock size={16} /> {company.hours}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h3 className="font-display font-medium text-brand-gold">Links</h3>
          <ul className="space-y-1">
            <li><Link href="/sobre" className="hover:text-brand-gold">Sobre</Link></li>
            <li><Link href="/contato" className="hover:text-brand-gold">Contato</Link></li>
            <li><Link href="/privacidade" className="hover:text-brand-gold">Política de Privacidade</Link></li>
            <li><Link href="/termos" className="hover:text-brand-gold">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Chimirri Transportes. Todos os direitos reservados.
      </div>
    </footer>
  );
}
