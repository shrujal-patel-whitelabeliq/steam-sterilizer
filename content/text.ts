// Helpers for verbatim InlineText ("**bold**" runs, "\n" line breaks).

/** Plain text: bold markers removed, line breaks and runs of whitespace collapsed to single spaces. */
export function plainText(text: string): string {
  return text.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

/** Cut text at a word boundary so the result (with an ellipsis if cut) fits in `max` characters. */
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const atSpace = cut.lastIndexOf(' ');
  return (atSpace > max * 0.6 ? cut.slice(0, atSpace) : cut).replace(/[\s,;:–-]+$/, '') + '…';
}

/** Build a meta description from verbatim sentences, at most 155 characters. */
export function describe(lead: string, sentences: string[], max = 155): string {
  const base = [lead.trim()].filter(Boolean);
  const parts = [...base];
  for (const s of sentences.map(plainText).filter(Boolean)) {
    const next = [...parts, s].join(' ');
    if (next.length > max) {
      // Nothing but the lead fits yet: use a cut-down first sentence rather than the lead alone.
      if (parts.length === base.length) return truncate(next, max);
      break;
    }
    parts.push(s);
  }
  return truncate(parts.join(' '), max);
}

/** Split a verbatim spec line at the live "Label :- value" / "Label : value" separator, if it has one. */
export function splitLabel(text: string): { label: string; value: string } | null {
  const m = /^([^:\n]{1,40}?\s*:-?\s*)(\S[\s\S]*)$/.exec(text);
  if (!m) return null;
  const label = m[1]!;
  const value = m[2]!;
  if (!/[A-Za-z]/.test(label) || /^\*\*/.test(label)) return null;
  return { label, value };
}
