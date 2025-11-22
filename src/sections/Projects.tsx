"use client";

import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: "NeuroRiskLogic",
    category: "AI & Healthcare",
    description: "An advanced AI predictive system for neurodevelopmental risk assessment in clinical environments.",
    stats: ["97% Accuracy", "1000+ Req/Min", "99.9% Uptime"],
    tech: ["Python", "FastAPI", "Machine Learning", "Docker", "CI/CD"],
    links: { demo: "#", github: "https://github.com/samuelcampozano/neuro-risk-logic" },
    featured: true,
    color: "from-sui-blue to-sui-cyan"
  },
  {
    id: 2,
    title: "SuiLoyal",
    category: "Blockchain & Web3",
    description: "Decentralized loyalty platform leveraging Move smart contracts and zkLogin for seamless user onboarding.",
    stats: ["$24B+ Market", "120K TPS", "zkLogin"],
    tech: ["Move", "Sui Blockchain", "Smart Contracts", "Web3"],
    links: { demo: "#", github: "https://github.com/samuelcampozano/SuiLoyal-Decentralized-Loyalty-Platform" },
    featured: true,
    color: "from-sui-purple to-electric-blue"
  },
  {
    id: 3,
    title: "Educational Data Mining",
    category: "Data Science",
    description: "Research project applying data mining techniques to detect socioeconomic barriers in education.",
    stats: ["Academic Research", "Pattern Recognition"],
    tech: ["Python", "scikit-learn", "XGBoost", "Pandas"],
    links: { demo: "#", github: "https://github.com/samuelcampozano/Academic-Early-Warning-System" },
    featured: false,
    color: "from-navy-800 to-navy-900"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-navy-800/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              Showcasing innovation in Artificial Intelligence and Decentralized Technologies.
            </p>
          </div>
          <Link 
            href="https://github.com/samuelcampozano" 
            target="_blank"
            className="flex items-center gap-2 text-sui-cyan hover:text-white transition-colors group"
          >
            View all on GitHub <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-navy-900 hover:border-sui-blue/30 transition-all duration-300 ${
                project.featured ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Gradient Background Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="relative p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 text-xs font-medium text-sui-cyan bg-sui-cyan/10 rounded-full border border-sui-cyan/20">
                    {project.category}
                  </span>
                  <div className="flex gap-3">
                    <Link href={project.links.github} className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white text-gray-400 transition-colors">
                      <Github size={18} />
                    </Link>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-sui-blue transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Stats Row */}
                <div className="flex flex-wrap gap-4 mb-6">
                  {project.stats.map((stat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-sui-purple" />
                      {stat}
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="text-xs font-mono text-gray-500 border border-white/5 px-2 py-1 rounded bg-navy-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}