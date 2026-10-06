'use client';
import { useRef, useState, type CSSProperties } from 'react';
import Image from '@/components/localized-image';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from './language';
import { galleryPhotos, type TrailPhoto } from '@/lib/trail-photos';

export function PhotoGallery({ photos = galleryPhotos }: { photos?: readonly TrailPhoto[] }) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const move = (direction: number) => setIndex(current => (current + direction + photos.length) % photos.length);
  if (!photo) return null;
  return <>
    <div className="photo-gallery">{photos.map((item, position) => <button type="button" key={item.image}
      style={{ '--photo-ratio': `${item.width} / ${item.height}` } as CSSProperties}
      onClick={() => { setIndex(position); dialog.current?.showModal(); }} aria-label={t(item.alt)}>
      <Image src={`/images/${item.image}`} alt={item.alt} fill sizes="(max-width:700px) 43vw, 29vw" />
      <span>{t(item.alt)}</span>
    </button>)}</div>
    <dialog ref={dialog} className="gallery-dialog" aria-labelledby="gallery-caption"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
      }}>
      <button className="gallery-close" type="button" aria-label={t('Close gallery')} onClick={() => dialog.current?.close()}><X /></button>
      <div className="gallery-large"><Image src={`/images/${photo.image}`} alt={photo.alt} fill sizes="90vw" /></div>
      <div className="gallery-toolbar">
        <button type="button" aria-label={t('Previous photo')} onClick={() => move(-1)}><ArrowLeft /></button>
        <p id="gallery-caption" aria-live="polite">{t(photo.alt)} · {index + 1}/{photos.length}</p>
        <button type="button" aria-label={t('Next photo')} onClick={() => move(1)}><ArrowRight /></button>
      </div>
    </dialog>
  </>;
}
