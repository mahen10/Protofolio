import React from 'react';
import { ALDI_INFO } from '../data/portfolioData';

interface FooterProps {
  onBackToTop: () => void;
  onOpenContact: () => void;
  onOpenCV: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onBackToTop,
  onOpenContact,
  onOpenCV,
}) => {
  return (
    <footer className="pt-8 pb-12 border-t border-dashed border-slate-300 text-center font-mono text-xs text-slate-500 space-y-3">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-700">
          © 2026 <b>{ALDI_INFO.name}</b> • D4 RPL Polbeng (IPK {ALDI_INFO.gpa} Cum Laude).
        </p>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <button
            onClick={onBackToTop}
            className="hover:text-slate-900 transition cursor-pointer font-bold"
          >
            Kembali ke Atas ↑
          </button>
          <span>•</span>
          <button
            onClick={onOpenCV}
            className="hover:text-amber-800 text-amber-900 transition cursor-pointer font-bold"
          >
            CV ATS PDF
          </button>
          <span>•</span>
          <button
            onClick={onOpenContact}
            className="hover:text-slate-900 transition cursor-pointer font-bold"
          >
            {ALDI_INFO.email}
          </button>
        </div>
      </div>
      <p className="text-[11px] text-slate-400">
        Bantan Tengah, Kec. Bantan, Kab. Bengkalis, Riau, Indonesia (28711) • 1°28&apos;N 102°17&apos;E
      </p>
    </footer>
  );
};
