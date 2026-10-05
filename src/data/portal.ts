import johorCrest from "@/assets/crests/johor_crest.webp";
import kedahCrest from "@/assets/crests/kedah_crest.webp";
import kelantanCrest from "@/assets/crests/kelantan_crest.webp";
import melakaCrest from "@/assets/crests/melaka_crest.webp";
import negeriSembilanCrest from "@/assets/crests/negeri_sembilan_crest.webp";
import pahangCrest from "@/assets/crests/pahang_crest.webp";
import pulauPinangCrest from "@/assets/crests/pulau_pinang_crest.webp";
import perakCrest from "@/assets/crests/perak_crest.webp";
import perlisCrest from "@/assets/crests/perlis_crest.webp";
import sabahCrest from "@/assets/crests/sabah_crest.webp";
import selangorCrest from "@/assets/crests/selangor_crest.webp";
import terengganuCrest from "@/assets/crests/terengganu_crest.webp";
import wilayahCrest from "@/assets/crests/wilayah_persekutuan_crest.webp";

export type PortalService = {
  slug: string;
  name: string;
  desc: string;
  icon: string;
  externalPath: string;
};

/** Fungsi tambahan ESV3 yang boleh digunakan tanpa log masuk */
export type PublicPortalFeature = {
  to:
    | "/portal/daftar"
    | "/portal/pemfailan-dalam-talian"
    | "/portal/alasan-penghakiman"
    | "/portal/pengesahan-dokumen"
    | "/portal/pembelian-dokumen"
    | "/portal/meja-bantuan"
    | "/portal/nasihat-guaman";
  name: string;
  desc: string;
  icon: string;
};

export const publicPortalFeatures: PublicPortalFeature[] = [
  {
    to: "/portal/daftar",
    name: "Pendaftaran Pengguna",
    desc: "Daftar ID e-Syariah secara dalam talian tanpa perlu hadir ke kaunter mahkamah.",
    icon: "UserPlus",
  },
  {
    to: "/portal/pemfailan-dalam-talian",
    name: "Pemfailan Dalam Talian",
    desc: "Pemfailan dokumen kes, permohonan dan penyata mahkamah syariah secara dalam talian.",
    icon: "FileUp",
  },
  {
    to: "/portal/alasan-penghakiman",
    name: "Alasan Penghakiman",
    desc: "Permintaan alasan penghakiman dan sebab-sebab keputusan mahkamah secara dalam talian.",
    icon: "Scale",
  },
  {
    to: "/portal/pengesahan-dokumen",
    name: "Pengesahan Dokumen",
    desc: "Pengesahan dokumen berkaitan mahkamah termasuk salinan sijil dan perintah.",
    icon: "FileCheck",
  },
  {
    to: "/portal/pembelian-dokumen",
    name: "Pembelian Dokumen",
    desc: "Pembelian dokumen yang diterbitkan oleh mahkamah termasuk salinan keputusan rasmi.",
    icon: "ShoppingCart",
  },
  {
    to: "/portal/meja-bantuan",
    name: "Meja Bantuan",
    desc: "Laporkan aduan, isu teknikal atau pertanyaan berkaitan portal dan perkhidmatan e-Syariah.",
    icon: "LifeBuoy",
  },
  {
    to: "/portal/nasihat-guaman",
    name: "Nasihat Guaman",
    desc: "Mohon nasihat guaman dan rundingan berkaitan kes mahkamah syariah tanpa perlu log masuk.",
    icon: "MessageSquareCode",
  },
];

