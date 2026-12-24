"use client";

import { motion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, ChevronDown, Trophy } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function Experience() {
  const { t } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "hackiathon-2026",
    "manacripex",
    "instituto-neurociencias",
  ]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-navy-950/40">
      {/* Subtle Glow Backdrop */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-sui-cyan/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-sui-cyan tracking-widest uppercase bg-sui-cyan/10 px-3.5 py-1.5 rounded-full border border-sui-cyan/20 inline-block mb-3">
            {t.experience.sectionTag}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t.experience.title} <span className="text-gradient">{t.experience.titleHighlight}</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 md:left-8 top-3 bottom-8 w-0.5 bg-gradient-to-b from-amber-400 via-sui-cyan to-sui-purple/20" />

          <div className="space-y-8">
            {t.experience.items.map((exp, index) => {
              const isExpanded = expandedIds.includes(exp.id);
              const isAward = exp.id === 'hackiathon-2026';

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="relative pl-12 md:pl-20"
                >
                  {/* Glowing Node Dot */}
                  <div
                    className={`absolute left-2.5 md:left-6.5 top-5 -translate-x-1/2 w-4 h-4 rounded-full bg-navy-950 border-2 z-10 ${
                      isAward
                        ? 'border-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.8)]'
                        : 'border-sui-cyan shadow-[0_0_12px_rgba(0,212,255,0.7)]'
                    }`}
                  />

                  {/* Experience Card */}
                  <div
                    className={`glass-card glass-card-hover rounded-2xl p-6 md:p-8 bg-navy-900/70 transition-all duration-300 ${
                      isAward ? 'border-amber-400/35' : 'border-sky-500/15'
                    }`}
                  >
                    <button
                      type="button"
                      className="w-full text-left cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-sky-500/10"
                      onClick={() => toggleExpand(exp.id)}
                      aria-expanded={isExpanded}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">
                            {exp.role}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                              isAward
                                ? 'bg-amber-400/15 text-amber-200 border-amber-400/35'
                                : 'bg-sui-blue/15 text-sui-cyan border-sui-blue/30'
                            }`}
                          >
                            {isAward && <Trophy size={11} />}
                            {exp.type}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs md:text-sm text-slate-300 font-mono">
                          <span className={isAward ? 'font-semibold text-amber-300' : 'font-semibold text-sui-blue'}>
                            {exp.company}
                          </span>
                          <span className="flex items-center gap-1 text-slate-400">
                            <MapPin size={13} /> {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-3 text-xs font-mono text-slate-400 shrink-0">
                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950 border border-white/5">
                          <Calendar size={13} className="text-sui-cyan" />
                          <span>{exp.period}</span>
                        </span>
                        <ChevronDown
                          size={18}
                          className={`text-sui-cyan transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </div>
                    </button>

                    <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed font-light">
                      {exp.description}
                    </p>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.25 }}
                        className="mt-5 pt-4 border-t border-white/5 space-y-2.5 overflow-hidden"
                      >
                        {exp.highlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300 leading-relaxed">
                            <CheckCircle2 size={15} className={`${isAward ? 'text-amber-300' : 'text-sui-cyan'} mt-0.5 shrink-0`} />
                            <span>{highlight}</span>
                          </div>
                        ))}

                        <div className="flex flex-wrap gap-1.5 pt-4">
                          {exp.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-2.5 py-1 text-xs font-mono rounded-md bg-navy-950 text-slate-300 border border-sky-500/20"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
