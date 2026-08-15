"use client";

import { motion } from 'framer-motion';
import { 
  Activity, 
  Server, 
  Zap, 
  Cpu, 
  FileText, 
  ShieldCheck, 
  Sparkles, 
  Globe
} from 'lucide-react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const getCompetencyIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText':
        return <FileText className="text-sui-cyan" size={20} />;
      case 'ShieldCheck':
        return <ShieldCheck className="text-sui-blue" size={20} />;
      case 'Cpu':
        return <Cpu className="text-sui-teal" size={20} />;
      default:
        return <Sparkles className="text-sui-purple" size={20} />;
    }
  };

  const statIcons = [
    <Server key="1" className="text-sui-blue" size={22} />,
    <Activity key="2" className="text-sui-cyan" size={22} />,
    <Zap key="3" className="text-sui-teal" size={22} />,
    <Globe key="4" className="text-sui-purple" size={22} />
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Subtle Highlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-sui-blue/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-sui-cyan tracking-widest uppercase bg-sui-cyan/10 px-3.5 py-1.5 rounded-full border border-sui-cyan/20 inline-block mb-3">
            {t.about.sectionTag}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t.about.title} <span className="text-gradient">{t.about.titleHighlight}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Profile Image & Quick Summary Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative group w-full max-w-sm">
              {/* Sui Electric Gradient Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-sui-blue via-sui-cyan to-sui-purple rounded-3xl blur-md opacity-40 group-hover:opacity-75 transition duration-700"></div>
              
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-navy-900 border border-sky-500/30 shadow-2xl">
                <Image 
                  src="/profile.jpg" 
                  alt="Samuel S. Campozano López" 
                  fill 
                  priority
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
                
                {/* Overlay Badge at bottom of picture */}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent">
                  <p className="text-white font-bold text-lg">Samuel S. Campozano López</p>
                  <p className="text-sui-cyan text-xs font-mono">Lead Engineer & Software Architect</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narrative Bio Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="space-y-4 text-slate-300 text-base md:text-lg leading-relaxed">
              <p className="font-light">
                {t.about.p1}
              </p>
              <p className="font-light">
                {t.about.p2}
              </p>
              <p className="font-light">
                {t.about.p3}
              </p>
            </div>

            {/* High Impact KPI Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 pt-4">
              {[
                { data: t.about.stats.stat1, icon: statIcons[0] },
                { data: t.about.stats.stat2, icon: statIcons[1] },
                { data: t.about.stats.stat3, icon: statIcons[2] },
                { data: t.about.stats.stat4, icon: statIcons[3] },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card glass-card-hover p-4 md:p-5 rounded-xl border border-sky-500/20 bg-navy-900/70"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-white/5">{stat.icon}</div>
                    <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight font-mono">
                      {stat.data.value}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-200">{stat.data.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{stat.data.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Competencies and Language Proficiency */}
        <div className="grid lg:grid-cols-12 gap-8 mt-12">
          {/* Professional Competencies */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles size={20} className="text-sui-cyan" />
              <span>{t.about.competenciesTitle}</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {t.about.competencies.map((comp, idx) => (
                <div
                  key={idx}
                  className="glass-card p-4 rounded-xl border border-sky-500/15 bg-navy-900/60 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="p-1.5 rounded-md bg-white/5">
                        {getCompetencyIcon(comp.iconName)}
                      </div>
                      <h4 className="text-sm font-bold text-white">{comp.title}</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{comp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spoken Languages */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Globe size={20} className="text-sui-blue" />
              <span>{t.about.languagesTitle}</span>
            </h3>

            <div className="glass-card p-6 rounded-2xl border border-sky-500/15 bg-navy-900/60 space-y-4">
              {t.about.languages.map((lang, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex justify-between text-xs md:text-sm font-medium">
                    <span className="text-slate-200">{lang.name}</span>
                    <span className="text-sui-cyan font-mono">{lang.level}</span>
                  </div>
                  <div className="h-2 bg-navy-950 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.1 * index }}
                      className="h-full bg-gradient-to-r from-sui-blue via-sui-cyan to-electric-blue rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}