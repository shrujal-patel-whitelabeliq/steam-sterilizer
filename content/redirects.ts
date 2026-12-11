// Permanent redirects from every legacy URL (docs/existing-urls.md). Source data: content/source/redirects.json,
// a copy of the approved docs/data/redirects.json.
import data from './source/redirects.json';

export interface RedirectRule {
  source: string;
  destination: string;
  permanent: boolean;
  note?: string;
  pattern?: boolean;
}

export const REDIRECT_RULES = (data as { redirects: RedirectRule[] }).redirects;

type NextRedirect = {
  source: string;
  destination: string;
  permanent: boolean;
  has?: { type: 'query'; key: string; value?: string }[];
};

/** Rules in the shape next.config's redirects() expects. Query-string sources become `has` matches. */
export function nextRedirects(rules: RedirectRule[] = REDIRECT_RULES): NextRedirect[] {
  return rules.map((r) => {
    const q = /^\/\?([a-z]+)=:([a-z]+)$/i.exec(r.source);
    if (q) {
      return { source: '/', has: [{ type: 'query', key: q[1]!, value: `(?<${q[2]}>.*)` }], destination: r.destination, permanent: r.permanent };
    }
    return { source: r.source, destination: r.destination, permanent: r.permanent };
  });
}
