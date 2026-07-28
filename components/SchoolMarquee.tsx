import { GraduationCap } from "lucide-react";
import { schools } from "@/lib/company";

// Faixa rolante com as escolas atendidas (CSS puro, sem JS).
// A lista é duplicada para o loop de -50% ficar contínuo.
export default function SchoolMarquee() {
  const loop = [...schools, ...schools];

  return (
    <div className="mt-8 w-full max-w-3xl">
      <p className="mb-2 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
        Atendemos
      </p>
      <div
        className="relative overflow-hidden rounded-full border border-white/15 bg-white/5 py-2.5"
        // máscara para as bordas sumirem suavemente
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap px-4">
          {loop.map((s, i) => (
            <span key={i} className="flex items-center gap-2 text-sm text-white/85">
              <GraduationCap size={15} className="shrink-0 text-brand-gold" />
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
