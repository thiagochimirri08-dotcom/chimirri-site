import { CheckCircle2 } from "lucide-react";
import { schools } from "@/lib/company";

export default function SchoolsList() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {schools.map((s) => (
        <li key={s} className="card flex items-center gap-3 px-4 py-3">
          <CheckCircle2 className="shrink-0 text-brand-gold" size={20} />
          <span className="text-sm font-medium">{s}</span>
        </li>
      ))}
    </ul>
  );
}
