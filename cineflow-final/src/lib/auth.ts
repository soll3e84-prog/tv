export const SESSION_COOKIE = 'cineflow_owner';
export const sessionMaxAge = 60 * 60 * 24 * 90;

export function sessionSecret() {
  return process.env.APP_SESSION_SECRET || '';
}

export function verifySessionValue(value?: string | null) {
  const expected = sessionSecret();
  return Boolean(expected && value && value === expected);
}

export function isValidPin(pin: string) {
  const expected = process.env.APP_ACCESS_PIN;
  if (!expected) return process.env.NODE_ENV !== 'production';
  return pin === expected;
}
