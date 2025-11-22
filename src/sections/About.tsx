"use client";

import { motion } from 'framer-motion';
import { Activity, Server, Zap, Cpu } from 'lucide-react';
import Image from 'next/image';

const stats = [
  { label: "AI Model Accuracy", value: "97%", icon: <Activity className="text-sui-cyan" /> },
  { label: "API Requests/Min", value: "1000+", icon: <Server className="text-sui-blue" /> },
  { label: "TPS on Sui", value: "120K+", icon: <Zap className="text-electric-blue" /> },
  { label: "System Uptime", value: "99.9%", icon: <Cpu className="text-sui-purple" /> },
];

const languages = [
  { name: "Spanish", level: "Native", percent: 100 },
  { name: "English", level: "C1 Advanced", percent: 90 },
  { name: "Portuguese", level: "Intermediate", percent: 60 },
  { name: "French", level: "Basic", percent: 30 },
];

export default function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Image Column */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-sui-blue to-sui-purple rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-navy-800 border border-white/10">
              <Image 
                src="/profile.jpg" 
                alt="Samuel Campozano" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          {/* Content Column */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-gradient">About Me</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed mb-8">
              <p>
                I am a 22-year-old <span className="text-white font-semibold">Data Science & Blockchain Specialist</span> with a passion for building intelligent, decentralized systems.
              </p>
              <p>
                Currently interning at the <span className="text-sui-cyan">Institute of Neurosciences</span>, I develop predictive AI models for clinical data. Simultaneously, I am the founder of <span className="text-sui-blue">SuiLoyal</span>, a decentralized loyalty platform built on the Sui blockchain.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card p-4 rounded-xl"
                >
                  <div className="flex items-center gap-3 mb-2">
                    {stat.icon}
                    <span className="text-2xl font-bold text-white">{stat.value}</span>
                  </div>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Languages */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">Languages</h3>
              {languages.map((lang, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{lang.name}</span>
                    <span className="text-sui-cyan">{lang.level}</span>
                  </div>
                  <div className="h-2 bg-navy-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-sui-blue to-sui-cyan"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}