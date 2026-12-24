"use client";

import { motion } from 'framer-motion';
import { GraduationCap, Award, Trophy, Calendar, MapPin, Globe2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-sui-blue/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-sui-cyan tracking-widest uppercase bg-sui-cyan/10 px-3.5 py-1.5 rounded-full border border-sui-cyan/20 inline-block mb-3">
            {t.education.sectionTag}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t.education.title} <span className="text-gradient">{t.education.titleHighlight}</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            {t.education.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Degrees Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
              <GraduationCap size={22} className="text-sui-cyan" />
              <span>{t.education.degreesTitle}</span>
            </h3>

            <div className="space-y-4">
              {t.education.degrees.map((deg, idx) => (
                <motion.div
                  key={deg.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-card glass-card-hover p-6 rounded-2xl border border-sky-500/15 bg-navy-900/70 relative"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-sui-blue/15 text-sui-cyan border border-sui-blue/30">
                      {deg.tag}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-mono text-slate-400">
                      <Calendar size={13} className="text-sui-cyan" />
                      {deg.period}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-1">{deg.degree}</h4>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm font-mono text-sui-blue mb-3">
                    <span>{deg.institution}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <MapPin size={12} /> {deg.location}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
                    {deg.description}
                  </p>

                  {deg.metrics && deg.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/5">
                      {deg.metrics.map((metric, mIdx) => (
                        <span
                          key={mIdx}
                          className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-navy-950 text-sui-cyan border border-sky-500/20"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hackathons, Honors & Certifications Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
              <Trophy size={22} className="text-amber-300" />
              <span>{t.education.certificationsTitle}</span>
            </h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {t.education.certifications.map((cert, idx) => {
                const isWinner = cert.type === 'award';
                const isHackathon = cert.type === 'hackathon';
                const isLang = cert.type === 'language';

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className={`glass-card glass-card-hover p-4 md:p-5 rounded-2xl bg-navy-900/70 flex items-start gap-3.5 ${
                      isWinner ? 'border-amber-400/40 bg-gradient-to-r from-amber-500/10 to-navy-900/80' : 'border-sky-500/15'
                    }`}
                  >
                    <div
                      className={`p-2.5 rounded-xl shrink-0 border ${
                        isWinner
                          ? 'bg-amber-400/20 border-amber-300/40 text-amber-300'
                          : isHackathon
                          ? 'bg-gradient-to-br from-sui-blue/20 to-sui-cyan/20 border-sui-cyan/30 text-sui-cyan'
                          : isLang
                          ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300'
                          : 'bg-white/5 border-white/10 text-sui-purple'
                      }`}
                    >
                      {isWinner || isHackathon ? (
                        <Trophy size={18} />
                      ) : isLang ? (
                        <Globe2 size={18} />
                      ) : (
                        <Award size={18} />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="text-sm md:text-[15px] font-bold text-white leading-snug">
                          {cert.title}
                        </h4>
                        {cert.date && (
                          <span
                            className={`shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                              isWinner
                                ? 'bg-amber-400/15 text-amber-200 border-amber-300/30'
                                : 'bg-navy-950 text-slate-400 border-white/10'
                            }`}
                          >
                            {cert.date}
                          </span>
                        )}
                      </div>
                      <p className={`text-xs font-mono mt-1 ${isWinner ? 'text-amber-200/90' : 'text-sui-blue'}`}>
                        {cert.issuer}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
