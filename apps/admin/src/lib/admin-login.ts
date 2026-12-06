/** Admin panel sign-in rules, the same as the API's (core/auth/password.ts and the team DTOs). */
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Null when [email] can be a sign-in email. */
export function emailError(email: string): string | null {
  const e = email.trim();
  if (!e) return "Enter an email";
  return EMAIL.test(e) && e.length <= 254 ? null : "Enter a valid email";
}

/** Null when [password] is long enough to be set as a new password. */
export function newPasswordError(password: string): string | null {
  if (password.length < PASSWORD_MIN) return `The password needs at least ${PASSWORD_MIN} characters`;
  if (password.length > PASSWORD_MAX) return `The password can have at most ${PASSWORD_MAX} characters`;
  return null;
}
