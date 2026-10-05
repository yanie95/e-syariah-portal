---
name: e-syariah-portal
description: Portal awam E-Syariah V3 — moden, islamik, glassy teal laut dalam + emas.
colors:
  primary: "oklch(0.46 0.105 200)"
  primary-foreground: "oklch(0.985 0.005 95)"
  secondary: "oklch(0.935 0.02 205)"
  accent-gold: "oklch(0.68 0.13 80)"
  neutral-bg: "oklch(0.975 0.008 95)"
  neutral-foreground: "oklch(0.26 0.035 210)"
  neutral-card: "oklch(0.995 0.004 95)"
  neutral-muted: "oklch(0.94 0.018 205)"
  aqua: "oklch(0.6 0.1 210)"
  teal: "oklch(0.46 0.105 200)"
  emerald: "oklch(0.52 0.11 175)"
  nude: "oklch(0.93 0.015 100)"
  glass: "oklch(0.995 0.004 100 / 82%)"
  glass-border: "oklch(0.27 0.03 190 / 12%)"
  destructive: "oklch(0.55 0.2 22)"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 500
    lineHeight: 1.4
  arabic:
    fontFamily: "Amiri, serif"
    fontWeight: 400
    lineHeight: 1.8
rounded:
  sm: "12.8px"
  md: "14.8px"
  lg: "16.8px"
  xl: "20.8px"
  2xl: "24.8px"
spacing:
  sm: "16px"
  md: "24px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  card-glass:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.neutral-foreground}"
    rounded: "{rounded.xl}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.neutral-card}"
    textColor: "{colors.neutral-foreground}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
---

# Design System: e-syariah-portal

## Overview

**Creative North Star: "The Glass Sanctuary — Athena Moden Islamik with Clear Flow"**

Gabungan ketiga-tiga pilihan pengguna: ketenangan kaca dan cahaya, identiti Athena yang moden-islamik, dan aliran air yang bersih serta telus. Sistem ini terasa rasmi kerajaan tetapi mesra: permukaan kaca berlapis, cahaya halaman yang lembut, dan aksen teal laut dalam dengan keyline emas yang minima.

Portal ialah persuade + operate + read: landing memujuk, borang dan semakan mengoperasi, panduan dan FAQ dibaca. Ketumpatan sederhana, banyak ruang putih, hierarki jelas untuk warga emas dan mobile.

**Key Characteristics:**
- Glassy berlapis dengan blur dan glow yang yakin tetapi terkawal.
- Palet teal laut dalam / aqua / emerald dengan aksen emas islamik.
- Tipografi Plus Jakarta Sans yang kemas; Amiri untuk petikan Arab.

## Colors

Palet teal laut dalam: putih hangat dominan dengan teal sebagai suara utama dan emas sebagai hiasan.

### Primary
- **Lagoon Teal** (oklch(0.46 0.105 200)): aksi utama, CTA, status aktif, fokus ring (50% alpha).
- **Deep Sea Ink** (oklch(0.26 0.035 210)): teks utama dan sempadan kaca.

### Secondary
- **Mist Bluebell** (oklch(0.93 0.02 200)): latar sekunder, hover lembut, jalur sokongan.

### Tertiary
- **Aqua Flow** (oklch(0.6 0.1 210)): pautan, info, ilustrasi air.
- **Emerald Depth** (oklch(0.52 0.11 175)): penegas hidup, graf, mod gelap.
- **Ornate Gold** (oklch(0.68 0.13 80)): keyline, aksen minima, kaligrafi.

### Neutral
- **Sanctuary White** (oklch(0.97 0.008 100)): latar halaman.
- **Glass Card** (oklch(0.995 0.004 100)): kad dan popover.
- **Warm Nude Sand** (oklch(0.93 0.015 100)): permukaan lembut, pembahagi hangat.
- **Muted Mist** (oklch(0.93 0.018 195)): latar input pasif dan teks sekunder.

### Named Rules (optional, powerful)
**The One Voice Rule.** Aksen utama digunakan pada ≤10% skrin. Jarang itu sengaja — selebihnya neutral dan kaca.
**The Gold Keyline Rule.** Emas hanya sebagai garis kunci 2px atau aksen kecil, bukan latar penuh.

## Typography

**Display Font:** Plus Jakarta Sans (with ui-sans-serif, system-ui)
**Body Font:** Plus Jakarta Sans (with ui-sans-serif, system-ui)
**Label/Mono Font:** Plus Jakarta Sans

**Character:** Kemas, yakin dan mesra institusi — tajuk tegas, badan lapang, label padat.

### Hierarchy
- **Display** (700, clamp hero, 1.1): tajuk landing dan hero-panel sahaja.
- **Headline** (600, seksi, 1.25): tajuk bahagian portal.
- **Title** (600, kad/dialog, 1.3): tajuk kad dan dialog.
- **Body** (400, 1.6): penerangan, FAQ, bantuan. Panjang baris selesa dibaca.
- **Label** (500, 1.4, uppercase pilihan): butang, badge, navigasi.
- **Arabic** (Amiri 400, 1.8): ayat / petikan Arab dan kaligrafi.