/** Perkhidmatan dari portal asal eSyariah V3 */
export const portalServices: PortalService[] = [
  {
    slug: "spps",
    name: "SPPS",
    desc: "Sistem Pendaftaran Peguam Syarie — permohonan dan pembaharuan lesen amalan.",
    icon: "Scale",
    externalPath: "/lawyer_registration/list/",
  },
  {
    slug: "efiling",
    name: "eFiling",
    desc: "Pemfailan dokumen kes mahkamah syariah secara dalam talian.",
    icon: "UploadCloud",
    externalPath: "/efiling/list/",
  },
  {
    slug: "semakan-kes",
    name: "Semakan Kes",
    desc: "Semak status dan maklumat kes mengikut nombor pendaftaran kes.",
    icon: "Search",
    externalPath: "/case_review/list/",
  },
  {
    slug: "senarai-temujanji",
    name: "Senarai Temujanji",
    desc: "Tempahan dan semakan temujanji urusan di kaunter mahkamah.",
    icon: "CalendarClock",
    externalPath: "/appointment/list/",
  },
  {
    slug: "ereview",
    name: "eReview",
    desc: "Permohonan semakan dokumen dan penyata secara elektronik.",
    icon: "FileSearch",
    externalPath: "/ereview/list/",
  },
  {
    slug: "semakan-perintah",
    name: "Semakan Perintah",
    desc: "Semakan perintah dan penghakiman mahkamah yang telah dikeluarkan.",
    icon: "Stamp",
    externalPath: "/judgment_review/list/",
  },
  {
    slug: "hakam",
    name: "Hakam",
    desc: "Perkhidmatan pelantikan hakam bagi kes perceraian secara tahkim.",
    icon: "Handshake",
    externalPath: "/hakam/list/",
  },
  {
    slug: "enasihat",
    name: "eNasihat",
    desc: "Permohonan sesi nasihat dan runding cara keluarga dalam talian.",
    icon: "MessagesSquare",
    externalPath: "/eadvice/list/",
  },
  {
    slug: "jurnal-hukum",
    name: "Jurnal Hukum",
    desc: "Capaian penerbitan jurnal hukum dan keputusan kes terpilih.",
    icon: "BookOpen",
    externalPath: "/journal/search_journal_public/list/",
  },
];

export const ORIGIN_PORTAL = "https://www.esyariah3.gov.my/apps/esyariah3/portal";

export function serviceExternalUrl(service: PortalService) {
  if (service.slug === "jurnal-hukum") {
    return "https://www.esyariah3.gov.my/apps/esyariah3/journal/search_journal_public/list/";
  }
  return `${ORIGIN_PORTAL}${service.externalPath}`;
}

export type CourtContact = {
  state: string;
  role: string;
  address: string[];
  tel: string;
  fax: string;
};

