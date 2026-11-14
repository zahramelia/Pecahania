
import { useState } from 'react'
import './App.css'


const daftarMateri = [
  {
    judul: 'Pengenalan Pecahan',
    ikon: '🍰',
    warna: 'mint',
    pengertian: 'Pecahan adalah bilangan yang menyatakan bagian dari suatu keseluruhan. Misalnya, sebuah kue dipotong menjadi 4 bagian sama besar dan kamu mengambil 1 bagian. Bagian yang kamu ambil dapat ditulis sebagai 1/4.',
    konsep: [
      'Pembilang adalah angka di atas garis pecahan yang menunjukkan banyaknya bagian yang diambil.',
      'Penyebut adalah angka di bawah garis pecahan yang menunjukkan jumlah seluruh bagian yang sama besar.',
      'Penyebut tidak boleh bernilai nol karena pembagian dengan nol tidak terdefinisi.',
      'Semakin besar penyebut, semakin banyak bagian sama besar yang membentuk satu keseluruhan.'
    ],
    contoh: 'Perhatikan pecahan 3/4. Apa arti dari pecahan tersebut?',
    langkah: [
      'Angka 3 adalah pembilang, artinya ada 3 bagian yang diambil.',
      'Angka 4 adalah penyebut, artinya keseluruhan dibagi menjadi 4 bagian sama besar.',
      'Jadi, 3/4 berarti tiga dari empat bagian yang sama besar.',
      'Jika sebuah pizza dipotong menjadi 4 bagian dan kamu mengambil 3 bagian, bagian yang kamu ambil adalah 3/4 pizza.'
    ],
    kesimpulan: 'Pecahan terdiri dari pembilang dan penyebut. Pembilang menunjukkan bagian yang diambil, sedangkan penyebut menunjukkan jumlah seluruh bagian yang sama besar.'
  },
  {
    judul: 'Jenis-Jenis Pecahan',
    ikon: '🧩',
    warna: 'pink',
    pengertian: 'Pecahan memiliki beberapa bentuk. Setiap bentuk memiliki cara penulisan yang berbeda, tetapi tetap dapat menyatakan nilai yang sama.',
    konsep: [
      'Pecahan biasa: pecahan yang ditulis dalam bentuk a/b, contohnya 3/4.',
      'Pecahan murni: pembilang lebih kecil daripada penyebut, contohnya 2/5.',
      'Pecahan tidak murni: pembilang lebih besar atau sama dengan penyebut, contohnya 7/4.',
      'Pecahan campuran: gabungan bilangan bulat dan pecahan, contohnya 1 3/4.',
      'Pecahan desimal: pecahan yang ditulis menggunakan tanda koma, contohnya 0,5.',
      'Persen: pecahan yang memiliki penyebut 100 dan ditulis dengan simbol %, contohnya 50%.'
    ],
    contoh: 'Ubahlah pecahan tidak murni 7/4 menjadi pecahan campuran.',
    langkah: [
      'Bagi pembilang dengan penyebut: 7 ÷ 4 = 1 sisa 3.',
      'Angka 1 menjadi bilangan bulat.',
      'Sisa pembagian, yaitu 3, menjadi pembilang.',
      'Penyebut tetap 4.',
      'Jadi, 7/4 = 1 3/4.'
    ],
    kesimpulan: 'Pecahan dapat ditulis dalam berbagai bentuk, seperti pecahan biasa, campuran, desimal, dan persen.'
  },
  {
    judul: 'Pecahan Senilai dan Menyederhanakan',
    ikon: '⚖️',
    warna: 'lilac',
    pengertian: 'Pecahan senilai adalah pecahan yang memiliki nilai sama meskipun pembilang dan penyebutnya berbeda. Menyederhanakan pecahan berarti mengubah pecahan menjadi bentuk paling sederhana tanpa mengubah nilainya.',
    konsep: [
      'Pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut menggunakan bilangan yang sama.',
      'Untuk menyederhanakan pecahan, bagilah pembilang dan penyebut dengan FPB-nya.',
      'FPB adalah faktor persekutuan terbesar dari dua bilangan.'
    ],
    contoh: 'Sederhanakan pecahan 12/18.',
    langkah: [
      'Cari faktor dari 12: 1, 2, 3, 4, 6, 12.',
      'Cari faktor dari 18: 1, 2, 3, 6, 9, 18.',
      'FPB dari 12 dan 18 adalah 6.',
      'Bagi pembilang dan penyebut dengan 6.',
      '12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3.',
      'Jadi, bentuk paling sederhana dari 12/18 adalah 2/3.'
    ],
    kesimpulan: 'Pecahan senilai memiliki nilai yang sama. Untuk menyederhanakan pecahan, bagi pembilang dan penyebut dengan FPB-nya.'
  },
  {
    judul: 'Menyamakan Penyebut dan KPK',
    ikon: '🔢',
    warna: 'yellow',
    pengertian: 'Menyamakan penyebut adalah mengubah dua atau lebih pecahan agar memiliki penyebut yang sama. Cara yang sering digunakan adalah mencari KPK dari penyebut-penyebut tersebut.',
    konsep: [
      'KPK adalah Kelipatan Persekutuan Terkecil.',
      'Kelipatan suatu bilangan diperoleh dengan mengalikan bilangan tersebut dengan 1, 2, 3, dan seterusnya.',
      'Pilih kelipatan yang sama dan paling kecil.',
      'Jika penyebut sudah sama, pecahan dapat dijumlahkan atau dikurangkan dengan lebih mudah.'
    ],
    contoh: 'Samakan penyebut dari 1/2 dan 1/3.',
    langkah: [
      'Cari kelipatan 2: 2, 4, 6, 8, 10, ...',
      'Cari kelipatan 3: 3, 6, 9, 12, ...',
      'Kelipatan persekutuan terkecilnya adalah 6.',
      'Ubah 1/2 menjadi 3/6 dengan mengalikan pembilang dan penyebut dengan 3.',
      'Ubah 1/3 menjadi 2/6 dengan mengalikan pembilang dan penyebut dengan 2.',
      'Sekarang kedua pecahan memiliki penyebut yang sama, yaitu 6.'
    ],
    kesimpulan: 'KPK membantu kita menemukan penyebut yang sama. Ingat, jika penyebut dikalikan dengan suatu bilangan, pembilang juga harus dikalikan dengan bilangan yang sama.'
  },
  {
    judul: 'Penjumlahan Pecahan',
    ikon: '➕',
    warna: 'mint',
    pengertian: 'Penjumlahan pecahan adalah operasi hitung untuk menggabungkan dua bagian atau lebih. Hasilnya menunjukkan jumlah keseluruhan bagian tersebut.',
    konsep: [
      'Jika penyebut sama, jumlahkan pembilangnya saja.',
      'Jika penyebut berbeda, samakan penyebut terlebih dahulu menggunakan KPK.',
      'Penyebut tidak dijumlahkan.',
      'Sederhanakan hasil jika masih dapat disederhanakan.'
    ],
    contoh: 'Hitunglah 1/2 + 1/3.',
    langkah: [
      'Perhatikan penyebutnya, yaitu 2 dan 3. Karena berbeda, kita harus menyamakannya.',
      'KPK dari 2 dan 3 adalah 6.',
      'Ubah 1/2 menjadi 3/6.',
      'Ubah 1/3 menjadi 2/6.',
      'Jumlahkan pembilangnya: 3/6 + 2/6 = 5/6.',
      'Jadi, hasilnya adalah 5/6.'
    ],
    kesimpulan: 'Untuk menjumlahkan pecahan, samakan penyebut jika berbeda, kemudian jumlahkan pembilangnya. Jangan menjumlahkan penyebut.'
  },
  {
    judul: 'Pengurangan Pecahan',
    ikon: '➖',
    warna: 'pink',
    pengertian: 'Pengurangan pecahan adalah operasi hitung untuk mencari selisih antara dua nilai pecahan. Misalnya, ketika sebagian kue diambil dari jumlah kue yang tersedia.',
    konsep: [
      'Jika penyebut sama, kurangkan pembilangnya.',
      'Jika penyebut berbeda, samakan penyebut terlebih dahulu.',
      'Penyebut tidak dikurangkan.',
      'Sederhanakan hasil jika memungkinkan.'
    ],
    contoh: 'Hitunglah 3/4 - 1/2.',
    langkah: [
      'Perhatikan penyebutnya, yaitu 4 dan 2.',
      'KPK dari 4 dan 2 adalah 4.',
      'Pecahan 3/4 tetap karena penyebutnya sudah 4.',
      'Ubah 1/2 menjadi 2/4 dengan mengalikan pembilang dan penyebut dengan 2.',
      'Kurangkan pembilangnya: 3/4 - 2/4 = 1/4.',
      'Jadi, hasilnya adalah 1/4.'
    ],
    kesimpulan: 'Untuk mengurangkan pecahan, samakan penyebut jika berbeda, kemudian kurangkan pembilangnya. Penyebut tetap.'
  },
  {
    judul: 'Perkalian Pecahan',
    ikon: '✖️',
    warna: 'lilac',
    pengertian: 'Perkalian pecahan adalah operasi hitung dengan mengalikan dua nilai pecahan. Berbeda dengan penjumlahan dan pengurangan, perkalian pecahan tidak harus menyamakan penyebut terlebih dahulu.',
    konsep: [
      'Kalikan pembilang dengan pembilang.',
      'Kalikan penyebut dengan penyebut.',
      'Tidak perlu mencari KPK.',
      'Sederhanakan hasil perkalian jika memungkinkan.'
    ],
    contoh: 'Hitunglah 2/3 × 3/4.',
    langkah: [
      'Kalikan pembilang: 2 × 3 = 6.',
      'Kalikan penyebut: 3 × 4 = 12.',
      'Hasil sementara adalah 6/12.',
      'Cari FPB dari 6 dan 12, yaitu 6.',
      'Sederhanakan: 6/12 = 1/2.',
      'Jadi, hasilnya adalah 1/2.'
    ],
    kesimpulan: 'Perkalian pecahan dilakukan dengan mengalikan pembilang dengan pembilang dan penyebut dengan penyebut. Setelah itu, sederhanakan hasilnya.'
  },
  {
    judul: 'Pembagian Pecahan',
    ikon: '➗',
    warna: 'yellow',
    pengertian: 'Pembagian pecahan dilakukan dengan mengubah operasi pembagian menjadi perkalian. Caranya adalah mengalikan pecahan pertama dengan kebalikan dari pecahan kedua.',
    konsep: [
      'Pertahankan pecahan pertama.',
      'Ubah tanda pembagian menjadi perkalian.',
      'Balik pecahan kedua: pembilang menjadi penyebut dan penyebut menjadi pembilang.',
      'Kalikan pembilang dengan pembilang dan penyebut dengan penyebut.',
      'Sederhanakan hasilnya.',
      'Pecahan yang menjadi pembagi tidak boleh bernilai nol.'
    ],
    contoh: 'Hitunglah 2/3 ÷ 4/5.',
    langkah: [
      'Pertahankan pecahan pertama, yaitu 2/3.',
      'Ubah tanda pembagian menjadi perkalian.',
      'Balik pecahan kedua: 4/5 menjadi 5/4.',
      'Sekarang bentuknya menjadi 2/3 × 5/4.',
      'Kalikan pembilang: 2 × 5 = 10.',
      'Kalikan penyebut: 3 × 4 = 12.',
      'Hasil sementara adalah 10/12.',
      'Sederhanakan 10/12 menjadi 5/6.',
      'Jadi, hasilnya adalah 5/6.'
    ],
    kesimpulan: 'Pembagian pecahan dilakukan dengan mengalikan pecahan pertama dengan kebalikan pecahan kedua. Ingat urutannya: tetap, ubah, balik.'
  },
  {
    judul: 'Operasi Hitung Campuran Pecahan',
    ikon: '🧮',
    warna: 'mint',
    pengertian: 'Operasi hitung campuran pecahan adalah soal yang menggabungkan beberapa operasi hitung, seperti penjumlahan, pengurangan, perkalian, dan pembagian dalam satu soal.',
    konsep: [
      'Kerjakan operasi di dalam tanda kurung terlebih dahulu.',
      'Perkalian dan pembagian dikerjakan sebelum penjumlahan dan pengurangan.',
      'Jika perkalian dan pembagian muncul bersama, kerjakan dari kiri ke kanan.',
      'Jika penjumlahan dan pengurangan muncul bersama, kerjakan dari kiri ke kanan.',
      'Perhatikan tanda operasi agar tidak salah menentukan langkah.'
    ],
    contoh: 'Hitunglah 1/2 + 1/3 × 3/4.',
    langkah: [
      'Perhatikan operasi hitungnya. Ada penjumlahan dan perkalian.',
      'Kerjakan perkalian terlebih dahulu: 1/3 × 3/4.',
      'Kalikan pembilang: 1 × 3 = 3.',
      'Kalikan penyebut: 3 × 4 = 12.',
      'Hasil perkalian adalah 3/12 atau 1/4.',
      'Sekarang soal menjadi 1/2 + 1/4.',
      'Samakan penyebut: 1/2 = 2/4.',
      'Jumlahkan: 2/4 + 1/4 = 3/4.',
      'Jadi, hasil akhirnya adalah 3/4.'
    ],
    kesimpulan: 'Dalam operasi hitung campuran, perhatikan urutan pengerjaan. Kerjakan tanda kurung terlebih dahulu, kemudian perkalian atau pembagian, lalu penjumlahan atau pengurangan.'  
  }
]

