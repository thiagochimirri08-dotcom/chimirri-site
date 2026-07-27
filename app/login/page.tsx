import { signIn } from "./actions";

export const metadata = { title: "Login — Chimirri Transportes" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; next?: string };
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h1 className="text-xl font-semibold text-[#0C447C] mb-1">Chimirri Transportes</h1>
        <p className="text-sm text-slate-500 mb-6">Painel interno — acesso restrito</p>

        {searchParams.error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
            {searchParams.error}
          </div>
        )}

        <form action={signIn} className="space-y-4">
          <input type="hidden" name="next" value={searchParams.next || "/crm"} />
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
            <input
              type="email"
              name="email"
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C447C]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
            <input
              type="password"
              name="password"
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C447C]"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#0C447C] text-white rounded-md py-2 text-sm font-medium hover:bg-[#0a3966] transition"
          >
            Entrar
          </button>
        </form>
      </div>
    </main>
  );
}
