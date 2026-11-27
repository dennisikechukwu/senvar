/** Zero-based index → two-digit label: 0 → "01". */
export function twoDigit(index: number): string {
  return String(index + 1).padStart(2, "0");
}
