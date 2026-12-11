'use client';
import { ChevronLeft, ChevronRight, Maximize2, Play } from 'lucide-react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { LightboxImage } from './Lightbox';

const Lightbox = dynamic(() => import('./Lightbox'), { ssr: false });

const KIND: Record<LightboxImage['kind'], string> = { photo: 'Photo', diagram: 'Diagram', drawing: 'Drawing', logo: 'Logo', icon: 'Icon' };

const surface = (kind: LightboxImage['kind']) => (kind === 'photo' ? 'bg-photo' : 'bg-night-800');

/** Product detail media: main image (opens the lightbox), kind label and thumbnails (M-FADE swap). */
export function ProductMedia({ images, productName }: { images: LightboxImage[]; productName: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const image = images[active]!;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          'group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-md border border-white/10 p-6 sm:p-10',
          surface(image.kind),
        )}
      >
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 680px, 100vw"
          preload={active === 0}
          fetchPriority={active === 0 ? 'high' : 'auto'}
          className={cn('h-auto max-h-full w-auto max-w-full animate-[fade-in_0.15s_ease-out] object-contain', image.kind === 'photo' && 'mix-blend-multiply')}
        />
        <span className="absolute top-3 left-3 rounded-sm border border-white/10 bg-night-800/95 px-2 py-1 font-display text-xs font-medium text-white">{KIND[image.kind]}</span>
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm bg-brand-900/80 px-2.5 py-1.5 font-display text-xs font-medium text-white">
          <Maximize2 aria-hidden="true" className="size-3.5" strokeWidth={2} />
          View larger
        </span>
      </button>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5" aria-label={`${productName} images`}>
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  'relative block aspect-square w-full overflow-hidden rounded-sm border transition-[border-color,box-shadow] duration-150',
                  'border-white/10 hover:border-white/25 aria-pressed:border-white/45 aria-pressed:ring-2 aria-pressed:ring-brand-500',
                  surface(img.kind),
                )}
              >
                <Image
                  src={img.src}
                  alt=""
                  width={img.width}
                  height={img.height}
                  sizes="112px"
                  className={cn('absolute inset-0 m-auto h-auto max-h-[86%] w-auto max-w-[86%] object-contain', img.kind === 'photo' && 'mix-blend-multiply')}
                />
                <span className="sr-only">
                  Show image {i + 1} of {images.length}: {img.alt}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && <Lightbox images={images} index={active} label={`${productName}: images`} onIndexChange={setActive} onClose={() => setOpen(false)} />}
    </div>
  );
}

/** A single diagram or drawing with a caption that opens in the lightbox for zooming. */
export function ZoomableFigure({ image, caption, sizes = '(min-width: 1024px) 520px, 100vw' }: { image: LightboxImage; caption: ReactNode; sizes?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <figure>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full overflow-hidden rounded-md border border-white/10 bg-night-800 p-3"
      >
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} className="mx-auto h-auto max-h-[calc(100dvh-12rem)] w-auto max-w-full object-contain" />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm bg-brand-900/80 px-2.5 py-1.5 font-display text-xs font-medium text-white">
          <Maximize2 aria-hidden="true" className="size-3.5" strokeWidth={2} />
          View larger
        </span>
      </button>
      <figcaption className="mt-3 text-sm text-mist-300">{caption}</figcaption>
      {open && <Lightbox images={[image]} index={0} label={image.alt} onIndexChange={() => {}} onClose={() => setOpen(false)} />}
    </figure>
  );
}

export interface GalleryTile {
  image: LightboxImage;
  product?: { name: string; href: string };
}

/** Gallery grid: every tile is a button with real alt text that opens the lightbox (M-STAGGER entry). */
export function GalleryGrid({ items, label }: { items: GalleryTile[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul data-stagger className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
        {items.map((it, i) => (
          <li key={`${it.image.src}-${i}`} className="flex flex-col">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className={cn('group relative block aspect-square w-full overflow-hidden rounded-md border border-white/10', surface(it.image.kind))}
            >
              <Image
                src={it.image.src}
                alt={it.image.alt}
                width={it.image.width}
                height={it.image.height}
                sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
                className="absolute inset-0 m-auto h-auto max-h-[90%] w-auto max-w-[90%] object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </button>
            {it.product && (
              <Link href={it.product.href} className="mt-2 text-sm leading-snug text-brand-200 underline-offset-4 hover:underline">
                {it.product.name}
              </Link>
            )}
          </li>
        ))}
      </ul>
      {index !== null && (
        <Lightbox
          images={items.map((it) => ({ ...it.image, caption: it.product ? `${it.image.alt} (${it.product.name})` : it.image.alt }))}
          index={index}
          label={label}
          onIndexChange={setIndex}
          onClose={() => setIndex(null)}
        />
      )}
    </>
  );
}

/** Click-to-play company video: the 13.6 MB file isn't requested until the visitor presses play. */
export function VideoPlayer({
  src,
  poster,
  title,
  durationLabel,
  durationSpoken,
  className,
}: {
  src: string;
  poster: { src: string; width: number; height: number };
  title: string;
  durationLabel: string;
  durationSpoken: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={cn('relative aspect-video overflow-hidden rounded-md bg-brand-900', className)}>
      {playing ? (
        // Captions will be added once a transcript is supplied (architecture §9).
        <video src={src} poster={poster.src} controls autoPlay playsInline preload="none" title={title} className="absolute inset-0 size-full bg-black" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 flex size-full items-center justify-center">
          <Image src={poster.src} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
          <span aria-hidden="true" className="absolute inset-0 bg-brand-900/35 transition-colors duration-150 group-hover:bg-brand-900/20" />
          <span className="relative flex flex-col items-center gap-3">
            <span aria-hidden="true" className="grid size-16 place-items-center rounded-pill bg-night-800 text-brand-200 shadow-raised transition-transform duration-150 group-hover:scale-105 sm:size-20">
              <Play className="ml-1 size-7 fill-current" strokeWidth={1.5} />
            </span>
            <span className="rounded-sm bg-brand-900/80 px-3 py-1.5 font-display text-sm font-medium text-white">
              Play {title} <span aria-hidden="true">· {durationLabel}</span>
              <span className="sr-only"> ({durationSpoken})</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

/** Previous/next buttons for a native scroll-snap rail (M-RAIL). The rail itself scrolls natively. */
export function RailControls({ railId, label }: { railId: string; label: string }) {
  const [state, setState] = useState({ start: true, end: false });
  const rail = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.getElementById(railId);
    rail.current = el;
    if (!el) return;
    const update = () => setState({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [railId]);

  const move = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' });
  };

  const btn =
    'grid size-11 place-items-center rounded-pill border border-white/25 text-brand-200 transition-colors duration-150 hover:border-white/45 hover:bg-brand-500 hover:text-white disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-brand-200';
  return (
    <div className="flex gap-2" role="group" aria-label={label} data-js-only>
      <button type="button" className={btn} onClick={() => move(-1)} disabled={state.start} aria-controls={railId}>
        <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
        <span className="sr-only">Previous</span>
      </button>
      <button type="button" className={btn} onClick={() => move(1)} disabled={state.end} aria-controls={railId}>
        <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
        <span className="sr-only">Next</span>
      </button>
    </div>
  );
}
