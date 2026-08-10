export type CourtEntry = {
  bahagian: string;
  hierarki: string;
  tel: string;
  fax: string;
  address: string[];
};

export type StateCourtDirectory = {
  code: string;
  courts: CourtEntry[];
};

export const courtDirectoryByState: Record<string, StateCourtDirectory> = {
  "Johor": {
    "code": "jhr",
    "courts": [
      {
        "bahagian": "Johor Bahru",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rayuan Syariah Johor Bahru,",
          "Bangunan Jabatan Kehakiman Syariah Negeri Johor,",
          "Lot 259, Jalan Abu Bakar,",
          "80100, Johor Bahru, Johor"
        ]
      },
      {
        "bahagian": "Johor Bahru",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Johor Bahru,",
          "Bangunan Jabatan Kehakiman Syariah Negeri Johor,",
          "Lot 259, Jalan Abu Bakar,",
          "80100, Johor Bahru, Johor"
        ]
      },
      {
        "bahagian": "Johor Bahru",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Johor Bahru,",
          "Bangunan Jabatan Kehakiman Syariah Negeri Johor,",
          "Lot 259, Jalan Abu Bakar,",
          "80100, Johor Bahru, Johor"
        ]
      },
      {
        "bahagian": "Muar",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Muar,",
          "Jalan Petrie,",
          "84000 Muar, Johor."
        ]
      },
      {
        "bahagian": "Kluang",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Kluang,",
          "Jalan Pejabat Kerajaan,",
          "86000 Kluang, Johor."
        ]
      },
      {
        "bahagian": "Muar",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Muar,",
          "Jalan Petrie,",
          "84000 Muar, Johor."
        ]
      },
      {
        "bahagian": "Batu Pahat",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Batu Pahat,",
          "Jalan Bakau Condong,",
          "83000 Batu Pahat, Johor."
        ]
      },
      {
        "bahagian": "Kluang",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Kluang,",
          "Jalan Pejabat Kerajaan,",
          "86000 Kluang, Johor."
        ]
      },
      {
        "bahagian": "Segamat",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Segamat,",
          "Jalan Buloh Kasap,",
          "85000 Segamat, Johor."
        ]
      },
      {
        "bahagian": "Pontian",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Pontian,",
          "Kompleks Pejabat Kadi dan Mahkamah Syariah,",
          "Lot 6334, Jln Parit Mesjid,",
          "82000 Pontian, Johor."
        ]
      },
      {
        "bahagian": "Kota Tinggi",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Kota Tinggi,",
          "No.14 A, Jalan Tun Habab,",
          "81900 Kota Tinggi, Johor"
        ]
      },
      {
        "bahagian": "Mersing",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Mersing,",
          "Jalan Nong Yahaya,",
          "86800 Mersing, Johor."
        ]
      },
      {
        "bahagian": "Tangkak",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Tangkak,",
          "Kampung Serom 3, Sungai Mati,",
          "84410 Tangkak, Johor"
        ]
      },
      {
        "bahagian": "Batu Pahat",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Batu Pahat",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Johor Bahru",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kota Tinggi",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Tangkak",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Mersing",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Pontian",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Segamat",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kulai",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Johor Bahru",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kluang",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Muar",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      }
    ]
  },
  "Kedah": {
    "code": "kdh",
    "courts": [
      {
        "bahagian": "Alor Setar",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Aras Tiga, Bangunan Mahkamah Syariah,",
          "Pusat Pentadbiran Kerajaan Persekutuan, Bandar Mu'adzam Shah"
        ]
      },
      {
        "bahagian": "Alor Setar",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Aras Dua, Bangunan Mahkamah Syariah,",
          "Pusat Pentadbiran Kerajaan Persekutuan, Bandar Mu'adzam Shah"
        ]
      },
      {
        "bahagian": "Alor Setar",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Aras Satu, Bangunan Mahkamah Syariah,",
          "Pusat Pentadbiran Kerajaan Persekutuan, Bandar Mu'adzam Shah"
        ]
      },
      {
        "bahagian": "Kuala Muda",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah,",
          "Sungai Petani"
        ]
      },
      {
        "bahagian": "Kubang Pasu",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah,",
          "Jitra"
        ]
      },
      {
        "bahagian": "Kulim",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah,",
          "Kulim"
        ]
      },
      {
        "bahagian": "Langkawi",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah,",
          "Kuah"
        ]
      },
      {
        "bahagian": "Baling",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah Daerah Baling,",
          "Baling"
        ]
      },
      {
        "bahagian": "Pendang",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah,",
          "Pendang"
        ]
      },
      {
        "bahagian": "Yan",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah,",
          "Yan"
        ]
      },
      {
        "bahagian": "Sik",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah,",
          "Sik"
        ]
      },
      {
        "bahagian": "Padang Terap",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah Daerah Padang Terap,",
          "Kuala Nerang"
        ]
      },
      {
        "bahagian": "Bandar Baharu",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Pejabat Agama Dan Mahkamah Rendah Syariah,",
          "Serdang"
        ]
      },
      {
        "bahagian": "Pokok Sena",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Aras Satu, Bangunan Mahkamah Syariah,",
          "Pusat Pentadbiran Kerajaan Persekutuan,",
          "Bandar Mu'adzam Shah"
        ]
      },
      {
        "bahagian": "Pendang",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Pendang",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Langkawi",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Langkawi",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Padang Terap",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kulim",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kulim",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Alor Setar",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Bandar Baharu",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Muda",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Muda",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Muda",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Baling",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Baling",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Pokok Sena",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kubang Pasu",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kubang Pasu",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kota Setar",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kota Setar",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kota Setar",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Langkawi",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Alor Setar",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      }
    ]
  },
  "Kelantan": {
    "code": "kel",
    "courts": [
      {
        "bahagian": "Kota Bharu",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Mahkamah Syariah,",
          "Bandar Baru Tunjung,",
          "15510 Kota Bharu,Kelantan"
        ]
      },
      {
        "bahagian": "Kota Bharu",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Mahkamah Syariah,",
          "Bandar Baru Tunjung,",
          "15510 Kota Bharu,Kelantan"
        ]
      },
      {
        "bahagian": "Kota Bharu",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Kompleks Mahkamah Syariah,",
          "Bandar Baru Tunjung,",
          "15510 Kota Bharu,Kelantan"
        ]
      },
      {
        "bahagian": "Tumpat",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Tumpat,",
          "16200 Tumpat, Kelantan"
        ]
      },
      {
        "bahagian": "Pasir Mas",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Pasir Mas,",
          "Kompleks Islam, Jalan Masjid Lama,",
          "17000 Pasir Mas, Kelantan"
        ]
      },
      {
        "bahagian": "Tanah Merah",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Tanah Merah,",
          "17500 Tanah Merah, Kelantan"
        ]
      },
      {
        "bahagian": "Machang",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Machang,",
          "Jalan Kolam Abu,",
          "18500 Machang,Kelantan"
        ]
      },
      {
        "bahagian": "Kuala Krai",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Kuala Krai,",
          "Lot 499, Jalan Pintas,",
          "18000 Kuala Krai, Kelantan"
        ]
      },
      {
        "bahagian": "Gua Musang",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Gua Musang,",
          "18300 Gua Musang, Kelantan"
        ]
      },
      {
        "bahagian": "Pasir Puteh",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Pasir Puteh,",
          "16800 Pasir Puteh, Kelantan"
        ]
      },
      {
        "bahagian": "Bachok",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Bachok,",
          "16300 Bachok, Kelantan"
        ]
      },
      {
        "bahagian": "Jeli",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Jeli,",
          "17600 Jeli, Kelantan"
        ]
      },
      {
        "bahagian": "Tanah Merah",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Tanah Merah",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Jeli",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Jeli",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Tumpat",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Tumpat",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Bachok",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Bachok",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Pasir Mas",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Pasir Mas",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Krai",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Krai",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Pasir Puteh",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Pasir Puteh",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Gua Musang",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Gua Musang",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Machang",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Machang",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kota Bharu",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kota Bharu",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      }
    ]
  },
  "Melaka": {
    "code": "mlk",
    "courts": [
      {
        "bahagian": "Melaka Tengah",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Daerah Melaka Tengah,",
          "Kompleks Mahkamah Syariah Negeri Melaka,",
          "Jalan Ayer Keroh Lama, Hang Tuah Jaya,",
          "75450 Ayer Keroh, Melaka."
        ]
      },
      {
        "bahagian": "Melaka Tengah",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Daerah Melaka Tengah,",
          "Kompleks Mahkamah Syariah Negeri Melaka,",
          "Jalan Ayer Keroh Lama, Hang Tuah Jaya,",
          "75450 Ayer Keroh, Melaka."
        ]
      },
      {
        "bahagian": "Alor Gajah",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Alor Gajah ,",
          "Kompleks Pejabat Agama dan Mahkamah Syariah Daerah Alor Gajah,",
          "Jalan Taman Seri Bayu, 78000 Alor Gajah, Melaka."
        ]
      },
      {
        "bahagian": "Jasin",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Jasin,",
          "Kompleks Pejabat Agama dan Mahkamah Syariah Daerah Jasin,",
          "77000 Jasin, Melaka."
        ]
      },
      {
        "bahagian": "Jasin",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Sungai Rambai,",
          "Lebuh AMJ Sungai Rambai,",
          "77400,Melaka."
        ]
      },
      {
        "bahagian": "Alor Gajah",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Jasin",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Melaka Tengah",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Melaka Tengah",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Melaka Tengah",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Alor Gajah",
        "hierarki": "Mahkamah Utama",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Masjid Tanah ,",
          "Masjid Tanah, Melaka."
        ]
      }
    ]
  },
  "Negeri Sembilan": {
    "code": "nes",
    "courts": [
      {
        "bahagian": "SEREMBAN",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "06-7812444",
        "fax": "06-7812424",
        "address": [
          "Kompleks Kehakiman Syariah Negeri Sembilan,",
          "1054A, Jalan Sendayan,",
          "71950 Bandar Sri Sendayan,",
          "Negeri Sembilan Darul Khusus"
        ]
      },
      {
        "bahagian": "SEREMBAN",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "06-7812444",
        "fax": "06-7812424",
        "address": [
          "Kompleks Kehakiman Syariah Negeri Sembilan,",
          "1054A, Jalan Sendayan,",
          "71950 Bandar Sri Sendayan,",
          "Negeri Sembilan Darul Khusus"
        ]
      },
      {
        "bahagian": "SEREMBAN",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "06-7812444",
        "fax": "06-7812424",
        "address": [
          "Kompleks Kehakiman Syariah Negeri Sembilan,",
          "1054A, Jalan Sendayan,",
          "71950 Bandar Sri Sendayan,",
          "Negeri Sembilan Darul Khusus"
        ]
      },
      {
        "bahagian": "PORT DICKSON",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "06-6477433",
        "fax": "06-6470344",
        "address": [
          "Mahkamah Rendah Syariah Daerah Port Dickson,",
          "71000 Port Dickson, Negeri Sembilan"
        ]
      },
      {
        "bahagian": "REMBAU",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "06-6851622",
        "fax": "06-6854235",
        "address": [
          "Mahkamah Rendah Syariah Daerah Rembau,",
          "71300 Rembau, Negeri Sembilan"
        ]
      },
      {
        "bahagian": "KUALA PILAH",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "06-4816482",
        "fax": "06-4818845",
        "address": [
          "Mahkamah Rendah Syariah Daerah Kuala Pilah,",
          "72000 Kuala Pilah, Negeri Sembilan"
        ]
      },
      {
        "bahagian": "JEMPOL",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "06-4582366",
        "fax": "06-4584725",
        "address": [
          "Mahkamah Rendah Syariah Daerah Jempol,",
          "72109 Jempol, Negeri Sembilan"
        ]
      },
      {
        "bahagian": "JELEBU",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "06-6137681",
        "fax": "06-6137567",
        "address": [
          "Mahkamah Rendah Syariah Daerah Jelebu,",
          "71600 Kuala Klawang, Negeri Sembilan"
        ]
      },
      {
        "bahagian": "TAMPIN",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "06-4418061",
        "fax": "06-4431287",
        "address": [
          "Mahkamah Rendah Syariah Daerah Tampin,",
          "73000 Tampin, Negeri Sembilan"
        ]
      },
      {
        "bahagian": "JELEBU",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "JEMPOL",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "KUALA PILAH",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "PORT DICKSON",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "REMBAU",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "SEREMBAN",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "TAMPIN",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "SEREMBAN",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "JEMPOL",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      }
    ]
  },
  "Pahang": {
    "code": "phg",
    "courts": [
      {
        "bahagian": "Kuantan",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rayuan Syariah Negeri Pahang,",
          "Kompleks Syariah Al-Sultan Abdullah,",
          "Bandar Indera Mahkota,",
          "25200, Kuantan , Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Kuantan",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "09-5318641",
        "fax": "09-5318727",
        "address": [
          "Mahkamah Tinggi Syariah Kuantan,",
          "Kompleks Syariah Al-Sultan Abdullah,",
          "Bandar Indera Mahkota,",
          "25200, Kuantan, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Kuantan",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "09-5318671",
        "fax": "09-5318717",
        "address": [
          "Mahkamah Rendah Syariah Kuantan,",
          "Kompleks Syariah Al-Sultan Abdullah,",
          "Bandar Indera Mahkota,",
          "25200, Kuantan, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Bentong",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "09-2227510",
        "fax": "09-2229731",
        "address": [
          "Mahkamah Tinggi Syariah Bentong,",
          "28700, Bentong, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Bentong",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "09-2229370",
        "fax": "09-2229371",
        "address": [
          "Mahkamah Rendah Syariah Bentong ,",
          "28700, Bentong, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Temerloh",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Temerloh,",
          "Lot 10002, Jalan Sri Keramat,",
          "26500, Maran, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Temerloh",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Temerloh,",
          "Jalan Tok Muda Awang Ngah,",
          "28000, Temerloh Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Maran",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Maran,",
          "Lot 10002, Jalan Sri Keramat,",
          "26500, Maran, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Chenor",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Chenor,",
          "28100 Chenor, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Cameron Highlands",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-4914049",
        "fax": "05-4914048",
        "address": [
          "Mahkamah Rendah Syariah Cameron Highlands,",
          "39000, Tanah Rata, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Pekan",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Pekan ,",
          "26600, Pekan, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Rompin",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Rompin,",
          "Jalan Pantai Hiburan,",
          "26800, Rompin, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Jerantut",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "092666307",
        "fax": "092663897",
        "address": [
          "Mahkamah Rendah Syariah Jerantut,",
          "27000, Jerantut, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Kuala Lipis",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "09-3124563",
        "fax": "09-3123513",
        "address": [
          "Mahkamah Rendah Syariah Lipis,",
          "27200, Kuala Lipis, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Raub",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Raub,",
          "Jalan Bukit Koman,",
          "27600 Raub, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Muadzam Shah",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Muadzam Shah,",
          "26700, Muadzam Shah , Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Bera",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "09-2506413",
        "fax": "09-2505708",
        "address": [
          "Mahkamah Rendah Syariah Bera,",
          "Jalan Masjid Darul Fiqri, Taman Mas Kerayong,",
          "28200 Bera, Pahang Darul Makmur"
        ]
      },
      {
        "bahagian": "Bentong",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Bera",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Cameron Highlands",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Chenor",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Jerantut",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Lipis",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Maran",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Maran",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Muadzam Shah",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Pekan",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Raub",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Rompin",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Temerloh",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Temerloh",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuantan",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kuantan",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Pekan",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Bentong",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Bera",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Cameron Highlands",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Chenor",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Jerantut",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kuala Lipis",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Maran",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Muadzam Shah",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Raub",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Rompin",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Temerloh",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      }
    ]
  },
  "Pulau Pinang": {
    "code": "png",
    "courts": [
      {
        "bahagian": "Daerah Timur Laut",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rayuan Syariah Negeri Pulau Pinang,",
          "Kompleks Kehakiman Syariah Negeri Pulau Pinang,",
          "No 3 Jalan Batu Gantung,",
          "10450 Georgetown, Pulau Pinang"
        ]
      },
      {
        "bahagian": "Daerah Timur Laut",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Pulau Pinang,",
          "Kompleks Kehakiman Syariah Negeri Pulau Pinang,",
          "No 3 Jalan Batu Gantung,",
          "10450 Georgetown, Pulau Pinang"
        ]
      },
      {
        "bahagian": "Daerah Timur Laut",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Timur Laut,",
          "No 3 Jalan Batu Gantung,",
          "10450 Georgetown, Pulau Pinang"
        ]
      },
      {
        "bahagian": "Seberang Perai Utara",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Seberang Perai Utara,",
          "Jalan Bertam 1,",
          "13200 Kepala Batas, Pulau Pinang"
        ]
      },
      {
        "bahagian": "Seberang Perai Tengah",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Seberang Perai Tengah,",
          "Lot 2198 Mukim 10, Jalan Betek, Sungai Rambai,",
          "14000 Bukit Mertajam, Pulau Pinang."
        ]
      },
      {
        "bahagian": "Barat Daya",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Barat Daya,",
          "Jalan Balik Pulau,",
          "11000 Balik Pulau, Pulau Pinang"
        ]
      },
      {
        "bahagian": "Seberang Perai Selatan",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Seberang Perai Selatan,",
          "Sungai Jawi,",
          "14200 Jawi, Pulau Pinang"
        ]
      },
      {
        "bahagian": "Barat Daya",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Seberang Perai Selatan",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Seberang Perai Tengah",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Seberang Perai Utara",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Butterworth",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Daerah Timur Laut",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Daerah Timur Laut",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Bandaraya",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Pulau Pinang,",
          "Kompleks Kehakiman Syariah Negeri Pulau Pinang,",
          "No 3 Jalan Batu Gantung,",
          "10450 Georgetown, Pulau Pinang"
        ]
      }
    ]
  },
  "Perak": {
    "code": "prk",
    "courts": [
      {
        "bahagian": "Ipoh",
        "hierarki": "Mahkamah Utama",
        "tel": "05-5018400",
        "fax": "05-5018523",
        "address": [
          "Aras 5, Jalan Tan Sri Haji Harussani, 30100 Ipoh, Perak"
        ]
      },
      {
        "bahagian": "Ipoh",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "05-5018400",
        "fax": "05-5018523",
        "address": [
          "Aras 5, Jalan Tan Sri Haji Harussani, 30100 Ipoh, Perak"
        ]
      },
      {
        "bahagian": "Ipoh",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "05-5018400",
        "fax": "05-5018523",
        "address": [
          "Aras G, Pejabat Pendaftaran Mahkamah Syariah Perak, Jalan Tan Sri Haji Harussani, 30100 Ipoh, Perak"
        ]
      },
      {
        "bahagian": "Ipoh",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-5018400",
        "fax": "05-5018521",
        "address": [
          "Aras G, Pejabat Pendaftaran Mahkamah Syariah Perak, Jalan Tan Sri Haji Harussani, 30100 Ipoh, Perak"
        ]
      },
      {
        "bahagian": "Kuala Kangsar",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-7771395",
        "fax": "05-7776308",
        "address": [
          "Jalan Dato' Sagor, 33000 Kuala Kangsar, Perak"
        ]
      },
      {
        "bahagian": "Gerik",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-7914876",
        "fax": "05-7921109",
        "address": [
          "Kompleks Mahkamah Syariah Dan Pentadbiran Agama Islam, Batu 1 3/4, Jalan Intan, 33300 Gerik, Perak"
        ]
      },
      {
        "bahagian": "Parit Buntar",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-7171190",
        "fax": "05-7163623",
        "address": [
          "Jalan Sempadan, 34200 Parit Buntar, Perak"
        ]
      },
      {
        "bahagian": "Taiping",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-8066915",
        "fax": "05-8089431",
        "address": [
          "Jalan Muzium, 34000 Taiping, Perak"
        ]
      },
      {
        "bahagian": "Teluk Intan",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-6218878",
        "fax": "05-6229348",
        "address": [
          "Kompleks Pentadbiran Agama Islam Hilir Perak, Jalan Raja Muda Musa, 36000 Teluk Intan, Perak"
        ]
      },
      {
        "bahagian": "Seri Iskandar",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-3716800",
        "fax": "05-3716700",
        "address": [
          "Bandar Baru Seri Iskandar, 32610 Seri Iskandar, Perak"
        ]
      },
      {
        "bahagian": "Tapah",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-4032210",
        "fax": "05-4032213",
        "address": [
          "Jalan Temoh, 35000 Tapah, Perak"
        ]
      },
      {
        "bahagian": "Manjung",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "05-6884926",
        "fax": "05-6889271",
        "address": [
          "Jalan Lumut, 32040 Seri Manjung, Perak"
        ]
      },
      {
        "bahagian": "Muallim",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Ipoh",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kuala Kangsar",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Parit Buntar",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Seri Iskandar",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Manjung",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Taiping",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Tapah",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Teluk Intan",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Gerik",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Tapah",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Seri Iskandar",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Parit Buntar",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Gerik",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Taiping",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kuala Kangsar",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Manjung",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Teluk Intan",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      }
    ]
  },
  "Perlis": {
    "code": "pls",
    "courts": [
      {
        "bahagian": "Kangar",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kangar",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Jabatan Kehakiman Syariah Negeri Perlis, Darul Qada' Tuanku Syed Sirajuddin, Persiaran Jubli Emas, Jalan Pegawai, 01000 Kangar Perlis."
        ]
      },
      {
        "bahagian": "Kangar",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kangar",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kangar",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      }
    ]
  },
  "Selangor": {
    "code": "sgr",
    "courts": [
      {
        "bahagian": "Shah Alam",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "JABATAN KEHAKIMAN SYARIAH SELANGOR,",
          "Bangunan Mahkamah Syariah Sultan Idris Shah,",
          "Persiaran Masjid, Seksyen 5,",
          "40000 Shah Alam, Selangor Darul Ehsan"
        ]
      },
      {
        "bahagian": "Shah Alam",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "JABATAN KEHAKIMAN SYARIAH SELANGOR,",
          "Bangunan Mahkamah Syariah Sultan Idris Shah,",
          "Persiaran Masjid, Seksyen 5,",
          "40000 Shah Alam, Selangor Darul Ehsan"
        ]
      },
      {
        "bahagian": "Shah Alam",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Shah Alam,",
          "Bangunan Mahkamah Syariah Sultan Idris Shah,",
          "Aras 3, Persiaran Masjid, Seksyen 5,",
          "40000 Shah Alam, Selangor"
        ]
      },
      {
        "bahagian": "Petaling Jaya",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Petaling,",
          "Jalan Bintang U5/33, Seksyen U5,",
          "40150 Shah Alam, Selangor"
        ]
      },
      {
        "bahagian": "Klang",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Klang,",
          "Jalan Haji Sirat, Taman Seri Pekan,",
          "42100 Klang, Selangor"
        ]
      },
      {
        "bahagian": "Hulu Langat",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Hulu Langat,",
          "Persiaran Kemajuan, Seksyen 9,",
          "43650 Bandar Baru Bangi, Selangor"
        ]
      },
      {
        "bahagian": "Gombak",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "JALAN PERSIARAN PEGAWAI,",
          "DAERAH GOMBAK,",
          "68100 SELAYANG,",
          "SELANGOR DARUL EHSAN."
        ]
      },
      {
        "bahagian": "Gombak Barat",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Gombak Barat,",
          "Batu 17 ¾, 48050 Kuang, Selangor"
        ]
      },
      {
        "bahagian": "Kuala Langat",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Kuala Langat,",
          "Persiaran Sultan Abdul Aziz Shah,",
          "Kota Seri Langat, Sungai Sedu,",
          "42700 Banting, Selangor"
        ]
      },
      {
        "bahagian": "Sepang",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Sepang,",
          "Jalan BBST Bandar Baru Salak Tinggi,",
          "43900 Sepang, Selangor"
        ]
      },
      {
        "bahagian": "Hulu Selangor",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Hulu Selangor,",
          "Jalan Tun Salleh Ismail,",
          "44000 Kuala Kubu Bharu, Selangor"
        ]
      },
      {
        "bahagian": "Kuala Selangor",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Kuala Selangor,",
          "Jalan Semarak Bandar Baru Kuala Selangor,",
          "45000 Kuala Selangor, Selangor"
        ]
      },
      {
        "bahagian": "Sabak Bernam",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Sabak Bernam,",
          "Persiaran Permai 1, Jalan Sungai Limau,",
          "45300 Sungai Besar, Selangor"
        ]
      },
      {
        "bahagian": "Ampang",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Ampang,",
          "Lot A1210-A1215, Level 12, Menara A,",
          "Persiaran MPAJ, Jalan Pandan Utama, Pandan Indah,",
          "55100 Kuala Lumpur"
        ]
      },
      {
        "bahagian": "Gombak",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Gombak",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "JALAN PERSIARAN PEGAWAI,",
          "DAERAH GOMBAK,",
          "68100 SELAYANG,",
          "SELANGOR DARUL EHSAN."
        ]
      },
      {
        "bahagian": "Hulu Langat",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Hulu Langat,",
          "Persiaran Kemajuan, Seksyen 9,",
          "43650 Bandar Baru Bangi, Selangor"
        ]
      },
      {
        "bahagian": "Hulu Langat",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Hulu Selangor",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Hulu Selangor,",
          "Jalan Tun Salleh Ismail,",
          "44000 Kuala Kubu Bharu, Selangor"
        ]
      },
      {
        "bahagian": "Klang",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Klang,",
          "Jalan Haji Sirat, Taman Seri Pekan,",
          "42100 Klang, Selangor"
        ]
      },
      {
        "bahagian": "Klang",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Selangor",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Kuala Selangor,",
          "Jalan Semarak Bandar Baru Kuala Selangor,",
          "45000 Kuala Selangor, Selangor"
        ]
      },
      {
        "bahagian": "Kuala Selangor",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Sabak Bernam",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Sabak Bernam,",
          "Persiaran Permai 1, Jalan Sungai Limau,",
          "45300 Sungai Besar, Selangor"
        ]
      },
      {
        "bahagian": "Kuala Langat",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Kuala Langat,",
          "Persiaran Sultan Abdul Aziz Shah,",
          "Kota Seri Langat, Sungai Sedu,",
          "42700 Banting, Selangor"
        ]
      },
      {
        "bahagian": "Sepang",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Sepang,",
          "Jalan BBST Bandar Baru Salak Tinggi,",
          "43900 Sepang, Selangor"
        ]
      },
      {
        "bahagian": "Shah Alam",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Ampang",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Ampang,",
          "Lot A1210-A1215, Level 12, Menara A,",
          "Persiaran MPAJ, Jalan Pandan Utama, Pandan Indah,",
          "55100 Kuala Lumpur"
        ]
      },
      {
        "bahagian": "Petaling Jaya",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Petaling,",
          "Jalan Bintang U5/33, Seksyen U5,",
          "40150 Shah Alam, Selangor"
        ]
      },
      {
        "bahagian": "Gombak Barat",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Gombak Barat,",
          "Batu 17 ¾, 48050 Kuang, Selangor"
        ]
      },
      {
        "bahagian": "Shah Alam",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Gombak",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "JALAN PERSIARAN PEGAWAI,",
          "DAERAH GOMBAK,",
          "68100 SELAYANG,",
          "SELANGOR DARUL EHSAN."
        ]
      }
    ]
  },
  "Terengganu": {
    "code": "trg",
    "courts": [
      {
        "bahagian": "Kuala Terengganu",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rayuan Syariah Terengganu,",
          "Aras 5, Bangunan Mahkamah Syariah,",
          "Jalan Sultan Mohamad,",
          "21100 Kuala Terengganu."
        ]
      },
      {
        "bahagian": "Kuala Terengganu",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Terengganu,",
          "Aras 4, Bangunan Mahkamah Syariah,",
          "Jalan Sultan Mohamad,",
          "21100 Kuala Terengganu."
        ]
      },
      {
        "bahagian": "Kuala Terengganu",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Kuala Terengganu,",
          "Aras 2 & 3, Bangunan Mahkamah Syariah,",
          "Jalan Sultan Mohamad,",
          "21100 Kuala Terengganu."
        ]
      },
      {
        "bahagian": "Kemaman",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Terengganu Daerah Kemaman,",
          "JKR(K) 549, Jalan Kemunting, Chukai,",
          "24000 Kemaman, Terengganu."
        ]
      },
      {
        "bahagian": "Kemaman",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Kemaman,",
          "JKR(K) 549, Jalan Kemunting, Chukai,",
          "24000 Kemaman, Terengganu."
        ]
      },
      {
        "bahagian": "Besut",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Tinggi Syariah Terengganu Daerah Besut,",
          "Kampung Raja,",
          "22000 Besut, Terengganu."
        ]
      },
      {
        "bahagian": "Besut",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Besut,",
          "Kampung Raja,",
          "22000 Besut, Terengganu."
        ]
      },
      {
        "bahagian": "Dungun",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Dungun,",
          "Jalan Masjid,",
          "23000 Dungun, Terengganu."
        ]
      },
      {
        "bahagian": "Hulu Terengganu",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Hulu Terengganu,",
          "Kuala Berang,",
          "21700 Hulu Terengganu, Terengganu."
        ]
      },
      {
        "bahagian": "Marang",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Marang,",
          "21600 Marang, Terengganu."
        ]
      },
      {
        "bahagian": "Setiu",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Setiu,",
          "Bandar Permaisuri,",
          "22100 Setiu, Terengganu."
        ]
      },
      {
        "bahagian": "Besut",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Dungun",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Dungun",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Hulu Terengganu",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Hulu Terengganu",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kemaman",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kemaman",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Nerus",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Mahkamah Rendah Syariah Daerah Kuala Terengganu,",
          "Aras 2, Bangunan Mahkamah Syariah,",
          "Jalan Sultan Mohamad,",
          "21100 Kuala Terengganu."
        ]
      },
      {
        "bahagian": "Marang",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Marang",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Setiu",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Setiu",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kuala Terengganu",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kuala Terengganu",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "Kuala Nerus",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      }
    ]
  },
  "Sabah": {
    "code": "sbh",
    "courts": [
      {
        "bahagian": "KOTA KINABALU",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Jabatan Kehakiman Syariah Negeri Sabah,",
          "Kompleks Mahkamah Syariah Negeri Sabah,",
          "Jalan Teluk Likas,",
          "88400 Kota Kinabalu, Sabah"
        ]
      },
      {
        "bahagian": "KOTA KINABALU",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Jabatan Kehakiman Syariah Negeri Sabah,",
          "Kompleks Mahkamah Syariah Negeri Sabah,",
          "Jalan Teluk Likas,",
          "88400 Kota Kinabalu, Sabah"
        ]
      },
      {
        "bahagian": "KOTA KINABALU",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Jabatan Kehakiman Syariah Negeri Sabah,",
          "Kompleks Mahkamah Syariah Negeri Sabah,",
          "Jalan Teluk Likas,",
          "88400 Kota Kinabalu, Sabah"
        ]
      },
      {
        "bahagian": "Keningau",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Mahkamah Syariah Keningau,",
          "Peti Surat 184,",
          "89008 Keningau, Sabah"
        ]
      },
      {
        "bahagian": "Keningau",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Mahkamah Syariah Keningau,",
          "Peti Surat 184,",
          "89008 Keningau, Sabah"
        ]
      },
      {
        "bahagian": "Sandakan",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Urusetia Negeri,",
          "Peti Surat 3317,",
          "90737 Sandakan, Sabah"
        ]
      },
      {
        "bahagian": "Sandakan",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Urusetia Negeri,",
          "Peti Surat 3317,",
          "90737 Sandakan, Sabah"
        ]
      },
      {
        "bahagian": "Tawau",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Abaca Healthcare Sdn. Bhd.",
          "TB 4258, Jalan Abaca,",
          "Peti Surat 1882,",
          "91008 Tawau, Sabah"
        ]
      },
      {
        "bahagian": "Tawau",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Abaca Healthcare Sdn. Bhd.",
          "TB 4258, Jalan Abaca,",
          "Peti Surat 1882,",
          "91008 Tawau, Sabah"
        ]
      },
      {
        "bahagian": "Kudat",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Tingkat 2, Bangunan Urusetia Daerah,",
          "Peti Surat 286,",
          "89058 Kudat, Sabah"
        ]
      },
      {
        "bahagian": "Kudat",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Tingkat 2, Bangunan Urusetia Daerah,",
          "Peti Surat 286,",
          "89058 Kudat, Sabah"
        ]
      },
      {
        "bahagian": "Beaufort",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Mahkamah Syariah Beaufort,",
          "Peti Surat 624, Jalan Lintas Pekan,",
          "89808 Beaufort, Sabah"
        ]
      },
      {
        "bahagian": "Kinabatangan",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Mahkamah Syariah Kinabatangan,",
          "WDT No 384,",
          "90208 Kota Kinabatangan, Sabah"
        ]
      },
      {
        "bahagian": "Kota Belud",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Lot 2, Blok A, Kompleks Alappbana,",
          "89157 Kota Belud, Sabah"
        ]
      },
      {
        "bahagian": "Papar",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "12 B - 34 A, Bangunan Yayasan Sabah,",
          "Jalan Pekan,",
          "89600 Papar, Sabah"
        ]
      },
      {
        "bahagian": "Lahad Datu",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Mahkamah Syariah Lahad Datu,",
          "Jalan Singgah Mata, Peti Surat 62477,",
          "91128 Lahad Datu, Sabah"
        ]
      },
      {
        "bahagian": "Semporna",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Bangunan Mahkamah Syariah Semporna,",
          "Jalan Mahkamah,",
          "91307 Semporna, Sabah"
        ]
      },
      {
        "bahagian": "Ranau",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "-",
        "fax": "-",
        "address": [
          "Lot 6 dan Lot 7, Tingkat 1,",
          "Kiaburi Plaza Ranau Township,",
          "89300 Ranau, Sabah"
        ]
      },
      {
        "bahagian": "Beaufort",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Keningau",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kinabatangan",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kota Belud",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "KOTA KINABALU",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Kudat",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Lahad Datu",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Papar",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Ranau",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Sandakan",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Semporna",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "Tawau",
        "hierarki": "Unit Sulh",
        "tel": "-",
        "fax": "-",
        "address": []
      },
      {
        "bahagian": "KOTA KINABALU",
        "hierarki": "Mahkamah Utama",
        "tel": "-",
        "fax": "-",
        "address": [
          "-"
        ]
      },
      {
        "bahagian": "KOTA KINABALU",
        "hierarki": "Bahagian Sokongan Keluarga",
        "tel": "-",
        "fax": "-",
        "address": [
          "Jabatan Kehakiman Syariah Negeri Sabah,",
          "Kompleks Mahkamah Syariah Negeri Sabah,",
          "Jalan Teluk Likas,",
          "88400 Kota Kinabalu, Sabah"
        ]
      }
    ]
  },
  "Wilayah Persekutuan": {
    "code": "wpk",
    "courts": [
      {
        "bahagian": "Kuala Lumpur",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "03-62057000/7200",
        "fax": "03-62057100",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Kuala Lumpur,",
          "Kompleks Mahkamah Syariah Wilayah Persekutuan,",
          "No.71, Jalan Sri Hartamas 1, Taman Sri Hartamas,",
          "50480 Kuala Lumpur."
        ]
      },
      {
        "bahagian": "Putrajaya",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "0388804500",
        "fax": "0388804564",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Putrajaya,",
          "Bangunan Annexe, Istana Kehakiman, Presint 3,",
          "62506 Putrajaya"
        ]
      },
      {
        "bahagian": "Kuala Lumpur",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "03-62057000/7200",
        "fax": "03-62057100",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Kuala Lumpur,",
          "Kompleks Mahkamah Syariah Wilayah Persekutuan,",
          "No.71, Jalan Sri Hartamas 1, Taman Sri Hartamas,",
          "50480 Kuala Lumpur."
        ]
      },
      {
        "bahagian": "Labuan",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "087-410857/087-420857",
        "fax": "087-410855",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Labuan,",
          "Bangunan Mahkamah Syariah Wilayah Persekutuan,",
          "Jalan Tun Mustapha,",
          "87000, Wilayah Persekutuan Labuan"
        ]
      },
      {
        "bahagian": "Putrajaya",
        "hierarki": "Mahkamah Tinggi Syariah",
        "tel": "0388804500",
        "fax": "0388804564",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Putrajaya,",
          "Bangunan Annexe, Istana Kehakiman, Presint 3,",
          "62506 Putrajaya"
        ]
      },
      {
        "bahagian": "Kuala Lumpur",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "03-62057000/7200",
        "fax": "03-62057100",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Kuala Lumpur,",
          "Kompleks Mahkamah Syariah Wilayah Persekutuan,",
          "No.71, Jalan Sri Hartamas 1, Taman Sri Hartamas,",
          "50480 Kuala Lumpur."
        ]
      },
      {
        "bahagian": "Labuan",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "087-410857/087-420857",
        "fax": "087-410855",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Labuan,",
          "Bangunan Mahkamah Syariah Wilayah Persekutuan,",
          "Jalan Tun Mustapha,",
          "87000, Wilayah Persekutuan Labuan"
        ]
      },
      {
        "bahagian": "Putrajaya",
        "hierarki": "Mahkamah Rendah Syariah",
        "tel": "0388804500",
        "fax": "0388804564",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Putrajaya,",
          "Bangunan Annexe, Istana Kehakiman, Presint 3,",
          "62506 Putrajaya"
        ]
      },
      {
        "bahagian": "Putrajaya",
        "hierarki": "Unit Sulh",
        "tel": "0388804500",
        "fax": "0388804564",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Putrajaya,",
          "Bangunan Annexe, Istana Kehakiman, Presint 3,",
          "62506 Putrajaya"
        ]
      },
      {
        "bahagian": "Kuala Lumpur",
        "hierarki": "Unit Sulh",
        "tel": "03-62057000/7200",
        "fax": "03-62057100",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Kuala Lumpur,",
          "Kompleks Mahkamah Syariah Wilayah Persekutuan,",
          "No.71, Jalan Sri Hartamas 1, Taman Sri Hartamas,",
          "50480 Kuala Lumpur."
        ]
      },
      {
        "bahagian": "Labuan",
        "hierarki": "Unit Sulh",
        "tel": "087-410857/087-420857",
        "fax": "087-410855",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Labuan,",
          "Bangunan Mahkamah Syariah Wilayah Persekutuan,",
          "Jalan Tun Mustapha,",
          "87000, Wilayah Persekutuan Labuan"
        ]
      },
      {
        "bahagian": "Kuala Lumpur",
        "hierarki": "eNafkah",
        "tel": "03-62057000/7200",
        "fax": "03-62057100",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Kuala Lumpur,",
          "Kompleks Mahkamah Syariah Wilayah Persekutuan,",
          "No.71, Jalan Sri Hartamas 1, Taman Sri Hartamas,",
          "50480 Kuala Lumpur."
        ]
      },
      {
        "bahagian": "Putrajaya",
        "hierarki": "eNafkah",
        "tel": "0388804500",
        "fax": "0388804564",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Putrajaya,",
          "Bangunan Annexe, Istana Kehakiman, Presint 3,",
          "62506 Putrajaya"
        ]
      },
      {
        "bahagian": "Labuan",
        "hierarki": "Mahkamah Rayuan Syariah",
        "tel": "087-410857",
        "fax": "087-410855",
        "address": [
          "Mahkamah Syariah Wilayah Persekutuan Labuan,",
          "Bangunan Mahkamah Syariah Wilayah Persekutuan,",
          "Jalan Tun Mustapha,",
          "87000, Wilayah Persekutuan Labuan"
        ]
      }
    ]
  }
};
