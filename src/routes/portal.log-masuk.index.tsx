import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Scale, ShieldCheck } from "lucide-react";
import { getSystemUrl } from "@/lib/auth";

export const Route = createFileRoute("/portal/log-masuk/")({
  head: () => ({
    meta: [
      { title: "Log Masuk — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Log masuk ke Portal e-Syariah untuk mengakses eFiling, semakan kes dan perkhidmatan mahkamah syariah dalam talian.",
      },
      { property: "og:title", content: "Log Masuk — Portal e-Syariah" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

const loginOptions = [
  {
    title: "Orang Awam / Agensi",
    description: "Akses untuk orang awam, peguam syarie, dan agensi kerajaan.",
    icon: Building2,
    href: `${getSystemUrl()}/masuk?kategori=awam`,
    hint: "Portal awam",
  },
  {
    title: "Pengguna Mahkamah",
    description: "Akses untuk hakim, pegawai mahkamah, dan pentadbir.",
    icon: Scale,
    href: `${getSystemUrl()}/masuk?kategori=mahkamah`,
    hint: "Sistem mahkamah",
  },
] as const;

function LoginPage() {
  return (
    <div className="mx-auto max-w-4xl animate-portal-rise">
      <section className="relative overflow-hidden rounded-[2rem] hero-panel px-6 py-10 text-center md:px-10 md:py-12">
        <div
          className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-aqua/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-emerald/15 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-arabic text-[clamp(4rem,14vw,8rem)] leading-none text-[var(--calligraphy)] select-none"
          aria-hidden
        >
          الشريعة
        </div>

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary backdrop-blur-md dark:bg-background/30">
            <ShieldCheck className="h-3.5 w-3.5" />
            Akses selamat
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            <span className="text-gradient">Log Masuk</span>
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground md:text-base">
            Pilih kategori pengguna untuk meneruskan ke sistem e-Syariah.
          </p>
        </div>
      </section>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {loginOptions.map((opt) => (
          <a
            key={opt.href}
            href={opt.href}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass glass-hover p-6 text-left md:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

            <div className="flex items-start justify-between gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]">
                <opt.icon className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-[var(--glass-border)] bg-nude/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground dark:bg-nude/10">
                {opt.hint}
              </span>
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Log masuk bagi
            </p>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-primary md:text-[1.35rem]">
              {opt.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              {opt.description}
            </p>

            <span className="mt-6 inline-flex items-center gap-2 rounded-lg gradient-aqua px-4 py-2.5 text-xs font-bold text-primary-foreground shadow-[var(--shadow-glow)]">
              Pilih &amp; Log Masuk
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Belum ada akaun?{" "}
        <Link to="/portal/daftar" className="font-semibold text-primary hover:underline">
          Daftar ID e-Syariah
        </Link>
      </p>
    </div>
  );
}
