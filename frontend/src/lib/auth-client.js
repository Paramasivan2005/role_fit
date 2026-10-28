
import { createAuthClient } from "better-auth/react";
import ENV from "../config/env";

export const authClient = createAuthClient({
  baseURL: ENV.API_URL,
  fetchOptions: {
    credentials: "include",
  },
});
