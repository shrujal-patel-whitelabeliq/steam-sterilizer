import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'inverse' | 'outline-inverse';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<ButtonVariant, string> = {
  // Dark theme (2026-12-11): indigo fill with a soft glow; white text stays ≥ 5:1 in every state.
  primary:
    'bg-brand-500 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14),0_12px_32px_-12px_rgb(0_154_211/0.55)] hover:bg-brand-400 active:bg-brand-600',
  secondary: 'border border-white/30 bg-transparent text-white hover:border-white hover:bg-white/[0.06] active:bg-white/[0.1]',
  // Cyan fill takes ink text: white on #009AD3 fails contrast (brand-guidelines §2.4).
  accent: 'bg-accent-500 text-night-950 hover:bg-accent-400 active:bg-accent-300',
  ghost: 'text-accent-300 hover:bg-white/[0.06] active:bg-white/[0.1]',
  inverse: 'bg-white text-brand-700 hover:bg-brand-50 active:bg-brand-100',
  'outline-inverse': 'border border-white/40 text-white hover:border-white hover:bg-white/10',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-12 px-5 text-[0.9375rem]',
  lg: 'min-h-14 px-7 text-base',
};

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-sm font-display font-medium leading-tight tracking-[0.01em]',
    'transition-[background-color,color,border-color,box-shadow] duration-200 ease-out select-none',
    'disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[1.125em] [&_svg]:shrink-0',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({ variant, size, className, type = 'button', ...rest }: CommonProps & ComponentProps<'button'>) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...rest} />;
}

/** Internal links use next/link; tel:, mailto: and external links render a plain anchor. */
export function ButtonLink({ variant, size, className, href, ...rest }: CommonProps & Omit<ComponentProps<'a'>, 'href'> & { href: string }) {
  const classes = buttonClasses(variant, size, className);
  if (/^(tel:|mailto:|https?:)/.test(href)) return <a href={href} className={classes} {...rest} />;
  return <Link href={href} className={classes} {...rest} />;
}
