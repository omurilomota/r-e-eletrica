/**
 * Configuração central da R&E Elétrica.
 * Telefone e demais dados públicos confirmados ficam concentrados aqui.
 */
export const company = {
  brand: "R&E Elétrica",
  legalName: "Teixeira & Alcantara Elétrica Ltda.",
  city: "Junqueirópolis",
  state: "SP",
  location: "Junqueirópolis, SP",
  /** Telefone divulgado pela empresa — confirmar antes da publicação. */
  phoneDisplay: "(18) 99621-8254",
  /** Apenas dígitos, com DDI 55 e DDD 18, para montar o link do WhatsApp. */
  phoneDigits: "5518996218254",
} as const;

export type ServiceId = "instalacao" | "desinstalacao" | "manutencao";

export interface Service {
  id: ServiceId;
  title: string;
  shortTitle: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "instalacao",
    title: "Instalação de ar-condicionado",
    shortTitle: "Instalação",
    description: "Para aparelho novo ou que vai mudar de lugar. Informe o modelo e o cômodo onde ele será instalado.",
  },
  {
    id: "desinstalacao",
    title: "Desinstalação de equipamentos",
    shortTitle: "Desinstalação",
    description: "Para troca de aparelho, mudança ou reforma. Informe quantos aparelhos são e onde estão instalados.",
  },
  {
    id: "manutencao",
    title: "Manutenção de ar-condicionado",
    shortTitle: "Manutenção",
    description: "Para o aparelho que já está em uso. Informe o modelo e o que está acontecendo com ele.",
  },
];

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#orcamento" },
] as const;

/** Monta o link wa.me com uma mensagem opcional já codificada. */
export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${company.phoneDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Mensagem padrão para os botões de contato direto. */
export const defaultWhatsAppMessage =
  "Olá, R&E Elétrica! Gostaria de solicitar um orçamento.";

/** Monta a mensagem organizada do formulário de orçamento. */
export function buildQuoteMessage(data: {
  name: string;
  service: string;
  city: string;
  details: string;
}): string {
  return [
    "Olá, R&E Elétrica! Gostaria de solicitar um orçamento.",
    "",
    `Nome: ${data.name.trim()}`,
    `Tipo de serviço: ${data.service}`,
    `Cidade: ${data.city.trim()}`,
    `Necessidade: ${data.details.trim()}`,
  ].join("\n");
}
