import { Search } from 'lucide-react';
import { cn } from '@/lib/cn';

/** Product search: a plain GET form to /products/?q=, so it works without JavaScript. */
export function SearchForm({ id, defaultValue, className }: { id: string; defaultValue?: string; className?: string }) {
  return (
    <form action="/products/" method="get" role="search" className={cn('w-full', className)}>
      <label htmlFor={id} className="block font-display text-sm font-medium text-brand-800">
        Search products
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id={id}
          name="q"
          type="search"
          defaultValue={defaultValue}
          placeholder="e.g. sterilizer, blender, dryer"
          autoComplete="off"
          enterKeyHint="search"
          className="min-h-12 w-full min-w-0 flex-1 rounded-sm border border-ink-600 bg-white px-4 text-base text-ink-850 placeholder:text-ink-600 focus-visible:border-brand-500"
        />
        <button
          type="submit"
          aria-label="Search"
          className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-sm bg-brand-500 px-3 text-white hover:bg-brand-600"
        >
          <Search aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </button>
      </div>
    </form>
  );
}
