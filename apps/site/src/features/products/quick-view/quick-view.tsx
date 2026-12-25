'use client';

import { Button, ButtonLink } from '@dopamine/ui';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Dialog } from '@/components/dialog/dialog';
import { Garment as HungGarment, hangLength, RailBar, RailPeg } from '@/components/garment';
import { Picture } from '@/components/picture';
import { SiteLink } from '@/components/site-link';
import { basePath } from '@/config/site';
import {
  CODE_LABEL,
  codeOf,
  ColorChoice,
  type Garment,
  garmentHref,
  garmentTitle,
  type NamedShirt,
  shirtHref,
  Specs,
} from '@/features/catalog';
import { takeFromRail, useMyRail } from '@/features/my-rail';
import { salesMessage } from '@/lib/telegram';
import { findProduct } from '../find-product';
import { Gallery } from '../gallery/gallery';
import type { QuickData } from './quick-data';
import styles from './quick-view.module.css';

const ASK = 'با استعلام';

type Props = {
  slug: string;
  current?: Garment['id'];
  onAdd?: (id: Garment['id']) => void;
  onClosed: () => void;
};

/** عکس‌ها و مشخصات محصول بدون ترک فهرست */
export function QuickView({ slug, current, onAdd, onClosed }: Props) {
  const product = findProduct(slug)!;
  const [data, setData] = useState<QuickData>();

  useEffect(() => {
    const abort = new AbortController();
    fetch(`${basePath}/quick/${slug}`, { signal: abort.signal })
      .then((response) => (response.ok ? response.json() : undefined))
      .then(setData)
      // بدون این داده هم نمای اصلی، مشخصات و دکمه‌ها کار می‌کنند
      .catch(() => {});
    return () => abort.abort();
  }, [slug]);

  const title = 'shirt' in product ? `پیراهن ${product.shirt.name}` : product.colors[0]!.name;
  return (
    <Dialog label={`نمای سریع ${title}`} onClosed={onClosed}>
      {'shirt' in product ? (
        <QuickShirt shirt={product.shirt} data={data} code={codeOf(slug)} />
      ) : (
        <QuickGarment
          colors={product.colors}
          data={data}
          code={codeOf(slug)}
          current={current}
          onAdd={onAdd}
        />
      )}
    </Dialog>
  );
}

type GarmentProps = Pick<Props, 'current' | 'onAdd'> & {
  colors: readonly Garment[];
  data?: QuickData;
  code: string;
};

function QuickGarment({ colors, data, code, current, onAdd }: GarmentProps) {
  const box = useRef<HTMLDivElement>(null);
  const [id, setId] = useState(current ?? colors[0]!.id);
  const garment = colors.find((item) => item.id === id)!;
  const hung = useMyRail().includes(id);

  const toggle = () => {
    if (hung) return takeFromRail(id);
    // پنجره بسته می‌شود تا نشستن لباس روی رگال دیده شود
    box.current?.closest('dialog')?.close();
    onAdd?.(id);
  };

  return (
    <div ref={box} className={styles.quick}>
      <Gallery
        key={id}
        className={styles.gallery}
        main={{ src: `/images/garments/${id}`, label: `${garmentTitle(garment)}، روی رگال` }}
        photos={data?.photos[id] ?? []}
      >
        <div className={styles.stage} role="img" aria-label={garmentTitle(garment)}>
          <RailBar className={styles.bar} />
          <div className={styles.hung} style={{ '--hang': hangLength(id) } as CSSProperties}>
            <RailPeg className={styles.peg} />
            <HungGarment image={id} sizes="(max-width: 699px) 70vw, 420px" eager />
          </div>
        </div>
      </Gallery>
      <div className={styles.info}>
        <h2>{garment.name}</h2>
        <p>{garment.detail}</p>
        <p aria-live="polite">
          رنگ: <b>{garment.color}</b>
        </p>
        {colors.length > 1 && (
          <ColorChoice name={garment.name} options={colors} current={id} onSelect={setId} />
        )}
        {!!data?.colors.length && (
          <p>
            رنگ‌های دیگر: <b>{data.colors.join('، ')}</b>
          </p>
        )}
        <Specs
          className={styles.specs}
          items={[
            ['پارچه', garment.fabric ?? ASK],
            ['سایز', garment.sizes ?? ASK],
            ['پک', garment.pack ?? ASK],
            ['قیمت و موجودی', ASK],
            [CODE_LABEL, code],
          ]}
        />
        <div className={styles.actions}>
          <Button tone={hung ? 'outline' : 'ink'} onClick={toggle}>
            {hung ? 'برداشتن از رگال من' : 'افزودن به رگال من'}
          </Button>
          <SiteLink href={garmentHref(garment)}>صفحه‌ی کامل محصول</SiteLink>
        </div>
      </div>
    </div>
  );
}

function QuickShirt({ shirt, data, code }: { shirt: NamedShirt; data?: QuickData; code: string }) {
  const src = `/images/lookbook/${shirt.id}`;
  const label = `پیراهن ${shirt.name}، ${shirt.look}`;
  return (
    <div className={styles.quick}>
      <Gallery
        cover
        className={styles.gallery}
        main={{ src, label }}
        photos={data?.photos[shirt.id] ?? []}
      >
        <div className={styles.photo}>
          <Picture
            src={src}
            alt={label}
            fill
            sizes="(max-width: 699px) 92vw, 440px"
            loading="eager"
          />
        </div>
      </Gallery>
      <div className={styles.info}>
        <h2>پیراهن {shirt.name}</h2>
        <p>{shirt.look}</p>
        {!!data?.colors.length && (
          <p>
            رنگ‌بندی: <b>{data.colors.join('، ')}</b>
          </p>
        )}
        <Specs
          className={styles.specs}
          items={[
            ['پارچه', shirt.fabric ?? ASK],
            ['سایز', shirt.sizes],
            ['قیمت و موجودی', ASK],
            [CODE_LABEL, code],
          ]}
        />
        <div className={styles.actions}>
          <ButtonLink
            tone="blue"
            href={salesMessage(`سلام، قیمت و موجودی پیراهن ${shirt.name} را می‌خواستم.`)}
            target="_blank"
            rel="noopener"
          >
            استعلام قیمت
          </ButtonLink>
          <SiteLink href={shirtHref(shirt)}>صفحه‌ی کامل محصول</SiteLink>
        </div>
      </div>
    </div>
  );
}
