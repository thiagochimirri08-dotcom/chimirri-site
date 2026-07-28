"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { company, waOrcamento } from "@/lib/company";

const nav = [
  { href: "/", label: "Início" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#como-funciona", label: "Como Funciona" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-brand-dark/95 text-white shadow-md backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="Chimirri Transportes - início"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo-chimirri.png"
            alt="Chimirri Transportes"
            width={40}
            height={40}
            className="h-10 w-auto rounded bg-white p-0.5"
            priority
          />
          <span className="font-display text-sm font-bold leading-tight sm:text-base">
            Chimirri <span className="text-brand-gold">Transportes</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 text-sm md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors hover:text-brand-gold">
              {n.label}
            </Link>
          ))}
          <a
            href={company.whatsappUrl + waOrcamento}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-4 py-2 font-semibold text-brand-dark transition hover:brightness-105"
          >
            <MessageCircle size={16} /> Fale Conosco
          </a>
        </div>

        {/* Botão mobile */}
        <button
          type="button"
          className="rounded-md p-1 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Menu mobile */}
      {open && (
        <div className="space-y-1 border-t border-white/10 bg-brand-dark px-4 pb-4 pt-2 md:hidden">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-2 py-2 text-sm hover:bg-white/10"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={company.whatsappUrl + waOrcamento}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gold px-4 py-2.5 font-semibold text-brand-dark"
          >
            <MessageCircle size={16} /> Fale Conosco
          </a>
        </div>
      )}
    </header>
  );
}
