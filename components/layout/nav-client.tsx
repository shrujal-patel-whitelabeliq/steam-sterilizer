'use client';
// Small client islands for the server-rendered header. Panel content is passed in as children,
// so the menus' markup never ships as client JavaScript.
import { ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export const navItemClasses = cn(
  'group relative inline-flex h-full items-center gap-1.5 px-3 font-display text-[0.9375rem] font-medium text-white transition-colors duration-150',
  'hover:text-accent-300 data-active:text-accent-300 aria-expanded:text-accent-300',
  'after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent-500 after:transition-transform after:duration-200',
  'data-active:after:scale-x-100',
);

/** Fixed header that condenses (80 → 64 px) once the page scrolls past it (M-HDR). A spacer keeps layout fixed. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const spacer = useRef<HTMLDivElement>(null);
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const el = spacer.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => setCondensed(!entry!.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header
        data-site-header
        data-condensed={condensed ? '' : undefined}
        className="group/header fixed inset-x-0 top-0 z-50 h-20 border-b border-white/10 bg-night-950/75 backdrop-blur-xl transition-[height,box-shadow,border-color] duration-200 ease-out data-condensed:h-16 data-condensed:border-transparent data-condensed:shadow-header"
      >
        {children}
      </header>
      <div ref={spacer} aria-hidden="true" className="h-20 shrink-0" />
    </>
  );
}

/** Top-level link with the current page and current section marked. */
export function NavLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const pathname = usePathname();
  const current = pathname === href;
  const section = pathname.startsWith(href);
  return (
    <Link href={href} aria-current={current ? 'page' : undefined} data-active={section ? '' : undefined} className={className}>
      {children}
    </Link>
  );
}

const OPEN_EVENT = 'jb:nav-open';

/**
 * Disclosure menu (M-MENU): button with aria-expanded and a panel. Esc closes and returns focus;
 * focus leaving the item, a click outside, another menu opening or a route change close it.
 * Mouse users also get hover intent. Without JavaScript, CSS opens the panel on hover and focus.
 */
export function NavDisclosure({
  id,
  label,
  ariaLabel,
  icon,
  match = [],
  hover = true,
  focusSelector,
  itemClassName,
  panelClassName,
  children,
}: {
  id: string;
  label: ReactNode;
  ariaLabel?: string;
  icon?: ReactNode;
  match?: string[];
  hover?: boolean;
  focusSelector?: string;
  itemClassName?: string;
  panelClassName?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  const item = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timers = useRef({ open: 0, close: 0, hoverOpenedAt: 0 });
  const active = match.some((m) => pathname.startsWith(m));

  const show = useCallback(() => {
    setOpen(true);
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: id }));
  }, [id]);

  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) setOpen(false);
    };
    window.addEventListener(OPEN_EVENT, onOther);
    return () => window.removeEventListener(OPEN_EVENT, onOther);
  }, [id]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!item.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    if (focusSelector) item.current?.querySelector<HTMLElement>(focusSelector)?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, focusSelector]);

  useEffect(() => {
    const t = timers.current;
    return () => {
      window.clearTimeout(t.open);
      window.clearTimeout(t.close);
    };
  }, []);

  return (
    <li
      ref={item}
      data-nav-item
      className={cn('flex h-full items-center', itemClassName)}
      onPointerEnter={(e) => {
        if (!hover || e.pointerType !== 'mouse') return;
        window.clearTimeout(timers.current.close);
        timers.current.open = window.setTimeout(() => {
          timers.current.hoverOpenedAt = Date.now();
          show();
        }, 90);
      }}
      onPointerLeave={(e) => {
        if (!hover || e.pointerType !== 'mouse') return;
        window.clearTimeout(timers.current.open);
        timers.current.close = window.setTimeout(() => setOpen(false), 220);
      }}
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (next && !item.current?.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        aria-label={ariaLabel}
        data-active={active ? '' : undefined}
        className={navItemClasses}
        onClick={() => {
          if (open && Date.now() - timers.current.hoverOpenedAt < 600) return;
          if (open) setOpen(false);
          else show();
        }}
      >
        {icon}
        {label}
        {!icon && <ChevronDown aria-hidden="true" className="size-4 transition-transform duration-200 group-aria-expanded:rotate-180" strokeWidth={1.75} />}
      </button>
      <div id={`${id}-panel`} data-nav-panel data-open={open ? '' : undefined} className={panelClassName}>
        {children}
      </div>
    </li>
  );
}

/** Mobile menu (< 1024 px): a modal <dialog>, so the page behind is inert and focus is contained. */
export function MobileNav({ children, logo }: { children: ReactNode; logo: ReactNode }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // A desktop-width window never keeps the mobile dialog open (it is hidden at lg).
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        data-js-only
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-11 items-center gap-2 rounded-sm px-3 font-display text-sm font-medium text-white hover:bg-white/[0.04] lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        Menu
      </button>
      <a
        href="#site-footer"
        data-no-js
        className="inline-flex min-h-11 items-center gap-2 rounded-sm px-3 font-display text-sm font-medium text-white lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        Menu
      </a>
      <dialog
        ref={dialog}
        id="mobile-nav"
        aria-label="Menu"
        className="sheet lg:hidden"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setOpen(false);
        }}
      >
        <div className="sticky top-0 z-10 border-b border-white/10 bg-night-800">
          <div className="container-site flex h-20 items-center justify-between gap-4">
            {logo}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm px-3 font-display text-sm font-medium text-white hover:bg-white/[0.04]"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              Close
            </button>
          </div>
        </div>
        <div className="container-site pt-6 pb-16">{children}</div>
      </dialog>
    </>
  );
}
