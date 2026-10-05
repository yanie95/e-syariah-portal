/** Demo auth untuk portal → dashboard ikut peranan. Tiada backend — data dummy sahaja. */

export type DemoRole =
  | "ORANG_AWAM"
  | "AGENSI"
  | "PEGUAM"
  | "HAKIM"
  | "PEGAWAI"
  | "PENTADBIR"
  | "SUPERADMIN"
  | "ADMIN";

export type DemoAccount = {
  userId: string;
  password: string;
  name: string;
  role: DemoRole;
  initials: string;
};

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    userId: "awam.demo",
    password: "Demo@123",
    name: "Nur Aina",
    role: "ORANG_AWAM",
    initials: "NA",
  },
  {
    userId: "agensi.demo",
    password: "Demo@123",
    name: "Jabatan Bantuan Guaman",
    role: "AGENSI",
    initials: "JB",
  },
  {
    userId: "peguam.demo",
    password: "Demo@123",
    name: "Peguam Siti Aminah",
    role: "PEGUAM",
    initials: "SA",
  },
  {
    userId: "hakim.demo",
    password: "Demo@123",
    name: "YA Tuan Hakim Razak",
    role: "HAKIM",
    initials: "HR",
  },
  {
    userId: "pegawai.demo",
    password: "Demo@123",
    name: "Pegawai Kamariah",
    role: "PEGAWAI",
    initials: "PK",
  },
  {
    userId: "pentadbir.demo",
    password: "Demo@123",
    name: "Pentadbir Sistem",
    role: "PENTADBIR",
    initials: "PS",
  },
  {
    userId: "superadmin",
    password: "SuperAdmin@123",
    name: "Super Admin JKSM",
    role: "SUPERADMIN",
    initials: "SA",
  },
];

/** Slug peranan untuk URL dashboard. */
export function roleToPeranan(role: DemoRole): string {
  switch (role) {
    case "ORANG_AWAM":
      return "orang-awam";
    case "AGENSI":
      return "agensi";
    case "PEGUAM":
      return "peguam";
    case "HAKIM":
      return "hakim";
    case "PEGAWAI":
      return "pegawai-mahkamah";
    case "PENTADBIR":
    case "SUPERADMIN":
    case "ADMIN":
      return "pentadbir";
  }
}

export type PerananInfo = {
  slug: string;
  label: string;
  tagline: string;
};

export const PERANAN_INFO: Record<string, PerananInfo> = {
  "orang-awam": { slug: "orang-awam", label: "Orang Awam", tagline: "Semak, fail dan urus dokumen anda." },
  agensi: { slug: "agensi", label: "Agensi", tagline: "Penyelarasan dan integrasi agensi luar." },
  peguam: { slug: "peguam", label: "Peguam Syarie", tagline: "Kes, eFiling dan prosiding anda." },
  hakim: { slug: "hakim", label: "Hakim", tagline: "Prosiding, penghakiman dan tandatangan." },
  "pegawai-mahkamah": {
    slug: "pegawai-mahkamah",
    label: "Pegawai Mahkamah",
    tagline: "Operasi kaunter dan pengurusan kes harian.",
  },
  pentadbir: {
    slug: "pentadbir",
    label: "Pentadbir",
    tagline: "Pengguna, akses dan kesihatan sistem.",
  },
};

export function getSystemUrl() {
  const raw = import.meta.env["VITE_SYSTEM_URL"] as string | undefined;
  return (raw?.trim() || "http://localhost:8081").replace(/\/$/, "");
}

export function verifyCredentials(userId: string, password: string) {
  const id = userId.trim().toLowerCase();
  return DEMO_ACCOUNTS.find((a) => a.userId === id && a.password === password) ?? null;
}

export type DemoSession = {
  userId: string;
  name: string;
  role: DemoRole;
  peranan: string;
  initials: string;
  loginAt: string;
};

const SESSION_KEY = "esyariah-demo-session";

export function saveSession(account: DemoAccount) {
  try {
    const session: DemoSession = {
      userId: account.userId,
      name: account.name,
      role: account.role,
      peranan: roleToPeranan(account.role),
      initials: account.initials,
      loginAt: new Date().toISOString(),
    };
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  } catch {
    return null;
  }
}

export function loadSession(): DemoSession | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DemoSession;
    if (!parsed || !parsed.peranan || !PERANAN_INFO[parsed.peranan]) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* abaikan */
  }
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
