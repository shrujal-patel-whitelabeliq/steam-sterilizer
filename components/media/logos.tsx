import Image from 'next/image';
import type { ImageAsset } from '@/content/types';
import { cn } from '@/lib/cn';

interface Logo {
  id: number;
  name: string;
  image: ImageAsset;
}

function LogoTile({ logo }: { logo: Logo }) {
  return (
    <div className="flex h-24 w-44 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white px-5 sm:h-28 sm:w-52">
      <Image
        src={logo.image.src}
        alt={logo.name}
        width={logo.image.width}
        height={logo.image.height}
        sizes="180px"
        className="h-auto max-h-16 w-auto max-w-full object-contain"
      />
    </div>
  );
}

/**
 * Client logos (M-MARQUEE). Server-rendered as a static wrapping grid; the motion engine turns it into a
 * loop that pauses on hover, on focus, off-screen (the Pause button was removed at the client's request on 2026-12-11). Reduced motion
 * keeps the static grid.
 */
export function ClientsMarquee({ logos, label }: { logos: Logo[]; label: string }) {
  return (
    <div data-marquee className="marquee group/marquee relative" role="region" aria-label={label}>
      <div data-marquee-track className="marquee-track">
        <ul className="marquee-group">
          {logos.map((l) => (
            <li key={l.id}>
              <LogoTile logo={l} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Static logo grid (Our Clients page). Alt text is each company's name. */
export function LogoGrid({ logos, className }: { logos: Logo[]; className?: string }) {
  return (
    <ul data-stagger className={cn('grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5', className)}>
      {logos.map((l) => (
        <li key={l.id} className="flex h-28 items-center justify-center rounded-md border border-white/10 bg-white px-5">
          <Image src={l.image.src} alt={l.name} width={l.image.width} height={l.image.height} sizes="200px" className="h-auto max-h-16 w-auto max-w-full object-contain" />
        </li>
      ))}
    </ul>
  );
}
