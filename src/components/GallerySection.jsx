import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import PhotoCard from './PhotoCard';
import GreetingFooter from './GreetingFooter';

/**
 * Bintang vektor 4-sudut halus sebagai detail tekstur latar dinding.
 */
function WallSparkle({ color = '#8E6BC8', className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Halaman 2: 17 foto utama beserta box kata-kata kecil di bawah masing-masing foto,
 * dipadukan dengan 10 elemen stiker tempel di sela-sela ruang yang tersisa.
 */
export default function GallerySection({
  pageTitle,
  headerStickers = [],
  footerStickers = [],
  photos,
  stickers,
  greeting,
  onReplay,
}) {
  const wallTrackRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wallTrackRef,
    offset: ['start start', 'end end'],
  });

  const resolvedHeaderStickers = headerStickers
    .map((id) => stickers[id])
    .filter(Boolean);
  const resolvedFooterStickers = footerStickers
    .map((id) => stickers[id])
    .filter(Boolean);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.15 : 0.34, ease: 'easeOut' }}
      aria-label="Halaman Foto dan Ucapan"
      className="font-y2k relative min-h-screen w-full overflow-x-clip bg-[#141118] text-[#EFE9DF]"
    >
      {/* Background dinding grunge multi-zona lembut tanpa blur berat */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 15% 18%, rgba(142, 107, 200, 0.14) 0%, transparent 42%),
            radial-gradient(circle at 86% 36%, rgba(184, 37, 104, 0.13) 0%, transparent 40%),
            radial-gradient(circle at 22% 72%, rgba(78, 184, 62, 0.09) 0%, transparent 38%),
            linear-gradient(180deg, #141118 0%, #17131D 50%, #141118 100%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Tekstur halftone dot & grain dinding zine */}
      <div
        className="zine-halftone-dark pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />
      <div
        className="zine-noise-layer pointer-events-none fixed inset-0 z-0 opacity-[0.07]"
        aria-hidden="true"
      />

      {/* Indikator progres gulir vertikal tipis di sisi kanan */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 right-1.5 z-30 -translate-y-1/2 sm:right-5"
      >
        <div className="relative h-28 w-[3px] overflow-hidden rounded-full bg-[#EFE9DF]/15 sm:h-36">
          <motion.div
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#8E6BC8] via-[#E61E80] to-[#4EB83E]"
            style={{ scaleY: scrollYProgress, willChange: 'transform' }}
          />
        </div>
      </div>

      {/* Konten Foto Utama + Stiker Sela-Sela + Kartu Ucapan Penutup */}
      <div
        ref={wallTrackRef}
        className="relative z-10 mx-auto max-w-4xl pl-4 pr-7 pt-12 sm:px-10 sm:pt-16"
      >
        {/* Judul Pembuka Halaman Sebelum Foto Digulir + Stiker Pengapit */}
        <header className="relative mb-8 text-center sm:mb-12">
          {/* Stiker-stiker kecil meramaikan sudut sekitar judul */}
          {resolvedHeaderStickers.length > 0 && (
            <div
              className="mb-5 flex flex-wrap items-center justify-center gap-4 sm:mb-6 sm:gap-8"
              aria-hidden="true"
            >
              {resolvedHeaderStickers.map((stk) => (
                <img
                  key={stk.id}
                  src={stk.src}
                  alt=""
                  loading="eager"
                  draggable={false}
                  style={{ transform: `rotate(${stk.tilt}deg)` }}
                  className="h-auto w-14 select-none sm:w-20"
                />
              ))}
            </div>
          )}

          <h1
            className="font-emo mx-auto max-w-2xl text-2xl font-bold leading-snug tracking-tight text-[#EFE9DF] sm:text-4xl md:text-5xl md:leading-tight"
            style={{ textShadow: '3px 3px 0px #B82568' }}
          >
            {pageTitle}
          </h1>
          <div
            className="mx-auto mt-4 flex items-center justify-center gap-3"
            aria-hidden="true"
          >
            <span className="h-[2px] w-12 bg-[#8E6BC8]" />
            <WallSparkle color="#E61E80" className="h-3.5 w-3.5" />
            <span className="h-[2px] w-12 bg-[#4EB83E]" />
          </div>
        </header>

        {/* Penanda panah gulir minimalis */}
        <div className="mb-8 flex justify-center sm:mb-12" aria-hidden="true">
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ willChange: 'transform' }}
          >
            <ArrowDown className="h-5 w-5 text-[#EFE9DF]/45" />
          </motion.div>
        </div>

        {/* Kolase Vertikal Foto + Stiker Pengisi Sela-Sela */}
        <div className="relative flex flex-col gap-14 sm:gap-20">
          <WallSparkle
            color="#9D7AD2"
            className="pointer-events-none absolute top-2 right-6 h-4 w-4 opacity-45"
          />
          <WallSparkle
            color="#FFF200"
            className="pointer-events-none absolute top-[18%] left-4 h-3.5 w-3.5 opacity-40"
          />
          <WallSparkle
            color="#E61E80"
            className="pointer-events-none absolute top-[35%] left-8 h-4 w-4 opacity-45"
          />
          <WallSparkle
            color="#4EB83E"
            className="pointer-events-none absolute top-[54%] right-8 h-4 w-4 opacity-40"
          />
          <WallSparkle
            color="#8E6BC8"
            className="pointer-events-none absolute top-[72%] left-6 h-3.5 w-3.5 opacity-40"
          />
          <WallSparkle
            color="#EFE9DF"
            className="pointer-events-none absolute bottom-10 left-10 h-3.5 w-3.5 opacity-35"
          />

          {photos.map((photo, index) => {
            const ids = photo.stickerIds
              ? photo.stickerIds
              : photo.stickerId
                ? [photo.stickerId]
                : [];
            const rowStickers = ids.map((id) => stickers[id]).filter(Boolean);

            return (
              <PhotoCard
                key={photo.id}
                photo={photo}
                rowStickers={rowStickers}
                index={index}
              />
            );
          })}
        </div>

        {/* Deretan stiker sebelum kartu ucapan penutup */}
        {resolvedFooterStickers.length > 0 && (
          <div
            className="mt-16 flex flex-wrap items-center justify-center gap-5 sm:mt-20 sm:gap-8"
            aria-hidden="true"
          >
            {resolvedFooterStickers.map((stk) => (
              <img
                key={stk.id}
                src={stk.src}
                alt=""
                loading="lazy"
                draggable={false}
                style={{ transform: `rotate(${stk.tilt}deg)` }}
                className="h-auto w-16 select-none sm:w-24"
              />
            ))}
          </div>
        )}

        {/* Kartu Ucapan Penutup Setelah Selesai Menggulir */}
        <GreetingFooter greeting={greeting} onReplay={onReplay} />
      </div>
    </motion.section>
  );
}