const tipsMateri = {
  'Pengenalan Pecahan': [
    'Pembilang berada di atas garis pecahan.',
    'Penyebut berada di bawah garis pecahan.',
    'Penyebut tidak boleh nol.'
  ],
  'Jenis-Jenis Pecahan': [
    'Kenali bentuk pecahan biasa, campuran, desimal, dan persen.',
    'Untuk mengubah pecahan biasa menjadi campuran, lakukan pembagian.'
  ],
  'Pecahan Senilai dan Menyederhanakan': [
    'Kalikan atau bagi pembilang dan penyebut dengan bilangan yang sama.',
    'Gunakan FPB untuk menyederhanakan pecahan.'
  ],
  'Menyamakan Penyebut dan KPK': [
    'Cari KPK dari semua penyebut.',
    'Jika penyebut dikalikan, pembilang juga harus dikalikan.'
  ],
  'Penjumlahan Pecahan': [
    'Samakan penyebut terlebih dahulu jika berbeda.',
    'Jumlahkan pembilang saja, penyebut tetap.'
  ],
  'Pengurangan Pecahan': [
    'Samakan penyebut terlebih dahulu jika berbeda.',
    'Kurangkan pembilang saja, penyebut tetap.'
  ],
  'Perkalian Pecahan': [
    'Kalikan pembilang dengan pembilang.',
    'Kalikan penyebut dengan penyebut.',
    'Sederhanakan hasilnya.'
  ],
  'Pembagian Pecahan': [
    'Ingat urutan tetap, ubah, balik.',
    'Balik pecahan kedua, bukan pecahan pertama.'
  ],
  'Operasi Hitung Campuran Pecahan': [
    'Kerjakan tanda kurung terlebih dahulu.',
    'Dahulukan perkalian dan pembagian.',
    'Lanjutkan penjumlahan dan pengurangan.'
  ]
};

