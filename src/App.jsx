import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { siteContent } from './data/content';
import BeachIntro from './components/BeachIntro';
import GallerySection from './components/GallerySection';

/**
 * Orkestrasi dua halaman terpisah (ringan tanpa transisi berat):
 * - view 'beach': Hanya menampilkan pantai & matahari berputar (scroll terkunci).
 * - Saat matahari diklik: matahari memudar sebentar lalu berpindah ke halaman foto & surat;
 *   pantai hilang dari DOM.
 * - Saat kucing diklik di bagian akhir: galeri menutup dan pantai kembali.
 */
export default function App() {
  const [view, setView] = useState('beach');
  const [isSunDismissed, setIsSunDismissed] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(true);
  const timerRef = useRef(null);

  const clearScheduledTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Pastikan posisi awal selalu di puncak saat halaman pertama kali dimuat
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    return () => {
      clearScheduledTimer();
    };
  }, [clearScheduledTimer]);

  // Kunci atau buka gulir halaman sesuai status aktif
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (scrollLocked) {
      window.scrollTo(0, 0);
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      body.style.height = '100dvh';
      body.style.overscrollBehavior = 'none';
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.height = '';
      body.style.overscrollBehavior = '';
    }

    const handleKeyDown = (event) => {
      if (!scrollLocked) return;

      const blockedKeys = ['ArrowDown', 'PageDown', 'End'];
      const isSpaceOnBody =
        event.code === 'Space' && event.target === document.body;

      if (blockedKeys.includes(event.key) || isSpaceOnBody) {
        event.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.height = '';
      body.style.overscrollBehavior = '';
    };
  }, [scrollLocked]);

  // Klik matahari: matahari memudar -> langsung pindah ke halaman foto & surat
  const handleSunClick = useCallback(() => {
    if (view !== 'beach' || isSunDismissed) return;

    clearScheduledTimer();
    setIsSunDismissed(true);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const fadeDelay = prefersReduced ? 120 : 380;

    timerRef.current = window.setTimeout(() => {
      setView('gallery');
      timerRef.current = null;
    }, fadeDelay);
  }, [view, isSunDismissed, clearScheduledTimer]);

  // Klik si kucing di akhir: kembali ke halaman pantai awal
  const handleReplay = useCallback(() => {
    if (view !== 'gallery') return;

    clearScheduledTimer();
    setIsSunDismissed(false);
    setView('beach');
  }, [view, clearScheduledTimer]);

  const handleExitComplete = useCallback(() => {
    window.scrollTo(0, 0);
    setScrollLocked(view === 'beach');
  }, [view]);

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#141118]">
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={handleExitComplete}
      >
        {view === 'beach' ? (
          <BeachIntro
            key="beach"
            isSunDismissed={isSunDismissed}
            onSunClick={handleSunClick}
            heroLine1={siteContent.beachIntro.heroLine1}
            heroLine2={siteContent.beachIntro.heroLine2}
            sunAriaLabel={siteContent.beachIntro.sunAriaLabel}
            sunPrompt={siteContent.beachIntro.sunPrompt}
          />
        ) : (
          <GallerySection
            key="gallery"
            pageTitle={siteContent.galleryHeader.title}
            headerStickers={siteContent.headerStickers}
            footerStickers={siteContent.footerStickers}
            photos={siteContent.photos}
            stickers={siteContent.stickers}
            greeting={siteContent.greeting}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
