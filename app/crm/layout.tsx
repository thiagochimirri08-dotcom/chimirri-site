import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";

export default async function CrmLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-[#0C447C] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/crm" className="font-semibold">
            Chimirri Transportes — CRM
          </Link>
          <Link href="/crm/marketing" className="text-sm text-white/80 hover:text-white">
            Marketing
          </Link>
          <Link href="/crm/configuracoes" className="text-sm text-white/80 hover:text-white">
            Configurações
          </Link>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-white/80">{user?.email}</span>
          <form action={signOut}>
            <button type="submit" className="underline underline-offset-2">
              Sair
            </button>
          </form>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
