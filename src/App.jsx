import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { RoleMarquee } from './components/sections/RoleMarquee';
import { About } from './components/sections/About';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Services } from './components/sections/Services';
import { Contact } from './components/sections/Contact';
import { Loader } from './components/ui/Loader';
import { PortfolioChat } from './components/ui/PortfolioChat';
import { useParallax } from './hooks/useParallax';

function App() {
  const parallaxRef = useParallax();

  return (
    <>
      <Loader />
      <Navbar />
      <PortfolioChat />
      <main id="main-content" ref={parallaxRef}>
        <Hero />
        <RoleMarquee />
        <About />

        <Skills />
        
        <Projects />
        
        <Education />

        <Services />
        
        <Contact />
      </main>
    </>
  );
}

export default App;
