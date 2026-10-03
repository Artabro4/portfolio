/**
 * Datos personales y enlaces. Cambia aquí los TODO.
 */

export const site = {
  name: 'Antón Doporto',
  nickname: 'Artabro',
  // TODO: cambia por tu dominio final (o define NEXT_PUBLIC_SITE_URL en Vercel).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://antondoporto.vercel.app',
  email: 'antondoporto@gmail.com',
  location: 'A Coruña, Galicia',
  coords: '43.36°N 8.41°W',
  university: 'Universidade de Vigo',
  links: {
    github: 'https://github.com/Artabro4',
    // TODO: pon tu URL real de LinkedIn.
    linkedin: 'https://www.linkedin.com/in/antondoporto',
    // TODO: pon tu URL real de Substack.
    substack: 'https://antondoporto.substack.com'
  }
} as const;

export type StackGroupKey = 'frontend' | 'backend' | 'ai' | 'automation' | 'hardware';

export const stack: Record<StackGroupKey, string[]> = {
  frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'HTML/CSS', 'Three.js'],
  backend: ['Supabase', 'PostgreSQL', 'pgvector', 'FastAPI', 'Python', 'Java', 'SQL'],
  ai: ['RAG', 'Embeddings', 'Gemini API', 'Claude API', 'Whisper', 'Prompt design'],
  automation: ['n8n', 'Twilio', 'WhatsApp Business API', 'Webhooks', 'Vercel'],
  hardware: ['ESP8266', 'ESP32', 'C++/Arduino', 'MQTT', 'Sensors & relays']
};
