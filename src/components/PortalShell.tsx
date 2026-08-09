import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, Moon, Phone, UserPlus, X } from "lucide-react";

const nav = [
  { to: "/portal", label: "Halaman Utama" },
  { to: "/portal/direktori-mahkamah", label: "Direktori Mahkamah" },
  { to: "/portal/pengurusan-maklumat", label: "Pengurusan Maklumat" },
] as const;

function PortalBrand() {
  return (
    <Link to="/portal" className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-2xl gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]">
        <Moon className="h-5 w-5" strokeWidth={2.2} />
      </div>
      <div className="leading-tight">
        <p className="font-display text-base font-extrabold tracking-tight">Portal e-Syariah</p>
        <p className="text-[11px] text-muted-foreground">
          Jabatan Kehakiman Syariah Malaysia
        </p>
      </div>
    </Link>
  );
}

export function PortalShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-screen flex-col">
      <div className="border-b border-[var(--glass-border)] bg-card/40 px-4 py-1.5 text-[11px] text-muted-foreground backdrop-blur-xl md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <span>Portal Rasmi Perkhidmatan Awam Mahkamah Syariah</span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <Phone className="h-3 w-3" /> Talian Bantuan: 03-8880 8888
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[var(--glass-border)] bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 md:px-8">
          <PortalBrand />

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((n) => {
              const active = pathname === n.to;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "gradient-aqua text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <Link
              to="/portal/log-masuk"
              className="hidden rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2 text-sm font-semibold sm:inline-flex"
            >
              Log Masuk
            </Link>
            <Link
              to="/portal/daftar"
              className="inline-flex items-center gap-2 rounded-full gradient-aqua px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
            >
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Daftar ID</span>
            </Link>
            <button
              className="lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu portal"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-[var(--glass-border)] px-4 py-3 lg:hidden">
            <div className="grid gap-1">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/portal/log-masuk"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              >
                Log Masuk
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">{children}</div>
      </main>

      <footer className="border-t border-[var(--glass-border)] bg-card/30 backdrop-blur-xl">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm md:grid-cols-3 md:px-8">
          <div>
            <PortalBrand />
            <p className="mt-3 text-xs text-muted-foreground">
              Portal rasmi perkhidmatan dalam talian Mahkamah Syariah seluruh Malaysia.
            </p>
          </div>
          <div>
            <p className="font-display font-bold">Pautan Pantas</p>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="hover:text-foreground">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/portal/log-masuk" className="hover:text-foreground">
                  Log Masuk Pengguna
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-display font-bold">Waktu Operasi</p>
            <p className="mt-3 text-xs text-muted-foreground">
              Isnin – Jumaat: 8:00 pagi – 5:00 petang
              <br />
              Sabtu, Ahad &amp; Cuti Umum: Tutup
              <br />
              Perkhidmatan dalam talian: 24 jam
            </p>
          </div>
        </div>
        <div className="border-t border-[var(--glass-border)] px-4 py-4 text-center text-xs text-muted-foreground md:px-8">
          © {new Date().getFullYear()} Jabatan Kehakiman Syariah Malaysia · Portal e-Syariah
        </div>
      </footer>
    </div>
  );
}