export const courtContacts: CourtContact[] = [
  {
    state: "Johor",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Negeri Johor",
      "Bangunan Mahkamah Syariah Johor",
      "Lot 259, Jalan Abu Bakar",
      "80100 Johor Bahru, Johor Darul Takzim",
    ],
    tel: "07-2199000 / 9100",
    fax: "07-2213133",
  },
  {
    state: "Kedah",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Negeri Kedah",
      "Aras 2, Bangunan Mahkamah Syariah",
      "Pusat Pentadbiran Kerajaan Persekutuan",
      "06550 Bandar Muadzam Shah, Kedah Darul Aman",
    ],
    tel: "04-7001980",
    fax: "04-7001989",
  },
  {
    state: "Kelantan",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Negeri Kelantan",
      "Kompleks Mahkamah Syariah Bandar Baru Tunjung",
      "Jalan Pasir Mas - Salor",
      "15510 Kota Bharu, Kelantan Darul Naim",
    ],
    tel: "09-7482206",
    fax: "09-7430476",
  },
  {
    state: "Melaka",
    role: "Ketua Hakim Syarie / Ketua Pendaftar",
    address: [
      "Mahkamah Syariah Negeri Melaka",
      "Kompleks Mahkamah Syariah Melaka",
      "Jalan Ayer Keroh Lama, Hang Tuah Jaya",
      "75450 Melaka",
    ],
    tel: "06-3333333 / 06-2331084",
    fax: "06-2313913",
  },
  {
    state: "Negeri Sembilan",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Negeri Sembilan",
      "Kompleks Kehakiman Syariah Negeri Sembilan",
      "1054A, Jalan Sendayan",
      "71950 Bandar Sri Sendayan, Negeri Sembilan",
    ],
    tel: "06-7812444",
    fax: "06-7812424",
  },
  {
    state: "Pahang",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Pahang",
      "Kompleks Syariah Al-Sultan Abdullah",
      "Bandar Indera Mahkota",
      "25200 Kuantan, Pahang Darul Makmur",
    ],
    tel: "09-5318666",
    fax: "09-5318747 / 8737",
  },
  {
    state: "Perak",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Perak",
      "Jalan Tan Sri Haji Harussani",
      "30100 Ipoh, Perak Darul Ridzuan",
    ],
    tel: "05-5018400",
    fax: "05-5018522",
  },
  {
    state: "Perlis",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Negeri Perlis",
      "Darul Qada' Tuanku Syed Sirajuddin",
      "Persiaran Jubli Emas, Jalan Pegawai",
      "01000 Kangar, Perlis",
    ],
    tel: "04-9774846",
    fax: "04-9771798",
  },
  {
    state: "Pulau Pinang",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Pulau Pinang",
      "No. 3, Jalan Batu Gantong",
      "10450 Pulau Pinang",
    ],
    tel: "04-8271875 / 8282747",
    fax: "04-8296427",
  },
  {
    state: "Sabah",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Negeri Sabah",
      "Kompleks Mahkamah Syariah Negeri",
      "Jalan Teluk Likas",
      "88400 Kota Kinabalu, Sabah",
    ],
    tel: "088-286400",
    fax: "088-275652",
  },
  {
    state: "Sarawak",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Sarawak",
      "Bangunan Mahkamah Syariah Kuching",
      "Anjung Kanan, Jalan Satok",
      "93400 Kuching, Sarawak",
    ],
    tel: "082-429810",
    fax: "082-244576",
  },
  {
    state: "Selangor",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Selangor",
      "Persiaran Masjid, Seksyen 5",
      "40000 Shah Alam, Selangor Darul Ehsan",
    ],
    tel: "03-55191309 / 1294",
    fax: "03-55191317",
  },
  {
    state: "Terengganu",
    role: "Ketua Pendaftar",
    address: [
      "Jabatan Kehakiman Syariah Negeri Terengganu",
      "Aras 4 & 5, Bangunan Mahkamah Syariah Terengganu",
      "Jalan Sultan Mohamad",
      "20110 Kuala Terengganu, Terengganu Darul Iman",
    ],
    tel: "09-6232323",
    fax: "09-6241510",
  },
  {
    state: "Wilayah Persekutuan",
    role: "Ketua Pendaftar",
    address: [
      "Mahkamah Syariah Wilayah Persekutuan",
      "Kompleks Mahkamah Syariah Wilayah Persekutuan",
      "No. 71, Jalan Sri Hartamas 1, Taman Sri Hartamas",
      "50676 Kuala Lumpur",
    ],
    tel: "03-62057000 / 7200",
    fax: "03-62057100",
  },
];

export type StatePortal = {
  state: string;
  code: string;
  href: string;
  crest: string;
};

