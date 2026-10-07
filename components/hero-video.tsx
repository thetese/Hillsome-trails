'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import Image from '@/components/localized-image';
import { useLanguage } from '@/components/language';
import styles from './hero-video.module.css';

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [canLoad, setCanLoad] = useState(false);
  const [requestedPlay, setRequestedPlay] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const applyPreference = () => {
      const autoplay = !motion.matches && !connection?.saveData;
      setCanLoad(autoplay);
      setRequestedPlay(autoplay);
    };
    applyPreference();
    motion.addEventListener('change', applyPreference);
    return () => motion.removeEventListener('change', applyPreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !canLoad || failed) return;
    let inView = false;
    let disposed = false;
    const syncPlayback = () => {
      if (disposed) return;
      if (requestedPlay && inView && !document.hidden) {
        // Autoplay may be blocked by the browser; the play control remains available.
        void video.play().catch(() => { if (!disposed) setPlaying(false); });
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0 });
    observer.observe(video);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [canLoad, requestedPlay, failed]);

  function togglePlayback() {
    if (playing) {
      setRequestedPlay(false);
      videoRef.current?.pause();
    } else {
      setCanLoad(true);
      setRequestedPlay(true);
      // Keep manual playback inside the user gesture, including after an autoplay rejection.
      if (canLoad) void videoRef.current?.play().catch(() => setPlaying(false));
    }
  }

  const label = t(playing ? 'Pause background video' : 'Play background video');
  return <>
    <div className={styles.media}>
      <Image src="/videos/hillsome-hero-poster.webp" alt="Mountain gorilla among green forest leaves in Rwanda" fill priority sizes="100vw" />
      {!failed && <video ref={videoRef} id="hero-background-video" className={`${styles.video} ${ready && canLoad ? styles.ready : ''}`} src={canLoad ? '/videos/hillsome-hero.mp4' : undefined} poster="/videos/hillsome-hero-poster.webp" muted playsInline loop preload="none" aria-hidden="true" tabIndex={-1}
        onPlaying={() => { setReady(true); setPlaying(true); }} onPause={() => setPlaying(false)} onError={() => { setFailed(true); setPlaying(false); }} />}
    </div>
    {!failed && <button type="button" className={styles.control} aria-controls="hero-background-video" aria-label={label} onClick={togglePlayback}>
      {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}<span>{label}</span>
    </button>}
  </>;
}
