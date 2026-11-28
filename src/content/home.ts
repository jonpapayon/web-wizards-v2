/**
 * Copy del home. Un solo lugar para todo el texto.
 * Tono: directo, cercano, le hablamos al dueño (tú). Sin precios.
 * Evitar: bot, chatbot, IA, automatiza, embudo, leads, conversión, no-show, follow-up, 24/7.
 */

export const meta = {
  title: "Web Wizards · Secretaria virtual en WhatsApp para consultorios, spas y clínicas",
  description:
    "Contesta los mensajes que tu recepción no alcanza, agenda la cita sola en tu Google Calendar y manda confirmación y recordatorio. Escríbenos por WhatsApp.",
};

export const whatsappMessage = "Hola, me interesa la secretaria virtual para mi negocio.";

export const nav = {
  links: [
    { href: "#como-funciona", label: "Cómo funciona" },
    { href: "#que-hace", label: "Qué hace" },
    { href: "#para-quien", label: "Para quién" },
  ],
  cta: "Escríbenos",
};

export const hero = {
  label: "Secretaria virtual en WhatsApp · Consultorios, spas y clínicas",
  // Cada elemento es una línea del titular
  title: ["Te escribió.", "No contestaste.", "Agendó con el de al lado."],
  lead:
    "Una secretaria virtual que contesta tu WhatsApp cuando tu recepción no alcanza: fuera de horario, cuando estás con un paciente o cuando te preguntan lo mismo por décima vez. Y deja la cita agendada en tu Google Calendar.",
  cta: "Escríbenos por WhatsApp",
  secondary: "Ver cómo funciona",
  facts: ["Contesta al momento", "Agenda en Google Calendar", "Te pasa con una persona en un paso"],
  // Cabecera tipo periódico sobre el titular
  masthead: ["Edición consultorios, spas y clínicas", "México"],
  // Pila de notificaciones del hero: lo que pasa cuando nadie contesta
  notifications: [
    { time: "21:40", text: "Hola, ¿tienen lugar mañana?", unread: true },
    { time: "21:52", text: "¿Siguen atendiendo?", unread: true },
    { time: "09:03", text: "Ya agendé en otro lado, gracias.", unread: false },
  ],
  notificationsLabel: "Mensajes sin contestar de un cliente",
};

export const problema = {
  label: "El problema",
  title: "Así se te escapan los clientes.",
  scenarios: [
    {
      time: "21:40",
      tag: "Fuera de horario",
      text: "Pregunta si tienes lugar mañana. Nadie contesta hasta las 9. A las 9 ya agendó en otro lado.",
    },
    {
      time: "11:15",
      tag: "Estás con un paciente",
      text: "Entran tres mensajes mientras atiendes. Cuando por fin los ves, uno ya no responde.",
    },
    {
      time: "17:30",
      tag: "La misma pregunta",
      text: "¿Cuánto cuesta? ¿Dónde están? ¿Aceptan tarjeta? Por décima vez en el día, entre una cita y otra.",
    },
    {
      time: "10:00",
      tag: "No llegó a su cita",
      text: "Tenía cita y no llegó. Nadie le escribió para reagendar, y no volvió.",
    },
  ],
  closing: "Ninguno se quejó. Simplemente se fue.",
};

export const comoFunciona = {
  label: "Cómo funciona",
  title: "Del mensaje a la cita, sin que tengas que contestar.",
  steps: [
    {
      tag: "Entrada",
      title: "Te escriben por WhatsApp",
      text: "Al mismo número de siempre, a la hora que sea.",
      chip: { meta: "WhatsApp · 21:40", text: "¿Tienen lugar mañana?" },
    },
    {
      tag: "Proceso",
      title: "Tu secretaria virtual contesta",
      text: "Con tus horarios, tus servicios y tu forma de hablar. Si hace falta una persona, te lo pasa.",
      chip: { meta: "Secretaria virtual", text: "Mañana tengo 10:00 o 12:30." },
    },
    {
      tag: "Resultado",
      title: "La cita queda en tu Google Calendar",
      text: "El cliente recibe su confirmación y, antes de la cita, un recordatorio.",
      chip: { meta: "Google Calendar", text: "Mié 10:00 · Confirmada" },
    },
  ],
};

