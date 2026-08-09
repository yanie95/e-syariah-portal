import { createFileRoute, Link } from "@tanstack/react-router";
import { KeyRound, Lock, User } from "lucide-react";

export const Route = createFileRoute("/portal/log-masuk")({
  head: () => ({
    meta: [
      { title: "Log Masuk Pengguna — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Log masuk ke Portal e-Syariah untuk mengakses eFiling, semakan kes dan perkhidmatan mahkamah syariah dalam talian.",
      },
      { property: "og:title", content: "Log Masuk — Portal e-Syariah" },
      {
        property: "og:description",
        content: "Akses akaun ID e-Syariah anda untuk perkhidmatan mahkamah dalam talian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-3xl glass p-7">
        <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
          <KeyRound className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight">Log Masuk</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Masukkan ID e-Syariah dan kata laluan anda.
        </p>

        <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              ID Pengguna
            </span>
            <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-[var(--glass-border)] bg-glass px-4 py-3">
              <User className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="No. Kad Pengenalan / ID"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Kata Laluan
            </span>
            <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-[var(--glass-border)] bg-glass px-4 py-3">
              <Lock className="h-4 w-4 text-muted-foreground" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
          </label>

          <button
            type="submit"
            className="w-full rounded-full gradient-aqua px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)]"
          >
            Log Masuk
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Belum ada akaun?{" "}
          <Link to="/portal/daftar" className="font-semibold text-primary">
            Daftar ID e-Syariah
          </Link>
        </p>
      </div>
    </div>
  );
}
