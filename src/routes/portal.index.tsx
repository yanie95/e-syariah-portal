import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  Megaphone,
} from "lucide-react";
import { ModuleIcon } from "@/components/ModuleIcon";
import {
  portalAnnouncements,
  portalBerita,
  portalHeroBanner,
  portalServices,
  publicPortalFeatures,
  statePortals,
} from "@/data/portal";

export const Route = createFileRoute("/portal/")({
  head: () => ({
    meta: [
      { title: "Portal Rasmi e-Syariah — Jabatan Kehakiman Syariah Malaysia" },
      {
        name: "description",
        content:
          "Portal rasmi e-Syariah: eFiling, semakan kes, semakan perintah, temujanji, Hakam, eNasihat dan direktori mahkamah syariah seluruh Malaysia.",
      },
      { property: "og:title", content: "Portal Rasmi e-Syariah" },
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

const quickLinks = [
  { to: "/portal/pemfailan-dalam-talian", label: "Pemfailan Dalam Talian" },
  { to: "/portal/pengesahan-dokumen", label: "Pengesahan Dokumen" },
  { to: "/portal/meja-bantuan", label: "Meja Bantuan" },
  { to: "/portal/nasihat-guaman", label: "Nasihat Guaman" },
] as const;

/** Ticker pengumuman — di atas banner, putar automatik, jeda semasa hover. */
function PengumumanTicker() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = portalAnnouncements.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 5000);
    return () => clearInterval(t);
  }, [paused, total]);

  const a = portalAnnouncements[idx];
  if (!a) return null;

  return (
    <div
      role="region"
      aria-label="Pengumuman terkini"
      className="flex items-center gap-3 overflow-hidden rounded-full bg-[#12262b] py-2 pl-3 pr-2 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-[#0f2b33]">
        <Megaphone className="h-3 w-3" aria-hidden />
        Pengumuman
      </span>
      <p aria-live="polite" className="min-w-0 flex-1 truncate text-[13px]">
        <span className="font-bold">{a.title}</span>
        <span className="text-white/60"> — {a.body}</span>
      </p>
      <span className="hidden shrink-0 text-[11px] font-semibold text-white/50 sm:inline">
        {a.date}
      </span>
      <div className="flex shrink-0 gap-1">
        <button
          type="button"
          onClick={() => setIdx((idx - 1 + total) % total)}
          className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
          aria-label="Pengumuman sebelumnya"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setIdx((idx + 1) % total)}
          className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
          aria-label="Pengumuman seterusnya"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/** Banner hero statik boleh-upload: letak fail di public/banner/ (disyorkan 1680×720, 21:9)
 *  dan set `image` dalam `portalHeroBanner` di src/data/portal.ts.
 *  Gambar mengisi penuh banner (cover) mengikut saiz paparan. */
function HeroBanner() {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(portalHeroBanner.image) && !failed;

  return (
    <section
      aria-label="Banner utama"
      className={`animate-portal-rise relative mt-4 flex min-h-[420px] flex-col overflow-hidden rounded-[28px] sm:min-h-[380px] lg:min-h-[400px] ${
        showImage ? "text-white" : "hero-panel"
      }`}
    >
      {showImage && (
        <>
          <img
            src={portalHeroBanner.image}
            alt=""
            aria-hidden
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10"
          />
        </>
      )}
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 select-none font-arabic leading-none lg:block ${
          showImage ? "text-[clamp(10rem,22vw,20rem)] text-white/10" : "text-[clamp(10rem,22vw,20rem)] text-[var(--calligraphy)]"
        }`}
      >
        العدل
      </div>
      <div className="relative grid flex-1 gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:p-12">
        <div>
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold backdrop-blur ${
              showImage
                ? "border-white/30 bg-white/15 text-white"
                : "border-[var(--glass-border)] bg-card/70 text-primary"
            }`}
          >
            Portal Rasmi · JKSM
          </span>
          <h1 className="mt-5 max-w-xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Semua urusan Syariah, dalam satu portal
          </h1>
          <p
            className={`mt-4 max-w-xl text-[15px] leading-relaxed sm:text-base ${
              showImage ? "text-white/85" : "text-muted-foreground"
            }`}
          >
            eFiling, semakan kes, semakan perintah, temujanji dan direktori mahkamah syariah
            seluruh Malaysia.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/portal/pemfailan-dalam-talian"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg gradient-aqua px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
            >
              Mula Urusan <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/portal/direktori-mahkamah"
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-6 py-3 text-sm font-bold backdrop-blur transition-colors ${
                showImage
                  ? "border-white/40 bg-white/10 text-white hover:bg-white/20"
                  : "border-[var(--glass-border)] bg-card/70 hover:border-primary/40 hover:text-primary"
              }`}
            >
              Direktori Mahkamah
            </Link>
          </div>
        </div>
        <div className="hidden lg:block">
          <div
            className={`overflow-hidden rounded-2xl ${
              showImage ? "border border-white/20 bg-white/10 backdrop-blur" : "glass"
            }`}
          >
            <p
              className={`border-b px-5 py-3 text-xs font-bold ${
                showImage ? "border-white/15 text-white" : "border-[var(--glass-border)] text-foreground"
              }`}
            >
              Akses Pantas
            </p>
            <ul className={`divide-y ${showImage ? "divide-white/10" : "divide-[var(--glass-border)]"}`}>
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={`flex items-center justify-between gap-2 px-5 py-3.5 text-sm font-semibold transition-colors ${
                      showImage
                        ? "text-white hover:bg-white/10"
                        : "hover:bg-primary/5 hover:text-primary"
                    }`}
                  >
                    {l.label}
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const serviceTints = [
  {
    card: "bg-primary/[0.08] hover:border-primary/50",
    chip: "bg-primary text-primary-foreground",
  },
  {
    card: "bg-aqua/[0.10] hover:border-aqua/60",
    chip: "bg-aqua text-white",
  },
  {
    card: "bg-gold/[0.18] hover:border-gold/70",
    chip: "bg-gold text-foreground",
  },
  {
    card: "bg-emerald/[0.08] hover:border-emerald/50",
    chip: "bg-emerald text-white",
  },
] as const;

function PortalHome() {
  const filtered = portalServices;

  return (
    <>
      <PengumumanTicker />
      <HeroBanner />

      {/* Berita terkini */}
      <section aria-label="Berita terkini" className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-balance font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">
              Berita Terkini
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {portalBerita.length} berita terkini daripada Mahkamah Syariah.
            </p>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
            Dikemas kini Ogos 2026
          </span>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {portalBerita.map((b, i) => {
            const t = serviceTints[i % serviceTints.length]!;
            return (
              <article
                key={b.title}
                className="group glass glass-hover relative flex flex-col overflow-hidden rounded-[20px] transition-all hover:-translate-y-1"
              >
                {b.image ? (
                  <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-secondary/50">
                    <img
                      src={b.image}
                      alt={b.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      onError={(e) => {
                        (e.target as HTMLImageElement).closest("div")!.style.display = "none";
                      }}
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#0f2b33] backdrop-blur">
                      {b.category}
                    </span>
                  </div>
                ) : (
                  <div className={`relative flex aspect-[16/9] w-full shrink-0 items-end overflow-hidden p-5 ${t.card.split(" ")[0]}`}>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-2 -top-4 font-display text-8xl font-extrabold opacity-[0.12]"
                    >
                      {b.category.charAt(0)}
                    </span>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
                      {b.category}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-bold text-primary">{b.date}</p>
                  <h3 className="mt-1.5 text-balance font-display text-[15px] font-bold leading-snug tracking-tight">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-muted-foreground">
                    {b.excerpt}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Perkhidmatan Kami + Tanpa log masuk — sebelah-menyebelah di desktop */}
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-5">
      <section aria-label="Perkhidmatan kami" className="lg:col-span-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-balance font-display text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
            Perkhidmatan Kami
          </h2>
          
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Perkhidmatan utama boleh diakses dengan akaun e-Syariah. Daftar akaun untuk mula menggunakan perkhidmatan ini.
        </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {filtered.map((s, i) => {
              const t = serviceTints[i % serviceTints.length]!;
              return (
                <Link
                  key={s.slug}
                  to="/portal/perkhidmatan/$slug"
                  params={{ slug: s.slug }}
                  className={`group relative overflow-hidden rounded-[20px] border border-transparent p-4 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-glass)] ${t.card}`}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-3 top-0 font-display text-4xl font-extrabold tabular-nums opacity-[0.10]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-xl shadow-sm ${t.chip}`}
                  >
                    <ModuleIcon name={s.icon} className="h-4 w-4" />
                  </span>
                  <span className="relative mt-3 block font-display text-sm font-bold tracking-tight">
                    {s.name}
                  </span>
                  <span className="relative mt-1 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                    {s.desc}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="absolute bottom-4 right-4 h-4 w-4 text-primary opacity-0 transition-all group-hover:opacity-100"
                  />
                </Link>
              );
            })}
          </div>
      </section>

      {/* Fungsi tanpa log masuk */}
      <section aria-label="Fungsi tanpa log masuk" className="lg:col-span-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-balance font-display text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
            Fungsi Tanpa Log Masuk
          </h2>

        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Tujuh fungsi utama boleh digunakan terus tanpa akaun.
        </p>
        <div className="mt-6 overflow-hidden rounded-[24px] bg-[#12262b] text-white shadow-[var(--shadow-glass)]">
          <ol className="divide-y divide-white/10">
            {publicPortalFeatures.map((f, i) => (
              <li key={f.to}>
                <Link
                  to={f.to}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/5"
                >
                  <span
                    aria-hidden
                    className="w-8 shrink-0 font-display text-base font-extrabold tabular-nums text-gold"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition-colors group-hover:bg-gold group-hover:text-[#12262b]">
                    <ModuleIcon name={f.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[15px] font-bold tracking-tight">
                      {f.name}
                    </span>
                    <span className="mt-0.5 line-clamp-1 block text-[13px] text-white/60">
                      {f.desc}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-white/30 transition-all group-hover:translate-x-1 group-hover:text-gold" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <Link
          to="/portal/direktori-mahkamah"
          className="group mt-3 flex items-center gap-4 rounded-lg bg-gold p-5 text-[#0f2b33] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-black/15">
            <Bell className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-[15px] font-bold tracking-tight">
              Direktori Mahkamah
            </span>
            <span className="mt-0.5 block text-[13px] leading-relaxed opacity-75">
              Cari dan hubungi mahkamah syariah seluruh Malaysia.
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-1" />
        </Link>
      </section>
      </div>

      {/* Portal negeri */}
      <section aria-label="Portal negeri" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-primary/70 pb-3">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Portal Negeri
          </h2>
          <Link
            to="/portal/direktori-mahkamah"
            className="text-sm font-bold text-primary hover:underline"
          >
            Direktori penuh →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {statePortals.map((s) => (
            <a
              key={s.state}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-2 rounded-2xl border border-[var(--glass-border)] bg-card px-2 py-4 text-center shadow-[var(--shadow-glass)] transition-all hover:-translate-y-1 hover:border-primary/50"
              title={s.state}
            >
              <img
                src={s.crest}
                alt={`Jata ${s.state}`}
                loading="lazy"
                className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <span className="text-[10px] font-bold leading-tight text-muted-foreground group-hover:text-foreground">
                {s.state}
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
