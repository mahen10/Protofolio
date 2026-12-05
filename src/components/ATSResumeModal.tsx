import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Printer } from 'lucide-react';
import { ALDI_INFO, PROJECTS, CREDENTIALS } from '../data/portfolioData';

interface ATSResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ATSResumeModal: React.FC<ATSResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-xs">
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          className="relative max-w-4xl w-full bg-white text-slate-900 rounded-2xl shadow-2xl p-6 sm:p-10 z-10 overflow-hidden max-h-[92vh] flex flex-col font-sans"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-amber-100 text-amber-950 font-mono text-xs font-bold rounded">
                CV ATS STANDAR
              </span>
              <span className="text-xs text-slate-500 font-mono">
                Terverifikasi • Siap Cetak
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-mono font-bold transition cursor-pointer flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Cetak / Simpan PDF</span>
              </button>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-mono transition cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Printable Resume Body */}
          <div className="overflow-y-auto p-4 sm:p-6 space-y-6 text-slate-800 text-xs sm:text-sm print:p-0">
            {/* Header */}
            <div className="text-center border-b border-slate-200 pb-4 space-y-1">
              <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-slate-950">
                {ALDI_INFO.name}
              </h1>
              <p className="font-bold text-slate-700 font-mono text-xs">
                {ALDI_INFO.role}
              </p>
              <p className="text-slate-600 text-xs font-mono">
                {ALDI_INFO.location} • {ALDI_INFO.email} • GitHub: {ALDI_INFO.githubHandle} • LinkedIn: {ALDI_INFO.linkedinHandle}
              </p>
            </div>

            {/* Summary */}
            <div className="space-y-1">
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-0.5">
                Ringkasan Profesional
              </h2>
              <p className="text-slate-700 leading-relaxed text-xs">
                {ALDI_INFO.story}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-1">
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-0.5">
                Pendidikan Resmi
              </h2>
              <div className="flex justify-between items-baseline pt-1">
                <div>
                  <h3 className="font-bold text-slate-950 text-xs sm:text-sm">
                    Politeknik Negeri Bengkalis (Polbeng)
                  </h3>
                  <p className="text-xs text-slate-700">
                    Sarjana Terapan Rekayasa Perangkat Lunak (D4 RPL) — <b>IPK 3.71 / 4.00 (Predikat Pujian / Cumlaude)</b>
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono">
                    Skripsi: Analisis Sentimen Berbasis Aspek (ABSA) Review Game Steam Menggunakan Logistic Regression (Nilai A)
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-600 whitespace-nowrap">
                  Lulus: Agustus 2026
                </span>
              </div>
            </div>

            {/* Core Competencies */}
            <div className="space-y-1">
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-0.5">
                Keahlian Teknis &amp; Tooling
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1 font-mono">
                <div>
                  <span className="font-bold text-slate-900">Backend &amp; DB:</span> Laravel, PHP, Java, SQL, PostgreSQL, Git
                </div>
                <div>
                  <span className="font-bold text-slate-900">WebGIS &amp; Spasial:</span> Geographic Information System (GIS), QGIS, Leaflet
                </div>
                <div>
                  <span className="font-bold text-slate-900">Data &amp; AI:</span> Python, Natural Language Processing (NLP), Data Analyst, Power BI, Microsoft Excel, Microsoft Word
                </div>
                <div>
                  <span className="font-bold text-slate-900">Frontend &amp; Mobile:</span> Flutter, React.js, Tailwind CSS, Bootstrap, Figma, Payment Gateway
                </div>
              </div>
            </div>

            {/* Work & Project Experience */}
            <div className="space-y-2">
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-0.5">
                Pengalaman Rekayasa &amp; Proyek Unggulan
              </h2>

              {PROJECTS.map((proj) => (
                <div key={proj.id} className="pt-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-950 text-xs">
                      {proj.title} — {proj.subtitle}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 whitespace-nowrap">
                      {proj.date}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-700 mt-0.5">
                    {proj.tagline}
                  </p>
                  <p className="text-[10px] font-mono text-slate-500 mt-0.5">
                    <b>Stack:</b> {proj.techStack.join(', ')}
                  </p>
                </div>
              ))}
            </div>

            {/* Honors & Certifications */}
            <div className="space-y-1.5">
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-0.5">
                Prestasi &amp; Sertifikasi
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-700">
                {CREDENTIALS.map((c) => (
                  <li key={c.id}>
                    <b>{c.title}</b> — {c.issuer} ({c.date})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