const kesalahanUmum = {
  'Pengenalan Pecahan': [
    'Tertukar antara pembilang dan penyebut.',
    'Menganggap penyebut menunjukkan bagian yang diambil.',
    'Menggunakan penyebut bernilai nol.'
  ],
  'Jenis-Jenis Pecahan': [
    'Keliru membedakan pecahan murni dan tidak murni.',
    'Lupa menuliskan sisa pembagian saat mengubah pecahan menjadi campuran.'
  ],
  'Pecahan Senilai dan Menyederhanakan': [
    'Hanya membagi pembilang tanpa membagi penyebut.',
    'Menggunakan bilangan pembagi yang bukan faktor persekutuan.'
  ],
  'Menyamakan Penyebut dan KPK': [
    'Memilih kelipatan yang bukan kelipatan persekutuan.',
    'Mengubah penyebut tetapi lupa mengubah pembilang.'
  ],
  'Penjumlahan Pecahan': [
    'Menjumlahkan pembilang sekaligus penyebut.',
    'Lupa menyamakan penyebut ketika penyebut berbeda.'
  ],
  'Pengurangan Pecahan': [
    'Mengurangkan penyebut.',
    'Lupa menyamakan penyebut terlebih dahulu.'
  ],
  'Perkalian Pecahan': [
    'Mencari KPK padahal perkalian tidak memerlukannya.',
    'Mengalikan pembilang dengan penyebut yang salah.'
  ],
  'Pembagian Pecahan': [
    'Membalik pecahan pertama, bukan pecahan kedua.',
    'Lupa mengubah tanda pembagian menjadi perkalian.'
  ],
  'Operasi Hitung Campuran Pecahan': [
    'Mengerjakan penjumlahan sebelum perkalian.',
    'Tidak memperhatikan tanda kurung.',
    'Tidak mengerjakan operasi dengan urutan yang benar.'
  ]
}


