/**
 * Finds a vocabulary term in a sentence, allowing different word endings
 * ("overlook" → "overlooked") and "something" as a placeholder for any words.
 * Returns [start, end] or null.
 */
export function findTerm(text: string, term: string): [number, number] | null {
  const escape = (w: string) => w.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&');
  const pattern = term
    .toLowerCase()
    .split(/\s+/)
    .map((w) => (w === 'something' ? '[\\w\\s]+?' : `${escape(w.length > 4 ? w.slice(0, -1) : w)}\\w*`))
    .join('\\s+');
  const match = new RegExp(`\\b${pattern}`, 'i').exec(text);
  return match ? [match.index, match.index + match[0].length] : null;
}
