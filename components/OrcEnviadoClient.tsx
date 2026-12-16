"use client";

import Script from "next/script";
import { useEffect } from "react";

// Preencha na Vercel (Settings → Environment Variables) quando tiver os dados do Google Ads:
//   NEXT_PUBLIC_GOOGLE_ADS_ID            ex.: AW-123456789
//   NEXT_PUBLIC_GOOGLE_ADS_CONV_LABEL    rótulo da ação de conversão
// Sem essas variáveis a página funciona normalmente, só não registra a conversão.
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const CONV_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONV_LABEL;

export default function OrcEnviadoClient({ waHref }: { waHref: string }) {
  useEffect(() => {
    // Abre o WhatsApp depois de um instante, para dar tempo de registrar a conversão.
    const t = setTimeout(() => {
      window.location.href = waHref;
    }, 2500);
    return () => clearTimeout(t);
  }, [waHref]);

  if (!ADS_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-ads-conversion" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ADS_ID}');
${CONV_LABEL ? `gtag('event', 'conversion', { send_to: '${ADS_ID}/${CONV_LABEL}' });` : ""}`}
      </Script>
    </>
  );
}
