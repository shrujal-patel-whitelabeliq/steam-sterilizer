// Form result shape shared by the server actions and the client forms (no zod here, so it stays out of client bundles).
export interface FormState {
  status: 'idle' | 'success' | 'error';
  /** Form-level message (delivery failure, rate limit). */
  message?: string;
  fieldErrors?: Record<string, string>;
  /** Submitted values, returned on error so the form keeps them. */
  values?: Record<string, string>;
  /** Changes on every submission, so the client can move focus to the result. */
  submissionId?: number;
}

export const INITIAL_FORM_STATE: FormState = { status: 'idle' };
