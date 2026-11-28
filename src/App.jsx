// Componente raíz: muestra Navbar + la vista activa + Footer.
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Technologies from './pages/Technologies.jsx';
import ChatContact from './pages/ChatContact.jsx';
import ValueProposal from './pages/ValueProposal.jsx';
import { useApp } from './context/AppContext.jsx';

const pages = {
  inicio: Home,
  servicios: Projects,
  tecnologias: Technologies,
  chat: ChatContact,
  propuesta: ValueProposal,
};

export default function App() {
  const { view } = useApp();
  const Page = pages[view] ?? Home; // renderizado dinámico de la vista
  return (
    <>
      <Navbar />
      <main key={view} className="page-enter">
        <Page />
      </main>
      <Footer />
    </>
  );
}
