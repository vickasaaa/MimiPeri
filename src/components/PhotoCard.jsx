import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Stiker dekoratif kecil tanpa teks untuk ditempatkan di sela-sela ruang kosong antar foto.
 */
function GapStickers({ stickers, index, oppositeSide, inlineRow }) {
  const stickerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stickerRef,
    offset: ['start end', 'end start'],
  });

  const travel = index % 2 === 0 ? 22 : -18;
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [travel, -travel]
  );

  const mobileAlign = inlineRow
    ? 'self-center'
    : oppositeSide === 'left'
      ? 'self-start'
      : 'self-end';

  const clusterLayout = inlineRow
    ? 'flex-col items-center justify-center gap-4 sm:gap-7'
    : 'flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-7';

  return (
    <div
      ref={stickerRef}
      className={`flex shrink-0 md:flex-1 md:self-center md:m-0 ${clusterLayout} ${mobileAlign}`}
    >
      {stickers.map((sticker, sIdx) => {
        const staggerClass = inlineRow
          ? sIdx === 0
            ? 'w-24 sm:w-32 md:w-36'
            : 'w-16 sm:w-22 md:w-24'
          : sIdx === 0
            ? sticker.sizeClass
            : sIdx === 1
              ? `${sticker.sizeClass} md:-translate-y-4`
              : `${sticker.sizeClass} md:translate-y-4`;

        return (
          <motion.div
            key={`${sticker.id}-${sIdx}`}
            style={{ y: parallaxY, willChange: 'transform' }}
            className={staggerClass}
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0, rotate: sticker.tilt }
                  : { opacity: 0, scale: 0.86, rotate: sticker.tilt }
              }
              whileInView={{ opacity: 1, scale: 1, rotate: sticker.tilt }}
              whileHover={
                shouldReduceMotion ? undefined : { scale: 1.09, rotate: 0 }
              }
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={sticker.src}
                alt={sticker.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`block h-auto w-full select-none ${sticker.roundedClass}`}
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * Kartu foto tunggal maupun strip gabungan (foto berlatar & baju sama)
 * dengan 1 kotak kecil kata-kata di bawahnya serta stiker di sela-sela ruang tersisa.
 */
export default function PhotoCard({ photo, rowStickers = [], index }) {
  const rowRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  const travel = index % 2 === 0 ? 12 : 18;
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [travel, -travel]
  );

  const frameList =
    photo.frames && photo.frames.length > 0 ? photo.frames : [photo.src];

  // Ukuran adaptif sesuai jenis strip, kolase kotak 2x2, atau foto tunggal
  const widthClass =
    photo.shape === 'strip' || photo.shape === 'portrait-strip'
      ? 'w-[172px] sm:w-[218px]'
      : photo.shape === 'mixed-strip'
        ? 'w-full max-w-[260px] sm:max-w-[300px]'
        : photo.shape === 'double-strip'
          ? 'w-full max-w-[305px] sm:max-w-[390px]'
          : photo.shape === 'landscape-strip'
            ? 'w-full max-w-[265px] sm:max-w-[310px]'
            : photo.shape === 'grid-2x2'
              ? 'w-full max-w-[335px] sm:max-w-[440px]'
              : photo.shape === 'portrait'
                ? 'w-full max-w-[265px] sm:max-w-[305px]'
                : 'w-full max-w-[330px] sm:max-w-[420px]';

  const isRightAligned = photo.align === 'right';
  const isCentered = photo.align === 'center';
  const isNarrowStrip =
    photo.shape === 'strip' || photo.shape === 'portrait-strip';
  const isTwoCol =
    photo.shape === 'grid-2x2' || photo.shape === 'double-strip';

  const rowDirectionClass = isCentered
    ? 'flex-col items-center justify-center'
    : isNarrowStrip
      ? isRightAligned
        ? 'flex-row-reverse items-center justify-between gap-4 sm:gap-8'
        : 'flex-row items-center justify-between gap-4 sm:gap-8'
      : isRightAligned
        ? 'flex-col items-end md:flex-row-reverse md:items-center md:justify-between gap-6 md:gap-10'
        : 'flex-col items-start md:flex-row md:items-center md:justify-between gap-6 md:gap-10';

  return (
    <article
      ref={rowRef}
      className={`relative flex w-full ${rowDirectionClass}`}
    >
      {/* Foto Tunggal atau Strip 2-Frame + 1 Box Kecil Kata-Kata di Bawahnya */}
      <motion.div
        style={{ y: parallaxY, willChange: 'transform' }}
        className={`shrink-0 ${widthClass}`}
      >
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24, scale: 0.97 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Bingkai Foto / Strip Minimalis */}
          <div
            className="relative border border-[#EFE9DF]/25 bg-[#1A1620] p-1.5 sm:p-2"
            style={{
              transform: `rotate(${photo.tilt}deg)`,
              boxShadow: `4px 4px 0px ${photo.accent}`,
            }}
          >
            <div
              className={
                isTwoCol
                  ? 'grid grid-cols-2 gap-1.5 sm:gap-2'
                  : 'flex flex-col gap-1.5 sm:gap-2'
              }
            >
              {frameList.map((frameSrc, frameIdx) => (
                <img
                  key={frameSrc}
                  src={frameSrc}
                  alt={
                    frameList.length > 1
                      ? `${photo.alt} (${frameIdx + 1})`
                      : photo.alt
                  }
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="block h-auto w-full select-none"
                />
              ))}
            </div>
          </div>

          {/* 1 Box Kecil Kata-Kata di Bawah Foto / Strip */}
          <div
            className="mt-3 border border-[#EFE9DF]/25 bg-[#1A1620]/95 px-3 py-2"
            style={{
              boxShadow: `3px 3px 0px ${photo.accent}`,
            }}
          >
            <div className="flex items-start gap-2.5">
              <span
                className="font-pixel mt-0.5 shrink-0 text-[11px] font-bold tracking-wider"
                style={{ color: photo.accent }}
              >
                {photo.number}
              </span>
              <p className="font-y2k text-[13px] font-normal leading-relaxed text-[#EFE9DF]/95 sm:text-sm">
                {photo.caption}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Elemen Stiker Tambahan di Sela-Sela Ruang Tersisa */}
      {rowStickers.length > 0 && (
        <GapStickers
          stickers={rowStickers}
          index={index}
          oppositeSide={isRightAligned ? 'left' : 'right'}
          inlineRow={isNarrowStrip}
        />
      )}
    </article>
  );
}
