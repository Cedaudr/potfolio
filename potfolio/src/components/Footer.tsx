import React from 'react';
import { ArrowUp } from 'lucide-react';
export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return (
    <footer className="py-8 border-t border-white/10 relative z-10 bg-background">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-gray-500 font-mono text-sm">
          &copy; {new Date().getFullYear()} Irema Cedrick. All rights reserved.
        </div>

        <div className="flex items-center gap-2 text-gray-400 font-mono text-sm">
          Made with <span className="text-neon-green">neon</span> &{' '}
          <span className="text-amber-700">coffee</span>
        </div>

        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-neon-blue hover:border-neon-blue/50 transition-all group"
          aria-label="Back to top">
          
          <ArrowUp
            size={20}
            className="group-hover:-translate-y-1 transition-transform" />
          
        </button>
      </div>
    </footer>);

};