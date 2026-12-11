'use server';
import { headers } from 'next/headers';
import type { z } from 'zod';
import { CONTACT } from '@/content/site';
import { deliver, isDeliveryConfigured } from '@/lib/enquiry/deliver';
import { rateLimited } from '@/lib/enquiry/rate-limit';
import { enquirySchema, feedbackSchema } from '@/lib/enquiry/schema';
import type { FormState } from '@/lib/enquiry/state';

const MAX_FIELD = 6000;

function read(formData: FormData, fields: string[]): Record<string, string> {
  return Object.fromEntries(
    fields.map((f) => {
      const v = formData.get(f);
      return [f, typeof v === 'string' ? v.slice(0, MAX_FIELD) : ''];
    }),
  );
}

async function clientKey(): Promise<string> {
  const h = await headers();
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';
}

async function handle(kind: 'enquiry' | 'feedback', schema: z.ZodType<Record<string, string>>, fields: string[], formData: FormData): Promise<FormState> {
  const submissionId = Date.now();
  const values = read(formData, fields);

  // Honeypot: people never see this field; bots that fill it get a quiet "success".
  const trap = formData.get('website');
  if (typeof trap === 'string' && trap.trim() !== '') return { status: 'success', submissionId };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? '');
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: 'error', fieldErrors, values, submissionId };
  }

  const fallback = `Please call ${CONTACT.phone.label} instead.`;
  if (!isDeliveryConfigured()) {
    return { status: 'error', message: `Online ${kind === 'enquiry' ? 'enquiries' : 'feedback'} can’t be sent at the moment. ${fallback}`, values, submissionId };
  }
  if (rateLimited(`${kind}:${await clientKey()}`)) {
    return { status: 'error', message: `Too many submissions in a short time. Try again in a few minutes, or ${fallback.charAt(0).toLowerCase()}${fallback.slice(1)}`, values, submissionId };
  }
  const ok = await deliver(kind, parsed.data);
  if (!ok) return { status: 'error', message: `Your ${kind} couldn’t be sent. ${fallback}`, values, submissionId };
  return { status: 'success', submissionId };
}

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle('enquiry', enquirySchema as unknown as z.ZodType<Record<string, string>>, ['name', 'email', 'phone', 'company', 'product', 'message'], formData);
}

export async function submitFeedback(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle('feedback', feedbackSchema as unknown as z.ZodType<Record<string, string>>, ['name', 'address', 'phone', 'fax', 'email', 'comments'], formData);
}
