"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, Mail, Trophy } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const { t, language } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset typing cleanly on language switch without remounting the section.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRoleIndex(0);
    setText("");
    setIsDeleting(false);
  }, [language]);

  useEffect(() => {
    const roles = t.hero.roles;
    const currentRole = roles[roleIndex % roles.length] || roles[0];

    const delay = !isDeleting && text === currentRole ? 2100 : isDeleting ? 35 : 75;
    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (text === currentRole) {
          setIsDeleting(true);
        } else {
          setText(currentRole.substring(0, text.length + 1));
        }
      } else if (text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(currentRole.substring(0, text.length - 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, roleIndex, t.hero.roles]);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Sui-Inspired Radial Glow Backgrounds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[4%] left-1/2 -translate-x-1/2 w-[780px] h-[520px] bg-gradient-to-b from-sui-blue/18 via-sui-cyan/10 to-transparent rounded-full blur-[140px]" />
        <div className="absolute top-[22%] left-[-10%] w-[450px] h-[450px] bg-sui-blue-dark/20 rounded-full blur-[130px]" />
        <div className="absolute bottom-[8%] right-[-5%] w-[520px] h-[520px] bg-sui-purple/15 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.045]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Top Highlight Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900/85 border border-amber-400/35 text-xs md:text-sm font-mono text-amber-200 mb-8 backdrop-blur-md shadow-md shadow-amber-500/10">
            <Trophy size={14} className="text-amber-300 shrink-0" />
            <span>{t.hero.badge}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]">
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
            <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-white via-sky-100 to-sui-cyan">
              {text}
            </span>
            <span className="inline-block w-0.5 h-6 md:h-8 bg-sui-cyan ml-1 animate-blink" />
          </div>

          {/* Bio Subtitle */}
          <p className="max-w-2xl mx-auto text-slate-300/90 mb-9 text-base md:text-lg leading-relaxed font-normal">
            {t.hero.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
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

          {/* Focus Pills Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs font-mono text-slate-300">
            {t.hero.highlights.map((item, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-navy-900/70 border border-sky-500/20 backdrop-blur-sm"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Location & Live Status */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400 font-mono">
            <div className="flex items-center gap-1.5">
              <MapPin size={15} className="text-sui-cyan" />
              <span>{t.hero.location}</span>
              <span aria-hidden="true">🇪🇨</span>
            </div>
            <div className="hidden sm:inline text-slate-600">•</div>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-slate-300">{t.hero.status}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
