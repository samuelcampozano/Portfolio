"use client";

import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const experiences = [
  {
    id: 1,
    role: "Blockchain Founder & Developer",
    company: "SuiLoyal",
    period: "Aug 2025 - Present",
    description: "Leading the development of a decentralized loyalty platform on the Sui blockchain.",
    details: [
      "Architecting Move smart contracts for secure tokenized loyalty rewards.",
      "Implementing zkLogin for seamless Web2-style user onboarding.",
      "Targeting a $24B+ market opportunity with scalable Web3 solutions.",
      "Achieved 120K+ TPS capability in stress tests."
    ]
  },
  {
    id: 2,
    role: "Data Science Intern",
    company: "Institute of Neurosciences",
    period: "Jan 2025 - Aug 2025",
    description: "Developed NeuroRiskLogic, an AI predictive system for clinical data analysis.",
    details: [
      "Built ETL pipelines to process complex clinical datasets.",
      "Developed REST API architecture using FastAPI for model serving.",
      "Implemented MLOps practices for model versioning and deployment.",
      "Achieved 97% accuracy in risk prediction models."
    ]
  },
  {
    id: 3,
    role: "IT Infrastructure Analyst",
    company: "Kontiki S.A.",
    period: "Sep 2024 - Dec 2024",
    description: "Analyzed and optimized corporate IT infrastructure and systems configuration.",
    details: [
      "Conducted comprehensive analysis of existing IT infrastructure.",
      "Optimized system configurations for improved performance.",
      "Assisted in network security audits and implementation."
    ]
  },
  {
    id: 4,
    role: "Thesis Researcher",
    company: "Academic Project",
    period: "2024 - Present",
    description: "Researching educational data mining to detect socioeconomic barriers.",
    details: [
      "Applying advanced data mining techniques to educational datasets.",
      "Using Python and scikit-learn to identify patterns in student performance.",
      "Developing models to detect and address socioeconomic barriers in education."
    ]
  }
];

export default function Experience() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A timeline of my contributions to innovative projects and organizations.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sui-blue via-sui-purple to-transparent opacity-30" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-8px] md:left-1/2 md:-translate-x-1/2 top-0 w-4 h-4 rounded-full bg-navy-900 border-2 border-sui-cyan z-10 shadow-[0_0_10px_rgba(0,212,255,0.5)]" />

                {/* Content Card */}
                <div className="md:w-1/2 pl-8 md:pl-0">
                  <div 
                    className={`glass-card p-6 rounded-xl cursor-pointer transition-all duration-300 hover:border-sui-blue/50 ${
                      index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                    }`}
                    onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <ChevronRight 
                        className={`text-sui-cyan transition-transform duration-300 ${
                          expandedId === exp.id ? 'rotate-90' : ''
                        }`} 
                      />
                    </div>
                    
                    <div className="flex items-center gap-2 text-sui-blue mb-4 font-mono text-sm">
                      <Briefcase size={14} />
                      <span>{exp.company}</span>
                      <span className="mx-2">•</span>
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>

                    <p className="text-gray-300 mb-4">{exp.description}</p>

                    <motion.div
                      initial={false}
                      animate={{ height: expandedId === exp.id ? 'auto' : 0, opacity: expandedId === exp.id ? 1 : 0 }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2 mt-4 border-t border-white/10 pt-4">
                        {exp.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sui-purple flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}