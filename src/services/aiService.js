// SERVICIO DE IA: conexión por API con un modelo compatible con OpenAI.
//
// SEGURIDAD: aquí NO hay claves. El navegador llama a un proxy (VITE_AI_PROXY_URL, por ejemplo /api/chat)
// y el proxy (vite.config.js en desarrollo o api/chat.js en producción) agrega la clave secreta.
// Si no hay proxy configurado, se usa el MODO DEMOSTRACIÓN (respuestas simuladas con una Promesa).
import { services } from '../data/services.js';
import { barbershop } from '../data/barbershop.js';

const PROXY_URL = import.meta.env.VITE_AI_PROXY_URL; // ruta del proxy (no es un secreto)

// ---------- OPTIMIZACIÓN DE TOKENS ----------
const MAX_HISTORY = 6;        // solo se envían los últimos 6 mensajes
const MAX_CHARS_PER_MSG = 400; // cada mensaje se recorta para no gastar tokens de más
const MAX_REPLY_TOKENS = 250;  // límite de la respuesta del modelo

// Catálogo comprimido en una línea por servicio: "Nombre $precio duración"
const catalogo = services
  .map((s) => `${s.nombre} $${s.precio / 1000}k ${s.duracion}`)
  .join('; ');

// ---------- PROMPT ENGINEERING ----------
// Prompt de sistema corto: rol + alcance + reglas de estilo + datos esenciales.
export const SYSTEM_PROMPT =
  `Eres el asistente virtual oficial de ${barbershop.nombre} (${barbershop.direccion}, tel ${barbershop.telefono}). ` +
  `Tu trato es profesional, amable y cercano. Solo respondes sobre: servicios, precios (COP), duración, recomendaciones de corte según el tipo de rostro, cuidado de barba y cabello, contacto y ubicación. ` +
  `Si preguntan otra cosa, indica amablemente que solo puedes ayudar con la barbería. ` +
  `Responde siempre en español, natural y breve (máx. 3 frases), y usa el contexto de la conversación para no pedir que repitan lo ya dicho. ` +
  `No inventes datos (horarios, promociones, precios o servicios que no estén aquí); si no sabes algo, sugiere llamar al teléfono. ` +
  `Servicios: ${catalogo}.`;

// Construye el arreglo de mensajes: system + historial limitado (slice) y recortado (map).
export function buildMessages(history) {
  const recent = history
    .filter((m) => !m.error && !m.welcome)                       // filter: quita errores y bienvenida
    .slice(-MAX_HISTORY)                                          // slice: solo los últimos mensajes
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS_PER_MSG) })); // map: recorta
  return [{ role: 'system', content: SYSTEM_PROMPT }, ...recent];
}

export const isDemoMode = !PROXY_URL;

// ---------- MODO DEMOSTRACIÓN (simulado, NO es IA real) ----------
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const money = (n) => `$${n.toLocaleString('es-CO')}`;

function demoReply(text) {
  const t = text.toLowerCase();
  const found = services.find((s) => t.includes(s.nombre.toLowerCase())); // find: busca el servicio nombrado
  if (found) return `${found.nombre}: ${found.descripcion} Cuesta ${money(found.precio)} y dura aprox. ${found.duracion}.`;
  if (/precio|cuesta|cuánto|cuanto|valor|tarifa/.test(t)) {
    const lista = services.slice(0, 5).map((s) => `${s.nombre} ${money(s.precio)}`).join(', ');
    return `Algunos precios: ${lista}. Mira todos en la vista Servicios.`;
  }
  if (/dura|tiempo|demora|duración|duracion/.test(t)) return 'Un corte dura entre 30 y 50 minutos; la barba premium unos 45 y la experiencia premium hasta 2 horas.';
  if (/barba/.test(t)) return 'Para cuidar la barba: lávala con shampoo suave, aplica aceite o bálsamo a diario y perfílala cada 2 semanas. Tenemos Diseño de barba y Barba premium.';
  if (/recomiend|estilo|rostro|cara|qué me|que me/.test(t)) return 'Rostro redondo: degradado alto con volumen arriba. Rostro alargado: degradado bajo. Rostro cuadrado: casi cualquier estilo. ¡Un barbero te asesora en persona!';
  if (/cabello|pelo|caspa|shampoo/.test(t)) return 'Lava tu cabello 2–3 veces por semana, hidrátalo y no uses agua muy caliente. Si quieres, agenda un Tratamiento capilar.';
  if (/dónde|donde|direcci|ubica|teléfono|telefono|contacto|horario/.test(t)) return `Estamos en ${barbershop.direccion}. Teléfono: ${barbershop.telefono}.`;
  if (/hola|buenas|hey/.test(t)) return '¡Hola! Pregúntame por servicios, precios, duración o recomendaciones de estilo.';
  return 'Puedo ayudarte con servicios, precios, duración, estilos y cuidado de barba o cabello de Barbería El 12.';
}

async function demoRequest(history) {
  await wait(900); // simula la latencia de una API
  const last = history[history.length - 1]?.content ?? '';
  return `${demoReply(last)}`;
}

// ---------- LLAMADA REAL (async/await + fetch, que devuelve una Promesa) ----------
async function realRequest(history) {
  let response;
  try {
    response = await fetch(PROXY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: buildMessages(history), max_tokens: MAX_REPLY_TOKENS }),
    });
  } catch {
    // fetch solo falla (TypeError) cuando no hay red o el servidor no responde.
    throw new Error('No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    // El proxy ya devuelve mensajes seguros (sin datos sensibles) en data.error.
    const msg = typeof data?.error === 'string' ? data.error : data?.error?.message;
    throw new Error(msg || `Error ${response.status} del servicio de IA`);
  }
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) throw new Error('La IA devolvió una respuesta vacía. Intenta reformular tu pregunta.');
  return content.trim();
}

// Función pública: devuelve una Promesa con el texto de respuesta.
export function sendToAI(history) {
  return isDemoMode ? demoRequest(history) : realRequest(history);
}
