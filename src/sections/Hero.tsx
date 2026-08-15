"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, Mail } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const { t, language } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Re-run typewriter whenever roles or current typing state change
  useEffect(() => {
    const roles = t.hero.roles;
    const safeIndex = roleIndex % roles.length;
    const currentRole = roles[safeIndex] || roles[0];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 2200);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));
        if (text === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 40 : 85);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, t.hero.roles]);

  return (
    <section key={language} className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Sui-Inspired Radial Glow Backgrounds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-sui-blue/15 via-sui-cyan/10 to-transparent rounded-full blur-[140px]" />
        <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] bg-sui-blue-dark/20 rounded-full blur-[130px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-sui-purple/15 rounded-full blur-[140px]" />
        
        {/* Subtle decorative grid/aurora overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.04]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900/80 border border-sky-500/30 text-xs md:text-sm font-mono text-sui-cyan mb-8 backdrop-blur-md shadow-md shadow-sui-blue/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sui-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sui-cyan"></span>
            </span>
            <span>{t.hero.badge}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            <span className="text-slate-300 font-normal text-2xl sm:text-3xl block mb-2 font-mono">
              {t.hero.greeting}
            </span>
            <span className="text-gradient drop-shadow-sm">
              {t.hero.name}
            </span>
          </h1>

          {/* Typing Roles */}
          <div className="h-10 md:h-14 flex items-center justify-center text-lg sm:text-2xl md:text-3xl font-mono text-slate-300 mb-6">
            <span className="text-slate-400 mr-2">&gt;</span>
            <span className="font-semibold text-white bg-clip-text text-transparent bg-gradient-to-r from-white via-sky-100 to-sui-cyan">
              {text}
            </span>
            <span className="inline-block w-0.5 h-6 md:h-8 bg-sui-cyan ml-1 animate-blink" />
          </div>

          {/* Bio Subtitle */}
          <p className="max-w-2xl mx-auto text-slate-300/90 mb-10 text-base md:text-lg leading-relaxed font-normal">
            {t.hero.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#projects"
              className="px-7 py-3.5 bg-gradient-to-r from-sui-blue via-sui-cyan to-electric-blue hover:from-sui-blue-light hover:to-sui-cyan text-navy-950 rounded-full font-bold text-sm md:text-base transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-sui-blue/30 flex items-center gap-2"
            >
              <span>{t.hero.viewProjects}</span>
              <ArrowRight size={18} />
            </Link>

            <a
              href={t.hero.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-navy-900/80 hover:bg-navy-800 text-slate-100 border border-sky-500/30 hover:border-sui-cyan rounded-full font-medium text-sm md:text-base transition-all duration-200 flex items-center gap-2 backdrop-blur-md hover:shadow-lg hover:shadow-sky-500/10"
            >
              <Download size={18} className="text-sui-cyan" />
              <span>{t.hero.downloadCV}</span>
            </a>

            <Link
              href="#contact"
              className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-full font-medium text-sm md:text-base border border-white/10 transition-all duration-200 flex items-center gap-2"
            >
              <Mail size={16} />
              <span>{t.hero.contactMe}</span>
            </Link>
          </div>

          {/* Location & Live Status */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400 font-mono">
            <div className="flex items-center gap-1.5">
              <MapPin size={15} className="text-sui-cyan" />
              <span>{t.hero.location}</span>
              <span>🇪🇨</span>
            </div>
            <div className="hidden sm:inline text-slate-600">•</div>
            <div className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-300">{t.hero.status}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}