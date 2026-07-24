import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import { TerminalOverlay } from './TerminalOverlay';
export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Home',
    href: '#home'
  },
  {
    name: 'About',
    href: '#about'
  },
  {
    name: 'Skills',
    href: '#skills'
  },
  {
    name: 'Projects',
    href: '#projects'
  },
  {
    name: 'FAQ',
    href: '#faq'
  },
  {
    name: 'Contact',
    href: '#contact'
  }];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b border-neon-blue/20 py-4' : 'bg-transparent py-6'}`}>
        
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a
            href="#home"
            className="text-2xl font-display font-bold text-white glitch-effect group"
            data-text="IREMA">
            
            <span className="group-hover:text-neon-blue transition-colors duration-300">
              IREMA
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-mono text-gray-400 hover:text-neon-blue transition-colors duration-300 relative group">
              
                <span className="opacity-0 group-hover:opacity-100 text-neon-blue mr-1 transition-opacity duration-300">
                  &gt;
                </span>
                {link.name}
              </a>
            )}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsTerminalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-neon-blue/10 border border-neon-blue/50 rounded text-neon-blue font-mono text-sm hover:bg-neon-blue hover:text-background transition-all duration-300 box-glow-blue">
              
              <Terminal size={16} />
              <span className="hidden sm:inline">Access Terminal</span>
            </button>
          </div>
        </div>
      </nav>

      <TerminalOverlay
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)} />
      
    </>);

};