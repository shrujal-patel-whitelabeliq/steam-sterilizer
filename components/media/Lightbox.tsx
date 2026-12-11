'use client';
// Full-screen viewer for photos, drawings and diagrams. Loaded on first open only (next/dynamic).
// A native modal <dialog> provides the focus trap, inert background and Esc; Motion animates slides (M-MENU).
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

export interface LightboxImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  kind: 'photo' | 'diagram' | 'drawing' | 'logo' | 'icon';
  caption?: string;
}

export const KIND_LABEL: Record<LightboxImage['kind'], string> = {
  photo: 'Photo',
  diagram: 'Diagram',
  drawing: 'Drawing',
  logo: 'Logo',
  icon: 'Icon',
};

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -48 }),
};

const controlClass =
  'inline-flex min-h-11 items-center gap-2 rounded-sm px-3 font-display text-sm font-medium text-white hover:bg-white/10 focus-visible:outline-white';

export default function Lightbox({
  images,
  index,
  label,
  onIndexChange,
  onClose,
}: {
  images: LightboxImage[];
  index: number;
  label: string;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pointer = useRef<number | null>(null);
  const [dir, setDir] = useState(0);
  const [zoom, setZoom] = useState(false);
  const image = images[index]!;
  const zoomable = image.width >= 1000;

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) {
      d.showModal();
      closeButton.current?.focus();
    }
    return () => {
      if (d?.open) d.close();
    };
  }, []);

  const go = (delta: number) => {
    if (images.length < 2) return;
    setDir(delta);
    setZoom(false);
    onIndexChange((index + delta + images.length) % images.length);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      className="lightbox"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          go(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-3 py-2 sm:px-5">
              <p className="px-2 text-sm text-brand-100" aria-live="polite">
                {images.length > 1 && (
                  <>
                    {index + 1} / {images.length} ·{' '}
                  </>
                )}
                {KIND_LABEL[image.kind]}
              </p>
              <div className="flex items-center gap-1">
                {zoomable && (
                  <button type="button" className={controlClass} aria-pressed={zoom} onClick={() => setZoom((z) => !z)}>
                    {zoom ? <ZoomOut aria-hidden="true" className="size-5" strokeWidth={1.75} /> : <ZoomIn aria-hidden="true" className="size-5" strokeWidth={1.75} />}
                    Zoom
                  </button>
                )}
                <button ref={closeButton} type="button" className={controlClass} onClick={() => dialog.current?.close()}>
                  <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  Close
                </button>
              </div>
            </div>

            <div
              className={cn('relative min-h-0 flex-1', zoom ? 'overflow-auto' : 'overflow-hidden')}
              onPointerDown={(e) => {
                pointer.current = e.clientX;
              }}
              onPointerUp={(e) => {
                const start = pointer.current;
                pointer.current = null;
                if (zoom || start === null || e.pointerType === 'mouse') return;
                const dx = e.clientX - start;
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              }}
            >
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <m.div
                  key={image.src}
                  custom={dir}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.22, ease: [0.33, 1, 0.68, 1] }}
                  className={cn('flex', zoom ? 'min-h-full min-w-full items-start justify-start' : 'absolute inset-0 items-center justify-center p-4 sm:p-10')}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={zoom ? `${image.width}px` : '100vw'}
                    quality={85}
                    className={cn(
                      zoom ? 'h-auto w-auto max-w-none' : 'h-auto max-h-full w-auto max-w-full object-contain',
                      image.kind !== 'photo' && 'bg-night-800',
                    )}
                  />
                </m.div>
              </AnimatePresence>

              {images.length > 1 && !zoom && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute top-1/2 left-2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-pill bg-brand-900/70 text-white hover:bg-brand-700 sm:left-4"
                  >
                    <ChevronLeft aria-hidden="true" className="size-6" strokeWidth={1.75} />
                    <span className="sr-only">Previous image</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute top-1/2 right-2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-pill bg-brand-900/70 text-white hover:bg-brand-700 sm:right-4"
                  >
                    <ChevronRight aria-hidden="true" className="size-6" strokeWidth={1.75} />
                    <span className="sr-only">Next image</span>
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3 sm:px-7">
              <p className="mx-auto max-w-4xl text-center text-[0.9375rem] text-white">{image.caption ?? image.alt}</p>
            </div>
          </div>
        </MotionConfig>
      </LazyMotion>
    </dialog>
  );
}
