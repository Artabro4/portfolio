/**
 * Todos los proyectos del portfolio viven aquí.
 *
 * - Para cambiar una imagen: sube tu captura a /public/projects/ y cambia `image`.
 *   Recomendado: .webp o .jpg, 1200×900 px (proporción 4:3), < 200 KB.
 * - `draft: true` marca los proyectos FICTICIOS. Bórralos o sustitúyelos antes de publicar.
 * - Los textos van en inglés (en) y español (es).
 */

export type Locale = 'en' | 'es';
export type Localized = Record<Locale, string>;

export type ProjectLink = {
  kind: 'demo' | 'code' | 'site';
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  /** Opcional: estado visible junto al año (p. ej. "In progress"). */
  status?: Localized;
  image: string;
  problem: Localized;
  solution: Localized;
  result: Localized;
  stack: string[];
  links: ProjectLink[];
  /** true = proyecto ficticio de relleno. */
  draft?: boolean;
};

const allProjects: Project[] = [
  {
    slug: 'rag-study-assistant',
    name: 'RAG Study Assistant',
    year: '2026',
    image: '/projects/rag-study-assistant.svg',
    problem: {
      en: 'Studying from long PDF notes means searching by hand and trusting AI answers that never say where they came from.',
      es: 'Estudiar con apuntes largos en PDF obliga a buscar a mano y a fiarse de respuestas de IA que no dicen de dónde salen.'
    },
    solution: {
      en: 'Upload your PDFs and ask questions. Chunks are embedded with gemini-embedding-001 into Supabase pgvector; gemini-2.5-flash answers citing the source passage and its similarity score, and generates quizzes from the material. Library-card / perforated-ticket interface.',
      es: 'Subes tus PDFs y preguntas. Los fragmentos se vectorizan con gemini-embedding-001 en Supabase pgvector; gemini-2.5-flash responde citando el fragmento fuente y su % de similitud, y genera quizzes del temario. Interfaz de ficha de biblioteca / ticket perforado.'
    },
    result: {
      en: 'Live and running at €0/month on free tiers. Every answer shows its source and similarity %.',
      es: 'En producción con coste de 0 €/mes en planes gratuitos. Cada respuesta muestra su fuente y su % de similitud.'
    },
    stack: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Supabase', 'pgvector', 'Gemini API'],
    links: [
      { kind: 'demo', href: 'https://rag-study-assistant-eight.vercel.app' },
      { kind: 'code', href: 'https://github.com/Artabro4/rag-study-assistant' }
    ]
  },
  {
    slug: 'castro-de-untia',
    name: 'Castro de Untia',
    year: '2026',
    image: '/projects/castro-de-untia.svg',
    problem: {
      en: 'A rural tourist accommodation in Betanzos with weak search visibility and few Google reviews.',
      es: 'Un alojamiento turístico rural en Betanzos con poca visibilidad en buscadores y pocas reseñas en Google.'
    },
    solution: {
      en: 'Full web audit, SEO with Schema.org structured data, an SVG logo with Celtic/Galician character and a QR-code system that sends guests straight to the Google review form.',
      es: 'Auditoría web completa, SEO con datos estructurados Schema.org, logo en SVG con estética celta/gallega y un sistema de códigos QR que lleva al huésped directo al formulario de reseñas de Google.'
    },
    // TODO: añade una métrica real (reseñas antes/después, posición en Google, clics en Search Console).
    result: {
      en: 'Structured data live on the site; QR review flow in use with guests.',
      es: 'Datos estructurados en producción; flujo de reseñas por QR en uso con los huéspedes.'
    },
    stack: ['HTML/CSS', 'Schema.org', 'SEO', 'SVG', 'QR'],
    links: [{ kind: 'site', href: 'https://alojamientocastrodeuntia.com' }]
  },
  {
    slug: 'whatsapp-autoescuelas',
    name: 'WhatsApp Assistant for Driving Schools',
    year: '2026',
    image: '/projects/whatsapp-autoescuelas.svg',
    problem: {
      en: 'Galician driving-school front desks spend hours answering WhatsApp and juggling lesson bookings by hand.',
      es: 'Las secretarías de autoescuelas gallegas pierden horas respondiendo WhatsApp y cuadrando clases a mano.'
    },
    solution: {
      en: 'B2B automation: a WhatsApp bot that manages students and appointments, a front-desk panel and an instructor calendar. n8n orchestrates Twilio + WhatsApp Business API, Claude API and Supabase.',
      es: 'Automatización B2B: bot de WhatsApp que gestiona alumnos y citas, panel de secretaría y calendario de profesores. n8n orquesta Twilio + WhatsApp Business API, Claude API y Supabase.'
    },
    // TODO: sustituye por una métrica real (mensajes/semana gestionados, horas ahorradas).
    result: {
      en: 'Students book and ask questions 24/7 without front-desk intervention.',
      es: 'Los alumnos reservan y resuelven dudas 24/7 sin intervención de secretaría.'
    },
    stack: ['n8n', 'Supabase', 'Twilio', 'WhatsApp Business API', 'Claude API'],
    links: []
  },
  {
    slug: 'riego-iot',
    name: 'IoT Auto-Irrigation',
    year: '2026',
    status: { en: 'In progress', es: 'En desarrollo' },
    image: '/projects/riego-iot.svg',
    problem: {
      en: 'Fixed watering schedules waste water on wet days and miss dry ones.',
      es: 'Regar con horario fijo desperdicia agua los días húmedos y se queda corto los secos.'
    },
    solution: {
      en: 'A NodeMCU ESP8266 reads a soil-moisture sensor and drives a 12 V solenoid valve through a relay. A TFT screen shows moisture and valve state.',
      es: 'Un NodeMCU ESP8266 lee un sensor de humedad del suelo y acciona una válvula solenoide de 12 V mediante un relé. Una pantalla TFT muestra humedad y estado de la válvula.'
    },
    result: {
      en: 'Prototype in progress: waters only below the moisture threshold.',
      es: 'Prototipo en desarrollo: riega solo por debajo del umbral de humedad.'
    },
    stack: ['ESP8266', 'C++/Arduino', 'Soil sensor', 'Relay', '12V solenoid', 'TFT'],
    links: []
  },
  {
    slug: 'galego-voice',
    name: 'Galego Voice',
    year: '2026',
    draft: true,
    image: '/projects/galego-voice.svg',
    problem: {
      en: 'Town-hall procedures are hard to navigate by phone, and voice assistants do not speak Galician.',
      es: 'Los trámites del concello son difíciles por teléfono y los asistentes de voz no hablan gallego.'
    },
    solution: {
      en: 'Voice assistant in Galician: Whisper transcribes, an LLM answers from the procedure catalogue and speech synthesis replies. Served with FastAPI.',
      es: 'Asistente de voz en gallego: Whisper transcribe, un LLM responde a partir del catálogo de trámites y la síntesis de voz contesta. Servido con FastAPI.'
    },
    result: {
      en: 'End-to-end voice loop in Galician.',
      es: 'Ciclo de voz completo en gallego.'
    },
    stack: ['Python', 'Whisper', 'Gemini API', 'FastAPI'],
    links: []
  },
  {
    slug: 'lonxa-dashboard',
    name: 'Lonxa Dashboard',
    year: '2025',
    draft: true,
    image: '/projects/lonxa-dashboard.svg',
    problem: {
      en: 'Galician fish-market prices are scattered across sites and hard to track day to day.',
      es: 'Los precios de las lonjas gallegas están dispersos y cuesta seguirlos día a día.'
    },
    solution: {
      en: 'Daily collection with n8n into Supabase, charts with Recharts and email alerts on price thresholds.',
      es: 'Recogida diaria con n8n hacia Supabase, gráficas con Recharts y alertas por email al cruzar umbrales de precio.'
    },
    result: {
      en: 'One dashboard for every market, updated daily.',
      es: 'Un panel para todas las lonjas, actualizado a diario.'
    },
    stack: ['Next.js', 'Supabase', 'n8n', 'Recharts'],
    links: []
  },
  {
    slug: 'smart-lock-castro',
    name: 'Smart Lock Castro',
    year: '2026',
    draft: true,
    image: '/projects/smart-lock-castro.svg',
    problem: {
      en: 'Late check-ins at the accommodation depend on someone handing over keys.',
      es: 'Las llegadas tardías al alojamiento dependen de que alguien entregue las llaves.'
    },
    solution: {
      en: 'ESP32 + electric strike with temporary codes sent automatically to the guest after booking, via MQTT and n8n.',
      es: 'ESP32 + cerradero eléctrico con códigos temporales enviados automáticamente al huésped tras la reserva, vía MQTT y n8n.'
    },
    result: {
      en: 'Self check-in with codes that expire at check-out.',
      es: 'Check-in autónomo con códigos que caducan en el check-out.'
    },
    stack: ['ESP32', 'MQTT', 'n8n'],
    links: []
  },
  {
    slug: 'nasa-space-apps',
    name: 'NASA Space Apps Challenge',
    year: '2026',
    draft: true,
    image: '/projects/nasa-space-apps.svg',
    problem: {
      en: 'Satellite data about the Galician coast is public but hard to read for non-experts.',
      es: 'Los datos satelitales de la costa gallega son públicos pero difíciles de leer para no expertos.'
    },
    solution: {
      en: 'In-person hackathon project: interactive 3D visualisation of satellite data over the Galician coast.',
      es: 'Proyecto de hackathon presencial: visualización 3D interactiva de datos satelitales sobre la costa gallega.'
    },
    result: {
      en: 'Working prototype built in 48 hours.',
      es: 'Prototipo funcional construido en 48 horas.'
    },
    stack: ['React', 'Three.js', 'NASA API'],
    links: []
  }
];

/** Solo se muestran en la web los proyectos reales (sin `draft: true`). */
export const projects: Project[] = allProjects.filter(p => !p.draft);
