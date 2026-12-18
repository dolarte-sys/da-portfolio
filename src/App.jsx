import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Projects from './components/Projects.jsx';
import Anatomy from './components/Anatomy.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import { setupAnimations } from './animations.js';

gsap.registerPlugin(useGSAP);

export default function App() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = setupAnimations();
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root}>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Anatomy />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
