// CONTEXTO DEL CHAT (useContext): guarda mensajes, estado de carga y errores.
// Está en un contexto para que el historial se conserve al navegar entre vistas.
// localStorage se usa ÚNICAMENTE para conservar el historial tras recargar la página.
import { createContext, useContext, useEffect, useState } from 'react';
import { sendToAI } from '../services/aiService.js';

const ChatContext = createContext(null);
const STORAGE_KEY = 'barberia-el-12-chat';

const WELCOME = {
  id: 'welcome',
  role: 'assistant',
  welcome: true,
  content: '¡Hola! Soy el asistente virtual de Barbería El 12. Pregúntame por servicios, precios, duración, estilos o cuidado de barba y cabello.',
};

const loadHistory = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) && saved.length ? saved : [WELCOME];
  } catch {
    return [WELCOME];
  }
};

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState(loadHistory);
  const [loading, setLoading] = useState(false);

  // useEffect: cada vez que cambian los mensajes se guarda el historial.
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); } catch { /* sin almacenamiento */ }
  }, [messages]);

  const addMessage = (msg) => setMessages((prev) => [...prev, { id: crypto.randomUUID(), ...msg }]);

  // Envía un mensaje: async/await + try/catch/finally para manejar la Promesa de la API.
  const sendMessage = async (text) => {
    const content = text.trim();
    if (!content || loading) return;
    const userMsg = { id: crypto.randomUUID(), role: 'user', content };
    const history = [...messages, userMsg];
    setMessages(history);
    setLoading(true);
    try {
      const reply = await sendToAI(history);
      addMessage({ role: 'assistant', content: reply });
    } catch (err) {
      addMessage({ role: 'assistant', error: true, content: `No se pudo conectar con el asistente: ${err.message}` });
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => setMessages([WELCOME]);

  return (
    <ChatContext.Provider value={{ messages, loading, sendMessage, clearChat }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => useContext(ChatContext);
