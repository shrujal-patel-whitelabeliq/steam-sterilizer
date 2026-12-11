import 'server-only';
// Delivery adapters. Decision D6 (delivery method) is open, so nothing is sent anywhere by default:
// with ENQUIRY_ADAPTER unset, pages show the phone/email fallback instead of a form.
//
//   ENQUIRY_ADAPTER=webhook   POST JSON to ENQUIRY_WEBHOOK_URL (an email API or automation endpoint)
//   ENQUIRY_ADAPTER=log       development only: logs that a submission arrived, without personal data
//   ENQUIRY_ADAPTER=e2e-mock  automated tests: accepts and discards

type Kind = 'enquiry' | 'feedback';
type Adapter = 'webhook' | 'log' | 'e2e-mock';

function adapter(): Adapter | null {
  const a = process.env.ENQUIRY_ADAPTER;
  if (a === 'webhook' && process.env.ENQUIRY_WEBHOOK_URL) return 'webhook';
  if (a === 'log' && process.env.NODE_ENV !== 'production') return 'log';
  if (a === 'e2e-mock') return 'e2e-mock';
  return null;
}

export function isDeliveryConfigured(): boolean {
  return adapter() !== null;
}

export async function deliver(kind: Kind, data: Record<string, string>): Promise<boolean> {
  const a = adapter();
  if (!a) return false;
  if (a === 'e2e-mock') return true;
  if (a === 'log') {
    // Field names and lengths only: personal data never goes to logs.
    console.info(`[${kind}] received`, Object.fromEntries(Object.entries(data).map(([k, v]) => [k, `${v.length} chars`])));
    return true;
  }
  try {
    const res = await fetch(process.env.ENQUIRY_WEBHOOK_URL!, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      // JSON only: no HTML is built from visitor input.
      body: JSON.stringify({ kind, submittedAt: new Date().toISOString(), data }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
