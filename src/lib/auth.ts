/** Demo auth for linking portal → court system. Not for production use. */

export type DemoAccount = {
  userId: string;
  password: string;
  name: string;
  role: "SUPERADMIN" | "ADMIN" | "AWAM";
  initials: string;
};

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    userId: "superadmin",
    password: "SuperAdmin@123",
    name: "Super Admin JKSM",
    role: "SUPERADMIN",
    initials: "SA",
  },
];

export function getSystemUrl() {
  const raw = import.meta.env.VITE_SYSTEM_URL as string | undefined;
  return (raw?.trim() || "http://localhost:8081").replace(/\/$/, "");
}

export function verifyCredentials(userId: string, password: string) {
  const id = userId.trim().toLowerCase();
  return DEMO_ACCOUNTS.find((a) => a.userId === id && a.password === password) ?? null;
}

/** One-shot SSO payload for cross-origin handoff to the court system. */
export function buildSsoToken(account: DemoAccount) {
  const payload = {
    userId: account.userId,
    name: account.name,
    role: account.role,
    initials: account.initials,
    exp: Date.now() + 60_000,
  };
  return btoa(JSON.stringify(payload));
}

export function systemLoginUrl(account: DemoAccount) {
  const token = buildSsoToken(account);
  return `${getSystemUrl()}/masuk?sso=${encodeURIComponent(token)}`;
}
