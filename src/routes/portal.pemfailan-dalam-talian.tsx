import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ComponentProps, type ReactNode } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  FileUp,
  Info,
  Loader2,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { statePortals } from "@/data/portal";

export const Route = createFileRoute("/portal/pemfailan-dalam-talian")({
  head: () => ({
    meta: [
      { title: "Pemfailan Dalam Talian — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Failkan dokumen kes mahkamah syariah secara dalam talian tanpa perlu hadir ke kaunter. Tiada log masuk diperlukan untuk permohonan baharu.",
      },
      { property: "og:title", content: "Pemfailan Dalam Talian — Portal e-Syariah" },
      {
        property: "og:description",
        content: "Failkan dokumen kes mahkamah syariah secara dalam talian tanpa log masuk.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PemfailanDalamTalianPage,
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

function PemfailanDalamTalianPage() {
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
            <FileUp className="h-3.5 w-3.5" />
            Pemfailan Dalam Talian
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            <span className="text-gradient">Buka Kes Baharu</span> Tanpa Log Masuk
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
            Mohon untuk membuka kes baharu tanpa perlu log masuk. Akaun hanya diperlukan selepas
            permohonan anda diluluskan.
          </p>
        </div>
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <article className="rounded-3xl glass p-5 sm:p-6 lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]">
              <FileUp className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight">Permohonan Buka Kes</h2>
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
            <section className="rounded-2xl border border-[var(--glass-border)] bg-secondary/20 p-4">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="text-xs leading-relaxed text-muted-foreground">
                  <p className="font-semibold text-foreground">Langkah Proses:</p>
                  <ol className="mt-1 list-decimal list-inside space-y-0.5">
                    <li>Lengkapkan borang permohonan di bawah.</li>
                    <li>Hantar permohonan untuk semakan oleh pihak mahkamah.</li>
                    <li>Selepas diluluskan, anda akan menerima emel untuk mendaftar akaun.</li>
                    <li>Buka akaun dan log masuk untuk menjejak status kes anda.</li>
                  </ol>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              <Field label="Jenis Fail" required>
                <div className="relative">
                  <select required defaultValue="" className={`${fieldClass} pr-10`}>
                    <option value="" disabled>
                      --- Sila Pilih ---
                    </option>
                    <option value="permohonan">Permohonan</option>
                    <option value="penyata">Penyata</option>
                    <option value="afidavit">Afidavit</option>
                    <option value="notis">Notis</option>
                    <option value="rayuan">Rayuan</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </Field>

              <SelectField label="Negeri" required defaultValue="">
                <option value="" disabled>
                  --- Sila Pilih ---
                </option>
                {statePortals.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.state}
                  </option>
                ))}
              </SelectField>

              <SelectField label="Mahkamah" required defaultValue="">
                <option value="" disabled>
                  --- Sila Pilih ---
                </option>
                <option value="ms">Mahkamah Syariah</option>
                <option value="mkb">Mahkamah Keluarga</option>
                <option value="mjb">Mahkamah Jenayah</option>
              </SelectField>

              <Field label="Tarikh Kejadian / Tarikh Peristiwa" required>
                <input type="date" required className={fieldClass} />
              </Field>

              <Field label="Nama Pemohon (Penuh)" required className="sm:col-span-2">
                <input type="text" required autoComplete="name" className={fieldClass} />
              </Field>

              <Field label="No. Kad Pengenalan" required>
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  placeholder="Sila masukkan nombor MyKad"
                  className={fieldClass}
                />
              </Field>

              <Field label="Emel" required>
                <input type="email" required autoComplete="email" className={fieldClass} />
              </Field>

              <Field label="Nombor Telefon" required>
                <input type="tel" required autoComplete="tel" className={fieldClass} />
              </Field>

              <Field label="Nama Pihak Lawan (jika ada)">
                <input type="text" placeholder="Nama penuh pihak lawan" className={fieldClass} />
              </Field>

              <Field label="Ringkasan Kes" required className="sm:col-span-2">
                <textarea
                  rows={4}
                  required
                  placeholder="Sila nyatakan secara ringkas kes yang ingin dibuka..."
                  className={fieldClass}
                />
              </Field>
            </div>

            <Field label="Muat Naik Dokumen Sokongan" required>
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="file-upload"
                  className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-[var(--glass-border)] bg-secondary/30 p-6 text-center transition-colors hover:border-primary/40 hover:bg-secondary/50"
                >
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    Klik untuk memilih fail atau seret & lepas
                  </span>
                  <span className="text-xs text-muted-foreground">
                    PDF, DOCX, JPG (Maksimum 10 MB setiap fail)
                  </span>
                  <input id="file-upload" type="file" className="hidden" accept=".pdf,.docx,.jpg,.jpeg" multiple />
                </label>
              </div>
            </Field>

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
              <div className="space-y-3">
                <div className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/10 p-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="text-sm text-primary">
                    <p className="font-semibold">Permohonan telah dihantar!</p>
                    <p className="mt-1">
                      Nombor Rujukan: <strong>PFM-2026-000001</strong>
                    </p>
                    <p className="mt-1">
                      Sila semak emel anda untuk pengesahan. Pihak mahkamah akan menyemak
                      permohonan dalam masa 7 hari bekerja.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <p className="text-sm text-amber-700 dark:text-amber-300">
                    <strong>Akaun belum diperlukan.</strong> Anda hanya perlu mendaftar akaun
                    selepas permohonan ini diluluskan. Emel pendaftaran akan dihantar secara
                    automatik.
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
                Hantar Permohonan Buka Kes
              </button>
            </div>
          </form>
        </article>

        <aside className="space-y-5">
          <article className="rounded-3xl glass p-5">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-primary" />
              <h3 className="font-display text-sm font-bold">Panduan Pemfailan</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
              <li>Anda <strong>tidak perlu log masuk</strong> untuk membuat permohonan buka kes.</li>
              <li>Selepas permohonan diluluskan, anda akan menerima emel untuk daftar akaun.</li>
              <li>Dokumen sokongan hendaklah dalam format PDF, DOCX atau JPG.</li>
              <li>Saiz maksimum setiap fail ialah 10 MB.</li>
              <li>Setiap permohonan akan diberikan nombor rujukan.</li>
            </ul>
          </article>

          <article className="rounded-3xl glass p-5">
            <h3 className="font-display text-sm font-bold">Jenis Fail</h3>
            <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Permohonan
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Penyata
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Afidavit
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Notis
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Rayuan
              </li>
            </ul>
          </article>

          <article className="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-5 dark:border-amber-400/20 dark:bg-amber-400/5">
            <h3 className="font-display text-sm font-bold text-amber-700 dark:text-amber-300">
              Peringatan
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Maklumat yang diberikan hendaklah benar dan tepat. Pemberian maklumat palsu boleh
              mengakibatkan tindakan undang-undang.
            </p>
          </article>
        </aside>
      </div>
    </div>
  );
}
