import React, { useState } from 'react';
import {
  Sparkles,
  Award,
  ShieldCheck,
  GraduationCap,
  Building2,
  Languages,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { CREDENTIALS } from '../data/portfolioData';
import { Credential } from '../types';

interface CredentialsSectionProps {
  onBackToHome?: () => void;
  onOpenCV: () => void;
  onSelectCredential: (credential: Credential) => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  onBackToHome,
  onOpenCV,
  onSelectCredential,
}) => {
  const [filter, setFilter] = useState<'all' | 'championship' | 'certification' | 'academic' | 'internship' | 'language'>('all');

  const filteredCredentials = CREDENTIALS.filter((c) => {
    if (filter === 'all') return true;
    return c.category === filter;
  });

  const filterTabs = [
    { id: 'all', label: 'Semua Kredensial (7)', Icon: Sparkles },
    { id: 'championship', label: 'Kejuaraan & Lomba (3)', Icon: Award },
    { id: 'certification', label: 'Sertifikasi Teknis (1)', Icon: ShieldCheck },
    { id: 'academic', label: 'Gelar Akademik (1)', Icon: GraduationCap },
    { id: 'internship', label: 'Magang Diskominfo (1)', Icon: Building2 },
    { id: 'language', label: 'Kemahiran Bahasa (1)', Icon: Languages },
  ];

  return (
    <div className="py-8 space-y-10" id="kredensial">
      {/* Top Navigation Row */}
      <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-4">
        {onBackToHome && (
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 hover:text-slate-900 font-bold uppercase tracking-wider cursor-pointer"
          >
            ← Kembali ke Beranda
          </button>
        )}
        <span className="font-mono text-xs text-slate-400">
          Kredensial &amp; Rekam Jejak Terverifikasi Resmi
        </span>
      </div>

      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="px-3.5 py-1 bg-amber-100 text-amber-950 font-mono text-xs font-bold rounded-full border border-amber-300 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          Prestasi &amp; Gelar Resmi
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
          Kredensial &amp; Penghargaan Terverifikasi
        </h2>
        <p className="font-hand text-base text-slate-600 leading-relaxed">
          Dokumentasi otentik pencapaian kompetisi nasional/internasional, sertifikasi kompetensi Komdigi &amp; BSSN, hasil yudisium Sarjana Terapan (IPK 3.71 Cum Laude), serta sertifikat kerja praktik di instansi pemerintahan. Klik sertifikat untuk melihat SK dan detail otentik.
        </p>
      </div>

      {/* 4 Summary Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white/90 rounded-xl border border-slate-300 shadow-xs text-center">
          <span className="text-3xl font-extrabold font-mono text-slate-900">3.71</span>
          <span className="block text-xs font-mono font-bold text-slate-700 uppercase mt-1">IPK Cum Laude</span>
          <span className="text-[10px] font-mono text-slate-500">D4 Rekayasa Perangkat Lunak</span>
        </div>

        <div className="p-4 bg-white/90 rounded-xl border border-slate-300 shadow-xs text-center">
          <span className="text-3xl font-extrabold font-mono text-amber-600">Juara 3</span>
          <span className="block text-xs font-mono font-bold text-slate-700 uppercase mt-1">KMIPN VII Nasional</span>
          <span className="text-[10px] font-mono text-slate-500">Kategori Inovasi Produk</span>
        </div>

        <div className="p-4 bg-white/90 rounded-xl border border-slate-300 shadow-xs text-center">
          <span className="text-3xl font-extrabold font-mono text-blue-600">Bronze</span>
          <span className="block text-xs font-mono font-bold text-slate-700 uppercase mt-1">InSpECt 2025</span>
          <span className="text-[10px] font-mono text-slate-500">Scientific Paper Team Int.</span>
        </div>

        <div className="p-4 bg-white/90 rounded-xl border border-slate-300 shadow-xs text-center">
          <span className="text-3xl font-extrabold font-mono text-emerald-600">558</span>
          <span className="block text-xs font-mono font-bold text-slate-700 uppercase mt-1">Skor PEPT English</span>
          <span className="text-[10px] font-mono text-slate-500">UPA Bahasa Polbeng</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 flex-wrap">
        {filterTabs.map((tab) => {
          const Icon = tab.Icon;
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition cursor-pointer ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5 opacity-80" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Credentials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCredentials.map((cred) => (
          <div
            key={cred.id}
            onClick={() => onSelectCredential(cred)}
            className="p-5 bg-white rounded-2xl border-2 border-slate-300 shadow-sm relative space-y-3 flex flex-col justify-between hover:shadow-lg hover:border-slate-800 transition cursor-pointer group"
          >
            <div className="washi-tape-yellow absolute -top-2 left-8 w-16 h-4 rotate-[-3deg]" />

            <div>
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-900 uppercase border border-amber-300">
                  {cred.rankBadge}
                </span>
                <span className="text-[10px] font-mono text-slate-400 font-semibold">{cred.date}</span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 font-sans mt-2.5 leading-snug group-hover:text-blue-600 transition">
                {cred.title}
              </h3>
              <p className="text-xs font-mono text-emerald-800 font-bold mt-0.5">
                {cred.issuer}
              </p>

              {cred.recipient && (
                <p className="text-[11px] font-mono text-slate-500 mt-1">
                  Penerima: <span className="font-bold text-slate-800">{cred.recipient}</span>
                </p>
              )}

              <p className="text-xs text-slate-600 leading-relaxed font-sans mt-2 line-clamp-3">
                {cred.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3">
                {cred.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-mono"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono">
              <span className="truncate max-w-[200px] text-slate-500 font-medium">
                {cred.credentialNumber}
              </span>
              <span className="inline-flex items-center gap-1 text-blue-600 group-hover:text-blue-800 font-bold transition">
                <span>Detail Sertifikat</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CV ATS Banner */}
      <div className="p-6 bg-slate-950 text-white rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-sans">Perlu Dokumen CV / Resume Lengkap?</h3>
          <p className="text-xs text-slate-300 font-mono mt-0.5">
            Tersedia dokumen resume standar ATS siap cetak atau unduh sebagai file PDF dengan seluruh histori pendidikan &amp; portofolio.
          </p>
        </div>
        <button
          onClick={onOpenCV}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#fde047] hover:bg-yellow-400 text-slate-950 font-bold text-xs uppercase font-mono tracking-wider rounded-xl transition cursor-pointer whitespace-nowrap shadow-xs active:scale-95"
        >
          <FileText className="w-4 h-4 text-slate-950" />
          <span>Buka CV / Resume ATS</span>
        </button>
      </div>
    </div>
  );
};
