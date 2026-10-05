# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pengguna utama merangkumi semua pihak berkepentingan Mahkamah Syariah: orang awam (plaintif/defendan/waris), Peguam Syarie, dan staff mahkamah / pentadbir.

Portal ini ialah pintu masuk awam: semak status kes, e-Filing / pra-pendaftaran, pembelian & pengesahan dokumen, direktori mahkamah, nasihat guaman, meja bantuan, FAQ, log masuk berasingan (awam vs mahkamah).

## Product Purpose

Memodenkan portal E-Syariah V3 (rujukan: esyariah3.gov.my/apps/esyariah3/portal/home) menjadi UI moden, islamic style, user friendly — glassy style dengan tema aqua / teal / emerald.

Skop semasa: prototaip UI sahaja tanpa backend, hanya data dummy. Tiada workflow sebenar, tiada integrasi kewangan / agensi luar buat masa ini. Kejayaan = pengunjung faham perkhidmatan, jumpa maklumat kes / borang / direktori dengan cepat di desktop dan mobile.

## Positioning

Satu portal awam bersepadu untuk semua urusan Syariah — bukan laman info statik: semakan, pemfailan, dokumen, bantuan dan direktori dalam satu aliran berbahasa Melayu yang mesra warga emas.

## Operating Context

Aliran portal awam: cari maklumat → semak / daftar → muat naik / beli dokumen → hubungi / meja bantuan. Digunakan di kaunter, pejabat dan rumah, kerap di telefon. Merujuk dokumen modul ESV3 untuk skop penuh (DMS, eDocument, eFiling, QMS, EPS, CRT, e-Faraid, AI Judgement, dashboard pintar, ETMS).

## Capabilities and Constraints

Berfungsi: routing TanStack Start (src/routes/portal.*), halaman direktori, FAQ, hubungi, keselamatan/privasi/penafian, log masuk UI sahaja, pembelian & pengesahan dokumen (dummy).

Constraint kekal: Bahasa Melayu sebagai bahasa utama; mesra mobile / responsif; aksesibiliti asas untuk warga emas / OKU (kontras, sasaran sentuh, heading tertib).

Belum diputuskan: sumber data sebenar, skop dwibahasa penuh BM/BI, standard aksesibiliti formal (cth. WCAG 2.2 AA).

## Brand Commitments

Nama: e-syariah-portal / Syariah Insight. Suara: rasmi kerajaan, mesra, jelas berbahasa Melayu. Aset & gaya yang diikat pengguna: modern islamic style, glassy, tema aqua / teal / emerald — dikekalkan sebagai komitmen visual sedia ada, bukan diteroka semula semasa init.

## Evidence on Hand

Tiada testimoni / data sebenar — semua kandungan ialah dummy / placeholder. Rujukan fungsi: esyariah3.gov.my dan dokumen skop modul dalam README.md. Aset sebenar: kod sedia ada dalam src/routes/, src/components/, public/.

## Product Principles

1. Awam dahulu: bahasa mudah, langkah sedikit, bantuan sentiasa hampir.
2. Kepercayaan institusi: maklumat tepat, penafian / privasi / keselamatan jelas.
3. Satu pintu: elak pecah aliran antara semakan, fail, dokumen dan bantuan.
4. Dummy tetapi realistik: data contoh mesti menyerupai kes / dokumen sebenar tanpa mereka fakta.
5. Mobile & inklusif: boleh guna dengan satu tangan, skrin kecil dan pembaca skrin.

## Accessibility & Inclusion

Keperluan produk: Bahasa Melayu jelas, kontras mencukupi, navigasi papan kekunci, sasaran sentuh besar, mesra warga emas. Standard formal belum ditetapkan — jangan dakwa pematuhan WCAG selagi belum diaudit.
