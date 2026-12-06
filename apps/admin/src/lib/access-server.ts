import "server-only";

import { cache } from "react";

import { adminApi } from "./api";
import type { AdminMe } from "./types";

/** The signed-in admin's access (and sign-in email) now (GET /admin/me), once per request; null when the API can't say. */
export const getAccess = cache(async (): Promise<AdminMe | null> => adminApi.me().catch(() => null));
