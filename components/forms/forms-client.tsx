'use client';
import { Send } from 'lucide-react';
import { useActionState, useEffect, useRef } from 'react';
import { submitEnquiry, submitFeedback } from '@/app/actions';
import { INITIAL_FORM_STATE, type FormState } from '@/lib/enquiry/state';
import { buttonClasses } from '@/components/ui/Button';
import { ErrorSummary, Honeypot, SelectField, SuccessMessage, TextAreaField, TextField } from './fields';

function useResultFocus(state: FormState) {
  const summary = useRef<HTMLDivElement>(null);
  const success = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!state.submissionId) return;
    (state.status === 'success' ? success : summary).current?.focus();
  }, [state.submissionId, state.status]);
  return { summary, success };
}

function Errors({ state, prefix, summaryRef }: { state: FormState; prefix: string; summaryRef: React.Ref<HTMLDivElement> }) {
  const errors = Object.entries(state.fieldErrors ?? {}).map(([k, message]) => ({ href: `#${prefix}-${k}`, message }));
  if (state.status !== 'error' || (!errors.length && !state.message)) return null;
  return <ErrorSummary ref={summaryRef} errors={errors} message={state.message} />;
}

function Submit({ pending, children }: { pending: boolean; children: string }) {
  return (
    <button type="submit" disabled={pending} aria-disabled={pending} className={buttonClasses('primary', 'lg')}>
      <Send aria-hidden="true" strokeWidth={1.75} />
      {pending ? 'Sending…' : children}
    </button>
  );
}

/** Product enquiry (field set is a proposal). The product select lists all products plus a general enquiry. */
export function EnquiryForm({ products, defaultProduct, prefix = 'enquiry' }: { products: string[]; defaultProduct?: string; prefix?: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, INITIAL_FORM_STATE);
  const { summary, success } = useResultFocus(state);

  if (state.status === 'success') {
    return <SuccessMessage ref={success} title="Thank you. Your enquiry has been sent." />;
  }
  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};
  return (
    <form action={action} noValidate className="space-y-6">
      <Errors state={state} prefix={prefix} summaryRef={summary} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField id={`${prefix}-name`} name="name" label="Name" required autoComplete="name" defaultValue={v.name} error={e.name} />
        <TextField id={`${prefix}-email`} name="email" label="Email" type="email" inputMode="email" required autoComplete="email" defaultValue={v.email} error={e.email} />
        <TextField id={`${prefix}-phone`} name="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        <TextField id={`${prefix}-company`} name="company" label="Company" autoComplete="organization" defaultValue={v.company} error={e.company} />
      </div>
      <SelectField
        id={`${prefix}-product`}
        name="product"
        label="Product"
        defaultValue={v.product ?? defaultProduct ?? ''}
        error={e.product}
        options={[{ value: '', label: 'General enquiry' }, ...products.map((p) => ({ value: p, label: p }))]}
      />
      <TextAreaField id={`${prefix}-message`} name="message" label="Message" required rows={6} defaultValue={v.message} error={e.message} />
      <Honeypot id={`${prefix}-website`} />
      <Submit pending={pending}>Send enquiry</Submit>
    </form>
  );
}

/** Feedback: the live form's fields (Name, Address, Phone Number, Fax Number, Email, Comments). */
export function FeedbackForm({ prefix = 'feedback' }: { prefix?: string }) {
  const [state, action, pending] = useActionState(submitFeedback, INITIAL_FORM_STATE);
  const { summary, success } = useResultFocus(state);

  if (state.status === 'success') {
    return <SuccessMessage ref={success} title="Thank you. Your feedback has been sent." />;
  }
  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};
  return (
    <form action={action} noValidate className="space-y-6">
      <Errors state={state} prefix={prefix} summaryRef={summary} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField id={`${prefix}-name`} name="name" label="Name" required autoComplete="name" defaultValue={v.name} error={e.name} />
        <TextField id={`${prefix}-email`} name="email" label="Email" type="email" inputMode="email" required autoComplete="email" defaultValue={v.email} error={e.email} />
        <TextField id={`${prefix}-phone`} name="phone" label="Phone Number" type="tel" inputMode="tel" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        <TextField id={`${prefix}-fax`} name="fax" label="Fax Number" type="tel" inputMode="tel" autoComplete="off" defaultValue={v.fax} error={e.fax} />
      </div>
      <TextAreaField id={`${prefix}-address`} name="address" label="Address" rows={3} autoComplete="street-address" defaultValue={v.address} error={e.address} />
      <TextAreaField id={`${prefix}-comments`} name="comments" label="Comments" rows={6} defaultValue={v.comments} error={e.comments} />
      <Honeypot id={`${prefix}-website`} />
      <Submit pending={pending}>Send feedback</Submit>
    </form>
  );
}
