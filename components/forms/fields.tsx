import { AlertCircle, CheckCircle2 } from 'lucide-react';
import type { ComponentProps, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';

const control =
  'mt-2 block w-full rounded-sm border border-white/25 bg-night-800 px-4 text-base text-white placeholder:text-mist-300 transition-[border-color,box-shadow] duration-150 hover:border-white/45 focus-visible:border-white/45 aria-invalid:border-error aria-invalid:border-2';

interface FieldBase {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
}

function describedBy(id: string, hint?: string, error?: string) {
  return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
}

function Label({ id, label, required, hint, error }: FieldBase) {
  return (
    <>
      <label htmlFor={id} className="block font-display text-[0.9375rem] font-medium text-white">
        {label}
        <span className="font-sans text-sm font-normal text-mist-300"> {required ? '(required)' : '(optional)'}</span>
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-mist-300">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-error">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
          <span>
            <span className="sr-only">Error: </span>
            {error}
          </span>
        </p>
      )}
    </>
  );
}

export function TextField({ id, name, label, required, error, hint, className, ...input }: FieldBase & Omit<ComponentProps<'input'>, 'id' | 'name'>) {
  return (
    <div className={className}>
      <Label id={id} name={name} label={label} required={required} hint={hint} error={error} />
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, 'min-h-12')}
        {...input}
      />
    </div>
  );
}

export function TextAreaField({ id, name, label, required, error, hint, className, ...area }: FieldBase & Omit<ComponentProps<'textarea'>, 'id' | 'name'>) {
  return (
    <div className={className}>
      <Label id={id} name={name} label={label} required={required} hint={hint} error={error} />
      <textarea
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, 'min-h-36 py-3 leading-relaxed')}
        {...area}
      />
    </div>
  );
}

export function SelectField({
  id,
  name,
  label,
  required,
  error,
  hint,
  className,
  options,
  ...select
}: FieldBase & Omit<ComponentProps<'select'>, 'id' | 'name'> & { options: { value: string; label: string }[] }) {
  return (
    <div className={className}>
      <Label id={id} name={name} label={label} required={required} hint={hint} error={error} />
      <select
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, 'min-h-12 appearance-auto pr-3')}
        {...select}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Hidden from people (display:none); bots that fill every field reveal themselves. */
export function Honeypot({ id }: { id: string }) {
  return (
    <div className="hidden">
      <label htmlFor={id}>Leave this field empty</label>
      <input id={id} name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

/** Receives focus after a failed submission and links to each field with an error. */
export function ErrorSummary({ errors, message, ref }: { errors: { href: string; message: string }[]; message?: string; ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} tabIndex={-1} role="group" aria-labelledby="error-summary-title" className="rounded-md border-2 border-error bg-night-800 p-5 focus-visible:outline-offset-4">
      <h3 id="error-summary-title" className="flex items-center gap-2 font-display text-lg font-medium text-error">
        <AlertCircle aria-hidden="true" className="size-5" strokeWidth={2} />
        There is a problem
      </h3>
      {message && <p className="mt-2 text-white">{message}</p>}
      {errors.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {errors.map((e) => (
            <li key={e.href}>
              <a href={e.href} className="font-medium text-error underline underline-offset-4">
                {e.message}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SuccessMessage({ title, children, ref }: { title: string; children?: ReactNode; ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} tabIndex={-1} role="status" className="rounded-md border-2 border-success bg-night-800 p-6">
      <p className="flex items-center gap-2 font-display text-lg font-medium text-success">
        <CheckCircle2 aria-hidden="true" className="size-6" strokeWidth={1.75} />
        {title}
      </p>
      {children && <div className="mt-2 text-white">{children}</div>}
    </div>
  );
}
