import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ChevronDown, Menu, Moon, Phone, Sun, UserPlus, X } from "lucide-react";
import logo from "@/assets/logo-e-syariah.png";
import { footerSystems, portalMeta } from "@/data/portal";
import { useTheme } from "@/hooks/use-theme";

const nav = [
  { to: "/portal", label: "Halaman Utama" },
  { to: "/portal/direktori-mahkamah", label: "Direktori Mahkamah" },
  { to: "/portal/pengurusan-maklumat", label: "Pengurusan Maklumat" },
  { to: "/portal/meja-bantuan", label: "Meja Bantuan" },
  { to: "/portal/hubungi-kami", label: "Hubungi Kami" },
] as const;

const legalNav = [
  { to: "/portal/faq", label: "FAQ" },
  { to: "/portal/penafian", label: "Penafian" },
  { to: "/portal/privasi", label: "Privasi" },
] as const;

function PortalBrand() {
  return (
    <Link to="/portal" className="flex items-center gap-3">
      <img
        src={logo}
        alt="Logo e-Syariah"
        className="h-11 w-auto rounded-2xl shadow-[var(--shadow-glow)]"
      />
      <div className="leading-tight">
        <p className="font-display text-base font-extrabold tracking-tight">Portal e-Syariah</p>
        <p className="text-[11px] text-muted-foreground">
          Jabatan Kehakiman Syariah Malaysia
        </p>
      </div>
    </Link>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] bg-glass text-foreground transition-colors hover:border-primary/40 hover:text-primary"
      aria-label={isDark ? "Tukar ke mod cerah" : "Tukar ke mod gelap"}
      title={isDark ? "Mod cerah" : "Mod gelap"}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

function LanguageMenu() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"bm" | "en">("bm");

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 uppercase tracking-wide transition-opacity hover:opacity-80"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        Bahasa
        <ChevronDown className="h-3 w-3 opacity-80" />
      </button>
      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default"
            aria-label="Tutup menu bahasa"
            onClick={() => setOpen(false)}
          />
          <ul
            role="listbox"
            className="absolute right-0 z-50 mt-2 min-w-[9rem] overflow-hidden rounded-xl border border-[var(--glass-border)] bg-card py-1 text-foreground shadow-[var(--shadow-glass)]"
          >
            {(
              [
                { id: "bm", label: "Bahasa Melayu" },
                { id: "en", label: "English" },
              ] as const
            ).map((opt) => (
              <li key={opt.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={lang === opt.id}
                  className={`block w-full px-3 py-2 text-left text-xs font-semibold hover:bg-secondary/70 ${
                    lang === opt.id ? "text-primary" : ""
                  }`}
                  onClick={() => {
                    setLang(opt.id);
                    setOpen(false);
                  }}
                >
                  {opt.label}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export function PortalShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-screen flex-col">
      <div className="portal-ribbon text-[11px] font-semibold tracking-wide text-white">
        <div className="portal-container flex flex-wrap items-center justify-between gap-2 py-2">
          <span className="hidden font-normal opacity-90 sm:inline">
            Portal Rasmi Perkhidmatan Awam Mahkamah Syariah
          </span>
          <nav
            className="flex w-full flex-wrap items-center justify-end gap-x-0 gap-y-1 sm:w-auto"
            aria-label="Pautan rasmi"
          >
            {legalNav.map((n, i) => (
              <span key={n.to} className="inline-flex items-center">
                {i > 0 && <span className="mx-2.5 h-3 w-px bg-white/45" aria-hidden />}
                <Link to={n.to} className="uppercase tracking-wide hover:opacity-80">
                  {n.label}
                </Link>
              </span>
            ))}
            <span className="mx-2.5 h-3 w-px bg-white/45" aria-hidden />
            <LanguageMenu />
          </nav>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[var(--glass-border)] bg-background/75 backdrop-blur-xl">
        <div className="portal-container flex items-center gap-3 py-3 lg:gap-4">
          <PortalBrand />

          <nav className="ml-auto hidden items-center gap-0.5 xl:flex">
            {nav.map((n) => {
              const active =
                n.to === "/portal"
                  ? pathname === "/portal" || pathname === "/portal/"
                  : pathname === n.to || pathname.startsWith(`${n.to}/`);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`whitespace-nowrap rounded-none px-2.5 py-2 text-[13px] font-semibold transition-colors 2xl:px-3 2xl:text-sm ${
                    active
                      ? "text-primary shadow-[inset_0_-2px_0_0_var(--primary)]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-2">
            <ThemeToggle />
            <Link
              to="/portal/log-masuk"
              className="hidden rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2 text-sm font-semibold sm:inline-flex"
            >
              Log Masuk
            </Link>
            <Link
              to="/portal/daftar"
              className="inline-flex items-center gap-2 rounded-full gradient-aqua px-3 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] sm:px-4"
            >
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Daftar ID</span>
            </Link>
            <button
              className="xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu portal"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-[var(--glass-border)] xl:hidden">
            <div className="portal-container grid gap-1 py-3">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                >
                  {n.label}
                </Link>
              ))}
              {legalNav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/portal/log-masuk"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-secondary/60 hover:text-foreground sm:hidden"
              >
                Log Masuk
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <div className="portal-container py-6 sm:py-8 lg:py-10">{children}</div>
      </main>

      <footer className="border-t border-[var(--glass-border)] bg-card/30 backdrop-blur-xl">
        <div className="portal-container grid gap-8 py-10 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-1">
            <PortalBrand />
            <p className="mt-3 text-xs text-muted-foreground">
              Portal rasmi perkhidmatan dalam talian Mahkamah Syariah seluruh Malaysia.
            </p>
          </div>
          <div>
            <p className="font-display font-bold">Hubungi Kami</p>
            <p className="mt-3 text-xs text-muted-foreground">
              Talian Bantuan: {portalMeta.helpdesk}
              <br />
              Emel: portaladmin@esyariah.gov.my
              <br />
              Isnin – Jumaat: 8:00 pagi – 5:00 petang
              <br />
              Perkhidmatan dalam talian: 24 jam
            </p>
            <Link
              to="/portal/hubungi-kami"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <Phone className="h-3 w-3" />
              Alamat jabatan negeri
            </Link>
          </div>
          <div>
            <p className="font-display font-bold">Sokongan</p>
            <p className="mt-3 text-xs text-muted-foreground">
              Pelayar: {portalMeta.supportedBrowsers}
              <br />
              Resolusi: {portalMeta.resolution}
            </p>
          </div>
        </div>

        <div className="portal-ribbon">
          <nav
            className="portal-container flex flex-wrap items-center justify-center gap-y-1 py-3 text-xs font-semibold uppercase tracking-wide text-white"
            aria-label="Sistem berkaitan"
          >
            {footerSystems.map((s, i) => (
              <span key={s.label} className="inline-flex items-center">
                {i > 0 && <span className="mx-2.5 h-3.5 w-px bg-white/45 sm:mx-3" aria-hidden />}
                {"internal" in s && s.internal ? (
                  <Link to={s.href} className="hover:opacity-80">
                    {s.label}
                  </Link>
                ) : (
                  <a href={s.href} target="_blank" rel="noreferrer" className="hover:opacity-80">
                    {s.label}
                  </a>
                )}
              </span>
            ))}
          </nav>
        </div>

        <div className="px-4 py-4 text-center text-[11px] text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} Jabatan Kehakiman Syariah Malaysia · Portal e-Syariah
          <span className="mx-2 opacity-40">·</span>
          Versi {portalMeta.version}
        </div>
      </footer>
    </div>
  );
}
