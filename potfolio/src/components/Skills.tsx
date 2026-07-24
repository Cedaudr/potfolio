import React from 'react';
import { motion } from 'framer-motion';
const skillCategories = [
{
  title: 'Frontend',
  skills: [
  {
    name: 'React',
    level: 90
  },
  {
    name: 'TypeScript',
    level: 85
  },
  {
    name: 'Tailwind CSS',
    level: 95
  },
  {
    name: 'Framer Motion',
    level: 80
  }],

  color: 'bg-neon-blue',
  textColor: 'text-neon-blue'
},
{
  title: 'Backend',
  skills: [
  {
    name: 'Node.js',
    level: 85
  },
  {
    name: 'Express',
    level: 80
  },
  {
    name: 'Python',
    level: 75
  },
  {
    name: 'MongoDB',
    level: 70
  }],

  color: 'bg-neon-green',
  textColor: 'text-neon-green'
},
{
  title: 'Tools & DevOps',
  skills: [
  {
    name: 'Git / GitHub',
    level: 90
  },
  {
    name: 'Docker',
    level: 65
  },
  {
    name: 'Linux',
    level: 85
  },
  {
    name: 'Vite',
    level: 90
  }],

  color: 'bg-neon-purple',
  textColor: 'text-neon-purple'
},
{
  title: 'Cybersecurity & Others',
  skills: [
  {
    name: 'Network Basics',
    level: 75
  },
  {
    name: 'Cryptography',
    level: 60
  },
  {
    name: 'REST APIs',
    level: 95
  },
  {
    name: 'System Admin',
    level: 70
  }],

  color: 'bg-neon-red',
  textColor: 'text-neon-red'
}];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative z-10 bg-black/30">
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
            <span className="text-neon-purple">02.</span> Technical Arsenal
          </h2>
          <div className="h-[1px] flex-1 bg-white/10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category, catIndex) =>
          <motion.div
            key={category.title}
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
              delay: catIndex * 0.1
            }}
            className="bg-background/50 border border-white/5 rounded-xl p-6 hover:border-white/20 transition-colors">
            
              <h3 className={`text-xl font-mono mb-6 ${category.textColor}`}>
                {`// ${category.title}`}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, index) =>
              <div key={skill.name}>
                    <div className="flex justify-between text-sm font-mono mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                    initial={{
                      width: 0
                    }}
                    whileInView={{
                      width: `${skill.level}%`
                    }}
                    viewport={{
                      once: true
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.2 + index * 0.1,
                      ease: 'easeOut'
                    }}
                    className={`h-full ${category.color} shadow-[0_0_10px_currentColor]`} />
                  
                    </div>
                  </div>
              )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

};