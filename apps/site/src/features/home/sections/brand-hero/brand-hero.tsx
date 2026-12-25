'use client';

import { ButtonLink, cx } from '@dopamine/ui';
import { type TouchEvent, useEffect, useRef, useState } from 'react';
import { Picture } from '@/components/picture';
import { SiteLink } from '@/components/site-link';
import { whenIdle } from '@/lib/motion';
import styles from './brand-hero.module.css';
import { slides } from './slides';

const SWIPE = 44;

/**
 * معرفی برند. زمان‌بندی با انیمیشن CSS نوار پیشرفت است، نه تایمر: هر وقت نوار
 * بایستد (ماوس، فوکوس، بیرون از دید، دکمه‌ی توقف) اسلاید هم می‌ایستد.
 */
export function BrandHero() {
  const section = useRef<HTMLElement>(null);
  const touchX = useRef(0);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  // عکس اسلایدهای بعدی با عکس اول رقابت نمی‌کند
  const [ready, setReady] = useState(false);

  useEffect(() => whenIdle(() => setReady(true)), []);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const go = (index: number) => setActive((index + slides.length) % slides.length);
  const choose = (index: number) => {
    setPlaying(false);
    go(index);
  };
  const onTouchEnd = (event: TouchEvent) => {
    const moved = (event.changedTouches[0]?.clientX ?? 0) - touchX.current;
    // راست‌به‌چپ: کشیدن به راست، اسلاید بعدی را می‌آورد
    if (Math.abs(moved) > SWIPE) choose(active + Math.sign(moved));
  };

  return (
    <section
      ref={section}
      id="about"
      className={styles.hero}
      aria-roledescription="اسلایدر"
      aria-label="معرفی دوپامین"
      data-playing={(playing && visible) || undefined}
      onTouchStart={(event) => (touchX.current = event.touches[0]?.clientX ?? 0)}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.stage}>
        {slides.map(({ id, photo, scene }, index) => (
          <div
            key={id}
            className={cx(styles.visual, index === active && styles.on)}
            inert={index !== active}
          >
            {(index === 0 || ready) &&
              (photo ? (
                <Picture
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 820px) 100vw, 44vw"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                />
              ) : (
                scene
              ))}
          </div>
        ))}
      </div>

      <div className={styles.copy}>
        <div className={styles.texts} aria-live={playing ? 'off' : 'polite'}>
          {slides.map(({ id, title, text }, index) => {
            const Title = index === 0 ? 'h1' : 'h2';
            return (
              <div
                key={id}
                className={cx(styles.text, index === active && styles.on)}
                inert={index !== active}
              >
                <Title className={styles.title}>{title}</Title>
                <p className={styles.lead}>{text}</p>
              </div>
            );
          })}
        </div>
        <div className={styles.actions}>
          <ButtonLink size="lg" href="#products">
            مشاهده‌ی محصولات
          </ButtonLink>
          <ButtonLink as={SiteLink} tone="outline" size="lg" href="/wholesale#shop">
            درخواست همکاری
          </ButtonLink>
        </div>
        <div className={styles.tabs}>
          {slides.map(({ id, tab }, index) => (
            <button
              key={id}
              type="button"
              className={styles.tab}
              aria-pressed={index === active}
              onClick={() => choose(index)}
            >
              <span className={styles.track}>
                {index === active && (
                  <span
                    key={active}
                    className={styles.progress}
                    onAnimationEnd={() => go(active + 1)}
                  />
                )}
              </span>
              {tab}
            </button>
          ))}
          <button
            type="button"
            className={styles.pause}
            aria-label={playing ? 'توقف اسلایدر' : 'پخش اسلایدر'}
            onClick={() => setPlaying(!playing)}
          >
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d={playing ? 'M5 4h3.5v12H5zM11.5 4H15v12h-3.5z' : 'M15 3.5v13L4.5 10z'} />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
