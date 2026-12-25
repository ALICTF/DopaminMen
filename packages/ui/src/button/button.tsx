import type { ComponentProps, ElementType } from 'react';
import { cx } from '../cx';
import styles from './button.module.css';

type Tone = 'ink' | 'blue' | 'paper' | 'outline';
type Size = 'md' | 'lg';
type Look = { tone?: Tone; size?: Size };

const look = ({ tone = 'ink', size = 'md' }: Look, className?: string) =>
  cx(styles.button, styles[tone], size === 'lg' && styles.lg, className);

export function Button({ tone, size, className, ...props }: ComponentProps<'button'> & Look) {
  return <button type="button" className={look({ tone, size }, className)} {...props} />;
}

type LinkProps = ComponentProps<'a'> & Look & { href: string; as?: ElementType };

/** `as` پیوند داخلی هر برنامه را می‌گیرد، مثل Link در Next */
export function ButtonLink({ tone, size, className, as: Tag = 'a', ...props }: LinkProps) {
  return <Tag className={look({ tone, size }, className)} {...props} />;
}
