// VISTA 4: Chat con IA + formulario de contacto.
import Chat from '../components/Chat.jsx';
import ContactForm from '../components/ContactForm.jsx';

export default function ChatContact() {
  return (
    <section className="page-section">
      <div className="title"><h2>Conversa con nosotros</h2><p>Pregunta al asistente virtual o déjanos tus datos</p></div>
      <div className="two-columns">
        <Chat />
        <ContactForm />
      </div>
    </section>
  );
}
