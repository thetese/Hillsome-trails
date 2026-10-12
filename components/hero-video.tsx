'use client';

import { useEffect, useRef, useState } from 'react';
import Image from '@/components/localized-image';

/**
 * The still loads immediately. The supplied Welcome to RDA footage only starts
 * playing when motion and connection preferences allow it; the still remains
 * visible until actual video playback begins.
 */
export function HeroVideo() {
  const [shouldPlay, setShouldPlay] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    type ConnectionInfo = { saveData?: boolean; effectiveType?: string; addEventListener?: (event: string, fn: () => void) => void; removeEventListener?: (event: string, fn: () => void) => void };
    const connection = (navigator as Navigator & { connection?: ConnectionInfo }).connection;
    const update = () => {
      const slow = connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g';
      setShouldPlay(!motion.matches && !connection?.saveData && !slow);
    };
    update();
    motion.addEventListener('change', update);
    connection?.addEventListener?.('change', update);
    return () => {
      motion.removeEventListener('change', update);
      connection?.removeEventListener?.('change', update);
    };
  }, []);

  useEffect(() => {
    const player = ref.current;
    if (!player) return;
    if (!shouldPlay) { player.pause(); setVideoReady(false); return; }
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.hidden) {
        void player.play().catch(() => { /* Keep the still image if autoplay is blocked. */ });
      } else {
        player.pause();
      }
    }, { threshold: .08 });
    visible.observe(player);
    const onVisibility = () => {
      if (document.hidden) player.pause();
      else if (player.getBoundingClientRect().bottom > 0) void player.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => { visible.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, [shouldPlay]);

  return <div className="hero-moving-media" aria-hidden="true">
    <Image src="/images/hero.webp" alt="" fill priority sizes="100vw" />
    <video
      ref={ref}
      className={videoReady ? 'hero-video-ready' : ''}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      poster="/images/welcome-rda-poster.jpg"
      disablePictureInPicture
      onPlaying={() => setVideoReady(true)}
      onError={() => setVideoReady(false)}
    >
      <source src="/videos/welcome-rda-hero-mobile.mp4" type="video/mp4" media="(max-width: 700px)" />
      <source src="/videos/welcome-rda-hero.mp4" type="video/mp4" />
    </video>
  </div>;
}
