import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Scale, Users } from "lucide-react";
import heroBanner from "@/assets/portal-banner.jpg";
import logo from "@/assets/logo-e-syariah.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "E-Syariah Portal — Mahkamah Syariah Malaysia" },
      {
        name: "description",
        content:
          "Portal rasmi E-Syariah untuk perkhidmatan mahkamah syariah: log masuk, daftar, direktori mahkamah, dan pengurusan maklumat.",
      },
      { property: "og:title", content: "E-Syariah Portal — Mahkamah Syariah Malaysia" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PortalLanding,
});

const features = [
  {
    icon: Shield,
    title: "Log Masuk Selamat",
    description: "Akses akaun anda dengan selamat melalui sistem pengesahan berpusat.",
  },
  {
    icon: Scale,
    title: "Direktori Mahkamah",
    description: "Cari dan hubungi mahkamah syariah di seluruh Malaysia.",
  },
  {
    icon: Users,
    title: "Pengurusan Maklumat",
    description: "Muat turun dokumen dan akses maklumat penting mahkamah.",
  },
];

function PortalLanding() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-[var(--glass-border)] bg-glass/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Logo e-Syariah"
              className="h-10 w-auto rounded-xl shadow-[var(--shadow-glow)]"
            />
            <div>
              <h1 className="font-display text-lg font-bold">E-Syariah</h1>
              <p className="text-xs text-muted-foreground">Portal Mahkamah Syariah</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/portal"
              className="rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2 text-sm font-medium"
            >
              Masuk Portal
            </Link>
            <Link
              to="/portal/log-masuk"
              className="rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2 text-sm font-medium"
            >
              Log Masuk
            </Link>
            <Link
              to="/portal/daftar"
              className="rounded-full gradient-aqua px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Daftar Akaun
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden rounded-3xl glass mx-6 mt-6">
          <img
            src={heroBanner}
            alt="Corak arabesk Islamik portal e-Syariah"
            width={1920}
            height={720}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="relative px-6 py-16 text-center md:px-12 md:py-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
              Portal Rasmi
            </span>
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              <span className="text-gradient">E-Syariah</span> Portal
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Platform perkhidmatan mahkamah syariah yang menyediakan akses selamat kepada sistem
              pengurusan kes, dokumen rasmi, dan direktori mahkamah.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/portal/log-masuk"
                className="inline-flex items-center gap-2 rounded-full gradient-aqua px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
              >
                Log Masuk <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/portal/direktori-mahkamah"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-6 py-3 text-sm font-semibold"
              >
                Direktori Mahkamah
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-6 mt-12 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className="rounded-3xl glass p-6 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="mt-16 border-t border-[var(--glass-border)] bg-glass/30 py-8 text-center text-sm text-muted-foreground">
        <p>&copy; 2026 E-Syariah. Hak cipta terpelihara.</p>
      </footer>
    </div>
  );
}
