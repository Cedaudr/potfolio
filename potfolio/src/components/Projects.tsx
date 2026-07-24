import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Terminal } from 'lucide-react';
const projects = [
{
  id: 1,
  title: 'ShadowVault',
  description:
  'Encrypted file sharing platform with end-to-end encryption. Built with a focus on zero-knowledge architecture to ensure maximum data privacy.',
  longDescription:
  'ShadowVault is a highly secure file-sharing application that implements client-side AES-256 encryption before any data leaves the browser. The backend only stores encrypted blobs, ensuring that even in the event of a database breach, user files remain secure. Features include self-destructing links, password protection, and detailed access logs.',
  tech: ['React', 'Node.js', 'Crypto.js', 'MongoDB'],
  image:
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000',
  color: 'group-hover:border-neon-blue',
  glow: 'group-hover:shadow-[0_0_30px_rgba(0,191,255,0.2)]'
},
{
  id: 2,
  title: 'NeoTerminal',
  description:
  'Browser-based collaborative code editor with real-time execution and integrated terminal environment.',
  longDescription:
  'NeoTerminal brings the power of a local IDE to the browser. Multiple users can edit the same file simultaneously with cursor tracking. It includes a sandboxed execution environment for running Node.js and Python scripts safely, complete with a fully functional terminal emulator built on xterm.js.',
  tech: ['React', 'Socket.io', 'Monaco Editor', 'Docker'],
  image:
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000',
  color: 'group-hover:border-neon-blue',
  glow: 'group-hover:shadow-[0_0_30px_rgba(0,191,255,0.2)]'
},
{
  id: 3,
  title: 'CyberPulse',
  description:
  'Real-time network monitoring dashboard with AI-driven anomaly detection and 3D visualization.',
  longDescription:
  'CyberPulse visualizes network traffic in real-time using WebGL. It ingests packet data, analyzes it for common attack patterns (like DDoS or port scans) using a lightweight machine learning model, and alerts administrators instantly. The dashboard provides a cyberpunk-inspired 3D globe showing attack origins.',
  tech: ['Next.js', 'Three.js', 'Chart.js', 'Python'],
  image:
  'https://images.unsplash.com/photo-1551808525-51a94da548ce?auto=format&fit=crop&q=80&w=1000',
  color: 'group-hover:border-neon-purple',
  glow: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]'
},
{
  id: 4,
  title: 'DevForge',
  description:
  'AI-powered portfolio generator for developers. Turns a simple JSON resume into a stunning website.',
  longDescription:
  'DevForge simplifies personal branding for developers. By connecting to their GitHub profile and providing a short bio, the application uses the OpenAI API to generate compelling project descriptions and selects an appropriate theme, outputting a fully deployable static site.',
  tech: ['React', 'OpenAI API', 'Tailwind', 'Vite'],
  image:
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000',
  color: 'group-hover:border-neon-red',
  glow: 'group-hover:shadow-[0_0_30px_rgba(255,0,60,0.2)]'
}];

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null>(
    null);
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="flex items-center gap-4 mb-16">
          
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-neon-blue">03.</span> System Architectures
          </h2>
          <div className="h-[1px] flex-1 bg-white/10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) =>
          <motion.div
            key={project.id}
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}
            className={`group relative bg-black/40 border border-white/10 rounded-xl overflow-hidden cursor-pointer transition-all duration-500 ${project.color} ${project.glow}`}
            onClick={() => setSelectedProject(project)}>
            
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/60 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0" />
              

                {/* Breach Overlay Animation */}
                <div className="absolute inset-0 bg-black/90 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 font-mono text-xs text-neon-green p-6 overflow-hidden">
                  <div className="animate-scanline absolute top-0 left-0 w-full h-1 bg-neon-green/50" />
                  <Terminal
                  size={32}
                  className="mb-4 text-neon-green animate-pulse" />
                
                  <p className="mb-2 text-center">SYSTEM BREACH DETECTED...</p>
                  <p className="text-center opacity-70">
                    Extracting tech stack:
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {project.tech.map((t) =>
                  <span
                    key={t}
                    className="px-2 py-1 border border-neon-green/30 bg-neon-green/10 rounded">
                    
                        {t}
                      </span>
                  )}
                  </div>
                  <p className="mt-6 text-white animate-pulse">
                    Click to access files
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative z-30 bg-background/90 border-t border-white/5">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) =>
                <span key={t} className="text-xs font-mono text-gray-500">
                      {t}
                    </span>
                )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}>
          
            <motion.div
            initial={{
              scale: 0.9,
              y: 20
            }}
            animate={{
              scale: 1,
              y: 0
            }}
            exit={{
              scale: 0.9,
              y: 20
            }}
            className="w-full max-w-4xl bg-background border border-white/10 rounded-xl overflow-hidden flex flex-col md:flex-row shadow-2xl"
            onClick={(e) => e.stopPropagation()}>
            
              <div className="md:w-1/2 h-64 md:h-auto relative">
                <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent md:bg-gradient-to-r" />
              </div>

              <div className="md:w-1/2 p-8 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-500 hover:text-white transition-colors">
                  
                    <X size={24} />
                  </button>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed flex-1">
                  {selectedProject.longDescription}
                </p>

                <div className="mb-8">
                  <h4 className="text-sm font-mono text-gray-500 mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) =>
                  <span
                    key={t}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm font-mono text-neon-blue">
                    
                        {t}
                      </span>
                  )}
                  </div>
                </div>

                <div className="flex gap-4 mt-auto">
                  <a
                  href="#"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition-colors">
                  
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                  <a
                  href="#"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-transparent border border-white/20 text-white font-bold rounded hover:bg-white/10 transition-colors">
                  
                    <Github size={18} />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </section>);

};