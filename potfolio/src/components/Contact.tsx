import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Github,
  Linkedin,
  Instagram,
  Mail,
  CheckCircle } from
'lucide-react';
export const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>(
    'idle'
  );
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };
  return (
    <section id="contact" className="py-24 relative z-10 bg-black/30">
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
            <span className="text-neon-blue">06.</span> Establish Connection
          </h2>
          <div className="h-[1px] flex-1 bg-white/10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6
            }}>
            
            <h3 className="text-2xl font-bold mb-4">
              Let's connect and build something legendary.
            </h3>
            <p className="text-gray-400 mb-8">
              Whether you have a question, a project proposal, or just want to
              say hi, my inbox is always open. I'll try my best to get back to
              you!
            </p>

            <div className="space-y-6">
              <a
                href="mailto:contact@irema.dev"
                className="flex items-center gap-4 text-gray-400 hover:text-neon-blue transition-colors group w-max">
                
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-blue/10 group-hover:border group-hover:border-neon-blue/50 transition-all">
                  <Mail size={20} />
                </div>
                <span className="font-mono">contact@irema.dev</span>
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group w-max">
                
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 group-hover:border group-hover:border-white/50 transition-all">
                  <Github size={20} />
                </div>
                <span className="font-mono">github.com/irema</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-400 hover:text-neon-blue transition-colors group w-max">
                
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-blue/10 group-hover:border group-hover:border-neon-blue/50 transition-all">
                  <Linkedin size={20} />
                </div>
                <span className="font-mono">linkedin.com/in/irema</span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-400 hover:text-neon-purple transition-colors group w-max">
                
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-purple/10 group-hover:border group-hover:border-neon-purple/50 transition-all">
                  <Instagram size={20} />
                </div>
                <span className="font-mono">@irema.dev</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
            className="bg-black/50 border border-white/10 rounded-xl p-8 relative overflow-hidden">
            
            {formState === 'success' ?
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-background/95 z-10">
              
                <CheckCircle size={64} className="text-neon-green mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">
                  Message Sent
                </h3>
                <p className="text-gray-400 font-mono text-sm">
                  Connection terminated successfully.
                </p>
              </motion.div> :
            null}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-mono text-neon-blue mb-2">
                  
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors font-mono text-sm"
                  placeholder="John Doe" />
                
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-mono text-neon-blue mb-2">
                  
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors font-mono text-sm"
                  placeholder="john@example.com" />
                
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-mono text-neon-blue mb-2">
                  
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors font-mono text-sm resize-none"
                  placeholder="Initiating secure transmission...">
                </textarea>
              </div>
              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="w-full py-4 bg-transparent border border-neon-blue text-neon-blue font-bold font-mono rounded hover:bg-neon-blue hover:text-background transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed">
                
                {formState === 'submitting' ?
                <span className="animate-pulse">Transmitting...</span> :

                <>
                    Send Message
                    <Send
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  
                  </>
                }
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>);

};