const rumusMateri = {
  'Pengenalan Pecahan': 'Pecahan = Pembilang / Penyebut',
  'Jenis-Jenis Pecahan': 'Pecahan campuran = Bilangan bulat + Pecahan biasa',
  'Pecahan Senilai dan Menyederhanakan': 'Bagi pembilang dan penyebut dengan FPB',
  'Menyamakan Penyebut dan KPK': 'Penyebut sama = KPK dari penyebut',
  'Penjumlahan Pecahan': 'Samakan penyebut, lalu jumlahkan pembilang',
  'Pengurangan Pecahan': 'Samakan penyebut, lalu kurangkan pembilang',
  'Perkalian Pecahan': '(a/b) × (c/d) = (a × c)/(b × d)',
  'Pembagian Pecahan': '(a/b) ÷ (c/d) = (a/b) × (d/c)',
  'Operasi Hitung Campuran Pecahan': 'Kurung → Kali/Bagi → Tambah/Kurang'
};


const latihanMateri = {
  'Pengenalan Pecahan': {
    soal: 'Pada pecahan 3/5, berapakah pembilang dan penyebutnya?',
    pilihan: [
      'Pembilang 3 dan penyebut 5',
      'Pembilang 5 dan penyebut 3',
      'Pembilang 3 dan penyebut 2',
      'Pembilang 5 dan penyebut 2'
    ],
    kunci: 0,
    jawaban: 'Pembilang = 3 dan penyebut = 5.',
    pembahasan: 'Angka 3 berada di atas garis pecahan sehingga disebut pembilang. Angka 5 berada di bawah garis pecahan sehingga disebut penyebut.'
  },

  'Jenis-Jenis Pecahan': {
    soal: 'Ubahlah pecahan biasa 9/4 menjadi pecahan campuran!',
    pilihan: ['1 1/4', '2 1/4', '2 2/4', '3 1/4'],
    kunci: 1,
    jawaban: '9/4 = 2 1/4.',
    pembahasan: '9 dibagi 4 menghasilkan 2 sisa 1. Jadi, hasilnya adalah 2 1/4.'
  },

  'Pecahan Senilai dan Menyederhanakan': {
    soal: 'Sederhanakan pecahan 15/20!',
    pilihan: ['1/2', '2/3', '3/4', '4/5'],
    kunci: 2,
    jawaban: '15/20 = 3/4.',
    pembahasan: 'FPB dari 15 dan 20 adalah 5. Bagi pembilang dan penyebut dengan 5 sehingga diperoleh 3/4.'
  },

  'Menyamakan Penyebut dan KPK': {
    soal: 'Ubahlah 2/3 menjadi pecahan dengan penyebut 12!',
    pilihan: ['4/12', '6/12', '8/12', '10/12'],
    kunci: 2,
    jawaban: '2/3 = 8/12.',
    pembahasan: 'Penyebut 3 dikalikan 4 agar menjadi 12. Pembilang juga dikalikan 4, sehingga 2/3 = 8/12.'
  },

  'Penjumlahan Pecahan': {
    soal: 'Hitunglah 1/4 + 1/2!',
    pilihan: ['1/2', '2/4', '3/4', '1'],
    kunci: 2,
    jawaban: '1/4 + 1/2 = 3/4.',
    pembahasan: 'Samakan penyebut menjadi 4. Maka 1/4 + 2/4 = 3/4.'
  },

  'Pengurangan Pecahan': {
    soal: 'Hitunglah 5/6 − 1/3!',
    pilihan: ['1/3', '1/2', '2/3', '5/3'],
    kunci: 1,
    jawaban: '5/6 − 1/3 = 1/2.',
    pembahasan: 'Samakan penyebut menjadi 6. Maka 5/6 − 2/6 = 3/6 = 1/2.'
  },

  'Perkalian Pecahan': {
    soal: 'Hitunglah 2/5 × 3/4!',
    pilihan: ['3/10', '2/9', '5/9', '6/10'],
    kunci: 0,
    jawaban: '2/5 × 3/4 = 3/10.',
    pembahasan: 'Kalikan pembilang dengan pembilang dan penyebut dengan penyebut: 6/20. Sederhanakan dengan membagi 2 sehingga diperoleh 3/10.'
  },

  'Pembagian Pecahan': {
    soal: 'Hitunglah 3/4 ÷ 1/2!',
    pilihan: ['1/2', '3/4', '3/2', '2/3'],
    kunci: 2,
    jawaban: '3/4 ÷ 1/2 = 3/2 atau 1 1/2.',
    pembahasan: 'Balik pecahan pembagi menjadi 2/1, kemudian kalikan: 3/4 × 2/1 = 6/4 = 3/2.'
  },

  'Operasi Hitung Campuran Pecahan': {
    soal: 'Hitunglah 1/2 + 1/3 × 3/4!',
    pilihan: ['1/2', '2/3', '3/4', '1'],
    kunci: 2,
    jawaban: '1/2 + 1/3 × 3/4 = 3/4.',
    pembahasan: 'Kerjakan perkalian terlebih dahulu: 1/3 × 3/4 = 1/4. Kemudian jumlahkan: 1/2 + 1/4 = 2/4 + 1/4 = 3/4.'
  }
};


