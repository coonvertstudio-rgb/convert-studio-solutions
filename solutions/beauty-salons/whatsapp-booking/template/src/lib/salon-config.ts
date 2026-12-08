export type SalonServiceCard = {
  id: string;
  title: string;
  category: string;
  description: string;
  ctaLabel: string;
  /** Local path in the client project, e.g. /images/services/corte.jpg */
  imageSrc: string | null;
  imageAlt: string;
};

export type SalonConfig = {
  name: string;
  tagline: string;
  whatsappNumber: string;
  services: readonly SalonServiceCard[];
};

/**
 * Client-specific configuration.
 * Replace every example value and image with information approved by the salon.
 * The standard offer uses eight highlighted service cards.
 */
export const salonConfig: SalonConfig = {
  name: "Nome do salão",
  tagline: "Uma apresentação que traduza a identidade do seu salão.",
  whatsappNumber: "5500000000000",
  services: [
    { id: "service-1", title: "Corte", category: "Cabelos", description: "Descrição validada com o salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Foto do serviço de corte" },
    { id: "service-2", title: "Coloração", category: "Cabelos", description: "Descrição validada com o salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Foto do serviço de coloração" },
    { id: "service-3", title: "Mechas e luzes", category: "Cabelos", description: "Descrição validada com o salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Foto de mechas e luzes" },
    { id: "service-4", title: "Escova e finalização", category: "Cabelos", description: "Descrição validada com o salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Foto de escova e finalização" },
    { id: "service-5", title: "Tratamentos", category: "Cabelos", description: "Descrição validada com o salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Foto de tratamento capilar" },
    { id: "service-6", title: "Manicure", category: "Unhas", description: "Descrição validada com o salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Foto de manicure" },
    { id: "service-7", title: "Design de sobrancelhas", category: "Estética", description: "Descrição validada com o salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Foto de design de sobrancelhas" },
    { id: "service-8", title: "Maquiagem", category: "Estética", description: "Descrição validada com o salão.", ctaLabel: "Solicitar horário", imageSrc: null, imageAlt: "Foto de maquiagem" },
  ],
};

export function validateSalonConfig(config: SalonConfig): string[] {
  const errors: string[] = [];
  if (!config.name.trim() || config.name === "Nome do salão") errors.push("Informe o nome do salão.");
  if (!/^\d{10,15}$/.test(config.whatsappNumber)) errors.push("Informe o WhatsApp com código do país e apenas dígitos.");
  if (config.services.length !== 8) errors.push("A oferta padrão exige exatamente oito cards de serviços.");
  const ids = config.services.map((service) => service.id);
  if (new Set(ids).size !== ids.length) errors.push("Os IDs dos serviços devem ser únicos.");
  for (const [index, service] of config.services.entries()) {
    if (!service.title.trim()) errors.push(`Informe o título do serviço ${index + 1}.`);
    if (!service.imageAlt.trim()) errors.push(`Informe o texto alternativo da imagem ${index + 1}.`);
    if (!service.imageSrc?.trim()) errors.push(`Adicione a imagem aprovada do card ${index + 1}.`);
  }
  return errors;
}