/** Laman rasmi negeri seperti dipaparkan di portal asal */
export const statePortals: StatePortal[] = [
  { state: "Johor", code: "jhr", href: "http://syariah.johor.gov.my/", crest: johorCrest },
  { state: "Kedah", code: "kdh", href: "https://www.kedah.gov.my/", crest: kedahCrest },
  { state: "Kelantan", code: "kel", href: "https://syariah.kelantan.gov.my/", crest: kelantanCrest },
  {
    state: "Melaka",
    code: "mlk",
    href: "https://www.mahsyariahmelaka.gov.my/index.php/ms/",
    crest: melakaCrest,
  },
  {
    state: "Negeri Sembilan",
    code: "nes",
    href: "https://jksns.ns.gov.my/",
    crest: negeriSembilanCrest,
  },
  { state: "Pahang", code: "phg", href: "http://pahang.jksm.gov.my/", crest: pahangCrest },
  { state: "Pulau Pinang", code: "png", href: "http://www.jksnpp.gov.my/", crest: pulauPinangCrest },
  { state: "Perak", code: "prk", href: "http://syariah.perak.gov.my/", crest: perakCrest },
  { state: "Perlis", code: "pls", href: "http://jksn.perlis.gov.my/", crest: perlisCrest },
  {
    state: "Selangor",
    code: "sgr",
    href: "https://www.jakess.gov.my/index.php/ms/",
    crest: selangorCrest,
  },
  {
    state: "Terengganu",
    code: "trg",
    href: "http://syariah.terengganu.gov.my/",
    crest: terengganuCrest,
  },
  { state: "Sabah", code: "sbh", href: "http://sabah.jksm.gov.my/", crest: sabahCrest },
  {
    state: "Wilayah Persekutuan",
    code: "wpk",
    href: "http://www.mswp.gov.my/",
    crest: wilayahCrest,
  },
];

export const signupTitles = [
  "CIK",
  "DATIN",
  "ENCIK",
  "DATUK",
  "PUAN",
  "TUAN",
  "YA TUAN",
  "TUAN HAJI",
  "DATO'",
  "YM",
] as const;

export const signupPositions = [
  "Pengarah Urusan",
  "Pengurus Besar",
  "Penolong Pengurus Besar",
  "Timbalan Pengurus Besar",
  "Pengurus Kanan",
  "Pengurus Projek",
  "Pengurus",
  "Penolong Pengurus",
  "Jurutera",
  "Eksekutif",
  "Penyelaras",
  "Penyelia",
  "Pembantu Pejabat",
  "Pelatih",
  "Lain-lain",
] as const;

export const signupGenders = ["Lelaki", "Perempuan"] as const;

/** Senarai ringkas keturunan (portal asal mempunyai senarai penuh) */
export const signupRaces = [
  "Melayu",
  "Cina",
  "India",
  "Bumiputera Sabah",
  "Bumiputera Sarawak",
  "Orang Asli(Semenanjung)",
  "Lain-Lain",
] as const;

export const signupNationalities = [
  "Malaysia",
  "Singaporean",
  "Indonesian",
  "Bruneian",
  "Thai",
  "Lain-Lain",
] as const;

export type PortalAnnouncement = {
  title: string;
  date: string;
  body: string;
};

/** Data dummy pengumuman — dipapar dalam ticker di atas banner. */
export const portalAnnouncements: PortalAnnouncement[] = [
  {
    title: "Naik Taraf Sistem eFiling",
    date: "1 Ogos 2026",
    body: "Penyelenggaraan berjadual eFiling pada 10 Ogos 2026, 12:00 tengah malam hingga 6:00 pagi.",
  },
  {
    title: "Perkhidmatan Kaunter Bergerak",
    date: "22 Julai 2026",
    body: "Kaunter bergerak Mahkamah Syariah akan beroperasi di daerah terpilih sepanjang bulan Ogos.",
  },
  {
    title: "Pendaftaran ID e-Syariah",
    date: "5 Julai 2026",
    body: "Orang awam kini boleh mendaftar ID e-Syariah dalam talian tanpa perlu hadir ke kaunter.",
  },
  {
    title: "Waktu Operasi Kaunter Ramadan",
    date: "28 Jun 2026",
    body: "Kaunter mahkamah beroperasi 8:00 pagi hingga 4:30 petang sepanjang bulan Ramadan.",
  },
  {
    title: "Sistem e-Bayaran Kembali Beroperasi",
    date: "15 Jun 2026",
    body: "Gangguan e-bayaran pada 14 Jun telah dipulihkan. Semua transaksi tertunggak telah diproses.",
  },
];

