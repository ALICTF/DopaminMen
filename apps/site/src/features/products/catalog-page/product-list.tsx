'use client';

import { toPersianDigits } from '@dopamine/shared';
import { Button } from '@dopamine/ui';
import { colorsOf, type Garment, type NamedShirt, type Tone } from '@/features/catalog';
import { useQuery } from '@/lib/hooks/use-address';
import { CardGrid } from '../card-grid/card-grid';
import { ModelCard } from '../model-card/model-card';
import { ShirtCard } from '../shirt-card/shirt-card';
import styles from './product-list.module.css';

const TONES: ReadonlyArray<{ tone: Tone; name: string; swatch: string }> = [
  { tone: 'dark', name: 'تیره', swatch: '#1d1d1f' },
  { tone: 'light', name: 'روشن', swatch: '#ece4d8' },
  { tone: 'blue', name: 'آبی', swatch: '#2c4a7c' },
  { tone: 'brown', name: 'قهوه‌ای', swatch: '#6b5140' },
  { tone: 'green', name: 'سبز', swatch: '#a2aaa0' },
  { tone: 'red', name: 'زرشکی و بنفش', swatch: '#5f1530' },
];

type Props = { garments: readonly Garment[]; shirts: readonly NamedShirt[] };

/** فهرست لباس‌ها با فیلتر رنگ. دسته‌ها صفحه‌ی جدا دارند، پس اینجا فقط رنگ عوض می‌شود. */
export function ProductList({ garments, shirts }: Props) {
  const [query, setQuery] = useQuery('color');
  const has = ({ tone }: { tone: Tone }) => [...garments, ...shirts].some((p) => p.tone === tone);
  const tones = TONES.filter(has);
  // رنگی که در این دسته نیست، نادیده گرفته می‌شود
  const chosen = tones.find(({ tone }) => tone === query);

  const models = [...new Set(garments.map(({ model }) => model))].map(colorsOf);
  const shownModels = models.filter(
    (colors) => !chosen || colors.some(({ tone }) => tone === chosen.tone),
  );
  const shownShirts = shirts.filter(({ tone }) => !chosen || tone === chosen.tone);
  const count = shownModels.length + shownShirts.length;

  return (
    <section className={styles.section} aria-label="فهرست لباس‌ها">
      <div className={styles.toolbar}>
        <p role="status">
          {toPersianDigits(count)} مدل{chosen && `، ${chosen.name}`}
        </p>
        {tones.length > 1 && (
          <div className={styles.tones} role="group" aria-label="فیلتر رنگ">
            {tones.map(({ tone, name, swatch }) => (
              <button
                key={tone}
                type="button"
                aria-pressed={tone === chosen?.tone}
                onClick={() => setQuery(tone === chosen?.tone ? '' : tone)}
              >
                <span style={{ background: swatch }} />
                {name}
              </button>
            ))}
            {chosen && (
              <Button tone="outline" className={styles.clear} onClick={() => setQuery('')}>
                همه‌ی رنگ‌ها
              </Button>
            )}
          </div>
        )}
      </div>
      {shownModels.length > 0 && (
        <CardGrid>
          {shownModels.map((colors, index) => (
            // با عوض شدن فیلتر، هر کارت از رنگ همان فیلتر شروع می‌کند
            <ModelCard
              key={`${colors[0]?.model}-${chosen?.tone}`}
              colors={colors}
              tone={chosen?.tone}
              eager={index < 2}
            />
          ))}
        </CardGrid>
      )}
      {shownShirts.length > 0 && (
        <>
          {garments.length > 0 && <h2 className={styles.title}>پیراهن‌های اسم‌دار</h2>}
          <CardGrid>
            {shownShirts.map((shirt) => (
              <ShirtCard key={shirt.id} shirt={shirt} />
            ))}
          </CardGrid>
        </>
      )}
    </section>
  );
}
