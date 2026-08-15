"use client";

import { motion } from 'framer-motion';
import { 
  Brain, 
  Blocks, 
  Server, 
  Layout, 
  Database, 
  Cloud 
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Skills() {
  const { t } = useLanguage();

  const getCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'Brain':
        return <Brain size={22} className="text-sui-purple" />;
      case 'Blocks':
        return <Blocks size={22} className="text-sui-cyan" />;
      case 'Server':
        return <Server size={22} className="text-sui-blue" />;
      case 'Layout':
        return <Layout size={22} className="text-sui-teal" />;
      case 'Database':
        return <Database size={22} className="text-sky-400" />;
      default:
        return <Cloud size={22} className="text-electric-blue" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-sui-cyan/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-sui-cyan tracking-widest uppercase bg-sui-cyan/10 px-3.5 py-1.5 rounded-full border border-sui-cyan/20 inline-block mb-3">
            {t.skills.sectionTag}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t.skills.title} <span className="text-gradient">{t.skills.titleHighlight}</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {t.skills.categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-6 md:p-7 border border-sky-500/15 bg-navy-900/70 flex flex-col justify-between"
            >
              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center gap-3.5 mb-5 pb-3 border-b border-sky-500/10">
                  <div className="p-2.5 rounded-xl bg-navy-950 border border-sky-500/20 shadow-inner">
                    {getCategoryIcon(category.icon)}
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-white tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 text-xs font-mono rounded-lg bg-navy-950/80 text-slate-300 border border-sky-500/10 hover:border-sui-cyan/50 hover:text-white hover:bg-sky-500/10 transition-colors duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}