import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, User, Code, Shield } from 'lucide-react';
export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative z-10">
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
          className="flex items-center gap-4 mb-12">
          
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-neon-blue">01.</span> About Me
          </h2>
          <div className="h-[1px] flex-1 bg-white/10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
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
              duration: 0.6,
              delay: 0.2
            }}
            className="text-gray-400 space-y-6 text-lg leading-relaxed">
            
            <p>
              I am a passionate{' '}
              <span className="text-white font-semibold">
                developer
              </span>{' '}
              with 3 years of experience building web applications, exploring
              cybersecurity, and creating intuitive user experiences.
            </p>
            <p>
              Currently enrolled as a student, I balance my academic pursuits
              with hands-on development, working on personal and open-source
              projects that challenge the status quo. My approach combines clean
              code architecture with a deep appreciation for security and
              performance.
            </p>
            <p>
              When I'm not studying, you can find me hunting for
              vulnerabilities, optimizing React components, or configuring my
              Linux environment to perfection.
            </p>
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
              delay: 0.4
            }}
            className="bg-black/50 border border-white/10 rounded-lg p-6 font-mono text-sm relative overflow-hidden group">
            
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple opacity-50" />

            <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-gray-500">user@irema:~/bio</span>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <User className="text-neon-blue shrink-0" size={20} />
                <div>
                  <span className="text-neon-blue">const</span>{' '}
                  <span className="text-white">profile</span> = {'{'}
                  <div className="pl-4 text-gray-400">
                    name:{' '}
                    <span className="text-neon-green">'Irema Cedrick'</span>,
                    <br />
                    role:{' '}
                    <span className="text-neon-green">'Student Developer'</span>
                    ,<br />
                    experience: <span className="text-neon-purple">3</span>,
                  </div>
                  {'}'};
                </div>
              </div>

              <div className="flex gap-4">
                <Code className="text-neon-purple shrink-0" size={20} />
                <div>
                  <span className="text-neon-purple">const</span>{' '}
                  <span className="text-white">focus</span> = [
                  <span className="text-neon-green">'Frontend'</span>,{' '}
                  <span className="text-neon-green">'Backend'</span>,{' '}
                  <span className="text-neon-green">'UI/UX'</span>];
                </div>
              </div>

              <div className="flex gap-4">
                <Shield className="text-neon-red shrink-0" size={20} />
                <div>
                  <span className="text-neon-red">const</span>{' '}
                  <span className="text-white">interests</span> = [
                  <span className="text-neon-green">'Cybersecurity'</span>,{' '}
                  <span className="text-neon-green">'Open Source'</span>];
                </div>
              </div>

              <div className="animate-pulse text-neon-green mt-4">_</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

};