export type PortalBerita = {
  title: string;
  date: string;
  excerpt: string;
  category: string;
  /** URL gambar berita (pilihan) — letak fail di public/berita/ (disyorkan 800×450, 16:9) */
  image?: string;
};

/** Data dummy berita — dipapar dalam kad di bawah banner.
 *  Gambar: foto Unsplash percuma (hotlink, perlu internet). Muat turun ke public/berita/
 *  dan tukar kepada path tempatan bila sedia untuk production. */
export const portalBerita: PortalBerita[] = [
  {
    title: "Majlis Perasmian Portal Baharu e-Syariah",
    date: "2 Ogos 2026",
    excerpt:
      "Portal rasmi e-Syariah dilancarkan semula dengan wajah moden dan mesra pengguna untuk semua lapisan masyarakat.",
    category: "Peristiwa",
    image:
      "https://images.unsplash.com/photo-1519834089823-08a494ba5a12?auto=format&fit=crop&w=800&q=60",
  },
  {
    title: "Kursus Peguam Syarie Siri 3/2026 Dibuka",
    date: "25 Julai 2026",
    excerpt:
      "Pendaftaran kursus lanjutan Peguam Syarie kini dibuka. Tempat terhad kepada 200 peserta seluruh negara.",
    category: "Latihan",
    image:
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=800&q=60",
  },
  {
    title: "Kaunter Bergerak ke Daerah Terpilih",
    date: "18 Julai 2026",
    excerpt:
      "Pasukan kaunter bergerak akan turun ke lima daerah sepanjang Ogos bagi urusan pendaftaran dan semakan.",
    category: "Perkhidmatan",
    image:
      "https://images.unsplash.com/photo-1624041627508-231ad24af642?auto=format&fit=crop&w=800&q=60",
  },
  {
    title: "Garis Panduan eFiling Dikemas Kini",
    date: "9 Julai 2026",
    excerpt:
      "Manual pengguna eFiling versi baharu dimuat naik dengan panduan bergambar langkah demi langkah.",
    category: "Panduan",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=60",
  },
];

/** Banner hero boleh-upload: letak fail di public/banner/ (disyorkan 1680×720, 21:9).
 *  Kosongkan image untuk guna latar gradien sistem. */
export const portalHeroBanner: { image?: string } = {
  image: "/banner/portal-hero.svg",
};

export type InfoCategory = {
  slug: string;
  name: string;
  desc: string;
  icon: string;
  documents: { title: string; type: string; size: string }[];
};

