import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Award,
  ShieldCheck,
  Calendar,
  Building2,
  UserCheck,
  FileCheck2,
  Check,
  Copy,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { Credential } from '../types';

interface CredentialDetailModalProps {
  credential: Credential | null;
  onClose: () => void;
}

export const CredentialDetailModal: React.FC<CredentialDetailModalProps> = ({
  credential,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!credential) return null;

  const handleCopyId = () => {
    navigator.clipboard?.writeText(credential.credentialNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const getCategoryColor = () => {
    switch (credential.category) {
      case 'championship':
        return {
          bg: 'bg-amber-500',
          gradient: 'from-amber-500 to-yellow-600',
          border: 'border-amber-300',
          text: 'text-amber-900',
          lightBg: 'bg-amber-50',
          sealBg: 'bg-amber-500 text-amber-950',
        };
      case 'certification':
        return {
          bg: 'bg-blue-600',
          gradient: 'from-blue-600 to-indigo-700',
          border: 'border-blue-300',
          text: 'text-blue-900',
          lightBg: 'bg-blue-50',
          sealBg: 'bg-blue-600 text-white',
        };
      case 'internship':
        return {
          bg: 'bg-emerald-600',
          gradient: 'from-emerald-600 to-teal-700',
          border: 'border-emerald-300',
          text: 'text-emerald-900',
          lightBg: 'bg-emerald-50',
          sealBg: 'bg-emerald-600 text-white',
        };
      case 'academic':
        return {
          bg: 'bg-purple-600',
          gradient: 'from-purple-600 to-violet-800',
          border: 'border-purple-300',
          text: 'text-purple-900',
          lightBg: 'bg-purple-50',
          sealBg: 'bg-purple-600 text-white',
        };
      default:
        return {
          bg: 'bg-slate-700',
          gradient: 'from-slate-700 to-slate-900',
          border: 'border-slate-300',
          text: 'text-slate-900',
          lightBg: 'bg-slate-50',
          sealBg: 'bg-slate-800 text-white',
        };
    }
  };

  const colors = getCategoryColor();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm cursor-pointer"
        />

        {/* Certificate Inspection Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: 'spring', damping: 24, stiffness: 260 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-4 border-slate-900 overflow-hidden my-auto z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Security Guilloche Bar */}
          <div className={`h-3 bg-gradient-to-r ${colors.gradient} w-full`} />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer z-20 active:scale-95 shadow-xs"
            aria-label="Tutup Detail"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-slate-200 bg-slate-50/70">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase ${colors.lightBg} ${colors.text} border ${colors.border}`}>
                {credential.rankBadge}
              </span>
              <span className="flex items-center gap-1 text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                Terverifikasi Resmi
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans leading-tight">
              {credential.title}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-slate-600 mt-1 font-semibold">
              {credential.subtitle}
            </p>
          </div>

          {/* Modal Body: Certificate Inspector */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[72vh] overflow-y-auto">
            {/* Recipient & Decree Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-slate-500" />
                  Nama Penerima / Recipient
                </span>
                <p className="font-bold text-slate-900 font-sans text-sm">
                  {credential.recipient || 'M. Aldi Mahendra (NIM: 6304221465)'}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-slate-500" />
                  Lembaga / Penyelenggara
                </span>
                <p className="font-bold text-slate-900 font-sans text-sm">
                  {credential.issuer}
                </p>
              </div>

              <div className="space-y-1 sm:col-span-2 pt-2 border-t border-slate-200/80">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block flex items-center gap-1">
                    <FileCheck2 className="w-3 h-3 text-slate-500" />
                    Nomor SK / Credential ID
                  </span>
                  <button
                    onClick={handleCopyId}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-blue-600 hover:text-blue-800 cursor-pointer font-bold transition"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-600">Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin No. SK</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="font-mono text-xs sm:text-sm font-bold text-slate-800 bg-white px-3 py-1.5 rounded-lg border border-slate-200 select-all">
                  {credential.credentialNumber}
                </p>
              </div>

              <div className="space-y-1 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-500" />
                  Tanggal Terbit / Pelaksanaan
                </span>
                <p className="text-xs sm:text-sm font-mono text-slate-800 font-bold">
                  {credential.date}
                </p>
              </div>

              <div className="space-y-1 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block flex items-center gap-1">
                  <Award className="w-3 h-3 text-slate-500" />
                  Pejabat Penandatangan / Authority
                </span>
                <p className="text-xs sm:text-sm text-slate-800 font-sans font-bold">
                  {credential.signatory || 'Pimpinan Berwenang'}
                </p>
              </div>
            </div>

            {/* Achievement Overview & Scope */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Achievement Overview &amp; Scope
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed font-sans bg-amber-50/50 p-4 rounded-xl border border-amber-200/70">
                {credential.overview || credential.description}
              </p>
            </div>

            {/* Verified Competencies & Topics */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                Verified Competencies &amp; Topics
              </h4>
              <div className="flex flex-wrap gap-2">
                {credential.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono text-xs font-medium border border-slate-200 transition"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Official Document Status Badge */}
            <div className="p-4 rounded-xl bg-slate-900 text-white flex items-center justify-between gap-3 shadow-inner">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-400/40 shrink-0">
                  <FileCheck2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                    Status Dokumen Resmi
                  </span>
                  <p className="text-xs font-mono text-emerald-300 font-bold">
                    {credential.statusDokumen || credential.verifiedLabel}
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-block text-[10px] font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
                Polbeng • RPL
              </span>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-500">
              M. Aldi Mahendra — Portfolio 2026
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer active:scale-95 shadow-xs"
            >
              Tutup Pratinjau
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
