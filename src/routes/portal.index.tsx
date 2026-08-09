import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bell, FileText, Megaphone, Search } from "lucide-react";
import { ModuleIcon } from "@/components/ModuleIcon";
import { portalAnnouncements, portalServices } from "@/data/portal";
import portalBanner from "@/assets/portal-banner.jpg";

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
  return (
    <>
      <section className="relative overflow-hidden rounded-3xl glass">
        <img
          src={portalBanner}
          alt="Corak arabesk Islamik portal e-Syariah"
          width={1920}
          height={720}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative px-6 py-12 md:px-12 md:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
            Portal Awam
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Perkhidmatan <span className="text-gradient">Mahkamah Syariah</span> dalam talian
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground md:text-base">
            Failkan dokumen, semak status kes, tempah temujanji dan capai maklumat mahkamah syariah
            seluruh Malaysia — semuanya di satu portal.
          </p>

          <div className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Cari perkhidmatan, no. kes atau maklumat…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button className="rounded-full gradient-aqua px-4 py-1.5 text-xs font-bold text-primary-foreground">
              Cari
            </button>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold tracking-tight">Perkhidmatan Portal</h2>
        <p className="text-sm text-muted-foreground">
          {portalServices.length} perkhidmatan dalam talian untuk orang awam dan peguam syarie
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portalServices.map((s) => (
            <Link
              key={s.slug}
              to="/portal/perkhidmatan/$slug"
              params={{ slug: s.slug }}
              className="group rounded-3xl glass glass-hover p-5"
            >
              <div className="grid h-11 w-11 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
                <ModuleIcon name={s.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold">{s.name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                Guna perkhidmatan
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="rounded-3xl glass p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-primary" />
            <h2 className="font-display text-lg font-bold">Pengumuman Terkini</h2>
          </div>
          <ul className="mt-4 divide-y divide-[var(--glass-border)]">
            {portalAnnouncements.map((a) => (
              <li key={a.title} className="py-4 first:pt-0 last:pb-0">
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  {a.date}
                </p>
                <p className="mt-1 font-semibold">{a.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl glass p-6">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            <h2 className="font-display text-lg font-bold">Bantuan Pantas</h2>
          </div>
          <div className="mt-4 grid gap-2 text-sm">
            <Link
              to="/portal/direktori-mahkamah"
              className="rounded-2xl bg-secondary/40 px-4 py-3 hover:bg-secondary/70"
            >
              Direktori mahkamah &amp; talian negeri
            </Link>
            <Link
              to="/portal/pengurusan-maklumat"
              className="rounded-2xl bg-secondary/40 px-4 py-3 hover:bg-secondary/70"
            >
              Borang, garis panduan &amp; muat turun
            </Link>
            <Link
              to="/portal/daftar"
              className="rounded-2xl bg-secondary/40 px-4 py-3 hover:bg-secondary/70"
            >
              Daftar ID e-Syariah baharu
            </Link>
          </div>
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[var(--glass-border)] p-4 text-xs text-muted-foreground">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Semakan kes memerlukan nombor pendaftaran kes penuh mengikut format mahkamah negeri.
          </div>
        </article>
      </section>
    </>
  );
}
