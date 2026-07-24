import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight } from 'lucide-react';
export const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const fullText =
  'Building secure systems • Breaking limits • Turning caffeine into code';
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);
  const badges = ['React', 'Node.js', 'TypeScript', 'Python', 'Cybersecurity'];
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden">
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            x: -50
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: 0.8
          }}
          className="flex flex-col gap-6">
          
          <div className="inline-block px-3 py-1 bg-neon-blue/10 border border-neon-blue/30 rounded-full text-neon-blue font-mono text-sm w-max">
            System Status: Online
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hello, I'm <br />
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue glitch-effect"
              data-text="Irema Cedrick">
              
              Irema Cedrick
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl text-gray-400 font-mono">
           Developer | 3 Years Crafting Digital Realities
          </h2>

          <div className="h-8 font-mono text-neon-blue flex items-center">
            <span>&gt;</span>
            <span className="ml-2">{text}</span>
            <motion.span
              animate={{
                opacity: [1, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: 0.8
              }}
              className="inline-block w-2 h-5 bg-neon-blue ml-1" />
            
          </div>

          <div className="flex flex-wrap gap-4 mt-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-neon-blue text-background font-bold font-mono rounded hover:bg-white transition-colors duration-300 flex items-center gap-2 group">
              
              View Projects
              <ChevronRight
                size={18}
                className="group-hover:translate-x-1 transition-transform" />
              
            </a>
            <a
              href="#"
              className="px-6 py-3 bg-transparent border border-neon-blue text-neon-blue font-bold font-mono rounded hover:bg-neon-blue/10 transition-colors duration-300 flex items-center gap-2">
              
              <Download size={18} />
              Download Resume
            </a>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            {badges.map((badge, index) =>
            <motion.div
              key={badge}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.5 + index * 0.1
              }}
              className="px-3 py-1 bg-white/5 border border-white/10 rounded text-xs font-mono text-gray-400 hover:text-neon-purple hover:border-neon-purple/50 transition-colors cursor-default">
              
                {badge}
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.8,
            delay: 0.2
          }}
          className="relative mx-auto w-full max-w-md aspect-[3/4] group">
          
          <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 rounded-lg transform rotate-3 group-hover:rotate-6 transition-transform duration-500 box-glow-blue" />
          <div className="absolute inset-0 bg-background border border-white/10 rounded-lg overflow-hidden z-10">
            <img
              src="https://picsum.photos/id/64/600/800"
              alt="Irema Cedrick"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

            {/* Scanner line effect on hover */}
            <div className="absolute top-0 left-0 w-full h-1 bg-neon-blue/50 shadow-[0_0_10px_#00bfff] hidden group-hover:block animate-scanline" />
          </div>
        </motion.div>
      </div>
    </section>);

};