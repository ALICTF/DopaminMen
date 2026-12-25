import { ButtonLink } from '@dopamine/ui';
import { Picture } from '@/components/picture';
import { SiteLink } from '@/components/site-link';
import {
  CODE_LABEL,
  codeOf,
  type NamedShirt,
  secondShirtPhoto,
  shirtHref,
  shirtSlug,
  sizeLabel,
} from '@/features/catalog';
import { salesMessage } from '@/lib/telegram';
import { CardTools } from '../card-tools/card-tools';
import styles from './shirt-card.module.css';

/** پیراهن اسم‌دار، روی تن */
export function ShirtCard({ shirt }: { shirt: NamedShirt }) {
  return (
    <li className={styles.card}>
      <div className={styles.photo}>
        <Picture
          src={`/images/lookbook/${shirt.id}`}
          alt={`مردی با پیراهن ${shirt.name}، ${shirt.look}`}
          fill
          sizes="(max-width: 699px) 46vw, (max-width: 1100px) 30vw, 380px"
        />
        <CardTools
          slug={shirtSlug(shirt)}
          title={`پیراهن ${shirt.name}`}
          photo={secondShirtPhoto(shirt)}
        />
      </div>
      <h3 className={styles.name}>
        <SiteLink href={shirtHref(shirt)}>پیراهن {shirt.name}</SiteLink>
      </h3>
      <p>{shirt.look}</p>
      <p>
        {sizeLabel(shirt.sizes)}
        <span className={styles.code}>
          {CODE_LABEL} <bdi dir="ltr">{codeOf(shirtSlug(shirt))}</bdi>
        </span>
      </p>
      <ButtonLink
        tone="outline"
        className={styles.ask}
        href={salesMessage(`سلام، قیمت و موجودی پیراهن ${shirt.name} را می‌خواستم.`)}
        target="_blank"
        rel="noopener"
        aria-label={`استعلام قیمت پیراهن ${shirt.name}`}
      >
        استعلام قیمت
      </ButtonLink>
    </li>
  );
}
