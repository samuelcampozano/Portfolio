"use client";

import { useState } from 'react';
import { Menu, X, Globe, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScroll } from '@/hooks/useScroll';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';

export default function Navbar() {
  const scrolled = useScroll(30);
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.experience, href: '#experience' },
    { name: t.nav.projects, href: '#projects' },
    { name: t.nav.skills, href: '#skills' },
    { name: t.nav.education, href: '#education' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-navy-950/85 backdrop-blur-xl border-b border-sky-500/15 shadow-lg shadow-black/40'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2 text-xl md:text-2xl font-bold font-mono tracking-tight text-white transition-transform hover:scale-105"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sui-blue-dark to-sui-cyan flex items-center justify-center text-navy-950 font-black text-sm shadow-md shadow-sui-blue/30 group-hover:shadow-sui-cyan/50 transition-all">
            SC
          </span>
          <span className="text-white">Samuel</span>
          <span className="text-sui-cyan">.dev</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center space-x-1 p-1.5 rounded-full bg-navy-900/60 border border-sky-500/20 backdrop-blur-md">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 text-xs xl:text-sm font-medium text-slate-300 hover:text-white hover:bg-sky-500/10 rounded-full transition-all duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side Actions: Language Toggle + Resume Download */}
        <div className="hidden md:flex items-center space-x-3">
          <div className="flex items-center p-1 rounded-full bg-navy-900/80 border border-sky-500/20 backdrop-blur-md text-xs font-mono">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-3 py-1 rounded-full transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                language === 'en'
                  ? 'bg-gradient-to-r from-sui-blue to-sui-cyan text-navy-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Switch to English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('es')}
              aria-pressed={language === 'es'}
              className={`px-3 py-1 rounded-full transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                language === 'es'
                  ? 'bg-gradient-to-r from-sui-blue to-sui-cyan text-navy-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Cambiar a Español"
            >
              ES
            </button>
          </div>

          <a
            href={t.hero.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs xl:text-sm font-medium bg-gradient-to-r from-sui-blue/20 to-sui-cyan/20 text-sui-cyan hover:text-white border border-sui-cyan/40 hover:border-sui-cyan hover:bg-sui-cyan/20 transition-all duration-200 hover:shadow-lg hover:shadow-sui-cyan/20"
          >
            <Download size={14} />
            <span>{t.nav.resumeBtn} ({language.toUpperCase()})</span>
          </a>
        </div>

        {/* Mobile Menu & Language Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="p-2 rounded-lg bg-navy-900 border border-sky-500/20 text-sui-cyan flex items-center gap-1 text-xs font-mono cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe size={14} />
            <span>{language.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="p-2 text-white bg-navy-900 rounded-lg border border-sky-500/20 focus:outline-none cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-navy-950/95 backdrop-blur-2xl border-b border-sky-500/20 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-slate-300 hover:text-sui-cyan py-1 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 border-t border-sky-500/15 flex flex-col gap-3">
                <div className="flex justify-between items-center text-sm text-slate-400">
                  <span>Language / Idioma:</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setLanguage('en')}
                      className={`px-3 py-1 rounded-md text-xs font-mono cursor-pointer ${
                        language === 'en'
                          ? 'bg-sui-blue text-navy-950 font-bold'
                          : 'bg-navy-900 text-slate-400 border border-sky-500/20'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLanguage('es')}
                      className={`px-3 py-1 rounded-md text-xs font-mono cursor-pointer ${
                        language === 'es'
                          ? 'bg-sui-blue text-navy-950 font-bold'
                          : 'bg-navy-900 text-slate-400 border border-sky-500/20'
                      }`}
                    >
                      Español
                    </button>
                  </div>
                </div>

                <a
                  href={t.hero.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-sui-blue to-sui-cyan text-navy-950 font-bold text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  <Download size={16} />
                  <span>{t.hero.downloadCV}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
