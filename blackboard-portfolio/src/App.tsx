import { ChalkFilter } from './components/ChalkFilter';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { System } from './sections/System';
import { Work } from './sections/Work';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Build } from './sections/Build';
import { Hack } from './sections/Hack';
import { Contact } from './sections/Contact';

export default function App() {
  return (
    <div className="board">
      <ChalkFilter />
      <Header />
      <main>
        <Hero />
        <System />
        <Work />
        <Skills />
        <Experience />
        <Build />
        <Hack />
        <Contact />
      </main>
      {/* The wooden ledge the chalk sticks rest on. */}
      <div className="ledge" aria-hidden="true" />
    </div>
  );
}
