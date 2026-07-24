import React from 'react';
import { MatrixBackground } from './components/MatrixBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
export function App() {
  return (
    <div className="min-h-screen bg-background text-gray-300 font-sans selection:bg-neon-blue selection:text-background relative">
      {/* Global Overlays */}
      <MatrixBackground />
      <div className="fixed inset-0 pointer-events-none z-50 crt-overlay" />
      <CustomCursor />
      <ScrollProgress />

      {/* Main Content */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>);

}