const daftarLatihan = [
  {
    materi: 'Pengenalan Pecahan',
    soal: 'Pada pecahan 4/7, angka 7 disebut ...',
    pilihan: ['Pembilang', 'Penyebut', 'Hasil bagi', 'Bilangan bulat'],
    kunci: 1,
    pembahasan: 'Angka di bawah garis pecahan disebut penyebut. Jadi, 7 adalah penyebut.'
  },
  {
    materi: 'Jenis-Jenis Pecahan',
    soal: 'Bentuk pecahan campuran dari 7/3 adalah ...',
    pilihan: ['1 1/3', '2 1/3', '2 2/3', '3 1/3'],
    kunci: 1,
    pembahasan: '7 dibagi 3 menghasilkan 2 sisa 1. Jadi, 7/3 = 2 1/3.'
  },
  {
    materi: 'Pecahan Senilai dan Menyederhanakan',
    soal: 'Bentuk paling sederhana dari 12/18 adalah ...',
    pilihan: ['2/3', '3/4', '4/5', '6/9'],
    kunci: 0,
    pembahasan: 'FPB dari 12 dan 18 adalah 6. Maka 12 ÷ 6 = 2 dan 18 ÷ 6 = 3. Hasilnya 2/3.'
  },
  {
    materi: 'Menyamakan Penyebut dan KPK',
    soal: 'KPK dari 4 dan 6 adalah ...',
    pilihan: ['8', '10', '12', '24'],
    kunci: 2,
    pembahasan: 'Kelipatan 4 adalah 4, 8, 12, dan seterusnya. Kelipatan 6 adalah 6, 12, dan seterusnya. KPK-nya adalah 12.'
  },
  {
    materi: 'Penjumlahan Pecahan',
    soal: 'Hasil dari 1/3 + 1/6 adalah ...',
    pilihan: ['1/2', '2/9', '2/3', '5/6'],
    kunci: 0,
    pembahasan: 'Samakan penyebut menjadi 6. Jadi, 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2.'
  },
  {
    materi: 'Pengurangan Pecahan',
    soal: 'Hasil dari 3/4 − 1/4 adalah ...',
    pilihan: ['1/4', '1/2', '2/3', '3/4'],
    kunci: 1,
    pembahasan: 'Penyebut sudah sama, jadi kurangkan pembilangnya: 3/4 − 1/4 = 2/4 = 1/2.'
  },
  {
    materi: 'Perkalian Pecahan',
    soal: 'Hasil dari 2/3 × 3/5 adalah ...',
    pilihan: ['2/5', '3/8', '5/8', '6/8'],
    kunci: 0,
    pembahasan: 'Kalikan pembilang dan penyebut: (2 × 3)/(3 × 5) = 6/15. Sederhanakan menjadi 2/5.'
  },
  {
    materi: 'Pembagian Pecahan',
    soal: 'Hasil dari 1/2 ÷ 1/4 adalah ...',
    pilihan: ['1/8', '1/2', '2', '4'],
    kunci: 2,
    pembahasan: 'Balik pecahan kedua menjadi 4/1, lalu kalikan: 1/2 × 4/1 = 4/2 = 2.'
  },
  {
    materi: 'Operasi Hitung Campuran Pecahan',
    soal: 'Hasil dari 1/2 + 1/2 × 1/2 adalah ...',
    pilihan: ['1/2', '3/4', '1', '1 1/2'],
    kunci: 1,
    pembahasan: 'Kerjakan perkalian terlebih dahulu: 1/2 × 1/2 = 1/4. Kemudian 1/2 + 1/4 = 3/4.'
  }
];


