// Configuración de Vite.
// Incluye un PROXY SEGURO SOLO PARA DESARROLLO: el navegador llama a /api/chat y este
// archivo (que corre en tu computador, no en el navegador) agrega la clave secreta.
// Así la clave NUNCA queda en el código del frontend.
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Mensajes genéricos: NUNCA se reenvía al navegador el texto de error del proveedor
// (puede contener fragmentos de la clave u otra información sensible).
function friendlyError(status) {
  if (status === 401 || status === 403) return 'El servicio de IA rechazó la autenticación. Revisa la clave API configurada en el servidor.';
  if (status === 429) return 'Se alcanzó el límite de solicitudes o de cuota del servicio de IA. Intenta de nuevo en unos minutos.';
  if (status === 400 || status === 404) return 'El servicio de IA no pudo procesar la solicitud (revisa el modelo configurado).';
  if (status >= 500) return 'El servicio de IA no está disponible en este momento. Intenta más tarde.';
  return `Error ${status} del servicio de IA`;
}

// Valida el formato de los mensajes recibidos desde el navegador.
function validMessages(messages) {
  return (
    Array.isArray(messages) &&
    messages.length > 0 &&
    messages.length <= 20 &&
    messages.every(
      (m) =>
        m && ['system', 'user', 'assistant'].includes(m.role) &&
        typeof m.content === 'string' && m.content.length > 0 && m.content.length <= 4000
    )
  );
}

function aiProxyDev(env) {
  return {
    name: 'ai-proxy-dev',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        const fail = (status, error) => {
          res.statusCode = status;
          res.end(JSON.stringify({ error }));
        };
        if (req.method !== 'POST') return fail(405, 'Método no permitido');
        const apiKey = (env.OPENAI_API_KEY || '').trim();
        if (!apiKey || apiKey === 'pega_aqui_tu_clave') {
          return fail(500, 'Falta configurar OPENAI_API_KEY en .env.local (y reiniciar npm run dev)');
        }
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 30000); // timeout de 30 s
        try {
          let body = '';
          for await (const chunk of req) body += chunk;
          let parsed;
          try { parsed = JSON.parse(body || '{}'); } catch { return fail(400, 'Solicitud inválida'); }
          const { messages, max_tokens } = parsed;
          if (!validMessages(messages)) return fail(400, 'Formato de mensajes inválido');
          const base = env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
          const r = await fetch(`${base}/chat/completions`, {
            method: 'POST',
            signal: controller.signal,
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: env.OPENAI_MODEL || 'gpt-4o-mini',
              messages,
              max_tokens: Math.min(Number(max_tokens) || 250, 400),
              temperature: 0.5,
            }),
          });
          if (!r.ok) {
            console.error(`[ai-proxy] El proveedor respondió con estado ${r.status}`);
            return fail(r.status, friendlyError(r.status));
          }
          res.statusCode = 200;
          res.end(await r.text());
        } catch (e) {
          if (e?.name === 'AbortError') return fail(504, 'El servicio de IA tardó demasiado en responder');
          fail(502, 'No se pudo contactar al proveedor de IA');
        } finally {
          clearTimeout(timer);
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ''); // lee .env, .env.local (todas las variables)
  return { plugins: [react(), aiProxyDev(env)] };
});
