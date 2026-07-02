import Link from "next/link";
import Image from "next/image";

const nav = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-brand-dark text-white shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" aria-label="Chimirri Transportes - início">
          <Image
            src="/logo-chimirri.png"
            alt="Chimirri Transportes"
            width={40}
            height={40}
            className="h-10 w-auto rounded bg-white p-0.5"
            priority
          />
          <span className="font-display font-medium text-sm sm:text-base">Chimirri Transportes</span>
        </Link>
        <ul className="flex items-center gap-4 text-sm">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="hover:text-brand-gold transition-colors">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
