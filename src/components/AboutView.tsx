import React from 'react';
import {
  Code,
  Database,
  Smartphone,
  MapPin,
  Cpu,
  Mail,
  Compass,
} from 'lucide-react';
import { ALDI_INFO, TECH_CATEGORIES } from '../data/portfolioData';
import {
  CoastalWaveOrnament,
  PucukRebungOrnament,
} from './Ornaments';

interface AboutViewProps {
  onBackToHome: () => void;
  onOpenContact: () => void;
  onOpenCV: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onBackToHome,
  onOpenContact,
  onOpenCV,
}) => {
  const getCategoryIcon = (title: string) => {
    if (title.includes('Frontend')) return <Code className="w-5 h-5 text-blue-600" />;
    if (title.includes('Backend')) return <Database className="w-5 h-5 text-amber-600" />;
    if (title.includes('Mobile')) return <Smartphone className="w-5 h-5 text-purple-600" />;
    if (title.includes('Geospatial')) return <MapPin className="w-5 h-5 text-emerald-600" />;
    return <Cpu className="w-5 h-5 text-rose-600" />;
  };

  return (
    <div className="py-8 space-y-12">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-4">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 hover:text-slate-900 font-bold uppercase tracking-wider cursor-pointer"
        >
          ← Kembali ke Beranda
        </button>
        <span className="font-mono text-xs text-slate-400">
          Tentang M. Aldi Mahendra // Profil &amp; Filosofi
        </span>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3.5 py-1 bg-amber-200 text-amber-950 font-hand text-sm font-bold rounded shadow-xs inline-flex items-center gap-1.5 transform -rotate-2">
          <CoastalWaveOrnament size={16} color="#78350f" />
          <span>Dari Pesisir Selat Melaka</span>
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-sans">
          Mengenal Lebih Dekat M. Aldi Mahendra
        </h1>
        <p className="font-hand text-lg sm:text-xl text-slate-600 leading-relaxed">
          Inspirasi geografis Bantan Tengah, dedikasi riset akademis Polbeng, dan komitmen menghadirkan solusi perangkat lunak yang tangguh.
        </p>
      </div>

      {/* Narrative Card with Polaroids */}
      <div className="bg-white/80 p-6 sm:p-10 rounded-2xl border border-slate-300 shadow-sm relative space-y-6">
        <div className="washi-tape-yellow absolute -top-3 left-12 w-24 h-5 rotate-[-3deg]" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Detail info */}
          <div className="lg:col-span-7 space-y-4 text-slate-800 leading-relaxed">
            <h2 className="text-2xl font-bold text-slate-950 font-sans">
              Kisah &amp; Filosofi Rekayasa
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
              {ALDI_INFO.story}
            </p>

            {/* Geographic & Cultural Pillars */}
            <div className="space-y-3 pt-2">
              <div className="p-3 bg-emerald-50/80 rounded-lg border border-emerald-200 text-xs">
                <span className="font-bold text-emerald-950 font-mono flex items-center gap-1.5">
                  <CoastalWaveOrnament size={16} color="#047857" />
                  <span>Pesisir Maritim Selat Melaka</span>
                </span>
                <p className="text-slate-700 mt-1">
                  Bantan Tengah di Pulau Bengkalis berada di jalur selat tersibuk dunia, menjadi episentrum pertambakan udang vaname dan perikanan yang menginspirasi lahirnya <b>Jaring ID</b>.
                </p>
              </div>

              <div className="p-3 bg-amber-50/80 rounded-lg border border-amber-200 text-xs">
                <span className="font-bold text-amber-950 font-mono flex items-center gap-1.5">
                  <PucukRebungOrnament size={16} color="#b45309" />
                  <span>Warisan Tenun Lejo Bengkalis</span>
                </span>
                <p className="text-slate-700 mt-1">
                  Kekayaan budaya kain tenun Melayu tradisional dengan motif Pucuk Rebung mendorong terciptanya <b>Tenunify</b> untuk membuka akses pasar digital bagi perajin lokal.
                </p>
              </div>

              <div className="p-3 bg-blue-50/80 rounded-lg border border-blue-200 text-xs">
                <span className="font-bold text-blue-950 font-mono flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-blue-700" />
                  <span>Spasial Wilayah &amp; Tata Ruang</span>
                </span>
                <p className="text-slate-700 mt-1">
                  Dinamika wilayah pulau pesisir menuntut keterbukaan informasi geografis terintegrasi, yang menjadi landasan pengembangan platform <b>Geoportal</b> berbasis WebGIS di Diskominfo Provinsi Riau.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Fast Facts Card */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
              <div className="w-14 h-16 rounded-lg overflow-hidden border border-slate-700 bg-red-600 shrink-0">
                <img
                  src={ALDI_INFO.photoUrl}
                  alt={ALDI_INFO.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
                  FAKTA KUNCI • D4 RPL POLBENG
                </span>
                <h3 className="text-base sm:text-lg font-bold font-sans">M. Aldi Mahendra</h3>
                <span className="text-[10px] font-mono text-amber-300">IPK 3.71 (Cum Laude)</span>
              </div>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Pendidikan Resmi:</span>
                <span className="font-bold text-white text-right">D4 RPL Polbeng (IPK 3.71)</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Predikat Kelulusan:</span>
                <span className="font-bold text-amber-300">Pujian (Cum Laude)</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Domisili Asal:</span>
                <span className="font-bold text-white text-right">Bantan Tengah, Bengkalis</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Koordinat Pulau:</span>
                <span className="font-bold text-emerald-300">{ALDI_INFO.coordinates}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Kemahiran English:</span>
                <span className="font-bold text-white">PEPT Score 558</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Fokus Utama:</span>
                <span className="font-bold text-blue-300 text-right">Backend, WebGIS &amp; Data</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenCV}
                className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-lg text-xs font-mono transition cursor-pointer"
              >
                Lihat CV ATS Standar (PDF) →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack & Toolkit Breakdown */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="font-script text-2xl font-bold text-slate-700">
            keahlian &amp; toolkit
          </span>
          <div className="flex-1 border-b border-dashed border-slate-300" />
        </div>

        <div className="space-y-6">
          {TECH_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="p-5 bg-white rounded-xl border border-slate-300 shadow-xs space-y-3"
            >
              <div className="flex items-center gap-2.5 border-b border-slate-200 pb-2">
                {getCategoryIcon(cat.title)}
                <h3 className="font-bold text-sm text-slate-900 font-sans uppercase">
                  {cat.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-lg border border-slate-200 transition space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900 font-mono">
                        {item.name}
                      </span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                        {item.level}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-tight">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Banner */}
      <div className="p-8 bg-[#111215] text-white rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold font-sans">
            Tertarik Berkolaborasi atau Memiliki Peluang Karir?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm font-hand mt-1">
            M. Aldi Mahendra siap berkontribusi dalam tim engineering dengan komitmen tinggi pada kualitas arsitektur kode.
          </p>
        </div>
        <button
          onClick={onOpenContact}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#fde047] hover:bg-yellow-400 text-slate-950 rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm transition active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <Mail className="w-4 h-4 text-slate-950" />
          <span>Kirim Pesan ke Aldi</span>
        </button>
      </div>
    </div>
  );
};
