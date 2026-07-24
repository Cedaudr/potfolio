import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
const faqs = [
{
  question: 'What technologies do you specialize in?',
  answer:
  'I specialize in the modern JavaScript ecosystem, primarily React, TypeScript, and Node.js. I also have strong foundational knowledge in Python and am actively exploring cybersecurity tools and practices.'
},
{
  question: 'Are you open to freelance or collaboration opportunities?',
  answer:
  'Yes, I am always open to interesting freelance projects or open-source collaborations, provided they align with my schedule as a student developer. Feel free to reach out via the contact form!'
},
{
  question: 'How do you approach problem-solving in projects?',
  answer:
  'I follow a structured approach: understand the requirements thoroughly, break the problem down into smaller manageable components, research existing patterns, and then write clean, testable code. I heavily rely on documentation and community resources.'
},
{
  question: 'What is your availability for new projects?',
  answer:
  'My availability fluctuates based on my academic calendar, but I typically dedicate 15-20 hours a week to external projects. Contact me to discuss specific timelines.'
},
{
  question: 'Do you offer mentorship or code reviews?',
  answer:
  "While I am still a student myself, I believe in learning by teaching. I'm happy to review code or share my experiences with beginners in the community."
},
{
  question: 'Where can I see your latest work?',
  answer:
  'My GitHub profile is the best place to see my latest commits and open-source contributions. You can also check the Projects section above for detailed case studies.'
}];

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  return (
    <section id="faq" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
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
            <span className="text-neon-blue">05.</span> Query Database
          </h2>
          <div className="h-[1px] flex-1 bg-white/10" />
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) =>
          <motion.div
            key={index}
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
              duration: 0.4,
              delay: index * 0.1
            }}
            className="border border-white/10 rounded-lg bg-black/40 overflow-hidden">
            
              <button
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors focus:outline-none"
              onClick={() =>
              setActiveIndex(activeIndex === index ? null : index)
              }>
              
                <span className="font-mono text-gray-300 text-sm md:text-base">
                  <span className="text-neon-blue mr-2">?</span>
                  {faq.question}
                </span>
                <ChevronDown
                className={`text-gray-500 transition-transform duration-300 ${activeIndex === index ? 'rotate-180 text-neon-blue' : ''}`}
                size={20} />
              
              </button>

              <AnimatePresence>
                {activeIndex === index &&
              <motion.div
                initial={{
                  height: 0,
                  opacity: 0
                }}
                animate={{
                  height: 'auto',
                  opacity: 1
                }}
                exit={{
                  height: 0,
                  opacity: 0
                }}
                transition={{
                  duration: 0.3
                }}>
                
                    <div className="px-6 pb-4 pt-2 text-gray-400 text-sm border-t border-white/5 bg-black/60">
                      <span className="text-neon-blue mr-2 font-mono">
                        &gt;
                      </span>
                      {faq.answer}
                    </div>
                  </motion.div>
              }
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

};