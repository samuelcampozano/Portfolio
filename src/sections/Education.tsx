"use client";

import { motion } from 'framer-motion';
import { GraduationCap, Award, Trophy, Calendar, MapPin } from 'lucide-react';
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
          <div className="lg:col-span-7 space-y-6">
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
                  transition={{ delay: idx * 0.1 }}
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

                  <h4 className="text-lg font-bold text-white mb-1">
                    {deg.degree}
                  </h4>
                  <div className="flex items-center gap-3 text-xs md:text-sm font-mono text-sui-blue mb-3">
                    <span>{deg.institution}</span>
                    <span>•</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <MapPin size={12} /> {deg.location}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
                    {deg.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hackathons & Certifications Column */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
              <Trophy size={22} className="text-sui-teal" />
              <span>{t.education.certificationsTitle}</span>
            </h3>

            <div className="space-y-4">
              {t.education.certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card glass-card-hover p-5 rounded-2xl border border-sky-500/15 bg-navy-900/70 flex items-start gap-4"
                >
                  <div className={`p-2.5 rounded-xl shrink-0 ${
                    cert.type === 'hackathon' 
                      ? 'bg-gradient-to-br from-sui-blue/20 to-sui-cyan/20 border border-sui-cyan/30 text-sui-cyan'
                      : 'bg-white/5 border border-white/10 text-sui-purple'
                  }`}>
                    {cert.type === 'hackathon' ? <Trophy size={20} /> : <Award size={20} />}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm md:text-base font-bold text-white">
                        {cert.title}
                      </h4>
                    </div>
                    <p className="text-xs text-sui-blue font-mono mt-1">
                      {cert.issuer}
                    </p>
                    {cert.date && (
                      <span className="inline-block mt-2 text-[11px] font-mono px-2 py-0.5 rounded bg-navy-950 text-slate-400 border border-white/5">
                        {cert.date}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
