"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const roles = [
  "Data Scientist",
  "Blockchain Developer",
  "Machine Learning Engineer",
  "Full-Stack Developer"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));
        if (text === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sui-blue/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sui-purple/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sui-cyan font-mono mb-4 tracking-wider text-sm md:text-base">
            HELLO, I AM
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            SAMUEL S. <br className="md:hidden" />
            <span className="text-gradient">CAMPOZANO LOPEZ</span>
          </h1>
          
          <div className="h-8 md:h-12 mb-6 text-xl md:text-3xl font-light text-gray-300">
            I am a <span className="font-semibold text-white">{text}</span>
            <span className="animate-blink">|</span>
          </div>

          <p className="max-w-2xl mx-auto text-gray-400 mb-10 text-lg leading-relaxed">
            Building intelligent systems and decentralized solutions for the next generation of Web3.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link
              href="#projects"
              className="px-8 py-3 bg-sui-blue hover:bg-sui-blue-light text-white rounded-full font-medium transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-sui-blue/25"
            >
              View Projects <ArrowRight size={18} />
            </Link>
            <Link
              href="/resume.PDF"
              className="px-8 py-3 border border-white/20 hover:border-white/40 hover:bg-white/5 text-white rounded-full font-medium transition-all flex items-center gap-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume <Download size={18} />
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-gray-500 text-sm">
            <MapPin size={16} />
            <span>Manta, Ecuador</span>
            <span className="text-lg">🇪🇨</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}