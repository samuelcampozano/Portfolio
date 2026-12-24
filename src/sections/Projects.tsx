"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Package,
  Play,
  Star,
  Trophy,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { ProjectData } from '@/data/translations';

type FilterKey = 'all' | 'web3' | 'ai' | 'backend';

function ProjectLinks({ project }: { project: ProjectData }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.links.pkg && (
        <a
          href={project.links.pkg}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-sky-500/15 text-sui-cyan hover:bg-sky-500/25 border border-sky-500/30 transition-colors"
          title="View on pkg.go.dev"
        >
          <Package size={12} />
          <span>{t.projects.packageRegistry}</span>
        </a>
      )}

      {project.links.showcase && (
        <a
          href={project.links.showcase}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 border border-emerald-400/30 transition-colors"
          title="View Event Showcase"
        >
          <Trophy size={12} />
          <span>{t.projects.showcaseLabel}</span>
        </a>
      )}

      {project.links.video && (
        <a
          href={project.links.video}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 border border-rose-400/30 transition-colors"
          title="Watch Demo Video"
        >
          <Play size={11} />
          <span>{t.projects.demoVideo}</span>
        </a>
      )}

      {project.links.demo && (
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-gradient-to-r from-sui-blue to-sui-cyan text-navy-950 font-bold hover:opacity-90 transition-opacity"
          title="Open Live App"
        >
          <ExternalLink size={12} />
          <span>{t.projects.liveDemo}</span>
        </a>
      )}

      {project.links.github && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-navy-950 border border-white/10 text-slate-300 hover:text-white hover:border-sui-cyan transition-colors"
          title="View GitHub Repository"
          aria-label={`${project.title} GitHub repository`}
        >
          <Github size={13} />
          {project.stars ? (
            <span className="inline-flex items-center gap-0.5 text-amber-300">
              <Star size={11} />
              {project.stars}
            </span>
          ) : null}
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const counts = {
    all: t.projects.items.length,
    web3: t.projects.items.filter((p) => p.categoryKey === 'web3').length,
    ai: t.projects.items.filter((p) => p.categoryKey === 'ai').length,
    backend: t.projects.items.filter((p) => p.categoryKey === 'backend').length,
  };

  const filteredProjects = t.projects.items.filter((p) =>
    activeFilter === 'all' ? true : p.categoryKey === activeFilter
  );

  const featuredItems =
    activeFilter === 'all' ? filteredProjects.filter((p) => p.featured) : [];
  const regularItems =
    activeFilter === 'all' ? filteredProjects.filter((p) => !p.featured) : filteredProjects;

  const filterTabs: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: t.projects.filterAll, count: counts.all },
    { key: 'web3', label: t.projects.filterWeb3, count: counts.web3 },
    { key: 'ai', label: t.projects.filterAI, count: counts.ai },
    { key: 'backend', label: t.projects.filterBackend, count: counts.backend },
  ];

  const showGoStrip = activeFilter === 'all' || activeFilter === 'backend';

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-navy-950/60">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/3 w-[520px] h-[520px] bg-sui-blue/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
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
              type="button"
              onClick={() => setActiveFilter(tab.key)}
              aria-pressed={activeFilter === tab.key}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                activeFilter === tab.key
                  ? 'bg-gradient-to-r from-sui-blue to-sui-cyan text-navy-950 font-bold shadow-md shadow-sui-blue/20'
                  : 'bg-navy-900/80 text-slate-400 hover:text-white border border-sky-500/15 hover:border-sky-500/30'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                  activeFilter === tab.key
                    ? 'bg-navy-950/20 text-navy-950'
                    : 'bg-navy-950 text-slate-500'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Featured 2x2 Flagships (shown on All) */}
        {featuredItems.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {featuredItems.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="glass-card glass-card-hover rounded-2xl p-6 md:p-7 border border-sky-500/30 bg-gradient-to-br from-navy-900/90 to-navy-950/90 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                    <span className="px-3 py-1 text-xs font-mono font-semibold text-sui-cyan bg-sui-blue/10 rounded-full border border-sui-cyan/30">
                      {project.category}
                    </span>
                    <ProjectLinks project={project} />
                  </div>

                  {project.event && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] font-mono mb-3">
                      <Trophy size={12} />
                      <span>{project.event}</span>
                    </div>
                  )}

                  <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm font-mono text-sui-blue mb-3">
                    {project.tagline}
                  </p>
                  <p className="text-xs md:text-sm text-slate-300 mb-5 leading-relaxed font-light">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {project.stats.map((stat, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-2 p-2 rounded-lg bg-navy-950/80 border border-white/5 text-[11px] md:text-xs text-slate-300 font-mono"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-sui-cyan shrink-0" />
                        <span className="truncate">{stat}</span>
                      </div>
                    ))}
                  </div>
                </div>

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
              </motion.article>
            ))}
          </div>
        )}

        {/* Open-Source Go Packages Strip */}
        {showGoStrip && (
          <div className="mb-8 glass-card rounded-2xl p-5 md:p-6 border border-sky-500/20 bg-navy-900/50">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Package size={18} className="text-sui-cyan" />
                <h3 className="text-sm md:text-base font-bold text-white font-mono">
                  {t.projects.goStripTitle}
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {t.projects.goStripSubtitle}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {t.projects.goPackages.map((pkg) => (
                <a
                  key={pkg.name}
                  href={pkg.pkgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-xl bg-navy-950/80 border border-sky-500/15 hover:border-sui-cyan/50 transition-all flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-mono font-bold text-sui-cyan truncate">
                        {pkg.name}
                      </span>
                      <ArrowUpRight size={13} className="text-slate-500 group-hover:text-sui-cyan shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{pkg.summary}</p>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">{pkg.tag}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Secondary / Filtered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {regularItems.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-sky-500/15 bg-navy-900/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 text-[11px] font-mono font-semibold text-sui-cyan bg-sui-blue/10 rounded-full border border-sui-cyan/25">
                      {project.category}
                    </span>
                    <ProjectLinks project={project} />
                  </div>

                  {project.event && (
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-mono mb-2.5">
                      <Trophy size={11} />
                      <span>{project.event}</span>
                    </div>
                  )}

                  <h3 className="text-lg md:text-xl font-bold text-white mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-sui-blue mb-2.5">
                    {project.tagline}
                  </p>
                  <p className="text-xs text-slate-300 mb-4 leading-relaxed font-light">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-1.5 mb-4">
                    {project.stats.map((stat, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-navy-950/70 border border-white/5 text-[10px] md:text-[11px] text-slate-300 font-mono"
                      >
                        <span className="w-1 h-1 rounded-full bg-sui-cyan shrink-0" />
                        <span className="truncate">{stat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-sky-500/10">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 text-[10px] font-mono rounded bg-navy-950 text-slate-400 border border-sky-500/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
