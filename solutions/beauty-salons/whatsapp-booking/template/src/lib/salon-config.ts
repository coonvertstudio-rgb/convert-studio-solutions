export type SalonServiceCard = {
  /** Unique card identifier; multiple cards may represent the same service. */
  id: string;
  title: string;
  category: string;
  description: string;
  ctaLabel: string;
  /** Local path in the client project, e.g. /images/services/loiros-01.webp */
  imageSrc: string | null;
  imageAlt: string;
};

export type SalonConfig = {
  name: string;
  tagline: string;
  whatsappNumber: string;
  /** Six to eight distinct portfolio highlights; service categories may repeat. */
  services: readonly SalonServiceCard[];
};

/**
 * Client-specific configuration.
 * Replace every example value and image with information approved by the salon.
 * The standard complete offer uses eight cards; previews use six to eight.
 */
export const salonConfig: SalonConfig = {
  name: "Nome do salão",
  tagline: "Uma apresentação que traduza a identidade do seu salão.",
  whatsappNumber: "5500000000000",
  services: [
    { id: "card-1", title: "Loiros", category: "Cabelos", description: "Resultado de iluminação realizado pelo salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Resultado de cabelo loiro realizado pelo salão" },
    { id: "card-2", title: "Alisamento", category: "Cabelos", description: "Resultado de alisamento realizado pelo salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Resultado de alisamento realizado pelo salão" },
    { id: "card-3", title: "Corte feminino", category: "Cabelos", description: "Corte realizado pela equipe do salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Corte feminino realizado pelo salão" },
    { id: "card-4", title: "Manicure", category: "Unhas", description: "Trabalho de manicure realizado pelo salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Unhas com manicure realizada pelo salão" },
    { id: "card-5", title: "Nail art", category: "Unhas", description: "Detalhe de nail art realizado pelo salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Nail art realizada pelo salão" },
    { id: "card-6", title: "Design de sobrancelhas", category: "Estética", description: "Resultado de design realizado pelo salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Design de sobrancelhas realizado pelo salão" },
    { id: "card-7", title: "Penteado", category: "Cabelos", description: "Penteado realizado pela equipe do salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Penteado realizado pelo salão" },
    { id: "card-8", title: "Pedicure", category: "Unhas", description: "Trabalho de pedicure realizado pelo salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Pedicure realizada pelo salão" },
  ],
};

export function validateSalonConfig(config: SalonConfig): string[] {
  const errors: string[] = [];
  if (!config.name.trim() || config.name === "Nome do salão") errors.push("Informe o nome do salão.");
  if (!/^\\d{10,15}$/.test(config.whatsappNumber)) errors.push("Informe o WhatsApp com código do país e apenas dígitos.");
  if (config.services.length < 6 || config.services.length > 8) {
    errors.push("A grade deve ter de seis a oito cards.");
  }
  const ids = config.services.map((card) => card.id);
  if (new Set(ids).size !== ids.length) errors.push("Os IDs dos cards devem ser únicos.");
  for (const [index, card] of config.services.entries()) {
    if (!card.title.trim()) errors.push(`Informe o título do card ${index + 1}.`);
    if (!card.category.trim()) errors.push(`Informe a categoria do card ${index + 1}.`);
    if (!card.description.trim()) errors.push(`Informe a descrição do card ${index + 1}.`);
    if (!card.imageAlt.trim()) errors.push(`Informe o texto alternativo da imagem ${index + 1}.`);
    if (!card.imageSrc?.trim()) errors.push(`Adicione a imagem aprovada do card ${index + 1}.`);
  }
  return errors;
}
