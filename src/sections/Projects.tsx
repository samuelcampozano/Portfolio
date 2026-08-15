"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Package, Trophy, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

type FilterKey = 'all' | 'web3' | 'ai' | 'backend';

export default function Projects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredProjects = t.projects.items.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.categoryKey === activeFilter;
  });

  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t.projects.filterAll },
    { key: 'web3', label: t.projects.filterWeb3 },
    { key: 'ai', label: t.projects.filterAI },
    { key: 'backend', label: t.projects.filterBackend },
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-navy-950/60">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-sui-blue/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Header with Title and GitHub Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono text-sui-cyan tracking-widest uppercase bg-sui-cyan/10 px-3.5 py-1.5 rounded-full border border-sui-cyan/20 inline-block mb-3">
              {t.projects.sectionTag}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
              {t.projects.title} <span className="text-gradient">{t.projects.titleHighlight}</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base max-w-2xl">
              {t.projects.subtitle}
            </p>
          </div>

          <a 
            href="https://github.com/samuelcampozano" 
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-end flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-mono text-sui-cyan bg-navy-900 border border-sky-500/20 hover:border-sui-cyan hover:bg-sky-500/10 transition-all group shrink-0"
          >
            <Github size={16} />
            <span>{t.projects.viewGithub}</span>
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-200 ${
                activeFilter === tab.key
                  ? 'bg-gradient-to-r from-sui-blue to-sui-cyan text-navy-950 font-bold shadow-md shadow-sui-blue/20'
                  : 'bg-navy-900/80 text-slate-400 hover:text-white border border-sky-500/15 hover:border-sky-500/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`glass-card glass-card-hover rounded-2xl p-6 md:p-7 border border-sky-500/15 bg-navy-900/80 flex flex-col justify-between ${
                  project.featured ? 'md:col-span-2 lg:col-span-2 border-sky-500/30' : ''
                }`}
              >
                <div>
                  {/* Top Badges & Links */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="px-3 py-1 text-xs font-mono font-semibold text-sui-cyan bg-sui-blue/10 rounded-full border border-sui-cyan/30">
                      {project.category}
                    </span>

                    <div className="flex items-center gap-2">
                      {project.links.pkg && (
                        <a
                          href={project.links.pkg}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-sky-500/15 text-sui-cyan hover:bg-sky-500/25 border border-sky-500/30 transition-colors"
                          title="View on pkg.go.dev"
                        >
                          <Package size={13} />
                          <span>{t.projects.packageRegistry}</span>
                        </a>
                      )}

                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-gradient-to-r from-sui-blue to-sui-cyan text-navy-950 font-bold hover:opacity-90 transition-opacity"
                          title="Open Live App"
                        >
                          <ExternalLink size={13} />
                          <span>{t.projects.liveDemo}</span>
                        </a>
                      )}

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-navy-950 border border-white/10 text-slate-300 hover:text-white hover:border-sui-cyan transition-colors"
                          title="View GitHub Repository"
                        >
                          <Github size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Hackathon Pill if applicable */}
                  {project.event && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] font-mono mb-3">
                      <Trophy size={12} />
                      <span>{project.event}</span>
                    </div>
                  )}

                  {/* Title & Tagline */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-sui-cyan transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-xs md:text-sm font-mono text-sui-blue mb-3">
                    {project.tagline}
                  </p>

                  <p className="text-xs md:text-sm text-slate-300 mb-6 leading-relaxed font-light">
                    {project.description}
                  </p>

                  {/* Key Highlights / Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 mb-6">
                    {project.stats.map((stat, sIdx) => (
                      <div 
                        key={sIdx}
                        className="flex items-center gap-2 p-2 rounded-lg bg-navy-950/70 border border-white/5 text-[11px] md:text-xs text-slate-300 font-mono"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-sui-cyan shrink-0" />
                        <span className="truncate">{stat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-sky-500/10">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-navy-950 text-slate-400 border border-sky-500/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}