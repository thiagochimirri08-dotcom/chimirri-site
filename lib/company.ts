export const company = {
  legalName: "Thiago Chimirri43195301873",
  name: "Chimirri Transportes",
  cnpj: "41.026.486-0001-58",
  address: {
    street: "Av. Dom Carmine Rocco, 473",
    district: "Jd. Tangara",
    city: "São Carlos",
    state: "SP",
    full: "Av. Dom Carmine Rocco, 473, Jd. Tangara - São Carlos SP",
  },
  phone: "+55 16 99460-5273",
  whatsapp: "5516994605273",
  whatsappUrl: "https://wa.me/5516994605273",
  email: "chimirri@chimirritransportes.com.br",
  siteUrl: "https://www.chimirritransportes.com.br",
  siteLabel: "www.chimirritransportes.com.br",
  hours: "Todos os dias",
  segment: "Transporte escolar e de eventos",
} as const;

export const schools = [
  "E. E. Antônio Militão de Lima",
  "Emeb Antônio Stella Moruzzi",
  "E. E. Professor Aduar Kemell Dibo",
  "Sesi 108",
  "Sesi 407",
  "SENAI",
] as const;

export const differentials = [
  {
    icon: "ShieldCheck",
    title: "Segurança em primeiro lugar",
    desc: "Veículos revisados e motoristas experientes.",
  },
  {
    icon: "Clock",
    title: "Pontualidade garantida",
    desc: "Rotas planejadas para chegar sempre no horário.",
  },
  {
    icon: "Heart",
    title: "Cuidado com cada família",
    desc: "Atendimento próximo e de total confiança.",
  },
  {
    icon: "Bus",
    title: "Escolar e eventos",
    desc: "Transporte para escolas e ocasiões especiais.",
  },
] as const;

export const waMessage =
  "?text=" + encodeURIComponent("Olá! Gostaria de saber mais sobre o transporte da Chimirri Transportes.");
