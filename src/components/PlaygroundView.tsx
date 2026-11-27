import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HangingBadge } from './HangingBadge';
import { STICKER_LIBRARY } from '../data/portfolioData';

interface PlacedSticker {
  id: string;
  label: string;
  color: string;
  x: number;
  y: number;
  rotation: number;
}

interface PlaygroundViewProps {
  onBackToHome: () => void;
  customBadgeName: string;
  setCustomBadgeName: (name: string) => void;
  customBadgeRole: string;
  setCustomBadgeRole: (role: string) => void;
  customLanyardColor: string;
  setCustomLanyardColor: (color: string) => void;
}

export const PlaygroundView: React.FC<PlaygroundViewProps> = ({
  onBackToHome,
  customBadgeName,
  setCustomBadgeName,
  customBadgeRole,
  setCustomBadgeRole,
  customLanyardColor,
  setCustomLanyardColor,
}) => {
  const [activeToy, setActiveToy] = useState<'badge' | 'pixel' | 'stickers' | 'haptics'>('badge');

  // Pixel Art State: 16x16 grid
  const GRID_SIZE = 12;
  const [pixelGrid, setPixelGrid] = useState<string[]>(
    Array(GRID_SIZE * GRID_SIZE).fill('#ffffff')
  );
  const [activeColor, setActiveColor] = useState<string>('#111215');

  // Sticker Board State
  const [placedStickers, setPlacedStickers] = useState<PlacedSticker[]>([
    { id: 'init-1', label: 'Pucuk Rebung', color: '#047857', x: 80, y: 50, rotation: -12 },
    { id: 'init-2', label: 'Bunga Kundur', color: '#b45309', x: 280, y: 90, rotation: 15 },
  ]);

  // Spring Demo
  const [bounceCount, setBounceCount] = useState(0);

  const handleCellClick = (index: number) => {
    setPixelGrid((prev) => {
      const copy = [...prev];
      copy[index] = copy[index] === activeColor ? '#ffffff' : activeColor;
      return copy;
    });
  };

  const handleClearPixels = () => {
    setPixelGrid(Array(GRID_SIZE * GRID_SIZE).fill('#ffffff'));
  };

  const handleAddSticker = (item: { label: string; color: string }) => {
    const newSticker: PlacedSticker = {
      id: `${Date.now()}-${Math.random()}`,
      label: item.label,
      color: item.color,
      x: 50 + Math.random() * 200,
      y: 40 + Math.random() * 120,
      rotation: Math.floor(Math.random() * 40) - 20,
    };
    setPlacedStickers((prev) => [...prev, newSticker]);
  };

  const handleClearStickers = () => {
    setPlacedStickers([]);
  };

  return (
    <div className="py-8 space-y-10">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-4">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 hover:text-slate-900 font-bold uppercase tracking-wider cursor-pointer"
        >
          ← Back to Main Home
        </button>
        <span className="font-mono text-xs text-slate-400">Section: 04 // Interactive UI Sandbox</span>
      </div>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="px-3.5 py-1 bg-amber-100 text-amber-900 font-mono text-xs font-bold rounded-full border border-amber-300">
          Tactile Physics &amp; Micro-Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          The Design Technologist Lab
        </h1>
        <p className="font-hand text-lg text-slate-600">
          Build your own badge, doodle 8-bit icons, slap stickers on the notebook, and play with spring physics.
        </p>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex justify-center gap-2 flex-wrap">
        {[
          { id: 'badge', label: 'ID Badge Customizer' },
          { id: 'pixel', label: 'Pixel Canvas' },
          { id: 'stickers', label: 'Motif & Sticker Board' },
          { id: 'haptics', label: 'Physics Sandbox' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveToy(tab.id as typeof activeToy)}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition cursor-pointer ${
              activeToy === tab.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TOY 1: Interactive Name Tag Customizer */}
      {activeToy === 'badge' && (
        <div className="bg-white/90 p-6 sm:p-10 rounded-2xl border-2 border-slate-800 shadow-xl relative overflow-visible">
          <div className="washi-tape-yellow absolute -top-3 left-10 w-24 h-5 rotate-[-2deg]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 font-sans">
                  Design Your Personal Name Tag
                </h2>
                <p className="text-xs text-slate-600 font-mono mt-1">
                  Customize the hanging badge seen on the hero screen with your own identity!
                </p>
              </div>

              {/* Name Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-700 block">
                  Badge Name (Pixel Font)
                </label>
                <input
                  type="text"
                  maxLength={16}
                  value={customBadgeName}
                  onChange={(e) => setCustomBadgeName(e.target.value.toUpperCase())}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white font-pixel text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  placeholder="E.G. ROBIN"
                />
              </div>

              {/* Role Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-700 block">
                  Design Title / Role
                </label>
                <input
                  type="text"
                  maxLength={28}
                  value={customBadgeRole}
                  onChange={(e) => setCustomBadgeRole(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white font-mono text-xs focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  placeholder="Product Designer"
                />
              </div>

              {/* Lanyard Color Picker */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-700 block">
                  Lanyard Fabric Color
                </label>
                <div className="flex items-center gap-3">
                  {[
                    { color: '#2563eb', label: 'Blue' },
                    { color: '#16a34a', label: 'Emerald' },
                    { color: '#f59e0b', label: 'Amber' },
                    { color: '#e11d48', label: 'Rose' },
                    { color: '#1e293b', label: 'Slate' },
                  ].map((c) => (
                    <button
                      key={c.color}
                      onClick={() => setCustomLanyardColor(c.color)}
                      style={{ backgroundColor: c.color }}
                      className={`w-7 h-7 rounded-full transition-transform cursor-pointer shadow-xs ${
                        customLanyardColor === c.color ? 'ring-3 ring-offset-2 ring-slate-900 scale-110' : ''
                      }`}
                      title={c.label}
                    />
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => {
                    setCustomBadgeName('ALDI');
                    setCustomBadgeRole('Software Engineer & Full-Stack');
                    setCustomLanyardColor('#1d4ed8');
                  }}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-bold rounded transition cursor-pointer"
                >
                  Reset Defaults
                </button>
                <span className="text-xs font-mono text-emerald-600">
                  ✓ Automatically applies to Hero screen!
                </span>
              </div>
            </div>

            {/* Right Preview Frame */}
            <div className="lg:col-span-6 bg-slate-100/80 rounded-xl p-8 border border-slate-200 flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
              <div className="text-center mb-6">
                <span className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider">
                  Live Interactive Physics Demo
                </span>
                <p className="text-[11px] font-hand text-slate-500">
                  Drag around, click barcode to scan, or tap to flip card
                </p>
              </div>

              {/* Centered Hanging Badge */}
              <div className="relative w-full min-h-[300px] flex justify-center items-center scale-90 sm:scale-100">
                <HangingBadge
                  customName={customBadgeName}
                  customRole={customBadgeRole}
                  customLanyardColor={customLanyardColor}
                  className="relative flex justify-center"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOY 2: Pixel Art Scratchpad */}
      {activeToy === 'pixel' && (
        <div className="bg-white/90 p-6 sm:p-10 rounded-2xl border-2 border-slate-800 shadow-xl relative">
          <div className="washi-tape-pink absolute -top-3 left-10 w-24 h-5 rotate-[-2deg]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 font-sans">
                12×12 8-Bit Pixel Canvas
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                Sketch pixel art icons. Choose a swatch below and click squares on the grid.
              </p>

              {/* Swatch palette */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-700 block">
                  Select Color Swatch
                </label>
                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { hex: '#111215', name: 'Ink' },
                    { hex: '#e11d48', name: 'Rose' },
                    { hex: '#2563eb', name: 'Blue' },
                    { hex: '#16a34a', name: 'Green' },
                    { hex: '#f59e0b', name: 'Yellow' },
                    { hex: '#a855f7', name: 'Purple' },
                    { hex: '#ffffff', name: 'Eraser' },
                  ].map((s) => (
                    <button
                      key={s.hex}
                      onClick={() => setActiveColor(s.hex)}
                      style={{ backgroundColor: s.hex }}
                      className={`w-7 h-7 rounded border border-slate-400 transition cursor-pointer shadow-xs ${
                        activeColor === s.hex ? 'ring-2 ring-offset-2 ring-slate-900 scale-110' : ''
                      }`}
                      title={s.name}
                    />
                  ))}
                </div>
              </div>

              {/* Controls */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={handleClearPixels}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-mono text-xs font-bold transition cursor-pointer"
                >
                  Clear Canvas
                </button>
              </div>
            </div>

            {/* Pixel Grid */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="bg-slate-900 p-4 rounded-xl border-2 border-slate-700 shadow-2xl inline-block">
                <div
                  className="grid gap-[2px] bg-slate-800 p-1 rounded border border-slate-700"
                  style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
                >
                  {pixelGrid.map((color, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleCellClick(idx)}
                      style={{ backgroundColor: color }}
                      className="w-5 h-5 sm:w-6 sm:h-6 rounded-xs hover:opacity-85 transition-opacity cursor-pointer border border-black/10"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOY 3: Sticker Board */}
      {activeToy === 'stickers' && (
        <div className="bg-white/90 p-6 sm:p-10 rounded-2xl border-2 border-slate-800 shadow-xl relative">
          <div className="washi-tape-blue absolute -top-3 left-10 w-24 h-5 rotate-[2deg]" />

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 font-sans">
                  Sticker Notebook Corkboard
                </h2>
                <p className="text-xs text-slate-600 font-mono">
                  Click any sticker to slap it on the memo sheet!
                </p>
              </div>
              <button
                onClick={handleClearStickers}
                className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded text-xs font-mono font-bold transition cursor-pointer self-start"
              >
                Clear Stickers
              </button>
            </div>

            {/* Sticker Tray */}
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center gap-3 overflow-x-auto">
              <span className="text-xs font-mono font-bold text-amber-900 whitespace-nowrap">
                Ornamen Melayu &amp; Polbeng:
              </span>
              {STICKER_LIBRARY.map((st: { id: string; label: string; color: string }) => (
                <button
                  key={st.id}
                  onClick={() => handleAddSticker({ label: st.label, color: st.color })}
                  className="px-3 py-1.5 bg-white hover:bg-amber-100 rounded-lg border border-amber-300 text-xs font-mono font-bold shadow-xs hover:scale-105 active:scale-95 transition cursor-pointer flex items-center gap-1.5"
                  title={st.label}
                  style={{ color: st.color }}
                >
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: st.color }} />
                  <span>{st.label}</span>
                </button>
              ))}
            </div>

            {/* Corkboard / Paper Canvas */}
            <div className="w-full h-80 bg-[#fdfbf7] rounded-xl border-2 border-dashed border-slate-300 relative overflow-hidden grid-frame">
              {placedStickers.map((sticker) => (
                <motion.div
                  key={sticker.id}
                  drag
                  dragConstraints={{ left: 10, right: 600, top: 10, bottom: 250 }}
                  initial={{ scale: 0, rotate: sticker.rotation }}
                  animate={{ scale: 1, rotate: sticker.rotation }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ left: sticker.x, top: sticker.y }}
                  className="absolute select-none cursor-grab active:cursor-grabbing p-2"
                >
                  <span
                    className="px-3 py-1.5 rounded-lg border shadow-sm font-mono text-xs font-bold bg-white inline-flex items-center gap-1.5"
                    style={{ borderColor: sticker.color, color: sticker.color }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: sticker.color }} />
                    {sticker.label}
                  </span>
                </motion.div>
              ))}

              {placedStickers.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-hand text-lg">
                  Click a sticker from the box above to drop it here!
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TOY 4: Spring Physics & Haptic Sandbox */}
      {activeToy === 'haptics' && (
        <div className="bg-white/90 p-6 sm:p-10 rounded-2xl border-2 border-slate-800 shadow-xl relative">
          <div className="washi-tape-yellow absolute -top-3 left-10 w-24 h-5 rotate-[-2deg]" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 font-sans">
                Spring &amp; Inertia Lab
              </h2>
              <p className="text-xs text-slate-600 font-mono leading-relaxed">
                Test the feel of dampening, elasticity, and micro-bounce used across Robin’s UI interactions.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setBounceCount((c) => c + 1)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-xl shadow-md active:scale-95 transition cursor-pointer"
                >
                  Trigger Spring Pulse ({bounceCount})
                </button>
              </div>
            </div>

            {/* Visual Spring Box */}
            <div className="h-64 bg-slate-900 rounded-xl border border-slate-700 flex items-center justify-center relative overflow-hidden">
              <motion.div
                key={bounceCount}
                initial={{ scale: 0.7, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 10, stiffness: 220 }}
                className="w-24 h-24 bg-amber-400 border-4 border-slate-950 rounded-2xl shadow-xl flex items-center justify-center text-3xl font-pixel select-none cursor-pointer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.85, rotate: -5 }}
              >
                R
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
