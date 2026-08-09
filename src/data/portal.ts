export type PortalService = {
  slug: string;
  name: string;
  desc: string;
  icon: string;
};

export const portalServices: PortalService[] = [
  {
    slug: "spps",
    name: "SPPS",
    desc: "Sistem Pendaftaran Peguam Syarie — permohonan dan pembaharuan lesen amalan.",
    icon: "Scale",
  },
  {
    slug: "efiling",
    name: "eFiling",
    desc: "Pemfailan dokumen kes mahkamah syariah secara dalam talian.",
    icon: "UploadCloud",
  },
  {
    slug: "semakan-kes",
    name: "Semakan Kes",
    desc: "Semak status dan maklumat kes mengikut nombor pendaftaran kes.",
    icon: "Search",
  },
  {
    slug: "senarai-temujanji",
    name: "Senarai Temujanji",
    desc: "Tempahan dan semakan temujanji urusan di kaunter mahkamah.",
    icon: "CalendarClock",
  },
  {
    slug: "ereview",
    name: "eReview",
    desc: "Permohonan semakan dokumen dan penyata secara elektronik.",
    icon: "FileSearch",
  },
  {
    slug: "semakan-perintah",
    name: "Semakan Perintah",
    desc: "Semakan perintah dan penghakiman mahkamah yang telah dikeluarkan.",
    icon: "Stamp",
  },
  {
    slug: "hakam",
    name: "Hakam",
    desc: "Perkhidmatan pelantikan hakam bagi kes perceraian secara tahkim.",
    icon: "Handshake",
  },
  {
    slug: "enasihat",
    name: "eNasihat",
    desc: "Permohonan sesi nasihat dan runding cara keluarga dalam talian.",
    icon: "MessagesSquare",
  },
  {
    slug: "jurnal-hukum",
    name: "Jurnal Hukum",
    desc: "Capaian penerbitan jurnal hukum dan keputusan kes terpilih.",
    icon: "BookOpen",
  },
];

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
      "06550 Alor Setar, Kedah Darul Aman",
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

export const portalAnnouncements = [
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
];

export const infoDocuments = [
  { title: "Piagam Pelanggan JKSM", type: "PDF", size: "482 KB" },
  { title: "Kadar Fi dan Caj Mahkamah Syariah", type: "PDF", size: "310 KB" },
  { title: "Panduan Pengguna eFiling", type: "PDF", size: "1.2 MB" },
  { title: "Borang Permohonan Peguam Syarie", type: "DOCX", size: "96 KB" },
  { title: "Statistik Kes Tahunan 2025", type: "XLSX", size: "740 KB" },
  { title: "Soalan Lazim (FAQ) Portal e-Syariah", type: "PDF", size: "220 KB" },
];
