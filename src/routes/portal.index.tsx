import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bell,
  ExternalLink,
  FileText,
  Megaphone,
  Search,
} from "lucide-react";
import { ModuleIcon } from "@/components/ModuleIcon";
import {
  portalAnnouncements,
  portalServices,
  publicPortalFeatures,
  statePortals,
} from "@/data/portal";

export const Route = createFileRoute("/portal/")({
  head: () => ({
    meta: [
      { title: "Portal e-Syariah — Perkhidmatan Mahkamah Syariah Dalam Talian" },
      {
        name: "description",
        content:
          "Portal rasmi e-Syariah: eFiling, semakan kes, semakan perintah, temujanji, Hakam, eNasihat dan direktori mahkamah syariah seluruh Malaysia.",
      },
      { property: "og:title", content: "Portal e-Syariah — Perkhidmatan Mahkamah Syariah" },
      {
        property: "og:description",
        content:
          "Akses perkhidmatan dalam talian Mahkamah Syariah: eFiling, semakan kes, temujanji dan banyak lagi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortalHome,
});

function PortalHome() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return portalServices;
    return portalServices.filter(
      (s) => s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <section className="relative overflow-hidden rounded-[1.5rem] hero-panel animate-portal-rise sm:rounded-[2rem]">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-aqua/25 blur-3xl dark:bg-aqua/20"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-emerald/20 blur-3xl dark:bg-emerald/15"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 h-40 w-56 rounded-tl-[4rem] bg-nude/40 dark:bg-nude/10"
          aria-hidden
        />

        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[50%] items-center justify-center overflow-hidden animate-calligraphy lg:flex"
          aria-hidden="true"
        >
          <span className="translate-x-4 font-arabic text-[clamp(5rem,12vw,10rem)] leading-none text-[var(--calligraphy)] select-none xl:translate-x-8">
            الشريعة
          </span>
        </div>

        <div className="relative grid gap-8 px-5 py-10 sm:px-8 sm:py-12 md:grid-cols-[1.2fr_0.8fr] md:px-10 md:py-14 lg:px-12 lg:py-16 xl:gap-12">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary backdrop-blur-md dark:bg-background/30">
              Portal Awam
            </span>

            <h1 className="mt-5 max-w-[18ch] font-display text-[1.85rem] font-extrabold leading-[1.08] tracking-tight sm:text-[2.15rem] md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              Perkhidmatan{" "}
              <span className="text-gradient">Mahkamah Syariah</span> dalam talian
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px] md:text-base">
              Failkan dokumen, minta alasan penghakiman, sahkan atau beli dokumen mahkamah — banyak
              fungsi tersedia tanpa log masuk.
            </p>

            <form
              className="mt-7 flex w-full max-w-xl items-center gap-2 rounded-full border border-[var(--glass-border)] bg-background/70 p-1.5 pl-4 shadow-[var(--shadow-glass)] backdrop-blur-xl dark:bg-background/40"
              onSubmit={(e) => e.preventDefault()}
            >
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari perkhidmatan…"
                className="min-w-0 w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
                aria-label="Cari perkhidmatan"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full gradient-aqua px-4 py-2.5 text-xs font-bold text-primary-foreground shadow-[var(--shadow-glow)] sm:px-5"
              >
                Cari
              </button>
            </form>
          </div>

          <div className="relative flex items-stretch md:items-end md:justify-end">
            <div className="w-full rounded-3xl border border-[var(--glass-border)] bg-background/55 p-4 backdrop-blur-xl dark:bg-background/35 sm:p-5 md:max-w-sm">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                Akses pantas
              </p>
              <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-4 md:grid-cols-1">
                <li>
                  <Link
                    to="/portal/pemfailan-dalam-talian"
                    className="flex items-center justify-between rounded-2xl bg-secondary/40 px-3.5 py-2.5 font-medium transition-colors hover:bg-secondary/70"
                  >
                    Pemfailan Dalam Talian
                    <ArrowRight className="h-3.5 w-3.5 text-primary" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portal/pengesahan-dokumen"
                    className="flex items-center justify-between rounded-2xl bg-secondary/40 px-3.5 py-2.5 font-medium transition-colors hover:bg-secondary/70"
                  >
                    Pengesahan Dokumen
                    <ArrowRight className="h-3.5 w-3.5 text-primary" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portal/meja-bantuan"
                    className="flex items-center justify-between rounded-2xl bg-secondary/40 px-3.5 py-2.5 font-medium transition-colors hover:bg-secondary/70"
                  >
                    Meja Bantuan
                    <ArrowRight className="h-3.5 w-3.5 text-primary" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portal/nasihat-guaman"
                    className="flex items-center justify-between rounded-2xl bg-secondary/40 px-3.5 py-2.5 font-medium transition-colors hover:bg-secondary/70"
                  >
                    Nasihat Guaman
                    <ArrowRight className="h-3.5 w-3.5 text-primary" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mt-10 animate-portal-rise sm:mt-12"
        style={{ animationDelay: "60ms" }}
      >
        <article className="rounded-3xl glass p-5 sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                Fungsi Tanpa Log Masuk
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pendaftaran, pemfailan, alasan penghakiman, pengesahan &amp; pembelian dokumen,
                nasihat guaman, serta Meja Bantuan — tanpa perlu akaun
              </p>
            </div>
            <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
              Awam
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {publicPortalFeatures.map((f) => (
              <Link
                key={f.to}
                to={f.to}
                className="group relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-secondary/30 p-4 transition-colors hover:border-primary/35 hover:bg-secondary/55"
              >
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]">
                    <ModuleIcon name={f.icon} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold tracking-tight">{f.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {f.desc}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                      Guna sekarang
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </article>
      </section>

      <section
        className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-[1.35fr_1fr] animate-portal-rise"
        style={{ animationDelay: "90ms" }}
      >
        <article className="rounded-3xl glass p-5 sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                Perkhidmatan Portal
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {filtered.length} daripada {portalServices.length} modul untuk orang awam &amp;
                peguam syarie
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {filtered.map((s) => (
              <Link
                key={s.slug}
                to="/portal/perkhidmatan/$slug"
                params={{ slug: s.slug }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-secondary/30 p-4 transition-colors hover:border-primary/35 hover:bg-secondary/55"
              >
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]">
                    <ModuleIcon name={s.icon} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold tracking-tight">{s.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                      Guna
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-5 text-sm text-muted-foreground">
              Tiada perkhidmatan sepadan dengan &ldquo;{query}&rdquo;.
            </p>
          )}
        </article>

        <article className="rounded-3xl glass p-5 sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                Portal Negeri
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Laman rasmi mengikut negeri
              </p>
            </div>
            <Link
              to="/portal/direktori-mahkamah"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Direktori penuh →
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
            {statePortals.map((s) => (
              <a
                key={s.state}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col items-center gap-2 rounded-2xl border border-[var(--glass-border)] bg-secondary/30 px-2 py-3 text-center transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:bg-secondary/55"
                title={s.state}
              >
                <img
                  src={s.crest}
                  alt={`Jata ${s.state}`}
                  className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10"
                />
                <span className="text-[10px] font-semibold leading-tight text-muted-foreground group-hover:text-foreground">
                  {s.state}
                </span>
              </a>
            ))}
          </div>
        </article>
      </section>

      <section
        className="mt-12 grid gap-5 sm:mt-14 lg:grid-cols-3 animate-portal-rise"
        style={{ animationDelay: "200ms" }}
      >
        <article className="rounded-3xl glass p-5 sm:p-6 lg:col-span-2 lg:p-7">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-primary/15 text-primary">
              <Megaphone className="h-4 w-4" />
            </div>
            <h2 className="font-display text-lg font-bold">Pengumuman Terkini</h2>
          </div>
          <ul className="mt-5 divide-y divide-[var(--glass-border)]">
            {portalAnnouncements.map((a) => (
              <li key={a.title} className="py-4 first:pt-0 last:pb-0">
                <p className="text-[11px] font-medium uppercase tracking-widest text-primary/80">
                  {a.date}
                </p>
                <p className="mt-1.5 font-semibold tracking-tight">{a.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl glass p-5 sm:p-6 lg:p-7">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-emerald/15 text-emerald">
              <Bell className="h-4 w-4" />
            </div>
            <h2 className="font-display text-lg font-bold">Bantuan Pantas</h2>
          </div>
          <div className="mt-5 grid gap-2 text-sm">
            {(
              [
                { to: "/portal/meja-bantuan", label: "Meja Bantuan — laporkan aduan" },
                { to: "/portal/pemfailan-dalam-talian", label: "Pemfailan dalam talian" },
                { to: "/portal/alasan-penghakiman", label: "Permintaan alasan penghakiman" },
                { to: "/portal/pengesahan-dokumen", label: "Pengesahan dokumen mahkamah" },
                { to: "/portal/pembelian-dokumen", label: "Pembelian dokumen mahkamah" },
                { to: "/portal/daftar", label: "Daftar ID e-Syariah baharu" },
                { to: "/portal/nasihat-guaman", label: "Nasihat guaman mahkamah syariah" },
                { to: "/portal/faq", label: "Soalan lazim (FAQ)" },
              ] as const
            ).map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-2xl bg-secondary/45 px-4 py-3 font-medium transition-colors hover:bg-secondary/75"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://www.esyariah3.gov.my/apps/esyariah3/portal/home/index/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between rounded-2xl bg-secondary/45 px-4 py-3 font-medium transition-colors hover:bg-secondary/75"
            >
              Portal asal eSyariah V3
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          </div>
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-nude/50 bg-nude/25 p-4 text-xs leading-relaxed text-muted-foreground dark:border-nude/20 dark:bg-nude/10">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Semakan kes memerlukan nombor pendaftaran kes penuh mengikut format mahkamah negeri.
          </div>
        </article>
      </section>
    </>
  );
}
