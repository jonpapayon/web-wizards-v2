import { whatsappMessage } from "@/content/home";

// Número con lada, sin +, espacios ni guiones: "52" + 10 dígitos
export const WHATSAPP_NUMBER = "523511778020";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  whatsappMessage
)}`;
