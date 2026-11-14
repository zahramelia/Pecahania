
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fractions import Fraction
import re
import math
from fractions import Fraction

app = FastAPI(
    title="Pecahania API",
    description="Backend aplikasi pembelajaran operasi bilangan pecahan",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:4173",
        "http://localhost:4173",
        "http://127.0.0.1:5173",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def beranda():
    return {
        "pesan": "Selamat datang di Pecahania API!",
        "status": "Berhasil terhubung"
    }

@app.get("/cek")
def cek_backend():
    return {
        "aplikasi": "Pecahania",
        "status": "Backend aktif"
    }

from pydantic import BaseModel

class Pertanyaan(BaseModel):
    pesan: str




@app.post("/tanya")
def tanya_pecahan(data: Pertanyaan):
    pertanyaan = data.pesan.lower().strip()

    # 1. Mengenali pembilang dan penyebut
    if "pembilang" in pertanyaan and "penyebut" in pertanyaan:
        balasan = (
            "Pembilang adalah angka di atas garis pecahan, "
            "sedangkan penyebut adalah angka di bawah garis pecahan.\n\n"
            "Contoh: 2/3\n"
            "- 2 adalah pembilang.\n"
            "- 3 adalah penyebut."
        )

    # 2. Pertanyaan tentang penyebut
    elif "penyebut boleh dijumlahkan" in pertanyaan:
        balasan = (
            "Tidak. Penyebut tidak langsung dijumlahkan.\n\n"
            "Penyebut harus disamakan terlebih dahulu, "
            "kemudian pembilang dijumlahkan.\n\n"
            "Contoh:\n"
            "1/2 + 1/3\n"
            "= 3/6 + 2/6\n"
            "= 5/6"
        )

    # 3. Mengapa penyebut harus disamakan?
    elif "mengapa" in pertanyaan and (
        "penyebut" in pertanyaan or "penjumlahan" in pertanyaan
    ):
        balasan = (
            "Penyebut harus disamakan karena penyebut menunjukkan "
            "ukuran setiap bagian pecahan.\n\n"
            "Agar bagian yang dijumlahkan memiliki ukuran sama, "
            "kita perlu menyamakan penyebut terlebih dahulu.\n\n"
            "Contoh:\n"
            "1/2 + 1/3\n"
            "= 3/6 + 2/6\n"
            "= 5/6"
        )

    # 4. Pecahan senilai
    elif "pecahan senilai" in pertanyaan:
        balasan = (
            "Pecahan senilai adalah pecahan yang memiliki nilai sama "
            "meskipun angka pembilang dan penyebutnya berbeda.\n\n"
            "Contoh:\n"
            "1/2 = 2/4 = 3/6"
        )

    # 5. Pembagian pecahan
    elif "dibalik" in pertanyaan:
        balasan = (
            "Dalam pembagian pecahan, pecahan kedua dibalik "
            "karena pembagian dapat diubah menjadi perkalian "
            "dengan kebalikan pecahan kedua.\n\n"
            "Contoh:\n"
            "1/2 ÷ 1/4\n"
            "= 1/2 × 4/1\n"
            "= 4/2\n"
            "= 2"
        )

    # 6. Pengertian KPK
    elif "kpk" in pertanyaan or "menyamakan penyebut" in pertanyaan:
        balasan = (
            "KPK adalah kelipatan persekutuan terkecil.\n\n"
            "Contoh mencari KPK dari 2 dan 3:\n"
            "Kelipatan 2: 2, 4, 6, 8\n"
            "Kelipatan 3: 3, 6, 9, 12\n\n"
            "Jadi, KPK dari 2 dan 3 adalah 6."
        )

    # 7. Menghitung operasi pecahan
    else:
        pola = r'(\d+/\d+)\s*([+\-*/:÷×])\s*(\d+/\d+)'
        hasil_cari = re.search(pola, pertanyaan)

        if hasil_cari:
            angka1, operasi, angka2 = hasil_cari.groups()

            try:
                a = Fraction(angka1)
                b = Fraction(angka2)

                if operasi == "+" or operasi == "-":
                    kpk = math.lcm(a.denominator, b.denominator)

                    pembilang1 = a.numerator * (
                        kpk // a.denominator
                    )
                    pembilang2 = b.numerator * (
                        kpk // b.denominator
                    )

                    if operasi == "+":
                        hasil = a + b
                        pembilang_hasil = pembilang1 + pembilang2
                        tanda = "+"
                    else:
                        hasil = a - b
                        pembilang_hasil = pembilang1 - pembilang2
                        tanda = "-"

                    langkah = (
                        f"KPK dari {a.denominator} dan "
                        f"{b.denominator} adalah {kpk}.\n"
                        f"= {pembilang1}/{kpk} "
                        f"{tanda} {pembilang2}/{kpk}\n"
                        f"= {pembilang_hasil}/{kpk}"
                    )

                elif operasi in ("*", "×"):
                    hasil = a * b
                    langkah = (
                        f"= ({a.numerator} × {b.numerator})/"
                        f"({a.denominator} × {b.denominator})"
                    )

                else:
                    if b == 0:
                        return {
                            "balasan": "Pecahan tidak bisa dibagi dengan nol, ya!"
                        }

                    hasil = a / b
                    langkah = (
                        f"Balik pecahan kedua:\n"
                        f"= {a.numerator}/{a.denominator} × "
                        f"{b.denominator}/{b.numerator}"
                    )

                if hasil.denominator == 1:
                    hasil_akhir = str(hasil.numerator)
                else:
                    hasil_akhir = (
                        f"{hasil.numerator}/{hasil.denominator}"
                    )

                balasan = (
                    f"Soal: {angka1} {operasi} {angka2}\n\n"
                    f"Langkah penyelesaian:\n{langkah}\n\n"
                    f"Hasil akhir: {hasil_akhir}"
                )

            except (ValueError, ZeroDivisionError):
                balasan = "Format pecahan belum tepat. Coba periksa kembali."

        else:
            balasan = (
                "Aku bisa membantu belajar operasi bilangan pecahan. "
                "Kamu bisa bertanya tentang pembilang, penyebut, "
                "KPK, pecahan senilai, atau perhitungan pecahan. 😊"
            )

    return {"balasan": balasan}
