# Chimirri Transportes — Site Institucional

Site estático em Next.js 14 (App Router) + TypeScript + Tailwind. Uso: verificação Meta Business / WhatsApp Business API.

## Antes de rodar (obrigatório)
1. Copie o logo para `public/logo-chimirri.png`.
2. (Opcional) Adicione `public/og-image.png` (1200×630) — crop do logo sobre fundo azul `#0C447C`. Sem ele, o preview em redes sociais fica sem imagem.

## Rodar local
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Estrutura
- `lib/company.ts` — todos os dados da empresa (fonte única).
- `app/` — páginas: `/`, `/sobre`, `/contato`, `/privacidade`, `/termos` + `robots.ts` e `sitemap.ts`.
- `components/` — Header, Footer, WhatsAppButton, ContactForm, SchoolsList, CtaBand, RoadDivider, JsonLd (Schema.org LocalBusiness), LegalLayout.

## Deploy na Vercel
1. Suba o projeto num repositório Git (GitHub/GitLab).
2. Acesse https://vercel.com/new e importe o repositório.
3. Framework detectado automaticamente (Next.js). Clique em **Deploy**.

## Domínio próprio
Vercel → Project → **Settings → Domains** → adicione `www.chimirritransportes.com.br` e siga as instruções de DNS (CNAME para `cname.vercel-dns.com`).
