import { z } from 'zod';

const optionalText = (max: number) => z.string().trim().max(max, `Use ${max} characters or fewer`).optional().default('');

const phone = z
  .string()
  .trim()
  .max(40, 'Use 40 characters or fewer')
  .regex(/^[0-9+()\-\s./]*$/, 'Enter a phone number using digits, spaces and + ( ) - only')
  .optional()
  .default('');

const email = z.string().trim().min(1, 'Enter your email address').max(254, 'Use 254 characters or fewer').pipe(z.email('Enter an email address in the correct format, like name@example.com'));

/** Product enquiry. The field set is a proposal (component-inventory §5). */
export const enquirySchema = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(120, 'Use 120 characters or fewer'),
  email,
  phone,
  company: optionalText(160),
  product: optionalText(120),
  message: z.string().trim().min(1, 'Enter your message').max(5000, 'Use 5,000 characters or fewer'),
});

/** Feedback: the same fields as the live Contact Form 7 form (#1211). */
export const feedbackSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(120, 'Use 120 characters or fewer'),
  address: optionalText(500),
  phone,
  fax: phone,
  email,
  comments: optionalText(5000),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type FeedbackInput = z.infer<typeof feedbackSchema>;
