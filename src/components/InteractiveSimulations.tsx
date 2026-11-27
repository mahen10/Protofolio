import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GEOPORTAL_REGIONS, STEAM_REVIEW_SAMPLES } from '../data/portfolioData';

interface InteractiveSimulationsProps {
  onBackToHome?: () => void;
}

export const InteractiveSimulations: React.FC<InteractiveSimulationsProps> = ({
  onBackToHome,
}) => {
  const [activeTab, setActiveTab] = useState<'jaring' | 'geoportal' | 'absa'>('jaring');

  // JARING ID SIMULATION STATE
  const [dailyFeed, setDailyFeed] = useState<number>(45); // kg/day
  const [targetSize, setTargetSize] = useState<number>(40); // ekor/kg (Size 30, 40, 50, 60)
  const [docDays] = useState<number>(72); // DOC 72 Hari
  const stockingPrawns = 65000;
  const survivalRate = 0.85;

  // Calculations for Jaring ID
  const effectivePrawns = stockingPrawns * survivalRate; // 55,250 ekor
  const estimatedBiomass = Math.round(effectivePrawns / targetSize); // kg
  const totalFeedUsed = Math.round(dailyFeed * docDays * 0.75); // approx kg
  const calculatedFcr = (totalFeedUsed / estimatedBiomass).toFixed(2);

  // Financials (in Juta Rupiah)
  const pricePerKg = targetSize === 30 ? 84000 : targetSize === 40 ? 76000 : targetSize === 50 ? 68000 : 60000;
  const feedCostJt = (totalFeedUsed * 18500) / 1000000;
  const benurCostJt = 3.58;
  const probioticCostJt = 3.20;
  const electricCostJt = 4.90;
  const laborCostJt = 3.96;
  const totalExpenseJt = feedCostJt + benurCostJt + probioticCostJt + electricCostJt + laborCostJt;
  const grossRevenueJt = (estimatedBiomass * pricePerKg) / 1000000;
  const netProfitJt = grossRevenueJt - totalExpenseJt;
  const netMarginPercent = ((netProfitJt / grossRevenueJt) * 100).toFixed(1);

  // GEOPORTAL SIMULATION STATE
  const [selectedRegionId, setSelectedRegionId] = useState<string>('bengkalis');
  const [activeLayers, setActiveLayers] = useState<string[]>(['batas', 'fasilitas', 'satudata']);
  const selectedRegion = GEOPORTAL_REGIONS.find((r) => r.id === selectedRegionId) || GEOPORTAL_REGIONS[0];

  const toggleLayer = (layer: string) => {
    setActiveLayers((prev) =>
      prev.includes(layer) ? prev.filter((l) => l !== layer) : [...prev, layer]
    );
  };

  // STEAM ABSA SIMULATION STATE
  const [customReview, setCustomReview] = useState<string>(STEAM_REVIEW_SAMPLES[0].text);
  const [absaAspects, setAbsaAspects] = useState(STEAM_REVIEW_SAMPLES[0].results);

  const handleSelectSample = (sample: typeof STEAM_REVIEW_SAMPLES[0]) => {
    setCustomReview(sample.text);
    setAbsaAspects(sample.results);
  };

  const handleAnalyzeReview = () => {
    // Dynamic rule-based analyzer simulating the Logistic Regression ABSA pipeline
    const textLower = customReview.toLowerCase();
    const results = [];

    // Graphics
    if (textLower.includes('visual') || textLower.includes('grafis') || textLower.includes('art') || textLower.includes('animasi')) {
      const isNegative = textLower.includes('buruk') || textLower.includes('kaku') || textLower.includes('jelek');
      results.push({
        aspect: 'Graphics',
        sentiment: isNegative ? 'Negatif (72%)' : 'Positif (96%)',
        type: isNegative ? 'negative' : 'positive',
      });
    }

    // Gameplay
    if (textLower.includes('gameplay') || textLower.includes('combat') || textLower.includes('mekanik') || textLower.includes('quest')) {
      const isNegative = textLower.includes('membosankan') || textLower.includes('monoton');
      results.push({
        aspect: 'Gameplay',
        sentiment: isNegative ? 'Negatif (65%)' : 'Positif (94%)',
        type: isNegative ? 'negative' : 'positive',
      });
    }

    // Performance
    if (textLower.includes('fps') || textLower.includes('drop') || textLower.includes('lag') || textLower.includes('bug') || textLower.includes('loading') || textLower.includes('performa')) {
      results.push({
        aspect: 'Performance',
        sentiment: 'Negatif (86%)',
        type: 'negative',
      });
    } else {
      results.push({
        aspect: 'Performance',
        sentiment: 'Positif (91%)',
        type: 'positive',
      });
    }

    // Music
    if (textLower.includes('soundtrack') || textLower.includes('musik') || textLower.includes('audio') || textLower.includes('suara')) {
      results.push({
        aspect: 'Music',
        sentiment: 'Positif (98%)',
        type: 'positive',
      });
    }

    // Story
    if (textLower.includes('cerita') || textLower.includes('story') || textLower.includes('karakter') || textLower.includes('alur')) {
      results.push({
        aspect: 'Story',
        sentiment: 'Positif (95%)',
        type: 'positive',
      });
    }

    setAbsaAspects(results.length > 0 ? results : STEAM_REVIEW_SAMPLES[0].results);
  };

  return (
    <div className="py-8 space-y-10" id="simulasi">
      {/* Top Header Navigation */}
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
          Simulasi Interaktif Rekayasa Perangkat Lunak
        </span>
      </div>

      {/* Hero Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="px-3.5 py-1 bg-amber-100 text-amber-950 font-mono text-xs font-bold rounded-full border border-amber-300">
          Uji Coba Sistem Langsung
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
          Simulasi Interaktif Portofolio
        </h2>
        <p className="font-hand text-base text-slate-600">
          Uji coba modul simulasi langsung untuk sistem manajemen tambak Jaring ID, WebGIS Diskominfo Provinsi Riau, dan analisis sentimen game Steam ABSA.
        </p>
      </div>

      {/* Module Selector Tabs */}
      <div className="flex justify-center gap-2 flex-wrap">
        <button
          onClick={() => setActiveTab('jaring')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'jaring'
              ? 'bg-slate-950 text-white shadow-md'
              : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Jaring ID (Manajemen Tambak)</span>
        </button>

        <button
          onClick={() => setActiveTab('geoportal')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'geoportal'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-blue-300" />
          <span>Geoportal (Diskominfo Riau)</span>
        </button>

        <button
          onClick={() => setActiveTab('absa')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'absa'
              ? 'bg-purple-700 text-white shadow-md'
              : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-purple-300" />
          <span>ABSA (Steam Game NLP)</span>
        </button>
      </div>

      {/* ---------------- SIMULATION 1: JARING ID ---------------- */}
      {activeTab === 'jaring' && (
        <div className="bg-[#fefdfa] p-6 sm:p-8 rounded-2xl border-2 border-slate-800 shadow-xl relative space-y-8">
          <div className="washi-tape-yellow absolute -top-3 left-10 w-28 h-5 rotate-[-2deg]" />

          {/* Module Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded uppercase">
                KMIPN VII Finalist Project
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans mt-1">
                Jaring ID • Sistem Manajemen Siklus &amp; Finansial Tambak
              </h3>
              <p className="text-xs text-slate-600 font-mono mt-0.5">
                Modul: Penjadwalan Pakan • Estimasi FCR • Pembukuan Beban &amp; Proyeksi Panen (Tanpa IoT)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-500">Pilih Kolam:</span>
              <span className="px-3 py-1 bg-slate-900 text-white font-mono text-xs font-bold rounded">
                Kolam B-02 (DOC 72)
              </span>
            </div>
          </div>

          {/* Active Pond Profile & KPI Cards */}
          <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono text-amber-400 font-bold block">PROFIL KOLAM AKTIF</span>
                <h4 className="text-lg font-bold">Kolam B-02 (Pesisir Bengkalis)</h4>
                <p className="text-xs text-slate-400 font-mono">
                  Fase Pembesaran Intensif • Luas 1200 m² • Tebar {stockingPrawns.toLocaleString()} ekor
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded text-xs font-mono font-bold">
                  DOC {docDays} Hari
                </span>
                <span className="px-2.5 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded text-xs font-mono font-bold">
                  85% SR Estimasi
                </span>
              </div>
            </div>

            {/* 4 KPI Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
                <span className="text-[10px] font-mono text-slate-400 block">Rasio FCR Pakan</span>
                <span className="text-xl sm:text-2xl font-bold font-mono text-amber-300">
                  {calculatedFcr}
                </span>
                <span className="text-[9px] font-mono text-emerald-400 block mt-0.5">
                  • Standar Industri Optimal
                </span>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
                <span className="text-[10px] font-mono text-slate-400 block">Total Pakan Terpakai</span>
                <span className="text-xl sm:text-2xl font-bold font-mono text-white">
                  {totalFeedUsed.toLocaleString()} kg
                </span>
                <span className="text-[9px] font-mono text-slate-400 block mt-0.5">
                  Alokasi: {dailyFeed} kg/hari
                </span>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
                <span className="text-[10px] font-mono text-slate-400 block">Biomassa Estimasi</span>
                <span className="text-xl sm:text-2xl font-bold font-mono text-white">
                  {estimatedBiomass.toLocaleString()} kg
                </span>
                <span className="text-[9px] font-mono text-blue-300 block mt-0.5">
                  Target Size {targetSize}
                </span>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
                <span className="text-[10px] font-mono text-slate-400 block">Proyeksi Laba Bersih</span>
                <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">
                  Rp {netProfitJt.toFixed(1)} Jt
                </span>
                <span className="text-[9px] font-mono text-emerald-300 block mt-0.5">
                  Margin: {netMarginPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Sliders & Parameter Controls */}
          <div className="p-5 bg-amber-50/70 rounded-xl border border-amber-200 space-y-4">
            <h4 className="text-xs font-mono font-bold text-amber-950 uppercase tracking-wider">
              Parameter Simulasi Manajemen Kolam
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Daily Feed Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <label className="font-bold text-slate-800">Alokasi Pakan Harian:</label>
                  <span className="px-2 py-0.5 bg-amber-200 text-amber-950 font-bold rounded">
                    {dailyFeed} kg/hari
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={90}
                  step={5}
                  value={dailyFeed}
                  onChange={(e) => setDailyFeed(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>20 kg (Awal)</span>
                  <span>55 kg (Normal)</span>
                  <span>90 kg (Maksimal)</span>
                </div>
              </div>

              {/* Target Panen Size Grade Selector */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <label className="font-bold text-slate-800">Target Panen (Size Grade):</label>
                  <span className="font-bold text-emerald-700">Size {targetSize} (ekor/kg)</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[30, 40, 50, 60].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setTargetSize(sz)}
                      className={`py-1.5 rounded text-xs font-mono font-bold transition cursor-pointer ${
                        targetSize === sz
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      Sz {sz}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] font-mono text-slate-500">
                  Harga pasar acuan: Rp {pricePerKg.toLocaleString()}/kg
                </p>
              </div>
            </div>
          </div>

          {/* Buku Kas Pengeluaran & Estimasi Hasil Panen */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Operational Expenses */}
            <div className="p-5 bg-white rounded-xl border border-slate-300 shadow-xs space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-900 uppercase">Rincian Beban Operasional Kolam</span>
                <span className="text-[10px] text-rose-600 font-bold">PENGELUARAN</span>
              </div>
              <div className="space-y-1.5 text-slate-600">
                <div className="flex justify-between">
                  <span>1. Biaya Pakan ({totalFeedUsed} kg):</span>
                  <span className="font-bold text-slate-900">Rp {feedCostJt.toFixed(2)} Jt</span>
                </div>
                <div className="flex justify-between">
                  <span>2. Benur / Bibit (65,000 ekor):</span>
                  <span className="font-bold text-slate-900">Rp {benurCostJt.toFixed(2)} Jt</span>
                </div>
                <div className="flex justify-between">
                  <span>3. Probiotik, Vitamin &amp; Kapur:</span>
                  <span className="font-bold text-slate-900">Rp {probioticCostJt.toFixed(2)} Jt</span>
                </div>
                <div className="flex justify-between">
                  <span>4. Listrik, Genset &amp; Bahan Bakar:</span>
                  <span className="font-bold text-slate-900">Rp {electricCostJt.toFixed(2)} Jt</span>
                </div>
                <div className="flex justify-between">
                  <span>5. Upah Teknisi &amp; Operasional:</span>
                  <span className="font-bold text-slate-900">Rp {laborCostJt.toFixed(2)} Jt</span>
                </div>
              </div>
              <div className="border-t-2 border-slate-800 pt-2 flex justify-between font-bold text-slate-950 text-sm">
                <span>TOTAL BEBAN OPERASIONAL:</span>
                <span className="text-rose-600">Rp {totalExpenseJt.toFixed(2)} Jt</span>
              </div>
            </div>

            {/* Revenue Projection */}
            <div className="p-5 bg-emerald-50/60 rounded-xl border border-emerald-200 shadow-xs space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                <span className="font-bold text-emerald-950 uppercase">Proyeksi Hasil Panen &amp; Margin</span>
                <span className="text-[10px] text-emerald-700 font-bold">STATUS: SURPLUS LABA</span>
              </div>
              <div className="space-y-2 text-slate-700">
                <div className="flex justify-between">
                  <span>Target Panen Biomassa:</span>
                  <span className="font-bold text-slate-900">{estimatedBiomass.toLocaleString()} kg</span>
                </div>
                <div className="flex justify-between">
                  <span>Harga Jual Acuan Pabrik:</span>
                  <span className="font-bold text-slate-900">Rp {pricePerKg.toLocaleString()}/kg</span>
                </div>
                <div className="flex justify-between">
                  <span>ESTIMASI PENDAPATAN KOTOR:</span>
                  <span className="font-bold text-emerald-800">Rp {grossRevenueJt.toFixed(2)} Jt</span>
                </div>
              </div>
              <div className="border-t-2 border-emerald-700 pt-2 flex justify-between items-center font-bold text-emerald-950">
                <div>
                  <span className="block text-xs">ESTIMASI LABA BERSIH SIKLUS:</span>
                  <span className="text-[10px] text-emerald-700 font-normal">Margin: {netMarginPercent}%</span>
                </div>
                <span className="text-xl text-emerald-700">
                  Rp {netProfitJt.toFixed(2)} Jt
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-100 rounded-lg text-xs font-mono text-slate-600 text-center">
            <span className="font-bold text-slate-800">Catatan Arsitektur Jaring ID:</span> Membantu petambak mengoptimalkan jadwal pakan dan memonitor margin finansial per siklus tanpa ketergantungan hardware sensor mahal.
          </div>
        </div>
      )}

      {/* ---------------- SIMULATION 2: GEOPORTAL RIAU ---------------- */}
      {activeTab === 'geoportal' && (
        <div className="bg-[#fefdfa] p-6 sm:p-8 rounded-2xl border-2 border-slate-800 shadow-xl relative space-y-6">
          <div className="washi-tape-blue absolute -top-3 left-10 w-28 h-5 rotate-[-2deg]" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded uppercase">
                Kerja Praktik Diskominfo Provinsi Riau
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans mt-1">
                Geoportal WebGIS Satu Data Spasial 12 Kab/Kota
              </h3>
              <p className="text-xs text-slate-600 font-mono mt-0.5">
                Multi-layer Vector Map • PostGIS Spatial Database • OGC Web Map Service
              </p>
            </div>
            <span className="text-xs font-mono bg-emerald-100 text-emerald-900 font-bold px-3 py-1 rounded-full border border-emerald-300">
              Nilai A (4.00)
            </span>
          </div>

          {/* Layer Toggles */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold text-slate-700">Layer Spasial:</span>
            {[
              { id: 'batas', label: 'Batas 12 Kab/Kota' },
              { id: 'fasilitas', label: 'Fasilitas Publik Diskominfo' },
              { id: 'satudata', label: 'Satu Data Riau Hub' },
            ].map((layer) => (
              <button
                key={layer.id}
                onClick={() => toggleLayer(layer.id)}
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition cursor-pointer ${
                  activeLayers.includes(layer.id)
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {activeLayers.includes(layer.id) ? '✓ ' : '+ '}
                {layer.label}
              </button>
            ))}
          </div>

          {/* Interactive Map Region Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: 12 Regions Selector */}
            <div className="lg:col-span-5 space-y-2">
              <span className="text-xs font-mono font-bold text-slate-800 block">
                Daftar 12 Kabupaten / Kota di Provinsi Riau:
              </span>
              <div className="max-h-80 overflow-y-auto space-y-1.5 pr-1 font-mono text-xs">
                {GEOPORTAL_REGIONS.map((reg) => (
                  <button
                    key={reg.id}
                    onClick={() => setSelectedRegionId(reg.id)}
                    className={`w-full p-2.5 rounded-lg border text-left flex items-center justify-between transition cursor-pointer ${
                      selectedRegionId === reg.id
                        ? 'bg-blue-50 border-blue-600 text-blue-950 font-bold shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <span className="block">{reg.name}</span>
                      <span className="text-[10px] text-slate-400 font-normal">Ibu Kota: {reg.capital}</span>
                    </div>
                    <span className="text-[10px] text-blue-600 font-mono">
                      {reg.lat}, {reg.lng}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Region Inspector Card */}
            <div className="lg:col-span-7 bg-slate-900 text-white p-6 rounded-xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    INSPEKTOR DATA SPASIAL
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Sistem Proyeksi: WGS84 (EPSG:4326)
                  </span>
                </div>

                <div>
                  <h4 className="text-2xl font-bold font-sans text-white">
                    {selectedRegion.name}
                  </h4>
                  <p className="text-xs font-mono text-amber-300 mt-1">
                    {selectedRegion.status}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs">
                  <div className="p-3 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-[10px] text-slate-400 block">Koordinat Geografis</span>
                    <span className="font-bold text-white">
                      {selectedRegion.lat}° N, {selectedRegion.lng}° E
                    </span>
                  </div>

                  <div className="p-3 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-[10px] text-slate-400 block">Pusat Pemerintahan</span>
                    <span className="font-bold text-white">{selectedRegion.capital}</span>
                  </div>
                </div>

                {/* Layer Status in Inspector */}
                <div className="p-3 bg-slate-800/50 rounded border border-slate-800 font-mono text-[11px] space-y-1">
                  <div className="flex justify-between text-slate-300">
                    <span>Polygon Batas Administratif:</span>
                    <span className="text-emerald-400 font-bold">TERLOAD (GeoJSON)</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Integrasi Diskominfo Riau:</span>
                    <span className="text-blue-400 font-bold">TERHUBUNG (GeoServer WMS)</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Portal Satu Data:</span>
                    <span className="text-amber-300 font-bold">AKTIF PUBLIK</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Database: PostgreSQL + PostGIS Extension</span>
                <span className="text-emerald-400">✓ Standar Badan Informasi Geospasial (BIG)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- SIMULATION 3: STEAM ABSA NLP ---------------- */}
      {activeTab === 'absa' && (
        <div className="bg-[#fefdfa] p-6 sm:p-8 rounded-2xl border-2 border-slate-800 shadow-xl relative space-y-6">
          <div className="washi-tape-pink absolute -top-3 left-10 w-28 h-5 rotate-[2deg]" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded uppercase">
                Skripsi Sarjana Terapan RPL (Nilai A)
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans mt-1">
                ABSA • Analisis Sentimen Berbasis Aspek Review Game Steam
              </h3>
              <p className="text-xs text-slate-600 font-mono mt-0.5">
                Model: Logistic Regression • 5 Aspek Kunci • Python &amp; Streamlit Cloud
              </p>
            </div>
            <a
              href="https://absasentimen.streamlit.app"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono bg-purple-700 hover:bg-purple-800 text-white font-bold px-3 py-1.5 rounded-lg shadow-xs transition"
            >
              Buka Live Streamlit ↗
            </a>
          </div>

          {/* Sample Review Selector */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-slate-700 block">
              Pilih Kalimat Contoh Ulasan Steam:
            </span>
            <div className="flex flex-wrap gap-2">
              {STEAM_REVIEW_SAMPLES.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectSample(s)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition cursor-pointer text-left ${
                    customReview === s.text
                      ? 'bg-purple-900 text-white font-bold'
                      : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Contoh #{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Text Input */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-slate-800 block">
              Teks Ulasan Pemain (Bisa diedit/ketik sendiri):
            </label>
            <textarea
              rows={3}
              value={customReview}
              onChange={(e) => setCustomReview(e.target.value)}
              className="w-full p-3 bg-white rounded-lg border border-slate-300 font-sans text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
              placeholder="Tulis ulasan review game Steam di sini..."
            />
            <div className="flex justify-end">
              <button
                onClick={handleAnalyzeReview}
                className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded font-mono text-xs font-bold transition cursor-pointer shadow-xs"
              >
                Jalankan Pipeline NLP &amp; Ekstraksi Aspek
              </button>
            </div>
          </div>

          {/* Extraction Results */}
          <div className="p-5 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono text-purple-300 font-bold">
                HASIL PREDIKSI SENTIMEN PER ASPEK (LOGISTIC REGRESSION)
              </span>
              <span className="text-xs font-mono text-slate-400">
                absasentimen.streamlit.app
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {absaAspects.map((asp, i) => (
                <div
                  key={i}
                  className={`p-3.5 rounded-lg border ${
                    asp.type === 'positive'
                      ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                  }`}
                >
                  <span className="text-xs font-mono font-bold block">{asp.aspect}</span>
                  <span className="text-base font-bold font-mono block mt-1">
                    {asp.sentiment}
                  </span>
                  <span className="text-[10px] font-mono opacity-80 block mt-0.5">
                    {asp.type === 'positive' ? 'Polaritas: Positif' : 'Polaritas: Perlu Perbaikan'}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 text-[10px] font-mono text-slate-400 border-t border-slate-800 flex items-center justify-between">
              <span>Pipeline: Preprocessing → TF-IDF Vectorizer → Classifier</span>
              <span className="text-purple-300">Akurasi Validasi Tinggi</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