/** Kategori Pengurusan Maklumat dari portal asal */
export const infoCategories: InfoCategory[] = [
  {
    slug: "al-quran",
    name: "Al-Quran",
    desc: "Rujukan ayat dan petikan Al-Quran berkaitan undang-undang keluarga Islam.",
    icon: "BookMarked",
    documents: [
      { title: "Petikan Ayat Berkaitan Undang-undang Keluarga", type: "PDF", size: "1.1 MB" },
      { title: "Indeks Rujukan Ayat untuk Pegawai Mahkamah", type: "PDF", size: "640 KB" },
    ],
  },
  {
    slug: "hadith",
    name: "Hadith",
    desc: "Koleksi hadith sahih yang relevan dengan kehakiman dan kekeluargaan.",
    icon: "ScrollText",
    documents: [
      { title: "Hadith Berkaitan Nafkah dan Penjagaan", type: "PDF", size: "820 KB" },
      { title: "Hadith Berkaitan Perceraian dan Rujuk", type: "PDF", size: "710 KB" },
    ],
  },
  {
    slug: "fuqaha",
    name: "Fuqaha",
    desc: "Pandangan fuqaha dan rujukan fiqh untuk kehakiman syariah.",
    icon: "GraduationCap",
    documents: [
      { title: "Ringkasan Mazhab dalam Undang-undang Keluarga", type: "PDF", size: "1.4 MB" },
      { title: "Rujukan Fiqh untuk Pegawai Pendaftar", type: "PDF", size: "980 KB" },
    ],
  },
  {
    slug: "fatwa",
    name: "Fatwa",
    desc: "Fatwa negeri dan keputusan berkaitan isu kehakiman syariah.",
    icon: "Stamp",
    documents: [
      { title: "Senarai Fatwa Berkaitan Mahkamah Syariah", type: "PDF", size: "560 KB" },
      { title: "Garis Panduan Rujukan Fatwa Negeri", type: "PDF", size: "430 KB" },
    ],
  },
  {
    slug: "laporan-undang-undang",
    name: "Laporan Undang-undang",
    desc: "Laporan undang-undang, keputusan dan ringkasan kes terpilih.",
    icon: "Scale",
    documents: [
      { title: "Laporan Undang-undang Syariah 2024", type: "PDF", size: "2.3 MB" },
      { title: "Ringkasan Keputusan Kes Terpilih", type: "PDF", size: "1.6 MB" },
    ],
  },
  {
    slug: "brosur",
    name: "Brosur",
    desc: "Brosur, piagam pelanggan, kadar fi dan panduan pengguna.",
    icon: "Newspaper",
    documents: [
      { title: "Piagam Pelanggan JKSM", type: "PDF", size: "482 KB" },
      { title: "Kadar Fi dan Caj Mahkamah Syariah", type: "PDF", size: "310 KB" },
      { title: "Panduan Pengguna eFiling", type: "PDF", size: "1.2 MB" },
      { title: "Borang Permohonan Peguam Syarie", type: "DOCX", size: "96 KB" },
      { title: "Statistik Kes Tahunan 2025", type: "XLSX", size: "740 KB" },
      { title: "Soalan Lazim (FAQ) Portal e-Syariah", type: "PDF", size: "220 KB" },
    ],
  },
];

export const infoDocuments = infoCategories.flatMap((c) =>
  c.documents.map((d) => ({ ...d, category: c.name })),
);

export const faqItems = [
  {
    q: "Pelayar web apa yang saya perlukan untuk menggunakan laman web ini?",
    a: "Kami mengesyorkan memasang versi terkini pelayar pada komputer anda bagi mendapatkan pengalaman pengguna terbaik. Portal ini sesuai dipapar dengan Firefox 30.0+ dan Chrome 8.0+ pada resolusi 1280 × 800.",
  },
  {
    q: "Bagaimana saya boleh mencetak semua maklumat di skrin saya?",
    a: "Setiap halaman artikel mempunyai butang cetak di ikon kongsi di bahagian atas kanan. Klik ikon pencetak untuk membuka halaman yang diformat khas untuk dicetak. Kadangkala anda perlu tukar orientasi pencetak daripada Portrait kepada Landscape.",
  },
  {
    q: "Bagaimana saya mendaftar ID e-Syariah?",
    a: "Klik Daftar ID di bahagian atas portal, lengkapkan maklumat peribadi, dan sahkan melalui emel. Selepas disahkan, anda boleh log masuk untuk menggunakan eFiling, semakan kes dan perkhidmatan lain.",
  },
  {
    q: "Apakah perbezaan log masuk Orang Awam / Agensi dan Pengguna Mahkamah?",
    a: "Orang Awam / Agensi adalah untuk orang awam, peguam syarie dan agensi kerajaan. Pengguna Mahkamah adalah untuk hakim, pegawai mahkamah dan pentadbir sistem.",
  },
];

export const disclaimerText =
  "Pihak Jabatan Kehakiman Syariah Malaysia tidak akan bertanggungjawab ke atas sebarang kerosakan atau kerugian yang disebabkan oleh pengunaan maklumat yang dimuat turun dari laman web ini.";

