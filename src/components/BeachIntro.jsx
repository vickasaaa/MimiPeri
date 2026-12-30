import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

/**
 * Siluet burung camar pantai dengan kepakan sayap lembut.
 */
function CoastalBird({ bird }) {
  return (
    <div
      className={`pointer-events-none absolute left-0 ${
        bird.direction === 'left' ? 'animate-bird-left' : 'animate-bird-right'
      }`}
      style={{
        top: bird.top,
        animationDuration: bird.duration,
        animationDelay: bird.delay,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 36"
        style={{
          width: `${bird.size}px`,
          height: 'auto',
          opacity: bird.opacity,
          transform: bird.direction === 'left' ? 'scaleX(-1)' : undefined,
        }}
        className="text-[#3C4654]"
      >
        <ellipse cx="32" cy="18" rx="4.2" ry="1.6" fill="currentColor" />
        <path
          d="M35 17.4 Q39 16.5 41.5 17.7 Q38.5 19.1 35 18.7 Z"
          fill="currentColor"
        />

        <g
          className="animate-wing-left"
          style={{ animationDuration: bird.flapDuration }}
        >
          <path
            d="M31 18 C25 10.5 15 8.5 4 11.5 C12 12.8 21 15 31 19 Z"
            fill="currentColor"
          />
        </g>
        <g
          className="animate-wing-right"
          style={{ animationDuration: bird.flapDuration }}
        >
          <path
            d="M33 18 C39 10.5 49 8.5 60 11.5 C52 12.8 43 15 33 19 Z"
            fill="currentColor"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Halaman 1: Pantai real-life dengan matahari sunset bernuansa oranye hangat
 * yang berputar, kawanan burung melintas di belakang matahari, serta petunjuk teks + panah.
 */
export default function BeachIntro({
  isSunDismissed,
  onSunClick,
  heroLine1 = 'Play U+Me =<3',
  heroLine2 = 'by Olivia Rodrigo when u open this',
  sunAriaLabel,
  sunPrompt = 'Klik mataharinya',
}) {
  const shouldReduceMotion = useReducedMotion();

  const birds = [
    {
      id: 'bird-1',
      top: '45.5%',
      direction: 'right',
      duration: '22s',
      delay: '-7s',
      flapDuration: '0.88s',
      size: 36,
      opacity: 0.72,
    },
    {
      id: 'bird-2',
      top: '46.5%',
      direction: 'right',
      duration: '26s',
      delay: '-15s',
      flapDuration: '0.96s',
      size: 28,
      opacity: 0.62,
    },
    {
      id: 'bird-3',
      top: '44%',
      direction: 'left',
      duration: '29s',
      delay: '-4s',
      flapDuration: '0.82s',
      size: 30,
      opacity: 0.64,
    },
    {
      id: 'bird-4',
      top: '33%',
      direction: 'right',
      duration: '24s',
      delay: '-11s',
      flapDuration: '0.92s',
      size: 32,
      opacity: 0.62,
    },
    {
      id: 'bird-5',
      top: '36.5%',
      direction: 'left',
      duration: '31s',
      delay: '-19s',
      flapDuration: '1.05s',
      size: 24,
      opacity: 0.52,
    },
    {
      id: 'bird-6',
      top: '28%',
      direction: 'right',
      duration: '28s',
      delay: '-2s',
      flapDuration: '0.98s',
      size: 22,
      opacity: 0.48,
    },
  ];

  const raysMask =
    'radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0.82) 30%, rgba(0,0,0,0.2) 52%, rgba(0,0,0,0) 66%)';

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.14 : 0.28, ease: 'easeInOut' }}
      aria-label="Halaman Pembuka Pantai"
      className="relative h-screen h-[100dvh] w-full overflow-hidden select-none bg-[#B8D4E6]"
    >
      {/* Lapisan 1 (z-0): Foto Pantai Real-Life dengan titik matahari tepat di (50%, 46%) */}
      <img
        src="/images/beach-bg.jpg"
        alt="Pemandangan pantai nyata dengan ombak lembut dan matahari sunset di cakrawala"
        loading="eager"
        decoding="async"
        draggable={false}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-[50%_46%]"
      />

      {/* Nuansa cahaya senja tipis di sekitar cakrawala agar matahari oranye menonjol alami */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(255, 138, 45, 0.22) 0%, rgba(255, 170, 82, 0.11) 28%, rgba(255, 190, 120, 0) 60%)',
        }}
        aria-hidden="true"
      />

      {/* Lapisan 2 (z-10): Burung-burung pantai terbang melintasi belakang matahari */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {birds.map((bird) => (
          <CoastalBird key={bird.id} bird={bird} />
        ))}
      </div>

      {/* Tipografi Pembuka Besar di Atas Matahari */}
      <motion.header
        initial={{ opacity: 1, y: 0 }}
        animate={
          isSunDismissed
            ? { opacity: 0, y: -14 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-4 top-[9.5%] z-20 flex flex-col items-center text-center sm:top-[11%]"
      >
        <h1
          className="font-emo text-2xl font-extrabold tracking-tight text-[#FFFDF8] sm:text-4xl md:text-5xl"
          style={{
            textShadow:
              '2px 2px 0px rgba(232, 92, 32, 0.72), 0 6px 20px rgba(15, 34, 58, 0.35)',
          }}
        >
          {heroLine1}
        </h1>
        <p
          className="font-y2k mt-1.5 max-w-md text-xs font-bold tracking-wide text-[#FFF7E6] sm:mt-2 sm:max-w-xl sm:text-base md:text-lg"
          style={{
            textShadow:
              '0 2px 10px rgba(15, 34, 58, 0.52), 0 1px 2px rgba(15, 34, 58, 0.4)',
          }}
        >
          {heroLine2}
        </p>
      </motion.header>

      {/* Lapisan 3 (z-20): Matahari Sunset Oranye Real-Life Berputar + Teks & Panah Petunjuk */}
      <div className="pointer-events-none absolute top-[46%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        {/* Teks dan panah pengarah tepat di atas matahari */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={
            isSunDismissed
              ? { opacity: 0, y: -8 }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute bottom-[86%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 whitespace-nowrap"
        >
          <span className="font-y2k rounded-full border border-[#FFE5C2]/55 bg-[#141118]/55 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#FFF9EE] shadow-sm sm:text-sm">
            {sunPrompt}
          </span>
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ willChange: 'transform' }}
          >
            <ArrowDown
              className="h-5 w-5 text-[#FF7B24] drop-shadow-[0_1px_2px_rgba(20,17,24,0.65)]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>

        <motion.button
          type="button"
          onClick={onSunClick}
          aria-label={sunAriaLabel}
          aria-disabled={isSunDismissed}
          tabIndex={isSunDismissed ? -1 : 0}
          initial={{ opacity: 1, scale: 1 }}
          animate={
            isSunDismissed
              ? { opacity: 0, scale: 0.42 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
          whileHover={isSunDismissed ? undefined : { scale: 1.08 }}
          whileTap={isSunDismissed ? undefined : { scale: 0.94 }}
          style={{ willChange: 'transform, opacity' }}
          className={`group pointer-events-auto relative flex h-44 w-44 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C3A] sm:h-60 sm:w-60 ${
            isSunDismissed ? 'pointer-events-none cursor-default' : 'cursor-pointer'
          }`}
        >
          {/* Halo atmosfer oranye senja lembut */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,140,42,0.82) 0%, rgba(255,165,68,0.44) 26%, rgba(255,190,105,0.14) 48%, rgba(255,190,105,0) 66%)',
            }}
            aria-hidden="true"
          />

          {/* Lapisan sinar optik sunset oranye-emas yang berputar terus-menerus */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 24, repeat: Infinity, ease: 'linear' }
            }
            style={{
              willChange: 'transform',
              WebkitMaskImage: raysMask,
              maskImage: raysMask,
              background: `conic-gradient(
                from 0deg,
                rgba(255, 130, 32, 0.78) 0deg,
                rgba(255, 185, 95, 0.08) 14deg,
                rgba(255, 152, 56, 0.62) 32deg,
                rgba(255, 185, 95, 0.05) 48deg,
                rgba(255, 122, 26, 0.75) 68deg,
                rgba(255, 185, 95, 0.06) 84deg,
                rgba(255, 162, 68, 0.64) 108deg,
                rgba(255, 185, 95, 0.05) 128deg,
                rgba(255, 126, 28, 0.78) 152deg,
                rgba(255, 185, 95, 0.06) 172deg,
                rgba(255, 156, 60, 0.62) 196deg,
                rgba(255, 185, 95, 0.05) 218deg,
                rgba(255, 128, 30, 0.74) 242deg,
                rgba(255, 185, 95, 0.08) 264deg,
                rgba(255, 160, 64, 0.64) 292deg,
                rgba(255, 185, 95, 0.05) 316deg,
                rgba(255, 130, 32, 0.78) 360deg
              )`,
            }}
            className="pointer-events-none absolute inset-0 rounded-full"
            aria-hidden="true"
          />

          {/* Lapisan kilau optik kedua berputar perlahan berlawanan arah */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 36, repeat: Infinity, ease: 'linear' }
            }
            style={{
              willChange: 'transform',
              WebkitMaskImage: raysMask,
              maskImage: raysMask,
              background: `conic-gradient(
                from 18deg,
                rgba(255, 205, 110, 0.58) 0deg,
                rgba(255, 205, 110, 0) 22deg,
                rgba(255, 138, 42, 0.5) 58deg,
                rgba(255, 138, 42, 0) 82deg,
                rgba(255, 205, 110, 0.54) 128deg,
                rgba(255, 205, 110, 0) 156deg,
                rgba(255, 138, 42, 0.48) 205deg,
                rgba(255, 138, 42, 0) 235deg,
                rgba(255, 205, 110, 0.56) 285deg,
                rgba(255, 205, 110, 0) 318deg,
                rgba(255, 205, 110, 0.58) 360deg
              )`,
            }}
            className="pointer-events-none absolute inset-3 rounded-full"
            aria-hidden="true"
          />

          {/* Bola matahari sunset oranye hangat bercahaya di tengah (menutupi burung di belakangnya) */}
          <div
            className="pointer-events-none relative h-16 w-16 rounded-full sm:h-22 sm:w-22"
            style={{
              background:
                'radial-gradient(circle, #FFF5CC 0%, #FFB74D 40%, #FF7724 72%, rgba(236, 86, 18, 0.92) 88%, rgba(236, 86, 18, 0) 100%)',
              boxShadow: '0 0 24px rgba(255, 118, 28, 0.6)',
            }}
            aria-hidden="true"
          />
        </motion.button>
      </div>
    </motion.section>
  );
}
