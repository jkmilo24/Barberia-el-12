// VISTA 3: Stack tecnológico, herramientas de IA y línea de tiempo.
import TechnologyCard from '../components/TechnologyCard.jsx';
import Timeline from '../components/Timeline.jsx';
import { technologies, aiTools } from '../data/technologies.js';
import { experiences } from '../data/experiences.js';

export default function Technologies() {
  return (
    <section className="page-section">
      <div className="title"><h2>Stack tecnológico y experiencia</h2><p>Las herramientas con las que se construyó este sistema</p></div>

      <h3 className="subtitle">Stack tecnológico</h3>
      <div className="cards">{technologies.map((t) => <TechnologyCard key={t.id} item={t} />)}</div>

      <h3 className="subtitle">Herramientas de inteligencia artificial</h3>
      <div className="cards two">{aiTools.map((t) => <TechnologyCard key={t.id} item={t} />)}</div>

      <h3 className="subtitle">Línea de tiempo de experiencias</h3>
      <p className="note">Información de ejemplo, editable en <code>src/data/experiences.js</code>.</p>
      <Timeline items={experiences} />
    </section>
  );
}
