import React from 'react';
import { motion } from 'framer-motion';
const timeline = [
{
  year: '2023 - Present',
  title: 'Advanced Web & Security',
  subtitle: 'Personal & Open Source Projects',
  description:
  'Diving deep into full-stack development with React, Node.js, and exploring cybersecurity fundamentals. Built encrypted applications and real-time systems.',
  status: 'active'
},
{
  year: '2022 - 2023',
  title: 'Frontend Foundations',
  subtitle: 'Student Developer',
  description:
  'Mastered JavaScript, React, and responsive design. Created multiple portfolio projects and collaborated with peers on academic assignments.',
  status: 'completed'
},
{
  year: '2021 - 2022',
  title: 'The Beginning',
  subtitle: 'Self-Taught Journey',
  description:
  'Wrote my first lines of code. Learned HTML, CSS, and basic Python scripting. Discovered a passion for solving logical puzzles.',
  status: 'completed'
}];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative z-10 bg-black/30">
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
            <span className="text-neon-red">04.</span> Execution Log
          </h2>
          <div className="h-[1px] flex-1 bg-white/10" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {timeline.map((item, index) =>
            <motion.div
              key={index}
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
                delay: index * 0.2
              }}
              className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
                {/* Timeline Dot */}
                <div className="absolute left-[-4px] md:left-1/2 top-0 w-2 h-2 rounded-full bg-background border border-neon-red transform md:-translate-x-1/2 mt-1.5 z-10 box-glow-red">
                  {item.status === 'active' &&
                <div className="absolute inset-[-4px] rounded-full bg-neon-red/20 animate-ping" />
                }
                </div>

                {/* Content */}
                <div
                className={`md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                
                  <div className="font-mono text-neon-red text-sm mb-2">
                    {item.year}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <div className="text-gray-400 font-mono text-sm mb-4">
                    {item.subtitle}
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed bg-black/40 p-4 rounded border border-white/5">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

};