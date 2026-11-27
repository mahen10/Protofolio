import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { ALDI_INFO, ALDI_PHOTO } from '../data/portfolioData';

interface HangingBadgeProps {
  customName?: string;
  customRole?: string;
  customPhoto?: string;
  customLanyardColor?: string;
  className?: string;
}

export const HangingBadge: React.FC<HangingBadgeProps> = ({
  customName = ALDI_INFO.shortName,
  customRole = 'Software Engineer & Full-Stack',
  customPhoto = ALDI_PHOTO,
  customLanyardColor = '#1d4ed8', // Royal Sapphire Blue woven strap
  className = '',
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);

  // Motion values for direct drag tracking
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Responsive spring physics: lively pendulum sway with natural elastic bounce
  const smoothX = useSpring(dragX, { damping: 14, stiffness: 130, mass: 0.75 });
  const smoothY = useSpring(dragY, { damping: 15, stiffness: 140, mass: 0.75 });

  // Dynamic realistic angular tilt when swinging left/right
  const badgeRotate = useTransform(smoothX, [-100, 0, 100], [-18, 0, 18]);
  const badgeSkew = useTransform(smoothX, [-100, 0, 100], [-3, 0, 3]);

  // High anchor coordinates (reaching high above into top edge of viewport)
  const anchorY = -140;
  // Card mt-28 = 112px. Metal collar starts at 106px and ends at 120px.
  // clipBaseY = 118 places the strap tip 12px deep inside the metal crimp clamp.
  const clipBaseY = 118;

  // Left strap curve (loop around neck, left side)
  // Strictly bound to dragX and dragY (instant, 0-lag lock to the clip)
  const leftStrapPath = useTransform([dragX, dragY, smoothX], ([x, y, sx]) => {
    const numX = Number(x);
    const numY = Number(y);
    const numSx = Number(sx);
    const startX = 80;
    const endX = 100 + numX;
    const endY = clipBaseY + numY;
    const midX = (startX + endX) / 2 + (numSx - numX) * 0.3 - 4;
    const tension = Math.max(0.35, 1 - numY * 0.003);
    const midY = (anchorY + endY) / 2 + 25 * tension;
    return `M ${startX} ${anchorY} Q ${midX} ${midY} ${endX} ${endY}`;
  });

  // Right strap curve (loop around neck, right side)
  // Strictly bound to dragX and dragY (instant, 0-lag lock to the clip)
  const rightStrapPath = useTransform([dragX, dragY, smoothX], ([x, y, sx]) => {
    const numX = Number(x);
    const numY = Number(y);
    const numSx = Number(sx);
    const startX = 120;
    const endX = 100 + numX;
    const endY = clipBaseY + numY;
    const midX = (startX + endX) / 2 + (numSx - numX) * 0.3 + 4;
    const tension = Math.max(0.35, 1 - numY * 0.003);
    const midY = (anchorY + endY) / 2 + 25 * tension;
    return `M ${startX} ${anchorY} Q ${midX} ${midY} ${endX} ${endY}`;
  });

  // Play crisp scanner beep using Web Audio API
  const handleScanBarcode = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1760, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(2600, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.14);
    } catch {
      // Audio not supported or blocked
    }

    setScanMessage('ID #28711-ALDI: IPK 3.71 Cum Laude • Polbeng RPL');
    setTimeout(() => {
      setScanMessage(null);
    }, 3200);
  };

  return (
    <div
      className={`select-none pointer-events-auto ${className}`}
      data-purpose="realistic-hanging-badge"
    >
      <div className="relative flex flex-col items-center w-[180px] sm:w-[200px]">
        {/* Realistic SVG Dual Woven Fabric Lanyard Straps (EXACTLY TWO STRAPS) */}
        <svg
          className="absolute top-0 left-0 w-[180px] sm:w-[200px] h-[480px] overflow-visible pointer-events-none z-10"
          viewBox="0 0 200 480"
        >
          <defs>
            {/* Lanyard Fabric Gradient */}
            <linearGradient id="lanyardFabricGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="35%" stopColor={customLanyardColor} />
              <stop offset="70%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#172554" />
            </linearGradient>

            {/* Depth drop shadow for lanyard ribbon */}
            <filter id="lanyardShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="1" dy="3" stdDeviation="2.5" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* Top Breakaway Safety Buckle Ring */}
          <g transform={`translate(100, ${anchorY})`} filter="url(#lanyardShadow)">
            <ellipse cx="0" cy="0" rx="28" ry="6" fill="#1e293b" />
            <ellipse cx="0" cy="0" rx="24" ry="4" fill="#334155" />
          </g>

          {/* 1. Left Ribbon Drop Shadow */}
          <motion.path
            d={leftStrapPath}
            fill="none"
            stroke="rgba(15, 23, 42, 0.2)"
            strokeWidth="18"
            strokeLinecap="round"
            filter="url(#lanyardShadow)"
          />

          {/* 2. Right Ribbon Drop Shadow */}
          <motion.path
            d={rightStrapPath}
            fill="none"
            stroke="rgba(15, 23, 42, 0.2)"
            strokeWidth="18"
            strokeLinecap="round"
            filter="url(#lanyardShadow)"
          />

          {/* 3. Left Ribbon Strap (Woven Fabric) */}
          <motion.path
            d={leftStrapPath}
            fill="none"
            stroke="url(#lanyardFabricGrad)"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Left Ribbon Edge Stitching */}
          <motion.path
            d={leftStrapPath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />

          {/* 4. Right Ribbon Strap (Woven Fabric) */}
          <motion.path
            d={rightStrapPath}
            fill="none"
            stroke="url(#lanyardFabricGrad)"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Right Ribbon Edge Stitching */}
          <motion.path
            d={rightStrapPath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        </svg>

        {/* Hanging Badge Card with Natural Pendulum Physics */}
        <motion.div
          drag
          dragSnapToOrigin={true}
          dragConstraints={{ left: -80, right: 80, top: -30, bottom: 80 }}
          dragElastic={0.25}
          style={{
            x: dragX,
            y: dragY,
            rotate: badgeRotate,
            skewX: badgeSkew,
            transformOrigin: '50% 0px',
          }}
          whileHover={{ scale: 1.025 }}
          whileTap={{ cursor: 'grabbing', scale: 1.035 }}
          transition={{ type: 'spring', damping: 15, stiffness: 140 }}
          className="flex flex-col items-center cursor-grab mt-28 z-20 relative"
        >
          {/* Metal Carabiner Clip Clasp Mechanism - Perfectly connected with the lanyard end */}
          <div className="relative flex flex-col items-center -mb-2 z-10 pointer-events-none">
            {/* Metal Crimp Collar that securely clamps around the blue fabric strap */}
            <div className="w-6 h-3.5 bg-gradient-to-r from-slate-400 via-slate-100 to-slate-400 rounded-xs border border-slate-600 shadow-md flex items-center justify-center -mt-1.5">
              <div className="w-4 h-1 bg-slate-700/40 rounded-full" />
            </div>

            {/* Rotating Swivel Ring */}
            <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-400 bg-gradient-to-b from-slate-200 to-slate-300 shadow-xs -mt-0.5" />

            {/* Spring Hook Trigger Clip */}
            <div className="w-2.5 h-4 bg-gradient-to-b from-slate-300 via-slate-100 to-slate-400 border border-slate-600 rounded-b shadow-sm -mt-0.5 relative">
              <div className="absolute right-0 top-1 w-0.5 h-2 bg-slate-700/60 rounded-xs" />
            </div>

            {/* Clasp Loop Ring through the slot */}
            <div className="w-2.5 h-3.5 border-2 border-slate-500 rounded-full -mt-1 bg-transparent" />
          </div>

          {/* Hanging Plastic ID Badge Holder */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            title="Tarik tali atau klik kartu untuk membalik!"
            className="w-38 sm:w-42 md:w-44 bg-white/95 backdrop-blur-sm p-1.5 sm:p-2 pt-1 pb-2.5 sm:pb-3 rounded-2xl border-2 border-slate-400/80 shadow-2xl relative transition-all duration-300 hover:shadow-blue-500/25 hover:border-blue-400"
            style={{ perspective: 1000 }}
          >
            {/* Lanyard Punch Slot Hole */}
            <div className="w-8 h-2 bg-slate-800 rounded-full mx-auto my-1 border border-slate-400 shadow-inner" />

            {/* Interactive Flip Badge Body */}
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: 'spring', damping: 17 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="w-full relative"
            >
              {/* FRONT OF BADGE */}
              <div
                className={`bg-white rounded-xl border border-slate-300 overflow-hidden shadow-sm flex flex-col transition-opacity ${
                  isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                {/* Header with graduation date */}
                <div
                  className="text-white px-2.5 py-1 flex items-center justify-between font-mono text-[9px] font-bold tracking-wider"
                  style={{ backgroundColor: customLanyardColor }}
                >
                  <span>28 . 08</span>
                  <div className="h-1.5 w-6 bg-white/40 rounded-full" />
                  <span>2026</span>
                </div>

                {/* Portrait Photo Container */}
                <div className="p-2 bg-slate-50 flex flex-col items-center relative group">
                  <div className="w-full aspect-[3/4] bg-red-600 rounded border-2 border-slate-800 overflow-hidden relative shadow-inner">
                    <img
                      src={customPhoto}
                      alt={`${customName} Pas Foto Resmi`}
                      className="w-full h-full object-cover object-top pointer-events-none"
                    />
                    {/* Holographic sheen overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </div>
                  {/* Small role label tag */}
                  <div className="mt-1.5 w-full flex items-center justify-between text-[8px] font-mono font-bold text-slate-600">
                    <span className="truncate max-w-[85px] uppercase">{customName}</span>
                    <span className="text-emerald-700 font-bold">IPK 3.71</span>
                  </div>
                </div>

                {/* Bottom Barcode & Tech Strip */}
                <div
                  onClick={handleScanBarcode}
                  title="Klik barcode untuk memindai!"
                  className="bg-slate-900 px-2 py-1.5 flex flex-col items-center justify-center border-t border-slate-700 cursor-pointer hover:bg-slate-800 transition"
                >
                  {/* Barcode Lines Simulation */}
                  <div className="h-4 w-full bg-white px-1 py-0.5 rounded-xs flex items-stretch justify-between gap-[1px]">
                    <span className="w-0.5 bg-black h-full" />
                    <span className="w-1 bg-black h-full" />
                    <span className="w-0.5 bg-black h-full" />
                    <span className="w-1.5 bg-black h-full" />
                    <span className="w-0.5 bg-black h-full" />
                    <span className="w-1 bg-black h-full" />
                    <span className="w-0.5 bg-black h-full" />
                    <span className="w-2 bg-black h-full" />
                    <span className="w-0.5 bg-black h-full" />
                    <span className="w-1 bg-black h-full" />
                    <span className="w-0.5 bg-black h-full" />
                    <span className="w-1.5 bg-black h-full" />
                    <span className="w-0.5 bg-black h-full" />
                  </div>
                </div>
              </div>

              {/* BACK OF BADGE */}
              <div
                className={`absolute inset-0 bg-slate-900 text-white rounded-xl border border-slate-700 overflow-hidden shadow-sm flex flex-col p-3 [transform:rotateY(180deg)] ${
                  !isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-700 pb-1.5">
                  <span className="text-[9px] font-mono text-emerald-400 font-bold">CUM LAUDE 3.71</span>
                  <span className="text-[8px] font-mono text-slate-400">POLBENG RPL</span>
                </div>
                <div className="py-2 flex-1 flex flex-col justify-center space-y-1 text-left font-mono text-[9px]">
                  <p className="text-slate-400 text-[8px]">ENGINEER NAME:</p>
                  <p className="font-bold text-white text-[10px] font-pixel leading-tight">M. ALDI MAHENDRA</p>
                  <p className="text-amber-300 text-[8px] leading-tight">{customRole}</p>
                  <div className="pt-1 border-t border-slate-800 text-[8px] text-slate-400 space-y-0.5">
                    <p className="text-emerald-300 font-semibold">[PRESTASI] Juara 3 KMIPN Nasional</p>
                    <p>[DOMISILI] Bantan Tengah, Bengkalis</p>
                    <p className="text-blue-300">STACK: WebGIS • Python • React</p>
                  </div>
                </div>
                <div className="pt-1.5 border-t border-slate-700 flex justify-between items-center text-[8px] font-mono text-slate-400">
                  <span>[RFID VERIFIED]</span>
                  <span className="text-amber-400 font-bold">BALIK ↺</span>
                </div>
              </div>
            </motion.div>

            {/* Interactive Hint */}
            <div className="mt-1 text-center">
              <span className="text-[8px] font-mono text-slate-400 hover:text-slate-600 transition">
                {isFlipped ? 'Klik untuk membalik ke depan' : 'Tarik tali • klik untuk membalik'}
              </span>
            </div>

            {/* Scan Popover Toast */}
            {scanMessage && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-emerald-300 border border-emerald-500/60 px-2 py-0.5 rounded text-[10px] font-mono shadow-lg z-30"
              >
                {scanMessage}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
