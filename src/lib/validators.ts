export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

// Canadian phone numbers follow the North American Numbering Plan (NANP):
// an optional +1 country code, a 3-digit area code, and a 7-digit local
// number, where the area code and exchange code cannot start with 0 or 1.
// This also covers toll-free numbers (800/833/844/855/866/877/888), which
// are valid NANP area codes, and tolerates a trailing extension.
export function isValidCanadianPhone(value: string): boolean {
  const withoutExtension = value.replace(/\s*(ext\.?|x|#)\s*\d+\s*$/i, "");
  const digits = withoutExtension.replace(/\D/g, "");
  const normalized = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(normalized);
}
