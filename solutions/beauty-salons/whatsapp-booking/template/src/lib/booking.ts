export type BookingRequest = {
  salonName: string;
  serviceName: string;
  professionalName?: string;
  preferredDate?: string;
  preferredPeriod?: string;
  note?: string;
};

export function buildWhatsAppBookingMessage(request: BookingRequest): string {
  const lines = [
    `Olá! Gostaria de solicitar um horário no ${request.salonName}.`,
    "",
    `• Serviço: ${request.serviceName}`,
    ...(request.professionalName ? [`• Profissional: ${request.professionalName}`] : []),
    `• Data preferida: ${request.preferredDate || "A combinar"}`,
    `• Período preferido: ${request.preferredPeriod || "A combinar"}`,
    ...(request.note?.trim() ? [`• Observação: ${request.note.trim()}`] : []),
    "",
    "Aguardo a confirmação da disponibilidade.",
  ];
  return lines.join("\n");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const normalizedPhone = phone.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(normalizedPhone)) {
    throw new Error("Número de WhatsApp inválido. Use código do país e apenas dígitos.");
  }
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
