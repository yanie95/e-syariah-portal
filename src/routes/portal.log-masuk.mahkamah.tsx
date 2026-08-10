import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Eye, EyeOff, Scale } from "lucide-react";
import logo from "@/assets/logo-e-syariah.png";
import { courtContacts } from "@/data/portal";
import { systemLoginUrl, verifyCredentials } from "@/lib/auth";

export const Route = createFileRoute("/portal/log-masuk/mahkamah")({
  head: () => ({
    meta: [
      { title: "Log Masuk Pengguna Mahkamah — Portal e-Syariah" },
      {
        name: "description",
        content: "Log masuk untuk hakim, pegawai mahkamah, dan pentadbir.",
      },
      { property: "og:title", content: "Log Masuk Pengguna Mahkamah — Portal e-Syariah" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LoginMahkamah,
});

const states = courtContacts.map((c) => c.state);

const fieldClass =
  "w-full rounded-2xl border border-[var(--glass-border)] bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-primary/15 dark:bg-background/40";

function LoginMahkamah() {
  const [state, setState] = useState("Selangor");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="mx-auto max-w-md animate-portal-rise">
      <div className="relative overflow-hidden rounded-[2rem] glass p-7 md:p-8">
        <div
          className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-aqua/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-emerald/15 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 h-28 w-40 rounded-tl-[3rem] bg-nude/30 dark:bg-nude/10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-arabic text-[5.5rem] leading-none text-[var(--calligraphy)] select-none"
          aria-hidden
        >
          الشريعة
        </div>

        <div className="relative">
          <div className="flex flex-col items-center text-center">
            <img
              src={logo}
              alt="Logo e-Syariah"
              className="h-14 w-auto rounded-2xl shadow-[var(--shadow-glow)] md:h-16"
            />
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary backdrop-blur-md dark:bg-background/30">
              <Scale className="h-3.5 w-3.5" />
              Pengguna mahkamah
            </div>
            <h1 className="mt-3 font-display text-xl font-extrabold tracking-tight md:text-2xl">
              <span className="text-gradient">Log Masuk</span>
            </h1>
          </div>

          <form
            className="mt-7 space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              setError(null);
              const account = verifyCredentials(userId, password);
              if (!account || (account.role !== "SUPERADMIN" && account.role !== "ADMIN")) {
                setError("ID pengguna atau kata laluan tidak sah.");
                return;
              }
              setSubmitting(true);
              window.location.assign(systemLoginUrl(account));
            }}
          >
            <label className="relative block">
              <span className="sr-only">Negeri</span>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className={`${fieldClass} appearance-none pr-10`}
              >
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </label>

            <label className="block">
              <span className="sr-only">ID Pengguna</span>
              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="ID Pengguna"
                autoComplete="username"
                className={fieldClass}
              />
            </label>

            <label className="block">
              <span className="sr-only">Kata Laluan</span>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kata Laluan"
                  autoComplete="current-password"
                  className={`${fieldClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Sembunyikan kata laluan" : "Tunjuk kata laluan"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </label>

            {error && (
              <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 w-full rounded-full gradient-aqua py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-opacity hover:opacity-95 disabled:opacity-70"
            >
              {submitting ? "Mengalihkan…" : "Log Masuk"}
            </button>
          </form>

          <p className="mt-4 rounded-xl border border-[var(--glass-border)] bg-secondary/40 px-3 py-2 text-center text-[11px] text-muted-foreground">
            Demo: <span className="font-semibold text-foreground">superadmin</span> /{" "}
            <span className="font-semibold text-foreground">SuperAdmin@123</span>
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-primary">
            <button type="button" className="hover:underline">
              Lupa Kata Laluan?
            </button>
            <button type="button" className="hover:underline">
              Mohon OTP
            </button>
          </div>

          <Link
            to="/portal/log-masuk"
            className="mt-6 block text-center text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            ← Kembali ke pilihan log masuk
          </Link>
        </div>
      </div>
    </div>
  );
}
