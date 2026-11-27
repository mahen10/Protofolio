import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onContactClick: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onContactClick,
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-xs">
        {/* Backdrop */}
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative max-w-4xl w-full bg-[#fdfbf7] text-slate-800 rounded-2xl border-2 border-slate-800 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col z-10"
        >
          {/* Top Washi Tape Corner Detail */}
          <div className="washi-tape-yellow absolute -top-2 left-10 w-24 h-5 rotate-[-2deg] z-20" />
          <div className="washi-tape-blue absolute -top-2 right-10 w-24 h-5 rotate-[3deg] z-20" />

          {/* Modal Header Bar */}
          <div className="bg-[#111215] text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-400 text-slate-950 uppercase tracking-wider">
                {project.badgeAward || project.tabLabel}
              </span>
              <span className="text-xs font-mono text-slate-400">{project.platform}</span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center font-mono text-sm transition cursor-pointer"
              title="Tutup Modal"
            >
              ✕
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 font-sans">
            {/* Title & Tagline */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{project.category} • {project.date}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 font-mono mt-1 text-amber-800 font-bold">
                {project.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-sans mt-2 leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Impact Metric Chips */}
            {project.stats && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.stats.map((stat, i) => (
                  <div
                    key={i}
                    className="p-3 bg-white rounded-xl border border-slate-300 shadow-xs flex flex-col justify-center items-center text-center"
                  >
                    <span className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono">
                      {stat.value}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Mock Display Preview Box */}
            {project.mockDisplay && (
              <div className="p-5 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400 font-bold">LIVE TELEMETRY / PREVIEW HUD</span>
                  <span className="text-emerald-400 font-bold">{project.mockDisplay.statusBadge}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {project.mockDisplay.metrics.map((m, idx) => (
                    <div key={idx} className="p-2.5 bg-slate-800/80 rounded border border-slate-700">
                      <span className="text-[10px] text-slate-400 block">{m.label}</span>
                      <span className="text-base font-bold text-white block mt-0.5">{m.value}</span>
                      {m.desc && <span className="text-[10px] text-amber-300/80 block mt-0.5">{m.desc}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Deep-dive sections: Challenge & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 bg-rose-50/70 rounded-xl border border-rose-200">
                <h3 className="font-mono text-xs font-bold text-rose-800 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-600" />
                  <span>Permasalahan Operasional (Challenge)</span>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200">
                <h3 className="font-mono text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  <span>Solusi &amp; Arsitektur Rekayasa</span>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features List */}
            <div>
              <h3 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                Fitur &amp; Kemampuan Kunci
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white rounded-lg border border-slate-200 shadow-xs flex items-start gap-2 text-xs text-slate-800 leading-relaxed"
                  >
                    <span className="text-blue-600 font-bold font-mono">0{idx + 1}.</span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="pt-3 border-t border-dashed border-slate-300 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-mono text-slate-500">Tech Stack:</span>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 bg-slate-200 text-slate-800 rounded font-mono text-[11px] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded text-xs font-mono font-bold transition"
                  >
                    Buka Live App ↗
                  </a>
                )}
                <button
                  onClick={() => {
                    onClose();
                    onContactClick();
                  }}
                  className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm transition cursor-pointer"
                >
                  Diskusikan Solusi Ini →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
