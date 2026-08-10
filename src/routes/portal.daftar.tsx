import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ComponentProps, type ReactNode } from "react";
import { Check, ChevronDown, Loader2, ShieldCheck, UserPlus } from "lucide-react";
import { divisionsByStateCode } from "@/data/divisions";
import {
  signupGenders,
  signupNationalities,
  signupPositions,
  signupRaces,
  signupTitles,
  statePortals,
} from "@/data/portal";

export const Route = createFileRoute("/portal/daftar")({
  head: () => ({
    meta: [
      { title: "Daftar ID e-Syariah — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Daftar untuk ID eSyariah: lengkapkan profil pengguna dan maklumat tambahan seperti di portal eSyariah V3.",
      },
      { property: "og:title", content: "Daftar ID e-Syariah" },
      {
        property: "og:description",
        content: "Buka akaun portal e-Syariah untuk akses perkhidmatan mahkamah dalam talian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DaftarPage,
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

function DaftarPage() {
  const [ic, setIc] = useState("");
  const [stateCode, setStateCode] = useState("");
  const [humanOk, setHumanOk] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [captchaError, setCaptchaError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const division = stateCode ? divisionsByStateCode[stateCode] : undefined;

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
      <section className="relative overflow-hidden rounded-[1.5rem] hero-panel px-5 py-9 text-center sm:rounded-[2rem] sm:px-8 sm:py-11 md:px-10">
        <div
          className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-aqua/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-emerald/15 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-arabic text-[clamp(4rem,12vw,7.5rem)] leading-none text-[var(--calligraphy)] select-none"
          aria-hidden
        >
          الشريعة
        </div>

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary backdrop-blur-md dark:bg-background/30">
            <UserPlus className="h-3.5 w-3.5" />
            Pendaftaran ID
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            <span className="text-gradient">Daftar ID eSyariah</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
            Lengkapkan profil pengguna untuk membuka akaun portal. Pengesahan akan dihantar ke emel
            anda.
          </p>
        </div>
      </section>

      <form
        className="mt-6 space-y-5 sm:mt-8 sm:space-y-6"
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
        <section className="relative overflow-hidden rounded-3xl glass p-5 sm:p-6 md:p-7">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]">
              <UserPlus className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight">Profil Pengguna</h2>
              <p className="text-xs text-muted-foreground">Maklumat wajib bertanda *</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            <Field label="Emel" required className="sm:col-span-2">
              <input type="email" required autoComplete="email" className={fieldClass} />
            </Field>

            <Field label="No. K.P." required>
              <input
                type="text"
                required
                inputMode="numeric"
                placeholder="Sila masukkan nombor MyKad"
                value={ic}
                onChange={(e) => setIc(e.target.value.replace(/\D/g, "").slice(0, 12))}
                className={fieldClass}
              />
            </Field>

            <Field label="ID Pengguna (No. Kad Pengenalan)" required>
              <input type="text" required readOnly value={ic} className={`${fieldClass} opacity-80`} />
            </Field>

            <SelectField label="Gelaran" required defaultValue="">
              <option value="" disabled>
                --- Sila Pilih ---
              </option>
              {signupTitles.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </SelectField>

            <Field label="Nama Penuh" required>
              <input
                type="text"
                required
                placeholder="Sila masukkan nama seperti di atas MyKad"
                autoComplete="name"
                className={fieldClass}
              />
            </Field>

            <SelectField label="Jawatan" required className="sm:col-span-2" defaultValue="">
              <option value="" disabled>
                --- Sila Pilih ---
              </option>
              {signupPositions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </SelectField>

            <Field label="Alamat Terkini" required className="sm:col-span-2">
              <input type="text" required autoComplete="street-address" className={fieldClass} />
            </Field>

            <SelectField
              label="Negeri"
              required
              value={stateCode}
              onChange={(e) => setStateCode(e.target.value)}
            >
              <option value="" disabled>
                --- Sila Pilih ---
              </option>
              {statePortals.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.state}
                </option>
              ))}
            </SelectField>

            <SelectField
              label="Daerah"
              required
              disabled={!division}
              defaultValue=""
              key={stateCode || "none"}
            >
              <option value="" disabled>
                --- Sila Pilih ---
              </option>
              {division?.options.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </SelectField>

            <Field label="Poskod" required>
              <input
                type="text"
                required
                inputMode="numeric"
                maxLength={5}
                autoComplete="postal-code"
                className={fieldClass}
              />
            </Field>

            <Field label="Nombor Telefon" required>
              <input type="tel" required autoComplete="tel" className={fieldClass} />
            </Field>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-3xl glass p-5 sm:p-6 md:p-7">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald/15 text-emerald">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight">
                Maklumat Tambahan Pengguna
              </h2>
              <p className="text-xs text-muted-foreground">Maklumat pilihan &amp; pengesahan</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            <SelectField label="Jantina" defaultValue="">
              <option value="">--- Sila Pilih ---</option>
              {signupGenders.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </SelectField>

            <SelectField label="Keturunan" defaultValue="">
              <option value="">--- Sila Pilih ---</option>
              {signupRaces.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </SelectField>

            <SelectField label="Kewarganegaraan" className="sm:col-span-2" defaultValue="Malaysia">
              {signupNationalities.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </SelectField>

            <Field label="Kelulusan" required>
              <input type="text" required className={fieldClass} />
            </Field>

            <Field label="Nama Institusi" required>
              <input type="text" required className={fieldClass} />
            </Field>

            <Field label="Tarikh Pengijazahan" className="sm:col-span-2">
              <input type="date" className={fieldClass} />
            </Field>
          </div>

          <div className="mt-5">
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
        </section>

        {submitted && (
          <p className="rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-primary">
            Permohonan pendaftaran telah dihantar (pratonton UI). Integrasi backend belum
            disambungkan.
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link
            to="/portal/log-masuk"
            className="flex items-center justify-center rounded-full border border-[var(--glass-border)] bg-secondary/45 px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary/70 sm:order-1 sm:min-w-[10rem]"
          >
            Kembali
          </Link>
          <button
            type="submit"
            className="rounded-full gradient-aqua px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-opacity hover:opacity-95 sm:order-2 sm:min-w-[14rem]"
          >
            Hantar Pendaftaran
          </button>
        </div>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Sudah berdaftar?{" "}
        <Link to="/portal/log-masuk" className="font-semibold text-primary hover:underline">
          Log masuk di sini
        </Link>
      </p>
    </div>
  );
}
