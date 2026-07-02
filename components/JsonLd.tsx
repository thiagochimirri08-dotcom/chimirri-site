import { company } from "@/lib/company";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    legalName: company.legalName,
    description: `${company.segment} em São Carlos - SP.`,
    telephone: company.phone,
    email: company.email,
    url: company.siteUrl,
    image: `${company.siteUrl}/og-image.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.street}, ${company.address.district}`,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      addressCountry: "BR",
    },
    openingHours: "Mo-Su",
    taxID: company.cnpj,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
