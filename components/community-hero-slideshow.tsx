'use client';

import { useEffect, useState } from 'react';

const slides = [
  {
    src: 'https://www.dropbox.com/scl/fo/29coe8esdotgw3wfhv6de/AKYJhzNtlErhNRwZ7qKgTtY/1b60ff8e-0563-45b0-8b8c-752968e22638.JPG?rlkey=epq1sw4c96b84ooq2ewtccczh&raw=1',
    alt: 'Community life in Rwanda',
  },
  {
    src: 'https://www.dropbox.com/scl/fo/29coe8esdotgw3wfhv6de/AAabMBkEqX4pjXQZmkGVC2s/8a4fe0d6-aac9-4643-a48a-f9de958cc8c1.JPG?rlkey=epq1sw4c96b84ooq2ewtccczh&raw=1',
    alt: 'A Hillsome Trails community moment',
  },
  {
    src: 'https://www.dropbox.com/scl/fo/29coe8esdotgw3wfhv6de/AIXetDPkWOJJXxkMM1OBBSo/23efda56-646e-4758-b8ad-73399a5fbdba.JPG?rlkey=epq1sw4c96b84ooq2ewtccczh&raw=1',
    alt: 'People and place in Rwanda',
  },
  {
    src: 'https://www.dropbox.com/scl/fo/29coe8esdotgw3wfhv6de/ABuU_ilgiSKO0W2yFouort8/51c7c7d2-541a-43e1-9ee1-e1825204cdc9.JPG?rlkey=epq1sw4c96b84ooq2ewtccczh&raw=1',
    alt: 'A community scene in Rwanda',
  },
  {
    src: 'https://www.dropbox.com/scl/fo/29coe8esdotgw3wfhv6de/AOOgXGC8zVb8IKAsbCmP-Ag/61cc7e47-b967-4ff7-9dd4-5d1562b4c5f4.JPG?rlkey=epq1sw4c96b84ooq2ewtccczh&raw=1',
    alt: 'A shared moment in the community',
  },
  {
    src: 'https://www.dropbox.com/scl/fo/29coe8esdotgw3wfhv6de/AICQO85UNtu8kEWYVWiSZH0/ccf0ecc7-29ac-464d-84cc-1f9c1e8ab663.JPG?rlkey=epq1sw4c96b84ooq2ewtccczh&raw=1',
    alt: 'Community impact in Rwanda',
  },
  {
    src: 'https://www.dropbox.com/scl/fo/29coe8esdotgw3wfhv6de/AGxm3yJ8R0QcU4lBINqqVrk/d1220301-be5c-4a3f-a916-af4f11725036.JPG?rlkey=epq1sw4c96b84ooq2ewtccczh&raw=1',
    alt: 'Rwandan community and everyday life',
  },
  {
    src: 'https://www.dropbox.com/scl/fo/29coe8esdotgw3wfhv6de/ACpFV0xKKxa4ra1Rdw4nh38/ee3905bb-d64a-48d0-968c-a1609d9391a9.JPG?rlkey=epq1sw4c96b84ooq2ewtccczh&raw=1',
    alt: 'A Hillsome Trails community photograph',
  },
];

export function CommunityHeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const show = (index: number) => setActive((index + slides.length) % slides.length);

  return (
    <div className="community-hero-slideshow" aria-label="Community impact photographs">
      {slides.map((slide, index) => (
        <img
          key={slide.src}
          className={`community-hero-slide${index === active ? ' is-active' : ''}`}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={index !== active}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          draggable={false}
        />
      ))}
      <div className="community-hero-controls" aria-label="Choose hero photograph">
        <button type="button" aria-label="Previous photograph" onClick={() => show(active - 1)}>‹</button>
        <div className="community-hero-pagination">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show photograph ${index + 1} of ${slides.length}`}
              aria-pressed={index === active}
              className={index === active ? 'is-active' : ''}
              onClick={() => show(index)}
            />
          ))}
        </div>
        <button type="button" aria-label="Next photograph" onClick={() => show(active + 1)}>›</button>
      </div>
    </div>
  );
}
