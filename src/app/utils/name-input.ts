/** Uppercase login alias, keep letters/numbers only, and trim. */
export function formatLoginAlias(value: string | number | null | undefined): string {
  return String(value ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 20);
}
/** Ensure the first character is uppercase; leave the rest unchanged. */
export function capitalizeLeadingLetter(value: string | number | null | undefined): string {
  const text = String(value ?? '');
  if (text.length === 0) {
    return '';
  }

  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Keep a single uppercase alphabetic middle initial. */
export function formatMiddleInitial(value: string | number | null | undefined): string {
  const letter = String(value ?? '')
    .replace(/[^a-zA-Z]/g, '')
    .slice(0, 1);

  return letter.toUpperCase();
}
