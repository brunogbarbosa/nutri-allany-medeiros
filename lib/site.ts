export const site = {
  name: "Allany Medeiros",
  profession: "Nutricionista",
  title: "Allany Medeiros | Nutricionista em João Pessoa e on-line",
  // TODO: WhatsApp ainda não confirmado. O link público da bio do Instagram
  // (@nutriallanymedeiros) é o Linktree "Agendamentos e informações"
  // (https://linktr.ee/NutriAllanyMedeiros); enquanto o número não for
  // confirmado, os CTAs apontam para esse link real da bio.
  phone: "",
  displayPhone: "",
  contactUrl: "https://linktr.ee/NutriAllanyMedeiros",
  instagram: "https://www.instagram.com/nutriallanymedeiros/",
  instagramHandle: "@nutriallanymedeiros",
  description:
    "Allany Medeiros (CRN 31078), nutricionista em João Pessoa/PB, com atendimento presencial e on-line. Emagrecimento com estratégia e dieta adaptada à sua realidade e rotina. Agendamento pelo link da bio.",
};

export function whatsappLink(
  message = "Olá, Allany! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