export const queHace = {
  label: "Qué hace",
  title: "Lo que hace tu secretaria virtual.",
  intro:
    "Cubre lo que tu recepción no alcanza, y suena como tú: tus precios, tus horarios, tu manera de tratar a la gente.",
  items: [
    {
      title: "Contesta cada mensaje",
      text: "Ningún mensaje sin contestar, aunque sean las 11 de la noche o estés con un paciente.",
    },
    {
      title: "Agenda la cita sola",
      text: "Ofrece tus horarios libres y deja la cita en tu Google Calendar, sin que tú muevas nada.",
    },
    {
      title: "Confirma y recuerda",
      text: "Manda la confirmación al agendar y un recordatorio antes de la cita, para que menos gente se olvide.",
    },
    {
      title: "Reactiva a quien no llegó",
      text: "Si alguien faltó, le escribe para reagendar en lugar de dejarlo ir.",
    },
    {
      title: "Te pasa con una persona",
      text: "Cuando la conversación lo pide, la pasa a ti o a tu recepción en un paso, con todo lo que ya se habló.",
    },
  ],
};

export const demo = {
  label: "Ejemplo",
  title: "Así se ve una conversación.",
  contact: "Tu consultorio",
  time: "22:14",
  messages: [
    { from: "cliente", text: "Hola, ¿tienen lugar para limpieza facial esta semana?" },
    { from: "negocio", text: "¡Hola! Sí. Tengo jueves a las 11:00 o viernes a las 17:30. ¿Cuál te queda mejor?" },
    { from: "cliente", text: "El viernes" },
    { from: "negocio", text: "Listo, quedó tu cita el viernes a las 17:30. Te escribo un día antes para recordártela." },
    { from: "cliente", text: "¿Aceptan tarjeta?" },
    { from: "negocio", text: "Sí, tarjeta y transferencia. ¡Te esperamos el viernes!" },
  ] as { from: "cliente" | "negocio"; text: string }[],
  // Marcas dentro del chat: aviso antes de la primera respuesta y etiqueta tras la confirmación
  offHours: "Fuera de horario",
  offHoursBefore: 1,
  confirmed: "Cita confirmada",
  confirmedAfter: 3,
  // Lo que pasó detrás de la conversación
  notes: [
    { time: "22:14", text: "Mensaje fuera de horario, contestado" },
    { time: "22:16", text: "Cita creada en Google Calendar · Vie 17:30" },
    { time: "Jue 17:30", text: "Recordatorio programado" },
  ],
};

export const paraQuien = {
  label: "Para quién",
  title: "Para negocios que viven de sus citas.",
  segments: [
    {
      title: "Consultorios",
      examples: "Médicos, dentistas, psicólogos, nutriólogos",
      text: "Tu agenda se sigue llenando mientras atiendes, sin contestar entre paciente y paciente.",
    },
    {
      title: "Spas",
      examples: "Masajes, faciales, uñas, depilación",
      text: "Tus clientas escriben de noche. Ahora alguien les contesta de noche.",
    },
    {
      title: "Clínicas",
      examples: "Estética, fisioterapia, especialidades",
      text: "Las preguntas repetidas se resuelven solas y tu recepción se queda con lo que de verdad necesita a una persona.",
    },
  ],
  closing: "Si tu negocio agenda por WhatsApp, probablemente también es para ti.",
};

export const cierre = {
  label: "Siguiente paso",
  title: "El próximo cliente que te escriba,",
  highlight: "contestado.",
  lead: "Cuéntanos cómo agendas hoy y te mostramos cómo quedaría en tu negocio.",
  cta: "Escríbenos por WhatsApp",
};

export const footer = {
  tagline: "Secretaria virtual en WhatsApp para consultorios, spas y clínicas.",
  location: "México",
};
