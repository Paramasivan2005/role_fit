import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: import.meta.env.PROD
    ? "https://api.role-fit.site"
    : "http://localhost:5000",
  fetchOptions: {
    credentials: "include",
  },
});