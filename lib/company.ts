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
  phone: "+55 16 99102-6908",
  whatsapp: "5516991026908",
  whatsappUrl: "https://wa.me/5516991026908",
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

export const waOrcamento =
  "?text=" +
  encodeURIComponent("Olá! Gostaria de consultar vagas e orçamento para transporte escolar.");

// Diferenciais / serviços (ícones = nomes de lucide-react)
export const services = [
  {
    icon: "Bus",
    title: "Transporte Escolar Especializado",
    desc: "Rotas dedicadas às escolas da região, com pontualidade todos os dias.",
  },
  {
    icon: "Route",
    title: "Viagens, Turismo e Translados",
    desc: "Grupos, eventos e empresas com o mesmo padrão de segurança e conforto.",
  },
  {
    icon: "ShieldCheck",
    title: "Segurança Máxima",
    desc: "Motoristas habilitados, veículo vistoriado e legalizado.",
  },
  {
    icon: "Clock",
    title: "Conforto e Pontualidade",
    desc: "Ar-condicionado e rotas otimizadas para chegar sempre no horário.",
  },
] as const;

// Passos "Como funciona"
export const steps = [
  {
    n: 1,
    title: "Faça seu orçamento",
    desc: "Clique no botão e fale com a gente no WhatsApp.",
  },
  {
    n: 2,
    title: "Garanta a vaga",
    desc: "Alinhamos os horários e fechamos o contrato digital.",
  },
  {
    n: 3,
    title: "Embarque seguro",
    desc: "Seu filho viaja com tranquilidade todos os dias.",
  },
] as const;

// Todos os botões de WhatsApp do site passam por esta página de confirmação
// (conversão do Google Ads); ela abre o WhatsApp em seguida.
export const waConfirmPath = "/orcenviado";
