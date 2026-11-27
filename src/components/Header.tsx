import React from 'react';
import {
  Home,
  User,
  FolderKanban,
  SlidersHorizontal,
  Award,
  FileText,
  Mail,
} from 'lucide-react';
import { NavSection } from '../types';
import { ALDI_INFO } from '../data/portfolioData';

interface HeaderProps {
  currentSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenContact: () => void;
  onOpenCV: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentSection,
  onNavigate,
  onOpenContact,
  onOpenCV,
}) => {
  const navItems = [
    { id: 'home' as NavSection, label: 'Beranda', Icon: Home },
    { id: 'about' as NavSection, label: 'Tentang', Icon: User },
    { id: 'projects' as NavSection, label: '5 Proyek', Icon: FolderKanban },
    { id: 'simulations' as NavSection, label: 'Simulasi', Icon: SlidersHorizontal },
    { id: 'credentials' as NavSection, label: 'Kredensial', Icon: Award },
  ];

  return (
    <header className="w-full flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 pb-5 border-b border-dashed border-slate-300">
      {/* Left / Brand Identity */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-2.5 transition cursor-pointer text-left"
          title="M. Aldi Mahendra — Beranda"
        >
          {/* Monogram Badge */}
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center text-white font-extrabold text-xs font-mono group-hover:scale-105 transition-transform shadow-xs">
              AM
            </div>
            {/* Status indicator dot */}
            <span
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white ring-1 ring-emerald-600/30 animate-pulse"
              title="Aktif &amp; Terbuka untuk Peluang"
            />
          </div>

          <div className="leading-tight">
            <span className="block font-bold text-xs sm:text-sm text-slate-900 font-sans tracking-tight group-hover:text-blue-700 transition">
              {ALDI_INFO.name}
            </span>
            <span className="block text-[10px] font-mono text-slate-500">
              D4 RPL Polbeng • IPK 3.71 Cum Laude
            </span>
          </div>
        </button>
      </div>

      {/* Center: Elegant Pill Navigation */}
      <nav
        aria-label="Navigasi Utama"
        className="flex items-center gap-1 sm:gap-1.5 p-1 bg-white/70 backdrop-blur-xs rounded-full border border-slate-300 shadow-xs flex-wrap justify-center"
      >
        {navItems.map((item) => {
          const isActive = currentSection === item.id;
          const Icon = item.Icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#fde047] text-slate-950 border border-amber-400 shadow-xs scale-[1.02]'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-white/80'
              }`}
            >
              <Icon className="w-3.5 h-3.5 opacity-80" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right Actions: Resume ATS, Socials & Contact CTA */}
      <div className="flex items-center gap-2">
        {/* CV ATS PDF Button */}
        <button
          onClick={onOpenCV}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-xs font-mono uppercase tracking-wider rounded-full border border-amber-300 shadow-xs active:scale-95 transition cursor-pointer"
          title="Buka CV ATS Standar PDF M. Aldi Mahendra"
        >
          <FileText className="w-3.5 h-3.5 text-amber-800" />
          <span className="hidden sm:inline">CV ATS</span>
        </button>

        {/* LinkedIn Link */}
        <a
          href={ALDI_INFO.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="Profil LinkedIn"
          title="Profil LinkedIn M. Aldi Mahendra"
          className="w-7 h-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center text-xs shadow-xs hover:scale-110 active:scale-95 transition"
        >
          in
        </a>

        {/* GitHub Link */}
        <a
          href={ALDI_INFO.github}
          target="_blank"
          rel="noreferrer"
          aria-label="Profil GitHub"
          title="GitHub @mahen10"
          className="w-7 h-7 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center justify-center text-xs shadow-xs hover:scale-110 active:scale-95 transition"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        </a>

        {/* Contact CTA */}
        <button
          onClick={onOpenContact}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold font-mono uppercase tracking-wider rounded-full shadow-xs hover:shadow-sm active:scale-95 transition cursor-pointer"
        >
          <Mail className="w-3 h-3 text-amber-400" />
          <span>Kontak</span>
        </button>
      </div>
    </header>
  );
};
