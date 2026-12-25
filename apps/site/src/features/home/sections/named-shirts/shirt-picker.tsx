'use client';

import { ButtonLink } from '@dopamine/ui';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { namedShirts, shirtHref, Specs } from '@/features/catalog';
import { Picture } from '@/components/picture';
import { SiteLink } from '@/components/site-link';
import { prefersReducedMotion } from '@/lib/motion';
import { salesMessage } from '@/lib/telegram';
import styles from './named-shirts.module.css';

const REVEAL = { duration: 620, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' };

export function ShirtPicker({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  // هر عکس بزرگ وقتی بار می‌شود که کاربر سراغ همان پیراهن برود
  const [seen, setSeen] = useState<readonly number[]>([0]);
  const photos = useRef<HTMLDivElement>(null);
  const layer = useRef(1);
  const shown = useRef(0);
  const shirt = namedShirts[current]!;

  useEffect(() => {
    if (shown.current === current) return;
    const photo = photos.current?.querySelector<HTMLElement>(`[data-shirt="${current}"]`);
    const image = photo?.querySelector('img');
    if (!photo || !image) return;
    let stale = false;

    const reveal = () => {
      if (stale) return;
      shown.current = current;
      photo.style.zIndex = String(++layer.current);
      if (prefersReducedMotion()) return;
      photo.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], REVEAL);
      image.animate([{ transform: 'scale(1.16)' }, { transform: 'none' }], REVEAL);
    };
    image.decode().then(reveal, reveal);
    return () => {
      stale = true;
    };
  }, [current]);

  const see = (index: number) => setSeen((all) => (all.includes(index) ? all : [...all, index]));
  const select = (index: number) => {
    see(index);
    setCurrent(index);
  };

  return (
    <>
      <div className={styles.head}>{children}</div>
      <figure className={styles.figure}>
        <div ref={photos} className={styles.photos}>
          {namedShirts.map(
            (item, index) =>
              seen.includes(index) && (
                <span
                  key={item.id}
                  data-shirt={index}
                  className={styles.photo}
                  aria-hidden={index !== current}
                >
                  <Picture
                    src={`/images/lookbook/${item.id}`}
                    alt={`مردی با پیراهن ${item.name}`}
                    fill
                    sizes="(max-width: 820px) 92vw, 40vw"
                    loading={index === 0 ? 'lazy' : 'eager'}
                  />
                </span>
              ),
          )}
        </div>
        <figcaption className={styles.caption}>
          <strong key={current} className={styles.name}>
            {shirt.name}
          </strong>
          <Specs
            live
            className={styles.specs}
            items={[
              ['مدل', shirt.look],
              ['پارچه', shirt.fabric],
              ['سایز', shirt.sizes],
            ]}
          />
        </figcaption>
      </figure>
      <div className={styles.choose}>
        <ul className={styles.names}>
          {namedShirts.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={index === current}
                onPointerEnter={() => see(index)}
                onFocus={() => see(index)}
                onClick={() => select(index)}
              >
                <span className={styles.thumb}>
                  <Picture
                    src={`/images/lookbook/${item.id}`}
                    alt=""
                    fill
                    sizes="(max-width: 820px) 22vw, 150px"
                  />
                </span>
                {item.name}
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <ButtonLink
            tone="blue"
            size="lg"
            href={salesMessage(`سلام، قیمت و موجودی پیراهن ${shirt.name} را می‌خواستم.`)}
            target="_blank"
            rel="noopener"
          >
            استعلام قیمت {shirt.name}
          </ButtonLink>
          <SiteLink href={shirtHref(shirt)}>صفحه‌ی پیراهن {shirt.name}</SiteLink>
        </div>
      </div>
    </>
  );
}
