export type Question = { question: string; options: string[]; answer: number; explanation: string };
export type LevelData = { level: number; title: string; difficulty: string; questions: Question[] };
export const levels: LevelData[] = [
  {
    "level": 1,
    "title": "Kenalan dengan Alam",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Apa yang dibutuhkan tumbuhan untuk fotosintesis?",
        "options": [
          "Air, cahaya matahari, dan karbon dioksida",
          "Pasir dan minyak",
          "Garam dan gula",
          "Asap dan debu"
        ],
        "answer": 0,
        "explanation": "Fotosintesis memerlukan air, cahaya, dan karbon dioksida."
      },
      {
        "question": "Hewan yang bernapas dengan insang adalah…",
        "options": [
          "Kucing",
          "Ikan",
          "Ayam",
          "Kupu-kupu"
        ],
        "answer": 1,
        "explanation": "Ikan mengambil oksigen terlarut melalui insang."
      },
      {
        "question": "Planet tempat manusia tinggal adalah…",
        "options": [
          "Mars",
          "Venus",
          "Bumi",
          "Jupiter"
        ],
        "answer": 2,
        "explanation": "Bumi adalah planet ketiga dari Matahari."
      },
      {
        "question": "Bagian tumbuhan yang menyerap air dari tanah adalah…",
        "options": [
          "Bunga",
          "Daun",
          "Buah",
          "Akar"
        ],
        "answer": 3,
        "explanation": "Akar menyerap air dan mineral dari tanah."
      },
      {
        "question": "Sumber energi utama bagi Bumi adalah…",
        "options": [
          "Matahari",
          "Bulan",
          "Angin malam",
          "Batu"
        ],
        "answer": 0,
        "explanation": "Matahari menyediakan cahaya dan panas bagi Bumi."
      }
    ]
  },
  {
    "level": 2,
    "title": "Angka Ceria",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Berapakah 8 + 7?",
        "options": [
          "13",
          "14",
          "15",
          "16"
        ],
        "answer": 2,
        "explanation": "8 ditambah 7 sama dengan 15."
      },
      {
        "question": "Hasil dari 6 × 4 adalah…",
        "options": [
          "20",
          "24",
          "26",
          "28"
        ],
        "answer": 1,
        "explanation": "Enam kelompok berisi empat berjumlah 24."
      },
      {
        "question": "Bilangan setelah 49 adalah…",
        "options": [
          "48",
          "50",
          "51",
          "59"
        ],
        "answer": 1,
        "explanation": "Setelah 49 adalah 50."
      },
      {
        "question": "Setengah dari 36 adalah…",
        "options": [
          "16",
          "18",
          "20",
          "22"
        ],
        "answer": 1,
        "explanation": "36 dibagi 2 sama dengan 18."
      },
      {
        "question": "Berapakah 100 − 35?",
        "options": [
          "55",
          "60",
          "65",
          "75"
        ],
        "answer": 2,
        "explanation": "100 dikurangi 35 sama dengan 65."
      }
    ]
  },
  {
    "level": 3,
    "title": "Bahasa Sahabat",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Sinonim kata 'gembira' adalah…",
        "options": [
          "Sedih",
          "Marah",
          "Senang",
          "Takut"
        ],
        "answer": 2,
        "explanation": "Gembira memiliki makna sama dengan senang."
      },
      {
        "question": "Lawan kata 'tinggi' adalah…",
        "options": [
          "Rendah",
          "Panjang",
          "Besar",
          "Luas"
        ],
        "answer": 0,
        "explanation": "Antonim tinggi adalah rendah."
      },
      {
        "question": "Kalimat yang diakhiri tanda tanya disebut…",
        "options": [
          "Seruan",
          "Tanya",
          "Berita",
          "Perintah"
        ],
        "answer": 1,
        "explanation": "Kalimat tanya diakhiri tanda tanya."
      },
      {
        "question": "Kata baku dari 'apotik' adalah…",
        "options": [
          "Apotik",
          "Apotick",
          "Apotek",
          "Apoteg"
        ],
        "answer": 2,
        "explanation": "Bentuk baku menurut KBBI adalah apotek."
      },
      {
        "question": "Kata benda pada kalimat 'Budi membaca buku' adalah…",
        "options": [
          "Membaca",
          "Budi dan buku",
          "Dengan",
          "Cepat"
        ],
        "answer": 1,
        "explanation": "Budi (nama orang) dan buku merupakan kata benda."
      }
    ]
  },
  {
    "level": 4,
    "title": "Tubuh Sehat",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Organ yang memompa darah adalah…",
        "options": [
          "Paru-paru",
          "Jantung",
          "Lambung",
          "Ginjal"
        ],
        "answer": 1,
        "explanation": "Jantung memompa darah ke seluruh tubuh."
      },
      {
        "question": "Kita melihat menggunakan…",
        "options": [
          "Telinga",
          "Hidung",
          "Mata",
          "Kulit"
        ],
        "answer": 2,
        "explanation": "Mata merupakan indra penglihatan."
      },
      {
        "question": "Vitamin yang banyak dibentuk tubuh dengan bantuan sinar matahari adalah…",
        "options": [
          "Vitamin A",
          "Vitamin B12",
          "Vitamin C",
          "Vitamin D"
        ],
        "answer": 3,
        "explanation": "Sinar UVB membantu kulit membentuk vitamin D."
      },
      {
        "question": "Mencuci tangan sebaiknya menggunakan…",
        "options": [
          "Air dan sabun",
          "Minyak",
          "Pasir",
          "Parfum"
        ],
        "answer": 0,
        "explanation": "Sabun dan air membantu mengangkat kotoran serta kuman."
      },
      {
        "question": "Gigi digunakan terutama untuk…",
        "options": [
          "Mendengar",
          "Mengunyah",
          "Bernapas",
          "Melihat"
        ],
        "answer": 1,
        "explanation": "Gigi memotong dan menghaluskan makanan."
      }
    ]
  },
  {
    "level": 5,
    "title": "Bumi dan Cuaca",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Air yang berubah menjadi uap disebut…",
        "options": [
          "Membeku",
          "Menguap",
          "Mengembun",
          "Mencair"
        ],
        "answer": 1,
        "explanation": "Penguapan mengubah air cair menjadi gas."
      },
      {
        "question": "Alat untuk mengukur suhu adalah…",
        "options": [
          "Barometer",
          "Kompas",
          "Termometer",
          "Penggaris"
        ],
        "answer": 2,
        "explanation": "Termometer digunakan untuk mengukur suhu."
      },
      {
        "question": "Arah mata angin tempat Matahari terbit adalah…",
        "options": [
          "Barat",
          "Utara",
          "Selatan",
          "Timur"
        ],
        "answer": 3,
        "explanation": "Matahari tampak terbit dari arah timur."
      },
      {
        "question": "Hujan termasuk bagian dari siklus…",
        "options": [
          "Batuan",
          "Air",
          "Besi",
          "Api"
        ],
        "answer": 1,
        "explanation": "Hujan mengembalikan air dari atmosfer ke permukaan."
      },
      {
        "question": "Benda langit yang mengelilingi Bumi adalah…",
        "options": [
          "Bulan",
          "Matahari",
          "Mars",
          "Saturnus"
        ],
        "answer": 0,
        "explanation": "Bulan merupakan satelit alami Bumi."
      }
    ]
  },
  {
    "level": 6,
    "title": "Eksplorasi Sains 6",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Berapakah hasil 18 × 9?",
        "options": [
          "162",
          "166",
          "160",
          "169"
        ],
        "answer": 0,
        "explanation": "18 dikali 9 sama dengan 162."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 156 dibagi 6, berapakah hasilnya?",
        "options": [
          "26",
          "28",
          "25",
          "31"
        ],
        "answer": 0,
        "explanation": "156 ÷ 6 = 26."
      },
      {
        "question": "Hitung hasil 142 + 55.",
        "options": [
          "197",
          "199",
          "194",
          "202"
        ],
        "answer": 0,
        "explanation": "142 + 55 = 197. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 7,
    "title": "Matematika Petualang 7",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 162 dibagi 6, berapakah hasilnya?",
        "options": [
          "27",
          "29",
          "26",
          "32"
        ],
        "answer": 0,
        "explanation": "162 ÷ 6 = 27."
      },
      {
        "question": "Hitung hasil 152 + 56.",
        "options": [
          "208",
          "210",
          "205",
          "213"
        ],
        "answer": 0,
        "explanation": "152 + 56 = 208. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 13 × 5?",
        "options": [
          "65",
          "69",
          "63",
          "72"
        ],
        "answer": 0,
        "explanation": "13 dikali 5 sama dengan 65."
      }
    ]
  },
  {
    "level": 8,
    "title": "Wawasan Nusantara 8",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 174 dibagi 6, berapakah hasilnya?",
        "options": [
          "29",
          "31",
          "28",
          "34"
        ],
        "answer": 0,
        "explanation": "174 ÷ 6 = 29."
      },
      {
        "question": "Hitung hasil 162 + 58.",
        "options": [
          "220",
          "222",
          "217",
          "225"
        ],
        "answer": 0,
        "explanation": "162 + 58 = 220. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 16 × 5?",
        "options": [
          "80",
          "84",
          "78",
          "87"
        ],
        "answer": 0,
        "explanation": "16 dikali 5 sama dengan 80."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 9,
    "title": "Literasi Cerdas 9",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Jika 180 dibagi 6, berapakah hasilnya?",
        "options": [
          "30",
          "32",
          "29",
          "35"
        ],
        "answer": 0,
        "explanation": "180 ÷ 6 = 30."
      },
      {
        "question": "Hitung hasil 172 + 60.",
        "options": [
          "232",
          "234",
          "229",
          "237"
        ],
        "answer": 0,
        "explanation": "172 + 60 = 232. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 19 × 5?",
        "options": [
          "95",
          "99",
          "93",
          "102"
        ],
        "answer": 0,
        "explanation": "19 dikali 5 sama dengan 95."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      }
    ]
  },
  {
    "level": 10,
    "title": "Logika dan Teknologi 10",
    "difficulty": "Easy",
    "questions": [
      {
        "question": "Hitung hasil 182 + 61.",
        "options": [
          "243",
          "245",
          "240",
          "248"
        ],
        "answer": 0,
        "explanation": "182 + 61 = 243. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 9 × 5?",
        "options": [
          "45",
          "49",
          "43",
          "52"
        ],
        "answer": 0,
        "explanation": "9 dikali 5 sama dengan 45."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 234 dibagi 6, berapakah hasilnya?",
        "options": [
          "39",
          "41",
          "38",
          "44"
        ],
        "answer": 0,
        "explanation": "234 ÷ 6 = 39."
      }
    ]
  },
  {
    "level": 11,
    "title": "Eksplorasi Sains 11",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Berapakah hasil 12 × 5?",
        "options": [
          "60",
          "64",
          "58",
          "67"
        ],
        "answer": 0,
        "explanation": "12 dikali 5 sama dengan 60."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 240 dibagi 6, berapakah hasilnya?",
        "options": [
          "40",
          "42",
          "39",
          "45"
        ],
        "answer": 0,
        "explanation": "240 ÷ 6 = 40."
      },
      {
        "question": "Hitung hasil 227 + 83.",
        "options": [
          "310",
          "312",
          "307",
          "315"
        ],
        "answer": 0,
        "explanation": "227 + 83 = 310. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 12,
    "title": "Matematika Petualang 12",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 252 dibagi 6, berapakah hasilnya?",
        "options": [
          "42",
          "44",
          "41",
          "47"
        ],
        "answer": 0,
        "explanation": "252 ÷ 6 = 42."
      },
      {
        "question": "Hitung hasil 237 + 85.",
        "options": [
          "322",
          "324",
          "319",
          "327"
        ],
        "answer": 0,
        "explanation": "237 + 85 = 322. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 7 × 10?",
        "options": [
          "70",
          "74",
          "68",
          "77"
        ],
        "answer": 0,
        "explanation": "7 dikali 10 sama dengan 70."
      }
    ]
  },
  {
    "level": 13,
    "title": "Wawasan Nusantara 13",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 258 dibagi 6, berapakah hasilnya?",
        "options": [
          "43",
          "45",
          "42",
          "48"
        ],
        "answer": 0,
        "explanation": "258 ÷ 6 = 43."
      },
      {
        "question": "Hitung hasil 247 + 86.",
        "options": [
          "333",
          "335",
          "330",
          "338"
        ],
        "answer": 0,
        "explanation": "247 + 86 = 333. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 10 × 10?",
        "options": [
          "100",
          "104",
          "98",
          "107"
        ],
        "answer": 0,
        "explanation": "10 dikali 10 sama dengan 100."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 14,
    "title": "Literasi Cerdas 14",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Jika 264 dibagi 6, berapakah hasilnya?",
        "options": [
          "44",
          "46",
          "43",
          "49"
        ],
        "answer": 0,
        "explanation": "264 ÷ 6 = 44."
      },
      {
        "question": "Hitung hasil 257 + 88.",
        "options": [
          "345",
          "347",
          "342",
          "350"
        ],
        "answer": 0,
        "explanation": "257 + 88 = 345. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 13 × 10?",
        "options": [
          "130",
          "134",
          "128",
          "137"
        ],
        "answer": 0,
        "explanation": "13 dikali 10 sama dengan 130."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      }
    ]
  },
  {
    "level": 15,
    "title": "Logika dan Teknologi 15",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Hitung hasil 267 + 90.",
        "options": [
          "357",
          "359",
          "354",
          "362"
        ],
        "answer": 0,
        "explanation": "267 + 90 = 357. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 16 × 10?",
        "options": [
          "160",
          "164",
          "158",
          "167"
        ],
        "answer": 0,
        "explanation": "16 dikali 10 sama dengan 160."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 318 dibagi 6, berapakah hasilnya?",
        "options": [
          "53",
          "55",
          "52",
          "58"
        ],
        "answer": 0,
        "explanation": "318 ÷ 6 = 53."
      }
    ]
  },
  {
    "level": 16,
    "title": "Eksplorasi Sains 16",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Berapakah hasil 19 × 10?",
        "options": [
          "190",
          "194",
          "188",
          "197"
        ],
        "answer": 0,
        "explanation": "19 dikali 10 sama dengan 190."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 324 dibagi 6, berapakah hasilnya?",
        "options": [
          "54",
          "56",
          "53",
          "59"
        ],
        "answer": 0,
        "explanation": "324 ÷ 6 = 54."
      },
      {
        "question": "Hitung hasil 312 + 111.",
        "options": [
          "423",
          "425",
          "420",
          "428"
        ],
        "answer": 0,
        "explanation": "312 + 111 = 423. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 17,
    "title": "Matematika Petualang 17",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 336 dibagi 6, berapakah hasilnya?",
        "options": [
          "56",
          "58",
          "55",
          "61"
        ],
        "answer": 0,
        "explanation": "336 ÷ 6 = 56."
      },
      {
        "question": "Hitung hasil 322 + 113.",
        "options": [
          "435",
          "437",
          "432",
          "440"
        ],
        "answer": 0,
        "explanation": "322 + 113 = 435. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 14 × 6?",
        "options": [
          "84",
          "88",
          "82",
          "91"
        ],
        "answer": 0,
        "explanation": "14 dikali 6 sama dengan 84."
      }
    ]
  },
  {
    "level": 18,
    "title": "Wawasan Nusantara 18",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 342 dibagi 6, berapakah hasilnya?",
        "options": [
          "57",
          "59",
          "56",
          "62"
        ],
        "answer": 0,
        "explanation": "342 ÷ 6 = 57."
      },
      {
        "question": "Hitung hasil 332 + 115.",
        "options": [
          "447",
          "449",
          "444",
          "452"
        ],
        "answer": 0,
        "explanation": "332 + 115 = 447. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 17 × 6?",
        "options": [
          "102",
          "106",
          "100",
          "109"
        ],
        "answer": 0,
        "explanation": "17 dikali 6 sama dengan 102."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 19,
    "title": "Literasi Cerdas 19",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Jika 348 dibagi 6, berapakah hasilnya?",
        "options": [
          "58",
          "60",
          "57",
          "63"
        ],
        "answer": 0,
        "explanation": "348 ÷ 6 = 58."
      },
      {
        "question": "Hitung hasil 342 + 116.",
        "options": [
          "458",
          "460",
          "455",
          "463"
        ],
        "answer": 0,
        "explanation": "342 + 116 = 458. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 7 × 6?",
        "options": [
          "42",
          "46",
          "40",
          "49"
        ],
        "answer": 0,
        "explanation": "7 dikali 6 sama dengan 42."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      }
    ]
  },
  {
    "level": 20,
    "title": "Logika dan Teknologi 20",
    "difficulty": "Normal",
    "questions": [
      {
        "question": "Hitung hasil 352 + 118.",
        "options": [
          "470",
          "472",
          "467",
          "475"
        ],
        "answer": 0,
        "explanation": "352 + 118 = 470. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 10 × 6?",
        "options": [
          "60",
          "64",
          "58",
          "67"
        ],
        "answer": 0,
        "explanation": "10 dikali 6 sama dengan 60."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 402 dibagi 6, berapakah hasilnya?",
        "options": [
          "67",
          "69",
          "66",
          "72"
        ],
        "answer": 0,
        "explanation": "402 ÷ 6 = 67."
      }
    ]
  },
  {
    "level": 21,
    "title": "Eksplorasi Sains 21",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Berapakah hasil 13 × 6?",
        "options": [
          "78",
          "82",
          "76",
          "85"
        ],
        "answer": 0,
        "explanation": "13 dikali 6 sama dengan 78."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 414 dibagi 6, berapakah hasilnya?",
        "options": [
          "69",
          "71",
          "68",
          "74"
        ],
        "answer": 0,
        "explanation": "414 ÷ 6 = 69."
      },
      {
        "question": "Hitung hasil 397 + 140.",
        "options": [
          "537",
          "539",
          "534",
          "542"
        ],
        "answer": 0,
        "explanation": "397 + 140 = 537. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 22,
    "title": "Matematika Petualang 22",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 420 dibagi 6, berapakah hasilnya?",
        "options": [
          "70",
          "72",
          "69",
          "75"
        ],
        "answer": 0,
        "explanation": "420 ÷ 6 = 70."
      },
      {
        "question": "Hitung hasil 407 + 141.",
        "options": [
          "548",
          "550",
          "545",
          "553"
        ],
        "answer": 0,
        "explanation": "407 + 141 = 548. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 8 × 11?",
        "options": [
          "88",
          "92",
          "86",
          "95"
        ],
        "answer": 0,
        "explanation": "8 dikali 11 sama dengan 88."
      }
    ]
  },
  {
    "level": 23,
    "title": "Wawasan Nusantara 23",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 426 dibagi 6, berapakah hasilnya?",
        "options": [
          "71",
          "73",
          "70",
          "76"
        ],
        "answer": 0,
        "explanation": "426 ÷ 6 = 71."
      },
      {
        "question": "Hitung hasil 417 + 143.",
        "options": [
          "560",
          "562",
          "557",
          "565"
        ],
        "answer": 0,
        "explanation": "417 + 143 = 560. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 11 × 11?",
        "options": [
          "121",
          "125",
          "119",
          "128"
        ],
        "answer": 0,
        "explanation": "11 dikali 11 sama dengan 121."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 24,
    "title": "Literasi Cerdas 24",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Jika 438 dibagi 6, berapakah hasilnya?",
        "options": [
          "73",
          "75",
          "72",
          "78"
        ],
        "answer": 0,
        "explanation": "438 ÷ 6 = 73."
      },
      {
        "question": "Hitung hasil 427 + 145.",
        "options": [
          "572",
          "574",
          "569",
          "577"
        ],
        "answer": 0,
        "explanation": "427 + 145 = 572. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 14 × 11?",
        "options": [
          "154",
          "158",
          "152",
          "161"
        ],
        "answer": 0,
        "explanation": "14 dikali 11 sama dengan 154."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      }
    ]
  },
  {
    "level": 25,
    "title": "Logika dan Teknologi 25",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Hitung hasil 437 + 146.",
        "options": [
          "583",
          "585",
          "580",
          "588"
        ],
        "answer": 0,
        "explanation": "437 + 146 = 583. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 17 × 11?",
        "options": [
          "187",
          "191",
          "185",
          "194"
        ],
        "answer": 0,
        "explanation": "17 dikali 11 sama dengan 187."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 486 dibagi 6, berapakah hasilnya?",
        "options": [
          "81",
          "83",
          "80",
          "86"
        ],
        "answer": 0,
        "explanation": "486 ÷ 6 = 81."
      }
    ]
  },
  {
    "level": 26,
    "title": "Eksplorasi Sains 26",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Berapakah hasil 7 × 11?",
        "options": [
          "77",
          "81",
          "75",
          "84"
        ],
        "answer": 0,
        "explanation": "7 dikali 11 sama dengan 77."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 498 dibagi 6, berapakah hasilnya?",
        "options": [
          "83",
          "85",
          "82",
          "88"
        ],
        "answer": 0,
        "explanation": "498 ÷ 6 = 83."
      },
      {
        "question": "Hitung hasil 482 + 168.",
        "options": [
          "650",
          "652",
          "647",
          "655"
        ],
        "answer": 0,
        "explanation": "482 + 168 = 650. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 27,
    "title": "Matematika Petualang 27",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 504 dibagi 6, berapakah hasilnya?",
        "options": [
          "84",
          "86",
          "83",
          "89"
        ],
        "answer": 0,
        "explanation": "504 ÷ 6 = 84."
      },
      {
        "question": "Hitung hasil 492 + 170.",
        "options": [
          "662",
          "664",
          "659",
          "667"
        ],
        "answer": 0,
        "explanation": "492 + 170 = 662. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 15 × 7?",
        "options": [
          "105",
          "109",
          "103",
          "112"
        ],
        "answer": 0,
        "explanation": "15 dikali 7 sama dengan 105."
      }
    ]
  },
  {
    "level": 28,
    "title": "Wawasan Nusantara 28",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 510 dibagi 6, berapakah hasilnya?",
        "options": [
          "85",
          "87",
          "84",
          "90"
        ],
        "answer": 0,
        "explanation": "510 ÷ 6 = 85."
      },
      {
        "question": "Hitung hasil 502 + 171.",
        "options": [
          "673",
          "675",
          "670",
          "678"
        ],
        "answer": 0,
        "explanation": "502 + 171 = 673. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 18 × 7?",
        "options": [
          "126",
          "130",
          "124",
          "133"
        ],
        "answer": 0,
        "explanation": "18 dikali 7 sama dengan 126."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 29,
    "title": "Literasi Cerdas 29",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Jika 522 dibagi 6, berapakah hasilnya?",
        "options": [
          "87",
          "89",
          "86",
          "92"
        ],
        "answer": 0,
        "explanation": "522 ÷ 6 = 87."
      },
      {
        "question": "Hitung hasil 512 + 173.",
        "options": [
          "685",
          "687",
          "682",
          "690"
        ],
        "answer": 0,
        "explanation": "512 + 173 = 685. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 8 × 7?",
        "options": [
          "56",
          "60",
          "54",
          "63"
        ],
        "answer": 0,
        "explanation": "8 dikali 7 sama dengan 56."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      }
    ]
  },
  {
    "level": 30,
    "title": "Logika dan Teknologi 30",
    "difficulty": "Intermediate",
    "questions": [
      {
        "question": "Hitung hasil 522 + 175.",
        "options": [
          "697",
          "699",
          "694",
          "702"
        ],
        "answer": 0,
        "explanation": "522 + 175 = 697. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 11 × 7?",
        "options": [
          "77",
          "81",
          "75",
          "84"
        ],
        "answer": 0,
        "explanation": "11 dikali 7 sama dengan 77."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 576 dibagi 6, berapakah hasilnya?",
        "options": [
          "96",
          "98",
          "95",
          "101"
        ],
        "answer": 0,
        "explanation": "576 ÷ 6 = 96."
      }
    ]
  },
  {
    "level": 31,
    "title": "Eksplorasi Sains 31",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Berapakah hasil 14 × 7?",
        "options": [
          "98",
          "102",
          "96",
          "105"
        ],
        "answer": 0,
        "explanation": "14 dikali 7 sama dengan 98."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 582 dibagi 6, berapakah hasilnya?",
        "options": [
          "97",
          "99",
          "96",
          "102"
        ],
        "answer": 0,
        "explanation": "582 ÷ 6 = 97."
      },
      {
        "question": "Hitung hasil 567 + 196.",
        "options": [
          "763",
          "765",
          "760",
          "768"
        ],
        "answer": 0,
        "explanation": "567 + 196 = 763. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 32,
    "title": "Matematika Petualang 32",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 588 dibagi 6, berapakah hasilnya?",
        "options": [
          "98",
          "100",
          "97",
          "103"
        ],
        "answer": 0,
        "explanation": "588 ÷ 6 = 98."
      },
      {
        "question": "Hitung hasil 577 + 198.",
        "options": [
          "775",
          "777",
          "772",
          "780"
        ],
        "answer": 0,
        "explanation": "577 + 198 = 775. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 9 × 3?",
        "options": [
          "27",
          "31",
          "25",
          "34"
        ],
        "answer": 0,
        "explanation": "9 dikali 3 sama dengan 27."
      }
    ]
  },
  {
    "level": 33,
    "title": "Wawasan Nusantara 33",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 600 dibagi 6, berapakah hasilnya?",
        "options": [
          "100",
          "102",
          "99",
          "105"
        ],
        "answer": 0,
        "explanation": "600 ÷ 6 = 100."
      },
      {
        "question": "Hitung hasil 587 + 200.",
        "options": [
          "787",
          "789",
          "784",
          "792"
        ],
        "answer": 0,
        "explanation": "587 + 200 = 787. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 12 × 3?",
        "options": [
          "36",
          "40",
          "34",
          "43"
        ],
        "answer": 0,
        "explanation": "12 dikali 3 sama dengan 36."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 34,
    "title": "Literasi Cerdas 34",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Jika 606 dibagi 6, berapakah hasilnya?",
        "options": [
          "101",
          "103",
          "100",
          "106"
        ],
        "answer": 0,
        "explanation": "606 ÷ 6 = 101."
      },
      {
        "question": "Hitung hasil 597 + 201.",
        "options": [
          "798",
          "800",
          "795",
          "803"
        ],
        "answer": 0,
        "explanation": "597 + 201 = 798. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 15 × 3?",
        "options": [
          "45",
          "49",
          "43",
          "52"
        ],
        "answer": 0,
        "explanation": "15 dikali 3 sama dengan 45."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      }
    ]
  },
  {
    "level": 35,
    "title": "Logika dan Teknologi 35",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Hitung hasil 607 + 203.",
        "options": [
          "810",
          "812",
          "807",
          "815"
        ],
        "answer": 0,
        "explanation": "607 + 203 = 810. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 18 × 3?",
        "options": [
          "54",
          "58",
          "52",
          "61"
        ],
        "answer": 0,
        "explanation": "18 dikali 3 sama dengan 54."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 660 dibagi 6, berapakah hasilnya?",
        "options": [
          "110",
          "112",
          "109",
          "115"
        ],
        "answer": 0,
        "explanation": "660 ÷ 6 = 110."
      }
    ]
  },
  {
    "level": 36,
    "title": "Eksplorasi Sains 36",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Berapakah hasil 8 × 3?",
        "options": [
          "24",
          "28",
          "22",
          "31"
        ],
        "answer": 0,
        "explanation": "8 dikali 3 sama dengan 24."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 666 dibagi 6, berapakah hasilnya?",
        "options": [
          "111",
          "113",
          "110",
          "116"
        ],
        "answer": 0,
        "explanation": "666 ÷ 6 = 111."
      },
      {
        "question": "Hitung hasil 652 + 225.",
        "options": [
          "877",
          "879",
          "874",
          "882"
        ],
        "answer": 0,
        "explanation": "652 + 225 = 877. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 37,
    "title": "Matematika Petualang 37",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 672 dibagi 6, berapakah hasilnya?",
        "options": [
          "112",
          "114",
          "111",
          "117"
        ],
        "answer": 0,
        "explanation": "672 ÷ 6 = 112."
      },
      {
        "question": "Hitung hasil 662 + 226.",
        "options": [
          "888",
          "890",
          "885",
          "893"
        ],
        "answer": 0,
        "explanation": "662 + 226 = 888. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 16 × 8?",
        "options": [
          "128",
          "132",
          "126",
          "135"
        ],
        "answer": 0,
        "explanation": "16 dikali 8 sama dengan 128."
      }
    ]
  },
  {
    "level": 38,
    "title": "Wawasan Nusantara 38",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 684 dibagi 6, berapakah hasilnya?",
        "options": [
          "114",
          "116",
          "113",
          "119"
        ],
        "answer": 0,
        "explanation": "684 ÷ 6 = 114."
      },
      {
        "question": "Hitung hasil 672 + 228.",
        "options": [
          "900",
          "902",
          "897",
          "905"
        ],
        "answer": 0,
        "explanation": "672 + 228 = 900. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 19 × 8?",
        "options": [
          "152",
          "156",
          "150",
          "159"
        ],
        "answer": 0,
        "explanation": "19 dikali 8 sama dengan 152."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 39,
    "title": "Literasi Cerdas 39",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Jika 690 dibagi 6, berapakah hasilnya?",
        "options": [
          "115",
          "117",
          "114",
          "120"
        ],
        "answer": 0,
        "explanation": "690 ÷ 6 = 115."
      },
      {
        "question": "Hitung hasil 682 + 230.",
        "options": [
          "912",
          "914",
          "909",
          "917"
        ],
        "answer": 0,
        "explanation": "682 + 230 = 912. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 9 × 8?",
        "options": [
          "72",
          "76",
          "70",
          "79"
        ],
        "answer": 0,
        "explanation": "9 dikali 8 sama dengan 72."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      }
    ]
  },
  {
    "level": 40,
    "title": "Logika dan Teknologi 40",
    "difficulty": "Hard",
    "questions": [
      {
        "question": "Hitung hasil 692 + 231.",
        "options": [
          "923",
          "925",
          "920",
          "928"
        ],
        "answer": 0,
        "explanation": "692 + 231 = 923. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 12 × 8?",
        "options": [
          "96",
          "100",
          "94",
          "103"
        ],
        "answer": 0,
        "explanation": "12 dikali 8 sama dengan 96."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 744 dibagi 6, berapakah hasilnya?",
        "options": [
          "124",
          "126",
          "123",
          "129"
        ],
        "answer": 0,
        "explanation": "744 ÷ 6 = 124."
      }
    ]
  },
  {
    "level": 41,
    "title": "Eksplorasi Sains 41",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Berapakah hasil 15 × 8?",
        "options": [
          "120",
          "124",
          "118",
          "127"
        ],
        "answer": 0,
        "explanation": "15 dikali 8 sama dengan 120."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 750 dibagi 6, berapakah hasilnya?",
        "options": [
          "125",
          "127",
          "124",
          "130"
        ],
        "answer": 0,
        "explanation": "750 ÷ 6 = 125."
      },
      {
        "question": "Hitung hasil 737 + 253.",
        "options": [
          "990",
          "992",
          "987",
          "995"
        ],
        "answer": 0,
        "explanation": "737 + 253 = 990. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 42,
    "title": "Matematika Petualang 42",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 762 dibagi 6, berapakah hasilnya?",
        "options": [
          "127",
          "129",
          "126",
          "132"
        ],
        "answer": 0,
        "explanation": "762 ÷ 6 = 127."
      },
      {
        "question": "Hitung hasil 747 + 255.",
        "options": [
          "1002",
          "1004",
          "999",
          "1007"
        ],
        "answer": 0,
        "explanation": "747 + 255 = 1002. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 10 × 4?",
        "options": [
          "40",
          "44",
          "38",
          "47"
        ],
        "answer": 0,
        "explanation": "10 dikali 4 sama dengan 40."
      }
    ]
  },
  {
    "level": 43,
    "title": "Wawasan Nusantara 43",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 768 dibagi 6, berapakah hasilnya?",
        "options": [
          "128",
          "130",
          "127",
          "133"
        ],
        "answer": 0,
        "explanation": "768 ÷ 6 = 128."
      },
      {
        "question": "Hitung hasil 757 + 256.",
        "options": [
          "1013",
          "1015",
          "1010",
          "1018"
        ],
        "answer": 0,
        "explanation": "757 + 256 = 1013. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 13 × 4?",
        "options": [
          "52",
          "56",
          "50",
          "59"
        ],
        "answer": 0,
        "explanation": "13 dikali 4 sama dengan 52."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 44,
    "title": "Literasi Cerdas 44",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Jika 774 dibagi 6, berapakah hasilnya?",
        "options": [
          "129",
          "131",
          "128",
          "134"
        ],
        "answer": 0,
        "explanation": "774 ÷ 6 = 129."
      },
      {
        "question": "Hitung hasil 767 + 258.",
        "options": [
          "1025",
          "1027",
          "1022",
          "1030"
        ],
        "answer": 0,
        "explanation": "767 + 258 = 1025. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 16 × 4?",
        "options": [
          "64",
          "68",
          "62",
          "71"
        ],
        "answer": 0,
        "explanation": "16 dikali 4 sama dengan 64."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      }
    ]
  },
  {
    "level": 45,
    "title": "Logika dan Teknologi 45",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Hitung hasil 777 + 260.",
        "options": [
          "1037",
          "1039",
          "1034",
          "1042"
        ],
        "answer": 0,
        "explanation": "777 + 260 = 1037. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 19 × 4?",
        "options": [
          "76",
          "80",
          "74",
          "83"
        ],
        "answer": 0,
        "explanation": "19 dikali 4 sama dengan 76."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 828 dibagi 6, berapakah hasilnya?",
        "options": [
          "138",
          "140",
          "137",
          "143"
        ],
        "answer": 0,
        "explanation": "828 ÷ 6 = 138."
      }
    ]
  },
  {
    "level": 46,
    "title": "Eksplorasi Sains 46",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Berapakah hasil 9 × 4?",
        "options": [
          "36",
          "40",
          "34",
          "43"
        ],
        "answer": 0,
        "explanation": "9 dikali 4 sama dengan 36."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 834 dibagi 6, berapakah hasilnya?",
        "options": [
          "139",
          "141",
          "138",
          "144"
        ],
        "answer": 0,
        "explanation": "834 ÷ 6 = 139."
      },
      {
        "question": "Hitung hasil 822 + 281.",
        "options": [
          "1103",
          "1105",
          "1100",
          "1108"
        ],
        "answer": 0,
        "explanation": "822 + 281 = 1103. Jumlahkan nilai satuan lalu puluhannya."
      }
    ]
  },
  {
    "level": 47,
    "title": "Matematika Petualang 47",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      },
      {
        "question": "Jika 846 dibagi 6, berapakah hasilnya?",
        "options": [
          "141",
          "143",
          "140",
          "146"
        ],
        "answer": 0,
        "explanation": "846 ÷ 6 = 141."
      },
      {
        "question": "Hitung hasil 832 + 283.",
        "options": [
          "1115",
          "1117",
          "1112",
          "1120"
        ],
        "answer": 0,
        "explanation": "832 + 283 = 1115. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 17 × 9?",
        "options": [
          "153",
          "157",
          "151",
          "160"
        ],
        "answer": 0,
        "explanation": "17 dikali 9 sama dengan 153."
      }
    ]
  },
  {
    "level": 48,
    "title": "Wawasan Nusantara 48",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 852 dibagi 6, berapakah hasilnya?",
        "options": [
          "142",
          "144",
          "141",
          "147"
        ],
        "answer": 0,
        "explanation": "852 ÷ 6 = 142."
      },
      {
        "question": "Hitung hasil 842 + 285.",
        "options": [
          "1127",
          "1129",
          "1124",
          "1132"
        ],
        "answer": 0,
        "explanation": "842 + 285 = 1127. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 7 × 9?",
        "options": [
          "63",
          "67",
          "61",
          "70"
        ],
        "answer": 0,
        "explanation": "7 dikali 9 sama dengan 63."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      }
    ]
  },
  {
    "level": 49,
    "title": "Literasi Cerdas 49",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Jika 858 dibagi 6, berapakah hasilnya?",
        "options": [
          "143",
          "145",
          "142",
          "148"
        ],
        "answer": 0,
        "explanation": "858 ÷ 6 = 143."
      },
      {
        "question": "Hitung hasil 852 + 286.",
        "options": [
          "1138",
          "1140",
          "1135",
          "1143"
        ],
        "answer": 0,
        "explanation": "852 + 286 = 1138. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 10 × 9?",
        "options": [
          "90",
          "94",
          "88",
          "97"
        ],
        "answer": 0,
        "explanation": "10 dikali 9 sama dengan 90."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Kegiatan menggunakan barang atau jasa disebut…",
        "options": [
          "Produksi",
          "Distribusi",
          "Konsumsi",
          "Investasi"
        ],
        "answer": 2,
        "explanation": "Konsumsi adalah penggunaan barang/jasa."
      }
    ]
  },
  {
    "level": 50,
    "title": "FINAL BOSS: Naga Logika",
    "difficulty": "Expert",
    "questions": [
      {
        "question": "Hitung hasil 862 + 288.",
        "options": [
          "1150",
          "1152",
          "1147",
          "1155"
        ],
        "answer": 0,
        "explanation": "862 + 288 = 1150. Jumlahkan nilai satuan lalu puluhannya."
      },
      {
        "question": "Berapakah hasil 13 × 9?",
        "options": [
          "117",
          "121",
          "115",
          "124"
        ],
        "answer": 0,
        "explanation": "13 dikali 9 sama dengan 117."
      },
      {
        "question": "Zat hijau daun yang menangkap energi cahaya adalah…",
        "options": [
          "Klorofil",
          "Hemoglobin",
          "Keratin",
          "Melanin"
        ],
        "answer": 0,
        "explanation": "Klorofil menyerap energi cahaya untuk fotosintesis."
      },
      {
        "question": "Pantun umumnya terdiri atas…",
        "options": [
          "2 baris",
          "3 baris",
          "4 baris",
          "6 baris"
        ],
        "answer": 2,
        "explanation": "Pantun lazimnya terdiri dari empat baris."
      },
      {
        "question": "Jika 912 dibagi 6, berapakah hasilnya?",
        "options": [
          "152",
          "154",
          "151",
          "157"
        ],
        "answer": 0,
        "explanation": "912 ÷ 6 = 152."
      }
    ]
  }
];