export const privacySections = [
  {
    title: "Privasi",
    body: 'Aplikasi eSyariah (selepas ini dirujuk sebagai "Aplikasi"), adalah aplikasi yang dibangunkan untuk orang awam (selepas ini dirujuk sebagai "Pengguna") bagi memudahkan capaian kepada perkhidmatan atas talian yang ditawarkan. Kerajaan memastikan bahawa maklumat peribadi yang dikumpulkan adalah selari dengan peruntukan Akta Perlindungan Data Peribadi 2010 (Akta 709).',
  },
  {
    title: "Maklumat Peribadi",
    body: "Aplikasi ini tidak akan merekodkan data peribadi pengguna kecuali dengan kebenaran dan diberikan secara sukarela oleh pengguna. Maklumat ini tidak dikongsi dengan organisasi lain bagi tujuan lain kecuali dinyatakan secara khusus.",
  },
  {
    title: "Maklumat Terkumpul",
    body: "Tiada maklumat peribadi akan dikumpul semasa anda menggunakan aplikasi ini kecuali maklumat yang dikemukakan oleh anda. Data peribadi yang dikumpul termasuk: e-mel, jantina, telefon, alamat dan jawatan.",
  },
  {
    title: "Maklumat yang Dipaparkan",
    body: "Aplikasi ini mengumpulkan data yang dikemukakan atas persetujuan pengguna melalui proses pendaftaran. Aplikasi ini hanya memaparkan rekod yang telah sedia ada daripada Modul Pengurusan Kes eSyariah Versi 3 (eSV3). Data peribadi tidak akan digunakan untuk tujuan lain, tidak didedahkan kepada pihak ketiga, dan tidak dipindahkan ke luar Malaysia untuk tujuan komersil.",
  },
  {
    title: "Kesan Jika Data Peribadi Tidak Dibenarkan",
    body: "Sekiranya data peribadi yang dibekalkan tidak mencukupi ataupun tidak memuaskan, maka permohonan atau permintaan pengguna mungkin tidak diterima, atau penggunaan perkhidmatan yang ditawarkan oleh Aplikasi mungkin ditolak atau terjejas.",
  },
  {
    title: "Kerahsiaan & Keselamatan Data",
    body: "Data peribadi akan disimpan menurut Dasar Privasi ini selaras dengan undang-undang yang berkenaan. Aplikasi ini menerapkan ciri keselamatan yang mematuhi piawaian global untuk melindungi kerahsiaan dan keselamatan maklumat pengguna.",
  },
  {
    title: "Perubahan kepada Dasar Privasi",
    body: "Sekiranya dasar privasi ini dipinda, pindaan akan dikemaskini di halaman ini. Untuk pertanyaan lain, sila e-mel kepada portaladmin@esyariah.gov.my. Tarikh kemas kini: 13/3/2023.",
  },
];

export const footerSystems = [
  {
    label: "MyGovernment",
    href: "https://www.malaysia.gov.my/",
  },
  {
    label: "Data Terbuka",
    href: "https://data.gov.my/",
  },
  {
    label: "Portal",
    href: "https://www.esyariah3.gov.my/apps/esyariah3/portal/home/index",
  },
  {
    label: "Pengurusan Kes",
    href: "https://www.esyariah3.gov.my/apps/esyariah3/cms/share/login/",
  },
  {
    label: "Meja Bantuan",
    href: "/portal/meja-bantuan",
    internal: true,
  },
  {
    label: "Petunjuk Prestasi Utama",
    href: "https://www.esyariah3.gov.my/apps/esyariah3/kpi/share/login/",
  },
  { label: "ETMS", href: "https://www.esyariah3.gov.my/apps/esyariah3/etms/share/login/" },
] as const;

export const portalMeta = {
  version: "3.11.0",
  helpdesk: "03-5880 8688",
  supportedBrowsers: "FF 30.0+ dan Chrome 8.0+",
  resolution: "1280 × 800",
};
