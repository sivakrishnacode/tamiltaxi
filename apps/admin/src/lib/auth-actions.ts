"use server";

import { redirect } from "next/navigation";

import { emailError } from "./admin-login";
import { ApiError, authApi } from "./api";
import { safeNext } from "./api-core";
import { clearSession, setSession } from "./session";

export type AuthResult = { ok: true } | { ok: false; error: string };

/** Email + password; only ADMIN accounts get a session cookie (the API refuses anyone else). */
export async function signIn(email: string, password: string, next?: string): Promise<AuthResult> {
  const problem = emailError(email);
  if (problem) return { ok: false, error: problem };
  if (!password) return { ok: false, error: "Enter your password" };
  try {
    const res = await authApi.adminLogin(email.trim(), password);
    if (res.user.role !== "ADMIN") return { ok: false, error: "This account is not an admin" };
    await setSession(res.accessToken, res.user);
  } catch (e) {
    if (e instanceof ApiError) return { ok: false, error: e.message };
    throw e;
  }
  redirect(safeNext(next));
}

export async function logout(): Promise<void> {
  await clearSession();
  redirect("/login");
}
