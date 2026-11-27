import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, ExternalLink, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
  onExploreSimulations: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onExploreSimulations,
}) => {
  const [activeProjectId, setActiveProjectId] = useState<string>('jaring-id');

  const currentProject = PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];

  return (
    <section className="pt-6 pb-20" id="projects">
      {/* Section Annotation */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <span className="font-script text-xl sm:text-2xl font-bold text-slate-700">
            karya &amp; portofolio!
          </span>
          <div className="w-16 sm:w-28 border-b border-dashed border-slate-300" />
        </div>
        <button
          onClick={onExploreSimulations}
          className="text-xs font-mono text-emerald-700 hover:text-emerald-900 font-bold underline flex items-center gap-1.5 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-700" />
          <span>Buka Simulasi Interaktif →</span>
        </button>
      </div>

      <div className="text-center max-w-xl mx-auto mb-8">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          5 Solusi Rekayasa Unggulan
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 font-hand mt-1">
          Dirancang untuk menjawab permasalahan operasional nyata: tambak pesisir, UMKM tenun, antrean F&amp;B, WebGIS provinsi, dan NLP.
        </p>
      </div>

      {/* Main Tabbed Project Showcase Card */}
      <article className="relative mb-12" data-purpose="project-showcase">
        {/* Folder Tabs Header */}
        <div className="flex items-end flex-wrap gap-1">
          {PROJECTS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActiveProjectId(p.id)}
              className={`px-3.5 sm:px-5 py-2 font-mono text-xs font-bold folder-tab-skew tracking-wider uppercase transition cursor-pointer ${
                activeProjectId === p.id
                  ? 'bg-slate-950 text-white z-10 shadow-sm'
                  : 'bg-white/80 text-slate-700 hover:bg-white border-t border-x border-slate-300'
              }`}
            >
              <span className="hidden sm:inline">{p.tabLabel}: </span>
              <span>{p.title}</span>
            </button>
          ))}
        </div>

        {/* Project Card Body */}
        <div className="bg-[#111215] text-white rounded-b-2xl rounded-tr-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden border border-slate-800">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Info Column */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-slate-950 uppercase">
                    {currentProject.badgeAward || currentProject.badgeCategory}
                  </span>
                  <span className="text-slate-400">{currentProject.date}</span>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
                    {currentProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-amber-300 mt-1">
                    {currentProject.subtitle}
                  </p>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-lg font-sans">
                  {currentProject.tagline}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 rounded text-[10px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Stats */}
                {currentProject.stats && (
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800">
                    {currentProject.stats.map((s, i) => (
                      <div key={i} className="text-center p-2 bg-slate-900/80 rounded border border-slate-800">
                        <span className="block text-xs sm:text-sm font-bold text-white font-mono">
                          {s.value}
                        </span>
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">
                          {s.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="pt-3 flex items-center gap-4 flex-wrap">
                  <button
                    onClick={() => onSelectProject(currentProject)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider text-amber-300 uppercase pb-1 border-b border-amber-400 hover:text-white hover:border-white transition cursor-pointer"
                  >
                    <span>Detail &amp; Studi Kasus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {currentProject.githubUrl && (
                    <a
                      href={currentProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span>GitHub</span>
                    </a>
                  )}

                  {currentProject.liveUrl && (
                    <a
                      href={currentProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Streamlit</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Mock Visual Preview */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end relative">
                <div
                  onClick={() => onSelectProject(currentProject)}
                  className="relative bg-slate-900/90 p-4 sm:p-5 rounded-xl border border-slate-700 shadow-2xl max-w-md w-full cursor-pointer group hover:scale-[1.01] transition-transform"
                >
                  {/* Taped corners */}
                  <div className="washi-tape-white absolute -top-2 -left-2 w-14 h-5 rotate-[-15deg] z-10" />
                  <div className="washi-tape-white absolute -top-2 -right-2 w-14 h-5 rotate-[15deg] z-10" />

                  {/* Header Bar */}
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 font-bold block">
                        LIVE PREVIEW MOCK
                      </span>
                      <p className="text-xs font-mono font-bold text-white">
                        {currentProject.mockDisplay?.header || currentProject.title}
                      </p>
                    </div>
                    {currentProject.mockDisplay?.statusBadge && (
                      <span className="text-[9px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                        {currentProject.mockDisplay.statusBadge}
                      </span>
                    )}
                  </div>

                  {/* Mock Content Display */}
                  <div className="space-y-3">
                    {currentProject.mockDisplay?.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 flex items-center justify-between"
                      >
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block">
                            {m.label}
                          </span>
                          <span className="text-sm font-bold text-white font-mono">
                            {m.value}
                          </span>
                        </div>
                        {m.desc && (
                          <span className="text-[10px] font-mono text-amber-300/90 max-w-[120px] text-right">
                            {m.desc}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{currentProject.platform}</span>
                    <span className="text-amber-300 font-bold group-hover:underline">
                      Lihat Full Spec →
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </article>

      {/* Grid of the other projects for quick access */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PROJECTS.filter((p) => p.id !== activeProjectId).map((project) => (
          <div
            key={project.id}
            onClick={() => setActiveProjectId(project.id)}
            className="p-4 bg-white/90 rounded-xl border border-slate-300 shadow-xs hover:shadow-md hover:border-slate-800 transition cursor-pointer relative"
          >
            <span className="text-[10px] font-mono text-slate-500 font-bold block">
              {project.tabLabel}
            </span>
            <h4 className="font-bold text-base text-slate-900 mt-1">
              {project.title}
            </h4>
            <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
              {project.subtitle}
            </p>
            <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span className="text-emerald-700 font-bold">Buka Tab &gt;</span>
              <span>{project.techStack[0]}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
