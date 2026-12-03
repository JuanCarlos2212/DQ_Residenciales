const phone = "964 727 880";
const internationalPhone = `51${phone.replaceAll(" ", "")}`;
const override = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim().replace(/^\+/, "").replace(/[\s()-]/g, "");
const whatsappNumber = override && /^[1-9]\d{7,14}$/.test(override) ? override : internationalPhone;
const email = "donquisho_informes@gmail.com";

const inquiries = {
  general: "Hola, estoy interesado en conocer la disponibilidad de habitaciones o departamentos en Don Quisho Residencial.",
  rooms: "Hola, quisiera consultar por la disponibilidad de habitaciones en Don Quisho Residencial.",
  apartments: "Hola, quisiera consultar por la disponibilidad de departamentos en Don Quisho Residencial.",
  visit: "Hola, quisiera coordinar una visita para conocer los espacios disponibles en Don Quisho Residencial.",
};

export const contact = {
  phone,
  phoneHref: `tel:+${internationalPhone}`,
  email,
  emailHref: `mailto:${email}`,
  facebook: "https://www.facebook.com/profile.php?id=100082016834044",
  address: "Pje. San Antonio 241, Huancayo 12001, Perú.",
  visitHours: [
    { day: "Lunes a viernes", intervals: ["8:00 a. m. – 1:00 p. m.", "3:00 p. m. – 5:45 p. m."] },
    { day: "Sábados", intervals: ["8:00 a. m. – 1:00 p. m."] },
  ],
};

export function whatsappLink(inquiry: keyof typeof inquiries = "general") {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(inquiries[inquiry])}`;
}
