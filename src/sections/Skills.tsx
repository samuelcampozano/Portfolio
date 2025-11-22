"use client";

import { motion } from 'framer-motion';
import { Database, Code, Box, Cloud, Terminal, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: "Data Science & ML",
    icon: <Database className="text-sui-purple" />,
    skills: [
      "scikit-learn", "XGBoost", "TensorFlow", "PyTorch",
      "Pandas", "NumPy", "Matplotlib", "Seaborn",
      "Random Forest", "SVM", "K-Means", "Neural Networks"
    ]
  },
  {
    title: "Software Development",
    icon: <Code className="text-sui-blue" />,
    skills: [
      "Python (FastAPI, Flask)", "Node.js (Express)", "React", "Next.js",
      "TypeScript", "PostgreSQL", "MongoDB", "Prisma ORM",
      "RESTful APIs", "JWT", "OAuth2"
    ]
  },
  {
    title: "Blockchain & Web3",
    icon: <Box className="text-sui-cyan" />,
    skills: [
      "Sui Blockchain", "Move Language", "Smart Contracts",
      "Web3.js", "DeFi Protocols", "Tokenization", "zkLogin"
    ]
  },
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="text-electric-blue" />,
    skills: [
      "AWS", "Azure", "Docker", "Kubernetes",
      "CI/CD Pipelines", "Git", "Prometheus", "Grafana"
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-navy-800/30 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Proficiency</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit spanning advanced data analytics, full-stack development, and decentralized technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:border-sui-blue/30 transition-colors group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-sm bg-navy-900/50 text-gray-300 rounded-full border border-white/5 hover:border-sui-cyan/50 hover:text-sui-cyan transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}