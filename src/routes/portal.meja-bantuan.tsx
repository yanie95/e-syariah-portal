import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ComponentProps, type ReactNode } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Info,
  LifeBuoy,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { portalMeta, statePortals } from "@/data/portal";

export const Route = createFileRoute("/portal/meja-bantuan")({
  head: () => ({
    meta: [
      { title: "Meja Bantuan — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Laporkan aduan, isu teknikal atau pertanyaan berkaitan portal e-Syariah tanpa perlu log masuk.",
      },
      { property: "og:title", content: "Meja Bantuan — Portal e-Syariah" },
      {
        property: "og:description",
        content: "Modul Meja Bantuan untuk melaporkan aduan secara dalam talian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MejaBantuanPage,
});

const fieldClass =
  "w-full min-w-0 appearance-none rounded-2xl border border-[var(--glass-border)] bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-primary/15 dark:bg-background/40";

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
        {required ? " *" : ""}
      </span>
      {children}
    </label>
  );
}

function SelectField({
  label,
  required,
  className = "",
  children,
  ...props
}: ComponentProps<"select"> & {
  label: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <Field label={label} {...(required ? { required: true } : {})} className={className}>
      <div className="relative">
        <select {...props} className={`${fieldClass} pr-10`}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      </div>
    </Field>
  );
}

function MejaBantuanPage() {
  const [submitted, setSubmitted] = useState(false);
  const [humanOk, setHumanOk] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [captchaError, setCaptchaError] = useState(false);

  function verifyHuman() {
    if (humanOk || verifying) return;
    setCaptchaError(false);
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setHumanOk(true);
    }, 650);
  }

  return (
    <div className="mx-auto max-w-5xl animate-portal-rise xl:max-w-6xl">
      <Link
        to="/portal"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Halaman Utama
      </Link>

      <section className="relative mt-6 overflow-hidden rounded-[1.5rem] hero-panel px-5 py-9 sm:rounded-[2rem] sm:px-8 sm:py-11 md:px-10">
        <div
          className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-aqua/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-emerald/15 blur-3xl"
          aria-hidden
        />
        <div className="relative text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary backdrop-blur-md dark:bg-background/30">
            <LifeBuoy className="h-3.5 w-3.5" />
            Meja Bantuan
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            <span className="text-gradient">Laporkan Aduan</span> Tanpa Log Masuk
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
            Hantar aduan, isu teknikal atau pertanyaan berkaitan portal dan perkhidmatan e-Syariah.
            Tiada akaun diperlukan.
          </p>
        </div>
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <article className="rounded-3xl glass p-5 sm:p-6 lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]">
              <LifeBuoy className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight">Borang Aduan</h2>
              <p className="text-xs text-muted-foreground">
                Tiada log masuk diperlukan — lengkapkan borang di bawah
              </p>
            </div>
          </div>

          <form
            className="mt-5 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (!humanOk) {
                setCaptchaError(true);
                return;
              }
              setCaptchaError(false);
              setSubmitted(true);
            }}
          >
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              <SelectField label="Kategori Aduan" required defaultValue="">
                <option value="" disabled>
                  --- Sila Pilih ---
                </option>
                <option value="teknikal">Isu Teknikal / Portal</option>
                <option value="perkhidmatan">Perkhidmatan Dalam Talian</option>
                <option value="akaun">Akaun &amp; Log Masuk</option>
                <option value="pembayaran">Pembayaran / Fi</option>
                <option value="dokumen">Dokumen &amp; Pemfailan</option>
                <option value="lain">Lain-lain</option>
              </SelectField>

              <SelectField label="Negeri (jika berkaitan)" defaultValue="">
                <option value="">--- Tidak berkenaan ---</option>
                {statePortals.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.state}
                  </option>
                ))}
              </SelectField>

              <Field label="Nama Penuh" required className="sm:col-span-2">
                <input type="text" required autoComplete="name" className={fieldClass} />
              </Field>

              <Field label="Emel" required>
                <input type="email" required autoComplete="email" className={fieldClass} />
              </Field>

              <Field label="Nombor Telefon" required>
                <input type="tel" required autoComplete="tel" className={fieldClass} />
              </Field>

              <Field label="Nombor Rujukan (jika ada)" className="sm:col-span-2">
                <input
                  type="text"
                  placeholder="Contoh: nombor kes, tiket, atau ID transaksi"
                  className={fieldClass}
                />
              </Field>

              <Field label="Tajuk Aduan" required className="sm:col-span-2">
                <input
                  type="text"
                  required
                  placeholder="Ringkaskan isu anda dalam satu ayat"
                  className={fieldClass}
                />
              </Field>

              <Field label="Butiran Aduan" required className="sm:col-span-2">
                <textarea
                  rows={5}
                  required
                  placeholder="Terangkan aduan anda secara jelas termasuk langkah yang telah dicuba..."
                  className={fieldClass}
                />
              </Field>
            </div>

            <div>
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Pengesahan *
              </span>
              <button
                type="button"
                onClick={verifyHuman}
                aria-pressed={humanOk}
                className={`flex w-full max-w-md items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                  captchaError
                    ? "border-destructive/50 bg-destructive/5"
                    : humanOk
                      ? "border-primary/40 bg-primary/10"
                      : "border-[var(--glass-border)] bg-background/60 hover:border-primary/35 dark:bg-background/40"
                }`}
              >
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-md border ${
                    humanOk
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-[var(--glass-border)] bg-background/70"
                  }`}
                >
                  {verifying ? (
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  ) : humanOk ? (
                    <Check className="h-4 w-4" strokeWidth={3} />
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">
                    {verifying
                      ? "Mengesahkan…"
                      : humanOk
                        ? "Disahkan — anda bukan robot"
                        : "Saya bukan robot"}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">
                    Ketik sekali untuk mengesahkan
                  </span>
                </span>
                <ShieldCheck
                  className={`h-5 w-5 shrink-0 ${humanOk ? "text-primary" : "text-muted-foreground"}`}
                />
              </button>
              {captchaError && (
                <p className="mt-2 text-xs font-medium text-destructive">
                  Sila sahkan &ldquo;Saya bukan robot&rdquo; sebelum menghantar.
                </p>
              )}
            </div>

            {submitted && (
              <div className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/10 p-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="text-sm text-primary">
                  <p className="font-semibold">Aduan telah dihantar!</p>
                  <p className="mt-1">
                    Nombor tiket: <strong>MB-2026-000001</strong>
                  </p>
                  <p className="mt-1">
                    Pengesahan akan dihantar ke emel anda. Pasukan Meja Bantuan akan membalas dalam
                    masa 3 hari bekerja.
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="reset"
                onClick={() => {
                  setSubmitted(false);
                  setHumanOk(false);
                }}
                className="rounded-full border border-[var(--glass-border)] bg-secondary/45 px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary/70"
              >
                Set Semula
              </button>
              <button
                type="submit"
                className="rounded-full gradient-aqua px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-opacity hover:opacity-95"
              >
                Hantar Aduan
              </button>
            </div>
          </form>
        </article>

        <aside className="space-y-5">
          <article className="rounded-3xl glass p-5">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-primary" />
              <h3 className="font-display text-sm font-bold">Maklumat Bantuan</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
              <li>Anda tidak perlu log masuk untuk menghantar aduan.</li>
              <li>Simpan nombor tiket untuk rujukan susulan.</li>
              <li>Balasan akan dihantar ke emel yang dinyatakan.</li>
              <li>
                Talian bantuan: <strong className="text-foreground">{portalMeta.helpdesk}</strong>
              </li>
            </ul>
          </article>

          <article className="rounded-3xl glass p-5">
            <h3 className="font-display text-sm font-bold">Jenis Aduan</h3>
            <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Isu teknikal portal
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Akaun &amp; log masuk
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Pembayaran / fi
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Dokumen &amp; pemfailan
              </li>
            </ul>
          </article>

          <article className="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-5 dark:border-amber-400/20 dark:bg-amber-400/5">
            <h3 className="font-display text-sm font-bold text-amber-700 dark:text-amber-300">
              Kecemasan
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Untuk urusan mahkamah yang mendesak, sila hubungi mahkamah negeri berkaitan melalui{" "}
              <Link to="/portal/hubungi-kami" className="font-semibold underline">
                Hubungi Kami
              </Link>
              .
            </p>
          </article>
        </aside>
      </div>
    </div>
  );
}