function App() {
  const [halaman, setHalaman] = useState('dashboard')
  const [materiAktif, setMateriAktif] = useState(null)
  const [jawabanDitampilkan, setJawabanDitampilkan] = useState(false)
  const [pilihanSiswa, setPilihanSiswa] = useState(null)
  const [hasilDiperiksa, setHasilDiperiksa] = useState(false)
  const [skor, setSkor] = useState(0)
  const [nomorSoal, setNomorSoal] = useState(0)
  const [jawabanUmum, setJawabanUmum] = useState(null)
  const [sudahDiperiksa, setSudahDiperiksa] = useState(false)
  const [skorLatihan, setSkorLatihan] = useState(0)
  const [latihanSelesai, setLatihanSelesai] = useState(false)
  const [pesanAI, setPesanAI] = useState('')
  const [riwayatAI, setRiwayatAI] = useState([])
  const [sedangMemuatAI, setSedangMemuatAI] = useState(false)

  function bukaMateri(materi) {
    setMateriAktif(materi)
    resetKuis()
  }

  function kembaliKeDaftar() {
    setMateriAktif(null)
    resetKuis()
  }

  function resetKuis() {
    setPilihanSiswa(null)
    setHasilDiperiksa(false)
    setJawabanDitampilkan(false)
  }

  function mulaiLatihan() {
    setNomorSoal(0)
    setJawabanUmum(null)
    setSudahDiperiksa(false)
    setSkorLatihan(0)
    setLatihanSelesai(false)
  }

  function periksaLatihan() {
    if (jawabanUmum === null || sudahDiperiksa) return

    if (jawabanUmum === daftarLatihan[nomorSoal].kunci) {
      setSkorLatihan(skorLatihan + 1)
    }

    setSudahDiperiksa(true)
  }

  function lanjutSoal() {
    if (nomorSoal === daftarLatihan.length - 1) {
      setLatihanSelesai(true)
    } else {
      setNomorSoal(nomorSoal + 1)
      setJawabanUmum(null)
      setSudahDiperiksa(false)
    }
  }

  async function kirimPesanAI() {
    if (!pesanAI.trim() || sedangMemuatAI) return

    const pertanyaan = pesanAI.trim()

    setRiwayatAI(prev => [
      ...prev,
      { tipe: 'user', teks: pertanyaan }
    ])

    setPesanAI('')
    setSedangMemuatAI(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/tanya', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          pesan: pertanyaan
        })
      })

      if (!response.ok) {
        throw new Error('Gagal menghubungi backend')
      }

      const data = await response.json()

      setRiwayatAI(prev => [
        ...prev,
        { tipe: 'ai', teks: data.balasan }
      ])
    } catch (error) {
      setRiwayatAI(prev => [
        ...prev,
        {
          tipe: 'ai',
          teks: 'Maaf, Pecahania belum bisa terhubung ke server. Pastikan backend sedang aktif, ya!'
        }
      ])
    } finally {
      setSedangMemuatAI(false)
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">½</span>
          <span>Pecahania</span>
        </div>

        <div className="nav-links">
          <button onClick={() => {
            setHalaman('dashboard')
            setMateriAktif(null)
          }}>
            Dashboard
          </button>

          <button onClick={() => {
            setHalaman('materi')
            setMateriAktif(null)
          }}>
            Materi Pecahan
          </button>

          <button onClick={() => setHalaman('ai')}>
            Tanya AI
          </button>

          <button onClick={() => {
            mulaiLatihan()
            setHalaman('latihan')
          }}>
            Latihan Seru
          </button>
        </div>

        <button
          className="login-button"
          onClick={() => setHalaman('materi')}
        >
          Mulai Belajar
        </button>
      </nav>

      {/* DASHBOARD / HALAMAN UTAMA */}
      {halaman === 'dashboard' && (
        <>
          <main className="hero" id="dashboard">
            <section className="hero-text">
              <span className="tagline">
                ✦ RUANG BELAJARMU
              </span>

              <h1>
                Halo, Pejuang Pecahan!
                <span> Belajar Jadi Lebih Mudah!</span>
              </h1>

              <p>
                Yuk, jelajahi dunia pecahan bersama Pecahania.
                Belajar, berlatih, dan bertanya dengan cara
                yang lebih menyenangkan.
              </p>

              <div className="hero-buttons">
                <button
                  className="start-button"
                  onClick={() => {
                    setMateriAktif(null)
                    setHalaman('materi')
                  }}
                >
                  Mulai Belajar →
                </button>

                <button
                  className="ask-button"
                  onClick={() => setHalaman('ai')}
                >
                  Tanya AI ✨
                </button>
              </div>

              <div className="hero-note">
                ✨ Belajar pelan-pelan, pasti bisa!
              </div>
            </section>

            <section className="hero-illustration">
              <div className="illustration-card">
                <div className="math-symbol">÷</div>
                <div className="fraction">½</div>
                <div className="math-symbol">+</div>
                <div className="fraction pink">¾</div>
                <div className="math-symbol">×</div>
                <div className="illustration-caption">
                  Let's Learn Fractions!
                </div>
              </div>
            </section>
          </main>

          <section className="features" id="fitur">
            <h2>Mau Belajar Apa Hari Ini?</h2>
            <p>Pilih kegiatan belajar yang ingin kamu lakukan.</p>

            <div className="feature-list">
              <button
                type="button"
                className="feature-card"
                onClick={() => {
                  setMateriAktif(null)
                  setHalaman('materi')
                }}
              >
                <span>📚</span>
                <h3>Materi Pecahan</h3>
                <p>Pelajari konsep dan rumus pecahan dari dasar.</p>
                <b>Pelajari materi →</b>
              </button>

              <button
                type="button"
                className="feature-card"
                onClick={() => setHalaman('ai')}
              >
                <span>🤖</span>
                <h3>Tanya AI</h3>
                <p>Tanyakan kesulitanmu dan dapatkan penjelasan.</p>
                <b>Mulai bertanya →</b>
              </button>

              <button
                type="button"
                className="feature-card"
                onClick={() => {
                  mulaiLatihan()
                  setHalaman('latihan')
                }}
              >
                <span>🎮</span>
                <h3>Latihan Seru</h3>
                <p>Uji pemahaman melalui latihan interaktif.</p>
                <b>Mulai latihan →</b>
              </button>
            </div>
          </section>
        </>
      )}

      {/* HALAMAN MATERI */}
      {halaman === 'materi' && (
        <main className="dashboard">
          {!materiAktif ? (
            <>
              <h1>Materi Operasi Pecahan 📚</h1>
              <p>Pilih materi yang ingin kamu pelajari.</p>

              <div className="dashboard-grid">
                {daftarMateri.map((materi, index) => (
                  <button
                    className={`dashboard-card materi-${materi.warna}`}
                    key={materi.judul}
                    onClick={() => bukaMateri(materi)}
                  >
                    <span>{materi.ikon}</span>
                    <h3>{index + 1}. {materi.judul}</h3>
                    <p>{materi.pengertian}</p>
                    <b>Pelajari materi →</b>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <article className="materi-detail">
              <span className="tagline">✦ MATERI PEMBELAJARAN</span>
              <h1>{materiAktif.ikon} {materiAktif.judul}</h1>

              <section className="materi-section">
                <h2>📖 Pengertian</h2>
                <p>{materiAktif.pengertian}</p>
              </section>

              <section className="materi-section">
                <h2>💡 Hal yang Perlu Dipahami</h2>
                <ul>
                  {materiAktif.konsep.map((isi, index) => (
                    <li key={index}>{isi}</li>
                  ))}
                </ul>
              </section>

              <section className="materi-section contoh-section">
                <h2>✏️ Contoh Soal</h2>
                <p>{materiAktif.contoh}</p>
                <h3>Langkah Penyelesaian:</h3>
                <ol>
                  {materiAktif.langkah.map((isi, index) => (
                    <li key={index}>{isi}</li>
                  ))}
                </ol>
              </section>

              <section className="materi-kesimpulan">
                <h2>🌷 Kesimpulan</h2>
                <p>{materiAktif.kesimpulan}</p>
              </section>

              <section className="tips-card">
                <h2>⭐ Tips Mengingat</h2>
                <ul>
                  {tipsMateri[materiAktif.judul].map((isi, index) => (
                    <li key={index}>{isi}</li>
                  ))}
                </ul>
              </section>

              <section className="kesalahan-card">
                <h2>⚠️ Kesalahan yang Perlu Dihindari</h2>
                <ul>
                  {kesalahanUmum[materiAktif.judul].map((isi, index) => (
                    <li key={index}>{isi}</li>
                  ))}
                </ul>
              </section>

              <section className="rumus-card">
                <h2>🧠 Rumus Penting</h2>
                <div className="rumus-content">
                  {rumusMateri[materiAktif.judul]}
                </div>
              </section>

              <section className="latihan-materi">
                <h2>🎯 Latihan Pemahaman</h2>
                <p className="skor-belajar">
                  ⭐ Skor jawaban benar: {skor}
                </p>

                <p>{latihanMateri[materiAktif.judul].soal}</p>

                <div className="pilihan-jawaban">
                  {latihanMateri[materiAktif.judul].pilihan.map((pilihan, index) => (
                    <button
                      key={index}
                      className={`pilihan-btn ${
                        pilihanSiswa === index ? 'terpilih' : ''
                      } ${
                        hasilDiperiksa &&
                        index === latihanMateri[materiAktif.judul].kunci
                          ? 'benar'
                          : ''
                      } ${
                        hasilDiperiksa &&
                        pilihanSiswa === index &&
                        pilihanSiswa !== latihanMateri[materiAktif.judul].kunci
                          ? 'salah'
                          : ''
                      }`}
                      onClick={() => {
                        if (!hasilDiperiksa) setPilihanSiswa(index)
                      }}
                      disabled={hasilDiperiksa}
                    >
                      {String.fromCharCode(65 + index)}. {pilihan}
                    </button>
                  ))}
                </div>

                {!hasilDiperiksa ? (
                  <button
                    onClick={() => {
                      if (pilihanSiswa !== null) {
                        setHasilDiperiksa(true)

                        if (pilihanSiswa === latihanMateri[materiAktif.judul].kunci) {
                          setSkor(skor + 1)
                        }
                      }
                    }}
                    disabled={pilihanSiswa === null}
                  >
                    Periksa Jawaban
                  </button>
                ) : (
                  <div className="jawaban-latihan">
                    <h3>
                      {pilihanSiswa === latihanMateri[materiAktif.judul].kunci
                        ? '🎉 Jawaban Benar!'
                        : '💡 Belum Tepat, Yuk Pelajari Lagi!'}
                    </h3>

                    <p>
                      <strong>Jawaban benar:</strong>{' '}
                      {latihanMateri[materiAktif.judul].jawaban}
                    </p>

                    <h3>📖 Pembahasan</h3>
                    <p>{latihanMateri[materiAktif.judul].pembahasan}</p>

                    <button onClick={resetKuis}>
                      Coba Lagi
                    </button>
                  </div>
                )}
              </section>

              <button
                className="btn-kembali"
                onClick={kembaliKeDaftar}
              >
                ← Kembali ke Daftar Materi
              </button>
            </article>
          )}
        </main>
      )}

      {/* HALAMAN TANYA AI */}
      {halaman === 'ai' && (
        <main className="dashboard">
          <div className="ai-container">
            <div className="ai-header">
              <h1>🤖 Tanya AI Pecahania</h1>
              <p>Teman belajar operasi bilangan pecahanmu!</p>
            </div>

            <div className="ai-chat">
              {riwayatAI.length === 0 ? (
                <div className="ai-welcome">
                  <h2>Halo! 👋</h2>
                  <p>Ada yang ingin kamu pelajari tentang pecahan?</p>
                  <p className="contoh-ai">
                    Contoh: Bagaimana cara menghitung 1/2 + 1/3?
                  </p>
                </div>
              ) : (
                riwayatAI.map((pesan, index) => (
                  <div
                    key={index}
                    className={pesan.tipe === 'user' ? 'pesan-user' : 'pesan-ai'}
                  >
                    {pesan.teks}
                  </div>
                ))
              )}

              {sedangMemuatAI && (
                <div className="pesan-ai">
                  Pecahania sedang menyiapkan jawaban... 😊
                </div>
              )}
            </div>

            <form
              className="ai-input-area"
              onSubmit={(e) => {
                e.preventDefault()
                kirimPesanAI()
              }}
            >
              <input
                type="text"
                value={pesanAI}
                onChange={(e) => setPesanAI(e.target.value)}
                placeholder="Tulis pertanyaan tentang pecahan..."
              />

              <button type="submit" disabled={!pesanAI.trim()}>
                Kirim ➤
              </button>
            </form>

            <p className="ai-notice">
              AI Pecahania sedang dalam tahap pengembangan.
            </p>
          </div>
        </main>
      )}

      {/* HALAMAN LATIHAN */}
      {halaman === 'latihan' && (
        <main className="dashboard">
          <div className="kuis-container">
            <h1>🎮 Petualangan Latihan Pecahan</h1>
            <p>Uji pemahamanmu dari sembilan materi pecahan!</p>

            {!latihanSelesai ? (
              <>
                <div className="kuis-info">
                  <span>
                    Soal {nomorSoal + 1} dari {daftarLatihan.length}
                  </span>
                  <span>⭐ Skor: {skorLatihan}</span>
                </div>

                <div className="progress-kuis">
                  <div
                    className="progress-kuis-fill"
                    style={{
                      width: `${((nomorSoal + 1) / daftarLatihan.length) * 100}%`
                    }}
                  />
                </div>

                <div className="soal-card">
                  <span className="label-materi">
                    {daftarLatihan[nomorSoal].materi}
                  </span>

                  <h2>{daftarLatihan[nomorSoal].soal}</h2>

                  <div className="pilihan-jawaban">
                    {daftarLatihan[nomorSoal].pilihan.map((pilihan, index) => (
                      <button
                        key={index}
                        className={`pilihan-btn ${
                          jawabanUmum === index ? 'terpilih' : ''
                        } ${
                          sudahDiperiksa &&
                          index === daftarLatihan[nomorSoal].kunci
                            ? 'benar'
                            : ''
                        } ${
                          sudahDiperiksa &&
                          jawabanUmum === index &&
                          jawabanUmum !== daftarLatihan[nomorSoal].kunci
                            ? 'salah'
                            : ''
                        }`}
                        onClick={() => {
                          if (!sudahDiperiksa) setJawabanUmum(index)
                        }}
                        disabled={sudahDiperiksa}
                      >
                        {String.fromCharCode(65 + index)}. {pilihan}
                      </button>
                    ))}
                  </div>

                  {sudahDiperiksa && (
                    <div className="pembahasan-kuis">
                      <h3>
                        {jawabanUmum === daftarLatihan[nomorSoal].kunci
                          ? '🎉 Jawabanmu benar!'
                          : '💡 Jawaban belum tepat'}
                      </h3>
                      <p>{daftarLatihan[nomorSoal].pembahasan}</p>
                    </div>
                  )}

                  {!sudahDiperiksa ? (
                    <button
                      className="btn-kuis"
                      onClick={periksaLatihan}
                      disabled={jawabanUmum === null}
                    >
                      Periksa Jawaban
                    </button>
                  ) : (
                    <button className="btn-kuis" onClick={lanjutSoal}>
                      {nomorSoal === daftarLatihan.length - 1
                        ? 'Lihat Hasil'
                        : 'Soal Berikutnya →'}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="hasil-kuis">
                <h2>🏆 Latihan Selesai!</h2>
                <p>Hebat! Kamu sudah menyelesaikan semua soal.</p>

                <div className="nilai-kuis">
                  {skorLatihan} / {daftarLatihan.length}
                </div>

                <h3>
                  Nilai: {Math.round(
                    (skorLatihan / daftarLatihan.length) * 100
                  )}
                </h3>

                <p>
                  {skorLatihan === daftarLatihan.length
                    ? 'Luar biasa! Semua jawabanmu benar!'
                    : 'Terus berlatih, ya! Kamu pasti semakin mahir.'}
                </p>

                <button className="btn-kuis" onClick={mulaiLatihan}>
                  🔄 Ulangi Latihan
                </button>
              </div>
            )}
          </div>
        </main>
      )}

      {/* TOMBOL KEMBALI KE DASHBOARD */}
      {halaman !== 'dashboard' && (
        <div className="back-home">
          <button
            className="btn-kembali"
            onClick={() => {
              setHalaman('dashboard')
              setMateriAktif(null)
            }}
          >
            ← Kembali ke Dashboard
          </button>
        </div>
      )}

      <footer>
        © 2026 Pecahania — Petualangan Dunia Pecahan
      </footer>
    </div>
  )
}

export default App

