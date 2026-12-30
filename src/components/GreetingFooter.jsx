import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';

/**
 * Kartu ucapan penutup bergaya zine diikuti kucing interaktif besar di bagian akhir
 * yang dapat diklik untuk kembali ke halaman pantai.
 */
export default function GreetingFooter({ greeting, onReplay }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="relative mt-24 pb-28 sm:mt-32 sm:pb-32">
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-xl"
      >
        {/* Kartu Ucapan Kertas Zine Off-White */}
        <div
          className="zine-paper-speckle relative isolate border-2 border-[#141118] p-6 text-[#141118] sm:p-9"
          style={{ boxShadow: '8px 8px 0px #8E6BC8' }}
        >
          {/* Selotip sudut bergaya kolase */}
          <span
            className="masking-tape -top-2.5 left-6 -rotate-6"
            style={{ backgroundColor: 'rgba(184, 37, 104, 0.34)' }}
            aria-hidden="true"
          />
          <span
            className="masking-tape -top-2.5 right-6 rotate-6"
            style={{ backgroundColor: 'rgba(78, 184, 62, 0.34)' }}
            aria-hidden="true"
          />

          {/* Header kecil */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141118]/20 pb-3">
            <span className="font-pixel inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-[#B82568] uppercase">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {greeting.eyebrow}
            </span>
            <span className="font-pixel text-[10px] font-bold tracking-[0.08em] text-[#141118]/70 uppercase">
              {greeting.stampCode}
            </span>
          </div>

          {/* Judul Utama Kartu Ucapan */}
          <h2 className="font-emo mt-5 text-xl font-bold leading-snug tracking-tight text-[#141118] sm:text-2xl">
            {greeting.title}
          </h2>

          {/* Isi Pesan Ucapan */}
          <div className="font-y2k mt-5 space-y-4 text-sm font-medium leading-[1.75] text-[#141118]/90 sm:text-[15px]">
            {greeting.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Penutup Pengirim & Penerima */}
          <div className="mt-7 border-t border-dashed border-[#141118]/25 pt-5">
            <div className="space-y-1.5">
              <p className="font-pixel text-[11px] font-bold tracking-[0.06em] text-[#141118]/70 uppercase">
                {greeting.recipientLabel}:{' '}
                <span className="font-emo text-sm font-bold tracking-tight normal-case text-[#141118] sm:text-base">
                  {greeting.recipientName}
                </span>
              </p>
              <p className="font-pixel text-[11px] font-bold tracking-[0.06em] text-[#141118]/70 uppercase">
                {greeting.senderLabel ? `${greeting.senderLabel}: ` : ''}
                <span className="font-emo text-sm font-bold tracking-tight normal-case text-[#B82568] sm:text-base">
                  {greeting.senderName}
                </span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Kucing Besar Tanpa Latar Setelah Letter + Teks & Panah Arah Klik */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 flex flex-col items-center sm:mt-18"
      >
        <div className="mb-3 flex flex-col items-center gap-2 text-center">
          <span
            className="font-y2k border border-[#EFE9DF]/35 bg-[#1A1620] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#EFE9DF] sm:text-sm"
            style={{ boxShadow: '3px 3px 0px #E61E80' }}
          >
            {greeting.replayPrompt || greeting.replayLabel}
          </span>
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ willChange: 'transform' }}
            aria-hidden="true"
          >
            <ArrowDown className="h-6 w-6 text-[#E61E80]" strokeWidth={2.5} />
          </motion.div>
        </div>

        <motion.button
          type="button"
          onClick={onReplay}
          aria-label={greeting.replayLabel}
          whileHover={
            shouldReduceMotion ? undefined : { scale: 1.05, rotate: -2 }
          }
          whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          style={{ willChange: 'transform' }}
          className="cursor-pointer rounded-2xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E61E80] focus-visible:ring-offset-4 focus-visible:ring-offset-[#141118]"
        >
          <img
            src="/images/cat-replay.png"
            alt="Kucing akrobatik untuk kembali ke pantai"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="block h-auto w-64 select-none sm:w-80 md:w-[360px]"
          />
        </motion.button>
      </motion.div>
    </footer>
  );
}
