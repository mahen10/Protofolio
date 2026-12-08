import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { ALDI_INFO } from '../data/portfolioData';
import { CoastalWaveOrnament } from './Ornaments';

interface AboutSectionProps {
  onLearnMoreAbout?: () => void;
  onExploreSimulations?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onLearnMoreAbout,
}) => {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    desc: string;
    stack: string;
  } | null>(null);

  const skills = [
    {
      name: 'Backend & Database Systems',
      badgeBg: 'bg-amber-400',
      badgeText: 'text-amber-950',
      borderColor: 'border-amber-500',
      desc: 'Pengembangan aplikasi web MVC dengan Laravel & PHP, pemrograman berorientasi objek Java, serta perancangan basis data SQL & PostgreSQL.',
      stack: 'Laravel, PHP, Java, SQL, PostgreSQL, Git',
    },
    {
      name: 'WebGIS & Data Spasial',
      badgeBg: 'bg-emerald-500',
      badgeText: 'text-white',
      borderColor: 'border-emerald-600',
      desc: 'Implementasi Geoportal pemetaan multi-layer 12 kab/kota Provinsi Riau, pengolahan layer peta dengan QGIS, dan visualisasi peta web interaktif.',
      stack: 'Geographic Information System (GIS), QGIS, Leaflet, PostgreSQL',
    },
    {
      name: 'Data Analyst, BI & NLP',
      badgeBg: 'bg-rose-500',
      badgeText: 'text-white',
      borderColor: 'border-rose-600',
      desc: 'Analisis data, dashboard interaktif Power BI & Microsoft Excel, hingga skripsi Natural Language Processing (NLP) ulasan game Steam.',
      stack: 'Python, Natural Language Processing (NLP), Data Analyst, Power BI, Microsoft Excel, Microsoft Word',
    },
    {
      name: 'Frontend, UI/UX & Mobile App',
      badgeBg: 'bg-blue-600',
      badgeText: 'text-white',
      borderColor: 'border-blue-700',
      desc: 'Aplikasi mobile lintas platform dengan Flutter (bersertifikat BNSP Pemrogram Mobile Pratama), React.js, Tailwind CSS, Bootstrap, Figma, serta Payment Gateway.',
      stack: 'Flutter, React.js, Tailwind CSS, Bootstrap, Figma, Payment Gateway',
    },
  ];

  return (
    <section className="pt-8 pb-16 relative" id="about">
      {/* Section Annotation */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-script text-xl sm:text-2xl font-bold text-slate-700">
          tentang aldi
        </span>
        <div className="flex-1 border-b border-dashed border-slate-300" />
        {onLearnMoreAbout && (
          <button
            onClick={onLearnMoreAbout}
            className="text-xs font-mono text-blue-700 hover:text-blue-900 underline flex items-center gap-1 cursor-pointer font-semibold"
          >
            <span>Kisah &amp; Filosofi Rekayasa</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Section Box Header */}
      <div className="flex justify-center mb-6">
        <div className="px-4 py-1 border border-slate-800 bg-white font-mono text-xs font-semibold text-slate-800 rounded-sm shadow-xs">
          Mengenal Lebih Dekat
        </div>
      </div>

      {/* Sub-header headline */}
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-1">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
          Dari Pesisir Bengkalis Menuju Solusi Teknologi Berkelanjutan
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 font-hand">
          Mengenal latar belakang, inspirasi geografis Bantan Tengah, serta etos kerja rekayasa perangkat lunak saya.
        </p>
      </div>

      {/* Three-Column Layout: Polaroid Left, Bio Center, Polaroid Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Bantan Tengah Geographic Card */}
        <div className="lg:col-span-3 flex justify-center order-2 lg:order-1">
          <motion.div
            whileHover={{ rotate: 0, scale: 1.05, y: -4 }}
            className="relative bg-white p-3 pb-6 rounded shadow-polaroid max-w-[220px] w-full border border-slate-200 cursor-pointer select-none transform -rotate-3"
            title="Bantan Tengah, Pulau Bengkalis"
          >
            {/* Washi tape at top corners */}
            <div className="washi-tape-blue absolute -top-3 -left-3 w-14 h-5 rotate-[-25deg] z-10" />
            <div className="washi-tape-yellow absolute -top-3 -right-3 w-14 h-5 rotate-[25deg] z-10" />

            <div className="w-full aspect-[4/5] bg-emerald-950/90 overflow-hidden rounded-xs relative flex flex-col items-center justify-center p-3 text-white text-center">
              <div className="mb-2">
                <CoastalWaveOrnament size={36} color="#34d399" />
              </div>
              <p className="text-[10px] font-mono text-emerald-300 font-bold uppercase tracking-wider">
                SELAT MELAKA
              </p>
              <p className="text-xs font-hand text-white mt-1">
                Bantan Tengah, Pulau Bengkalis
              </p>
              <span className="mt-2 text-[9px] font-mono bg-emerald-800/80 px-2 py-0.5 rounded text-emerald-200">
                1°28&apos;N 102°17&apos;E
              </span>
              <p className="text-[8px] text-slate-300 mt-2 font-mono">
                Episentrum Tambak Udang &amp; Tenun Lejo
              </p>
            </div>

            <p className="font-hand text-center text-xs text-slate-500 mt-2">
              Bantan Tengah, Riau (28711)
            </p>
          </motion.div>
        </div>

        {/* Center Column: Personal Narrative & Skill Tags */}
        <div className="lg:col-span-6 text-center px-2 order-1 lg:order-2">
          <p className="font-sans text-xs sm:text-sm text-slate-700 leading-relaxed max-w-lg mx-auto text-justify sm:text-center">
            Lulusan Rekayasa Perangkat Lunak (IPK 3.71/4.00) di Politeknik Negeri Bengkalis yang berfokus pada pengembangan aplikasi dan analisis data. Di bidang pengembangan web & basis data, berpengalaman membangun aplikasi fullstack dan geoportal WebGIS menggunakan PHP, Laravel, React/Next.js, GeoServer, PostgreSQL/PostGIS, dan SQL. Di bidang analisis data, terbiasa melakukan pengolahan data, visualisasi dashboard, hingga pemodelan analisis sentimen menggunakan Python, Power BI, Microsoft Excel, dan Machine Learning. Memiliki ketelitian tinggi dalam pengelolaan basis data, pengembangan aplikasi, pengujian sistem, serta penyusunan dokumentasi operasional, dan terbuka untuk peluang karier di bidang Teknologi Informasi, Software Development, Data Analyst, maupun Perencanaan & Operasional Digital Berpengalaman membangun Geoportal WebGIS resmi Diskominfo Provinsi Riau, digitalisasi tambak udang Jaring ID (Juara 3 KMIPN Nasional), hingga skripsi ABSA ulasan Steam dengan Logistic Regression.
          </p>

          {/* Tactile Skill Tags */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-md mx-auto">
            {skills.map((skill) => (
              <button
                key={skill.name}
                onClick={() =>
                  setSelectedSkill(selectedSkill?.name === skill.name ? null : skill)
                }
                className={`px-3.5 py-1.5 ${skill.badgeBg} ${skill.badgeText} font-semibold text-xs rounded-lg shadow-xs border ${skill.borderColor} hover:opacity-95 active:scale-95 transition cursor-pointer`}
              >
                {skill.name}
              </button>
            ))}
          </div>

          {/* Skill Detail Sheet Popup */}
          <AnimatePresence>
            {selectedSkill && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="mt-4 p-3.5 bg-white border border-slate-300 rounded-xl shadow-lg max-w-md mx-auto text-left relative z-20"
              >
                <div className="washi-tape-pink absolute -top-2.5 left-6 w-14 h-4 rotate-[-4deg]" />
                <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                  <span className="font-bold text-xs text-slate-800">
                    {selectedSkill.name}
                  </span>
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="text-slate-400 hover:text-slate-700 text-xs font-mono cursor-pointer p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{selectedSkill.desc}</p>
                <p className="text-[11px] font-mono text-emerald-700 mt-1">
                  <b>Tech Stack:</b> {selectedSkill.stack}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Polbeng RPL Academic Card */}
        <div className="lg:col-span-3 flex justify-center order-3">
          <motion.div
            whileHover={{ rotate: 0, scale: 1.05, y: -4 }}
            className="relative bg-white p-3 pb-6 rounded shadow-polaroid max-w-[220px] w-full border border-slate-200 cursor-pointer select-none transform rotate-3"
            title="D4 RPL Polbeng — IPK 3.71 Cumlaude"
          >
            {/* Washi tape at top corners */}
            <div className="washi-tape-yellow absolute -top-3 -left-3 w-14 h-5 rotate-[-20deg] z-10" />
            <div className="washi-tape-blue absolute -top-3 -right-3 w-14 h-5 rotate-[20deg] z-10" />

            <div className="w-full aspect-[4/5] bg-red-600 overflow-hidden rounded-xs relative">
              <img
                src={ALDI_INFO.photoUrl}
                alt="M. Aldi Mahendra Pas Foto"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 inset-x-0 bg-slate-950/85 backdrop-blur-xs py-1 px-2 text-center">
                <span className="text-[10px] font-mono text-amber-300 font-bold block">
                  IPK 3.71 CUMLAUDE
                </span>
                <span className="text-[8px] font-mono text-slate-300 block">
                  D4 RPL Polbeng 2026
                </span>
              </div>
            </div>

            <p className="font-hand text-center text-xs text-slate-600 mt-2">
              D4 RPL Polbeng (IPK 3.71 Pujian)
            </p>
          </motion.div>
        </div>
      </div>

      {/* 3 Engineering Principles */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 bg-white/85 rounded-lg border border-slate-300 shadow-xs">
          <span className="text-xl font-pixel text-slate-800 block mb-1.5">01</span>
          <h4 className="font-semibold text-xs font-mono text-slate-900 mb-1">
            Arsitektur Terukur &amp; Efisien
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Memilih stack yang tepat (Laravel, PHP, SQL, PostgreSQL, React.js) untuk keandalan sistem tanpa kerumitan berlebih.
          </p>
        </div>

        <div className="p-5 bg-white/85 rounded-lg border border-slate-300 shadow-xs">
          <span className="text-xl font-pixel text-slate-800 block mb-1.5">02</span>
          <h4 className="font-semibold text-xs font-mono text-slate-900 mb-1">
            Antarmuka Responsif
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Merancang antarmuka yang cepat dan nyaman digunakan, baik pada layar ponsel di lapangan maupun dashboard desktop.
          </p>
        </div>

        <div className="p-5 bg-white/85 rounded-lg border border-slate-300 shadow-xs">
          <span className="text-xl font-pixel text-slate-800 block mb-1.5">03</span>
          <h4 className="font-semibold text-xs font-mono text-slate-900 mb-1">
            Berorientasi Masalah Nyata
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Setiap fitur berangkat dari kebutuhan pengguna di lapangan untuk memangkas hambatan kerja dan memberi dampak terukur
          </p>
        </div>
      </div>
    </section>
  );
};
