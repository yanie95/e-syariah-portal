import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ChevronDown, Menu, Moon, Sun, UserPlus, X } from "lucide-react";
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

const topBarLinks = [
  { to: "/portal/faq", label: "FAQ" },
  { to: "/portal/penafian", label: "Penafian" },
  { to: "/portal/privasi", label: "Privasi" },
] as const;

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/25 text-white/85 transition-colors hover:border-white/50 hover:text-white"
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
        className="inline-flex items-center gap-1 py-1 font-bold uppercase tracking-wide text-white/85 transition-colors hover:text-white"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        Bahasa
        <ChevronDown className="h-3 w-3 opacity-70" />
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
            className="absolute right-0 z-50 mt-1 min-w-[10rem] overflow-hidden rounded-lg border border-black/20 bg-white py-1 text-sm text-[#1f2a1f] shadow-xl"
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
                  className={`block w-full px-3 py-2 text-left font-semibold hover:bg-black/5 ${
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

  const isActive = (to: string) =>
    to === "/portal"
      ? pathname === "/portal" || pathname === "/portal/"
      : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Bar mini atas */}
      <div className="bg-[#0b1a1e] text-[11px] font-semibold text-white/80">
        <div className="portal-container flex items-center gap-2 py-1.5">
          <p className="truncate">Portal Rasmi Perkhidmatan Awam Mahkamah Syariah</p>
          <nav className="ml-auto flex shrink-0 items-center" aria-label="Pautan dasar">
            {topBarLinks.map((n, i) => (
              <span key={n.to} className="inline-flex items-center">
                {i > 0 && <span className="mx-2 h-3 w-px bg-white/25" aria-hidden />}
                <Link
                  to={n.to}
                  className="uppercase tracking-wide transition-colors hover:text-white"
                >
                  {n.label}
                </Link>
              </span>
            ))}
            <span className="mx-2 h-3 w-px bg-white/25" aria-hidden />
            <LanguageMenu />
          </nav>
        </div>
      </div>

      {/* Header utama gelap */}
      <header className="sticky top-0 z-40 bg-[#12262b] text-white shadow-md">
        <div className="portal-container flex items-center gap-4 py-2.5">
          <Link to="/portal" className="flex min-w-0 items-center gap-2.5">
            <img src={logo} alt="Logo e-Syariah" className="h-10 w-auto shrink-0" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-[15px] font-extrabold tracking-tight">
                Portal e-Syariah
              </span>
              <span className="block truncate text-[11px] text-white/65">
                Jabatan Kehakiman Syariah Malaysia
              </span>
            </span>
          </Link>

          <nav className="ml-2 hidden items-center xl:flex" aria-label="Navigasi utama">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`whitespace-nowrap px-3 py-4 text-[13px] font-semibold transition-colors ${
                  isActive(n.to)
                    ? "text-white shadow-[inset_0_-2px_0_0_var(--aqua)]"
                    : "text-white/65 hover:text-white"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link
              to="/portal/log-masuk"
              className="hidden rounded-lg border border-white/25 px-4 py-2 text-[13px] font-bold text-white transition-colors hover:border-white/60 sm:inline-block"
            >
              Log Masuk
            </Link>
            <Link
              to="/portal/daftar"
              className="inline-flex items-center gap-1.5 rounded-lg gradient-aqua px-4 py-2 text-[13px] font-bold text-primary-foreground"
            >
              <UserPlus className="h-4 w-4" />
              Daftar ID
            </Link>
            <button
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/25 xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu portal"
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            className="border-t border-white/10 bg-[#0f2126] xl:hidden"
            aria-label="Menu mudah alih"
          >
            <div className="portal-container grid gap-0.5 py-3">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={`rounded px-3 py-2.5 text-sm font-semibold ${
                    isActive(n.to) ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/portal/log-masuk"
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2.5 text-sm font-semibold text-white/70 hover:bg-white/5 hover:text-white sm:hidden"
              >
                Log Masuk
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="kandungan-utama" className="flex-1">
        <div className="portal-container py-6 sm:py-8">{children}</div>
      </main>

      {/* Footer gov */}
      <footer className="bg-[#0f2b33] text-white/85">
        <div className="portal-container grid gap-8 py-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-wide text-white">
              Jabatan Kehakiman Syariah Malaysia
            </p>
            <address className="mt-3 text-xs not-italic leading-relaxed opacity-80">
              Portal e-Syariah
              <br />
              Talian Bantuan: {portalMeta.helpdesk}
              <br />
              Emel: portaladmin@esyariah.gov.my
              <br />
              Isnin – Jumaat: 8:00 pagi – 5:00 petang
              <br />
              Perkhidmatan dalam talian: 24 jam
            </address>
            <Link
              to="/portal/hubungi-kami"
              className="mt-3 inline-block text-xs font-bold text-[var(--gold)] hover:underline"
            >
              Direktori & alamat jabatan negeri
            </Link>
          </div>
          <nav aria-label="Pautan pantas">
            <p className="font-display text-sm font-extrabold uppercase tracking-wide text-white">
              Pautan Pantas
            </p>
            <ul className="mt-3 grid gap-2 text-xs">
              {(
                [
                  { to: "/portal/faq", label: "Soalan Lazim" },
                  { to: "/portal/meja-bantuan", label: "Aduan & Maklum Balas" },
                  { to: "/portal/direktori-mahkamah", label: "Direktori Mahkamah" },
                  { to: "/portal/pengurusan-maklumat", label: "Pengurusan Maklumat" },
                  { to: "/portal/daftar", label: "Daftar ID e-Syariah" },
                ] as const
              ).map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="opacity-80 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-wide text-white">
              Sistem Berkaitan
            </p>
            <ul className="mt-3 grid gap-2 text-xs">
              {footerSystems.map((s) => (
                <li key={s.label}>
                  {"internal" in s && s.internal ? (
                    <Link to={s.href} className="opacity-80 hover:text-white hover:underline">
                      {s.label}
                    </Link>
                  ) : (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="opacity-80 hover:text-white hover:underline"
                    >
                      {s.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-wide text-white">
              Statistik Pelawat
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
              {(
                [
                  ["Hari Ini", "1,240"],
                  ["Semalam", "3,108"],
                  ["Bulan Ini", "48,512"],
                  ["Dalam Talian", "42"],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="bg-white/10 px-3 py-2">
                  <dt className="opacity-70">{k}</dt>
                  <dd className="font-display text-base font-extrabold text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="bg-black/30 px-4 py-3 text-center text-[11px] opacity-80 sm:px-6">
          © {new Date().getFullYear()} Jabatan Kehakiman Syariah Malaysia · Portal e-Syariah · Hak
          cipta terpelihara
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> · </span>
          Paparan terbaik: Chrome / Firefox terkini, resolusi 1360 × 768
        </div>
      </footer>
    </div>
  );
}
