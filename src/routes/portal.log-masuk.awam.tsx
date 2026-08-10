import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, ChevronDown, Eye, EyeOff } from "lucide-react";
import { courtContacts } from "@/data/portal";

export const Route = createFileRoute("/portal/log-masuk/awam")({
  head: () => ({
    meta: [
      { title: "Log Masuk Orang Awam — Portal e-Syariah" },
      {
        name: "description",
        content: "Log masuk untuk orang awam, peguam syarie, dan agensi kerajaan.",
      },
      { property: "og:title", content: "Log Masuk Orang Awam — Portal e-Syariah" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LoginAwam,
});

const states = courtContacts.map((c) => c.state);

const fieldClass =
  "w-full rounded-2xl border border-[var(--glass-border)] bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-primary/15 dark:bg-background/40";

function LoginAwam() {
  const [state, setState] = useState("Selangor");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-arabic text-[5.5rem] leading-none text-[var(--calligraphy)] select-none"
          aria-hidden
        >
          الشريعة
        </div>

        <div className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]">
              <Building2 className="h-5 w-5" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight">
              <span className="text-gradient">Log Masuk</span>
            </h1>
            <p className="mt-1 text-xs font-medium text-muted-foreground">Orang Awam / Agensi</p>
          </div>

          <form
            className="mt-7 space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault();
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

            <button
              type="submit"
              className="mt-1 w-full rounded-full gradient-aqua py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-opacity hover:opacity-95"
            >
              Log Masuk
            </button>

            <Link
              to="/portal/log-masuk"
              className="flex w-full items-center justify-center rounded-full border border-[var(--glass-border)] bg-secondary/45 py-3 text-sm font-semibold transition-colors hover:bg-secondary/70"
            >
              Kembali
            </Link>
          </form>

          <button
            type="button"
            className="mt-5 block w-full text-center text-sm font-semibold text-primary hover:underline"
          >
            Lupa Kata Laluan
          </button>
        </div>
      </div>
    </div>
  );
}
