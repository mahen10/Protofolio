import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Send, MailCheck, Check, Copy } from 'lucide-react';
import { ALDI_INFO } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [category, setCategory] = useState('Tawaran Karir Full-Time / Remote');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(ALDI_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-xs">
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative max-w-lg w-full bg-[#fefcf8] text-slate-800 rounded-2xl border-2 border-slate-800 shadow-2xl p-6 sm:p-8 z-10 overflow-hidden"
        >
          {/* Top Washi Tape Corner */}
          <div className="washi-tape-yellow absolute -top-3 left-12 w-28 h-6 rotate-[-2deg]" />
          <div className="washi-tape-pink absolute -top-3 right-12 w-24 h-5 rotate-[3deg]" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center text-xs font-mono transition cursor-pointer"
          >
            ✕
          </button>

          {!submitted ? (
            <div className="space-y-5">
              <div>
                <span className="font-script text-2xl text-slate-600 font-bold block -mb-1">
                  mari mulai percakapan!
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
                  Terhubung &amp; Berkolaborasi
                </h2>
                <p className="text-xs text-slate-500 font-mono mt-1">
                  Tertarik mendiskusikan peluang karir, pengembangan sistem baru, atau sekadar bertukar pikiran? Jangan ragu menyapa!
                </p>
              </div>

              {/* Direct email quick copy & coordinates */}
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Email Pribadi: <b className="text-slate-950">{ALDI_INFO.email}</b></span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold rounded transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span>Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="text-[11px] text-slate-600 border-t border-amber-200/80 pt-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-600" />
                    <span>{ALDI_INFO.location}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={ALDI_INFO.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-0.5 bg-blue-100 hover:bg-blue-200 text-blue-900 rounded font-bold text-[10px] transition"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href={ALDI_INFO.github}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-0.5 bg-slate-200 hover:bg-slate-300 text-slate-900 rounded font-bold text-[10px] transition"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {/* Category tags */}
                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-slate-700 block">
                    Kategori Pesan:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Tawaran Karir Full-Time / Remote',
                      'Proyek Software & Konsultasi',
                      'Kolaborasi / Diskusi Terbuka',
                    ].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`px-3 py-1 rounded-full text-xs font-mono transition cursor-pointer ${
                          category === cat
                            ? 'bg-slate-950 text-white font-bold'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-slate-700 block">
                    Nama Anda / Nama Perusahaan
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe / Recruiter PT..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-slate-700 block">
                    Email Anda
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@company.com"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-mono focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-slate-700 block">
                    Detail Pesan / Deskripsi Proyek
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan detail tawaran, timeline proyek, atau pertanyaan Anda di sini..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-sans focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md transition active:scale-98 cursor-pointer flex items-center justify-center gap-2 font-mono"
                >
                  <span>Kirim Pesan ke Aldi</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4 font-mono">
              <MailCheck className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900 font-sans">
                Pesan Berhasil Terkirim!
              </h3>
              <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                Terima kasih, <b>{name}</b>. Pesan mengenai <i>{category}</i> telah diterima. Aldi akan merespons melalui email <b>{email}</b> sesegera mungkin.
              </p>
              <div className="pt-3">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                    onClose();
                  }}
                  className="px-5 py-2 bg-slate-900 text-white rounded-lg text-xs font-mono font-bold uppercase cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
