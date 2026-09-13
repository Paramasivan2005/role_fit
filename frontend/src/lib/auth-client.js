import { createAuthClient } from "better-auth/react";

import ENV from "../config/env";

export const authClient = createAuthClient({
  baseURL: import.meta.env.PROD
    ? window.location.origin
    : ENV.API_URL,
});