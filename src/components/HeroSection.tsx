import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, FileText, Mail, Sparkles, Compass } from 'lucide-react';
import { HangingBadge } from './HangingBadge';
import { ALDI_INFO } from '../data/portfolioData';
import {
  BungaMelayuOrnament,
  CoastalWaveOrnament,
  AcademicCrestOrnament,
  PucukRebungOrnament,
} from './Ornaments';

interface HeroSectionProps {
  onOpenContact: () => void;
  onExploreWork: () => void;
  onOpenCredentials: () => void;
  onOpenCV: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenContact,
  onExploreWork,
  onOpenCredentials,
  onOpenCV,
}) => {
  const [flowerClicks, setFlowerClicks] = useState(0);
  const [showFlowerBurst, setShowFlowerBurst] = useState(false);
  const [showLocationNote, setShowLocationNote] = useState(false);

  const handleFlowerClick = () => {
    setFlowerClicks((prev) => prev + 1);
    setShowFlowerBurst(true);
    setTimeout(() => setShowFlowerBurst(false), 1400);
  };

  return (
    <section className="py-8 sm:py-12 relative flex flex-col items-center justify-center text-center" id="home">
      {/* Floating Badge Left: Maritime Bengkalis */}
      <div className="hidden lg:block absolute left-2 xl:left-6 top-32 z-10">
        <motion.div
          whileHover={{ rotate: 0, scale: 1.08 }}
          initial={{ rotate: -6 }}
          className="p-1 rounded-full bg-white border-2 border-emerald-500 shadow-md transition-transform cursor-pointer relative"
          title="M. Aldi Mahendra — Bantan Tengah, Bengkalis"
          onClick={() => setShowLocationNote(!showLocationNote)}
        >
          <div className="w-16 h-16 rounded-full overflow-hidden bg-red-600 flex items-center justify-center">
            <img
              src={ALDI_INFO.photoUrl}
              alt="M. Aldi Mahendra"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-xs border border-slate-200 text-emerald-700">
            <CoastalWaveOrnament size={14} color="#047857" />
          </span>
        </motion.div>
      </div>

      {/* Floating Badge Right: Academic Cum Laude */}
      <div className="hidden lg:block absolute right-2 xl:right-6 top-36 z-10">
        <motion.div
          whileHover={{ rotate: 0, scale: 1.08 }}
          initial={{ rotate: 6 }}
          className="p-1 rounded-full bg-white border-2 border-amber-400 shadow-md transition-transform cursor-pointer"
          title="Sarjana Terapan RPL — IPK 3.71 Cum Laude"
        >
          <div className="w-16 h-16 rounded-full overflow-hidden bg-amber-50 flex flex-col items-center justify-center p-1 text-[9px] font-mono font-bold text-amber-900 text-center leading-tight">
            <AcademicCrestOrnament size={16} color="#b45309" />
            <span className="mt-0.5">POLBENG</span>
            <span className="text-[7px] text-amber-700">3.71 CUM LAUDE</span>
          </div>
        </motion.div>
      </div>

      {/* Top playful annotations */}
      <div className="flex items-center justify-between w-full max-w-2xl px-4 mb-2">
        <button
          onClick={onExploreWork}
          className="inline-block px-3 py-1 bg-emerald-100 text-emerald-900 text-[11px] font-bold rounded-full border border-emerald-300 shadow-xs uppercase tracking-wide transform -rotate-3 hover:rotate-0 hover:bg-emerald-200 transition cursor-pointer"
        >
          5 Proyek Unggulan
        </button>

        <div className="relative">
          <p className="font-script text-2xl sm:text-3xl text-slate-700 font-bold -mb-1">
            halo, saya
          </p>
          <div className="w-10 h-0.5 bg-slate-400 mx-auto rounded-full" />
        </div>

        <button
          onClick={onOpenCredentials}
          className="inline-block px-3 py-1 bg-amber-100 text-amber-900 text-[11px] font-bold rounded-full border border-amber-300 shadow-xs uppercase tracking-wide transform rotate-3 hover:rotate-0 hover:bg-amber-200 transition cursor-pointer relative"
        >
          IPK 3.71 Cum Laude
        </button>
      </div>

      {/* Central Hero Graphic: Pixel art ALDI & Hanging Badge Container */}
      <div className="relative max-w-xl w-full my-4 sm:my-6 flex flex-col md:flex-row items-center justify-center">
        {/* Hand-drawn sketched box around name */}
        <div className="sketch-box bg-white/80 px-5 py-3 sm:px-10 sm:py-5 md:px-12 md:py-6 shadow-sm backdrop-blur-sm relative z-10 group hover:shadow-md transition">
          <h1 className="font-pixel text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-900 select-none">
            {ALDI_INFO.shortName}
          </h1>
          <p className="font-mono text-xs sm:text-sm font-bold text-slate-600 tracking-wider mt-1 uppercase">
            M. Aldi Mahendra
          </p>
        </div>

        {/* Desktop Annotation Tag: Software Engineer (Bottom-Left) */}
        <div className="hidden sm:flex absolute -bottom-6 -left-2 sm:left-2 z-10 items-center gap-1.5">
          <span className="px-2.5 py-1 bg-amber-200 text-amber-950 font-hand text-xs font-bold rounded shadow-xs border border-amber-300 transform -rotate-3 hover:rotate-0 transition">
            Software Engineer &amp; Full-Stack
          </span>
          <svg className="w-6 h-6 text-slate-600 transform rotate-12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Desktop Annotation Tag: Bantan Tengah, Bengkalis (Bottom-Right) */}
        <div className="hidden sm:flex absolute -bottom-6 -right-2 sm:right-2 z-10 items-center gap-1.5">
          <svg className="w-5 h-5 text-slate-600 transform -rotate-45" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="px-2.5 py-1 bg-emerald-100 text-emerald-950 font-hand text-xs font-bold rounded shadow-xs border border-emerald-300 transform rotate-2 hover:rotate-0 transition flex items-center gap-1">
            <Compass className="w-3 h-3 text-emerald-800" />
            <span>Bantan Tengah, Bengkalis (Riau)</span>
          </span>
        </div>

        {/* Mobile Annotation Tags (Underneath Name Box) */}
        <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-3 z-10">
          <span className="px-2.5 py-0.5 bg-amber-200 text-amber-950 font-hand text-[11px] font-bold rounded shadow-xs border border-amber-300">
            Software Engineer &amp; Full-Stack
          </span>
          <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-950 font-hand text-[11px] font-bold rounded shadow-xs border border-emerald-300 flex items-center gap-1">
            <Compass className="w-3 h-3 text-emerald-800" />
            <span>Bantan Tengah, Bengkalis (Riau)</span>
          </span>
        </div>

        {/* Physical Hanging Name Tag Badge */}
        {/* On mobile: centered below name box with comfortable scale, zero overlapping */}
        {/* On desktop: pinned to right side via absolute positioning */}
        <div className="mt-8 md:mt-0 md:absolute md:-right-16 lg:-right-24 md:-top-32 z-20 flex justify-center scale-90 sm:scale-95 md:scale-100 origin-top">
          <HangingBadge />
        </div>
      </div>

      {/* Active Status Indicator */}
      <div className="mt-5 flex items-center justify-center gap-2 px-3">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-slate-700">
          Lulusan Sarjana Terapan RPL Polbeng • Siap Berkontribusi
        </span>
      </div>

      {/* Main Headline */}
      <div className="mt-6 max-w-3xl px-4">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
          Membangun perangkat lunak yang solutif, efisien,
          <br className="hidden sm:inline" /> dan berakar pada masalah nyata.{' '}
          <button
            onClick={handleFlowerClick}
            className="inline-flex items-center justify-center p-1 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 hover:scale-125 active:scale-95 transition-transform cursor-pointer relative align-middle border border-amber-300 shadow-xs"
            title="Klik ornamen motif bunga Melayu!"
          >
            <BungaMelayuOrnament size={18} color="#b45309" />
            <AnimatePresence>
              {showFlowerBurst && (
                <motion.span
                  initial={{ opacity: 1, scale: 0.5, y: 0 }}
                  animate={{ opacity: 0, scale: 1.8, y: -28 }}
                  exit={{ opacity: 0 }}
                  className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono font-bold text-amber-700 whitespace-nowrap bg-white/90 px-2 py-0.5 rounded shadow-sm border border-amber-200"
                >
                  {flowerClicks > 3 ? 'Bengkalis Berkarya' : '+1 Semangat'}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-slate-600 font-sans max-w-2xl mx-auto leading-relaxed">
          {ALDI_INFO.summary}
        </p>
      </div>

      {/* Quick Stats Highlights Grid */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl px-4">
        <div className="p-3 bg-white/90 rounded-xl border border-slate-300 shadow-xs flex flex-col items-center">
          <span className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900">3.71</span>
          <span className="text-[11px] font-mono text-slate-600 uppercase font-bold mt-0.5">IPK Cum Laude</span>
          <span className="text-[9px] font-mono text-slate-400">Predikat Pujian</span>
        </div>

        <div className="p-3 bg-white/90 rounded-xl border border-slate-300 shadow-xs flex flex-col items-center">
          <span className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-600">Juara 3</span>
          <span className="text-[11px] font-mono text-slate-600 uppercase font-bold mt-0.5">KMIPN Nasional</span>
          <span className="text-[9px] font-mono text-slate-400">&amp; Juara 3 ICIF</span>
        </div>

        <div className="p-3 bg-white/90 rounded-xl border border-slate-300 shadow-xs flex flex-col items-center">
          <span className="text-2xl sm:text-3xl font-extrabold font-mono text-blue-600">Bronze</span>
          <span className="text-[11px] font-mono text-slate-600 uppercase font-bold mt-0.5">InSpECt 2025</span>
          <span className="text-[9px] font-mono text-slate-400">Scientific Paper Int.</span>
        </div>

        <div className="p-3 bg-white/90 rounded-xl border border-slate-300 shadow-xs flex flex-col items-center">
          <span className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-600">558</span>
          <span className="text-[11px] font-mono text-slate-600 uppercase font-bold mt-0.5">Skor PEPT</span>
          <span className="text-[9px] font-mono text-slate-400">English Proficiency</span>
        </div>
      </div>

      {/* Call-to-action Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 px-4">
        <button
          onClick={onExploreWork}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-950 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-800 shadow-md hover:shadow-lg active:scale-95 transition cursor-pointer"
        >
          <span className="w-2 h-2 bg-blue-500 rounded-xs" />
          Lihat 5 Proyek Unggulan ↓
        </button>

        <button
          onClick={onOpenCredentials}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-slate-800 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-100 border border-slate-300 shadow-xs active:scale-95 transition cursor-pointer"
        >
          <Award className="w-4 h-4 text-amber-600" />
          <span>Sertifikat &amp; Prestasi (7)</span>
        </button>

        <button
          onClick={onOpenCV}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-950 rounded-lg text-xs font-bold uppercase tracking-wider border border-amber-300 shadow-xs active:scale-95 transition cursor-pointer"
        >
          <FileText className="w-4 h-4 text-amber-800" />
          <span>CV ATS (PDF)</span>
        </button>

        <button
          onClick={onOpenContact}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-950 rounded-lg text-xs font-bold uppercase tracking-wider border border-emerald-300 shadow-xs active:scale-95 transition cursor-pointer"
        >
          <Mail className="w-4 h-4 text-emerald-800" />
          <span>Hubungi Aldi</span>
        </button>
      </div>

      {/* Social & Professional Profile Pills */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
        <a
          href={ALDI_INFO.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 shadow-xs transition hover:scale-105 active:scale-95"
          title="Buka Profil LinkedIn Resmi M. Aldi Mahendra"
        >
          <span className="w-4 h-4 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-[10px]">in</span>
          <span className="font-bold">LinkedIn Profile</span>
        </a>

        <a
          href={ALDI_INFO.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 shadow-xs transition hover:scale-105 active:scale-95"
          title="Buka Repositori GitHub @mahen10"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          <span className="font-bold">GitHub {ALDI_INFO.githubHandle}</span>
        </a>
      </div>
    </section>
  );
};