## Layout

Model spatial: satu bekas portal berpusat (`portal-container`: 100% hingga 80rem, 90rem pada 1280px, 96rem pada 1536px; padding 16px → 24px → 32px → 40px). Grid responsif Tailwind, ketumpatan sederhana, ritma jarak 8pt. Mobile satu lajur; desktop dua-tiga lajur untuk direktori dan kad perkhidmatan. Hero menggunakan `hero-panel` dengan cahaya radial tiga titik yang melekat (fixed).

## Elevation & Depth

Sistem berlapis (layered), bukan rata: kaca + tona + cahaya. Kedalaman disampaikan melalui blur kaca, cahaya halaman dan glow aksen, bukan bayang keras.

### Shadow Vocabulary (if applicable)
- **Glass Lift** (`box-shadow: 0 16px 40px -26px oklch(0.27 0.04 190 / 28%)`): kad kaca rehat dan hover ringan.
- **Sanctuary Glow** (`box-shadow: 0 0 44px -10px oklch(0.46 0.105 200 / 55%)`): hover CTA dan elemen fokus.
- **Ribbon Keyline** (`box-shadow: inset 0 -2px 0 oklch(0.66 0.09 85)`): jalur portal-ribbon.

### Named Rules (optional)
**The Flat-By-Default Rule.** Permukaan rata dan kaca semasa rehat. Bayang dan glow hanya muncul sebagai respons kepada hover, angkat atau fokus.

## Shapes

Bahasa bentuk lembut-yakin: jejari asas 16.8px (lg), kad 20.8px (xl), dialog besar hingga 32.8px. Sempadan kaca 1px lut-sinar, bukan garis keras. Siluet berulang: panel kaca melengkung, butang pejal berkilat air (`gradient-aqua` dengan kilau atas 45%), dan ribbon bermotif titik halus dengan keyline emas.

## Components

Setiap komponen terasa refined and confident — pejal, jelas, dengan peralihan 0.35s yang tenang.

### Buttons
- **Shape:** Lembut yakin (16.8px radius).
- **Primary:** Latar pejal primary dengan kilau air di atas, teks terang, padding 12px 24px.
- **Hover / Focus:** Angkat -5px, sempadan bercampur primary 50%, glow sanctuary; fokus dengan ring 40%.
- **Secondary / Ghost / Tertiary (if applicable):** Sekunder mist-bluebell; ghost telus dengan sempadan kaca.

### Chips (if used)
- **Style:** Latar nude/mist, teks teal-ink, sempadan kaca.
- **State:** Terpilih bertukar ke primary lembut dengan teks terang.

### Cards / Containers
- **Corner Style:** Melengkung lembut (20.8px).
- **Background:** Kaca (glass 82%) di atas gradient-surface dengan blur 18px saturate 145%.
- **Shadow Strategy:** Glass Lift semasa rehat; Glass Lift + Sanctuary Glow semasa hover (lihat Elevation).
- **Border:** 1px glass-border lut-sinar.
- **Internal Padding:** 24px standard, 16px padat.

### Inputs / Fields
- **Style:** Latar kad pejal, lejang input 14% alpha, radius 14.8px.
- **Focus:** Sempadan beralih ke primary dengan ring 40%.
- **Error / Disabled:** Destructive oklch(0.55 0.2 22) untuk ralat; keadaan lumpuh dengan kelegapan rendah.

### Navigation
- **Style, typography, default/hover/active states, mobile treatment.** PortalShell dengan navigasi label 500; aktif dengan teks primary dan latar mist; hover dengan latar kaca; mobile menjadi drawer/sheet dengan sasaran sentuh besar.

### Hero Panel
Panel wira dengan gradient-hero tiga henti, sempadan kaca dan bayang kaca; animasi `portal-rise` 0.6s dan `calligraphy-in` untuk kaligrafi (12% alpha).

## Do's and Don'ts

Concrete visual guardrails grounded in the incumbent implementation or the user's chosen world. Lead each with "Do" or "Don't" and include exact values only when established. Do not turn a task-specific concept or surface strategy into a system-wide prohibition.

### Do:
- **Do** gunakan kaca (`glass` + `glass-hover`) untuk kad dan panel — blur 18px, bukan putih pejal.
- **Do** kekalkan Bahasa Melayu yang jelas dan sasaran sentuh besar untuk warga emas.
- **Do** gunakan emas hanya sebagai keyline atau aksen kecil.
- **Do** uji terang dan gelap — kedua-dua tema ditakrif dalam `src/styles.css`.

### Don't:
- **Don't** gunakan Inter / Arial / system default sebagai paparan — gunakan Plus Jakarta Sans.
- **Don't** gunakan teks kelabu di atas latar berwarna — gunakan foreground yang ditetapkan.
- **Don't** gunakan hitam/gelabu tulen — sentiasa tinted oklch sedia ada.
- **Don't** bungkus semuanya dalam kad bertingkat — satu tahap kaca sudah cukup.
- **Don't** gunakan purple-to-blue gradient atau bounce/elastic easing.
- **Don't** reka nombor kes / harga / testimoni — semua data ialah dummy.
