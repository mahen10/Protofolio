import React, { useState } from 'react';
import { ExternalLink, ArrowRight, FolderKanban } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';

interface CaseStudiesViewProps {
  onSelectProject: (project: Project) => void;
  onBackToHome: () => void;
}

export const CaseStudiesView: React.FC<CaseStudiesViewProps> = ({
  onSelectProject,
  onBackToHome,
}) => {
  const [filter, setFilter] = useState<'all' | 'tambak' | 'webgis' | 'nlp' | 'saas' | 'mobile'>('all');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'tambak') return p.id === 'jaring-id';
    if (filter === 'mobile') return p.id === 'tenunify';
    if (filter === 'saas') return p.id === 'unqueue';
    if (filter === 'webgis') return p.id === 'geoportal';
    if (filter === 'nlp') return p.id === 'absa';
    return true;
  });

  return (
    <div className="py-8 space-y-10" id="proyek">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-4">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 hover:text-slate-900 font-bold uppercase tracking-wider cursor-pointer"
        >
          ← Kembali ke Beranda
        </button>
        <span className="font-mono text-xs text-slate-400">
          Karya &amp; Portofolio Unggulan (5 Proyek)
        </span>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <div className="flex justify-center">
          <span className="px-3.5 py-1 bg-blue-100 text-blue-900 font-mono text-xs font-bold rounded-full border border-blue-300 inline-flex items-center gap-1.5">
            <FolderKanban className="w-3.5 h-3.5" />
            <span>Karya Rekayasa Perangkat Lunak</span>
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-sans">
          Solusi Teknologi yang Menjawab Masalah Nyata
        </h1>
        <p className="font-hand text-base sm:text-lg text-slate-600 leading-relaxed">
          Dari optimasi pakan tambak pesisir Bengkalis, peta satu data spasial Pemprov Riau, hingga klasifikasi sentimen game Steam.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 flex-wrap">
        {[
          { id: 'all', label: 'Semua Proyek (5)' },
          { id: 'tambak', label: 'Tambak Udang (KMIPN)' },
          { id: 'webgis', label: 'Diskominfo WebGIS' },
          { id: 'nlp', label: 'Steam Game NLP' },
          { id: 'mobile', label: 'Tenunify Marketplace' },
          { id: 'saas', label: 'UnQueue SaaS' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as typeof filter)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition cursor-pointer ${
              filter === tab.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl border p-6 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-300 bg-[#111215] text-white border-slate-800 hover:shadow-2xl"
          >
            <div className="washi-tape-white absolute -top-2 left-10 w-20 h-5 rotate-[-3deg] z-10" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Info */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-slate-950 uppercase">
                    {project.badgeAward || project.badgeCategory}
                  </span>
                  <span className="text-slate-400">{project.date}</span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans">
                    {project.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-mono text-amber-300 mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-slate-300 font-sans">
                  {project.tagline}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 rounded text-[10px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                {project.stats && (
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800">
                    {project.stats.map((s, i) => (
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

                <div className="pt-2 flex items-center gap-4 flex-wrap">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm transition active:scale-95 cursor-pointer"
                  >
                    <span>Detail &amp; Studi Kasus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-white transition"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span>GitHub Repo</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live App</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Mock Card */}
              <div className="lg:col-span-5">
                <div
                  onClick={() => onSelectProject(project)}
                  className="rounded-xl overflow-hidden border border-slate-700 p-4 bg-slate-900 shadow-xl relative cursor-pointer group"
                >
                  <div className="pb-2 mb-2 border-b border-slate-800 flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400 font-bold">MOCK PREVIEW</span>
                    <span className="text-emerald-400 font-bold">● ONLINE</span>
                  </div>

                  <div className="space-y-2">
                    {project.mockDisplay?.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-2 bg-slate-800/90 rounded border border-slate-700 flex justify-between items-center text-xs font-mono"
                      >
                        <span className="text-slate-400">{m.label}</span>
                        <span className="font-bold text-white">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-800 text-center">
                    <span className="text-[11px] font-mono text-amber-300 group-hover:underline">
                      Klik untuk Membaca Arsitektur Lengkap →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
