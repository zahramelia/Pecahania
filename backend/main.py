
import os
import re
import math
from fractions import Fraction

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from pydantic import BaseModel

load_dotenv()

app = FastAPI(
    title="Pecahania API",
    description="Backend aplikasi pembelajaran operasi bilangan pecahan",
    version="2.0.0"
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

class Pertanyaan(BaseModel):
    pesan: str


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



def hitung_pecahan(pertanyaan):
    pola = r"(\d+/\d+)\s*([+\-*/:÷×])\s*(\d+/\d+)"
    hasil_cari = re.search(pola, pertanyaan)

    if not hasil_cari:
        return None

    angka1, operasi, angka2 = hasil_cari.groups()

    try:
        a = Fraction(angka1)
        b = Fraction(angka2)

        if operasi == "+":
            hasil = a + b
            keterangan = "Penjumlahan pecahan"

            if a.denominator == b.denominator:
                langkah = (
                    f"Penyebut kedua pecahan sudah sama, yaitu "
                    f"{a.denominator}.\n"
                    f"Jumlahkan pembilang: "
                    f"{a.numerator} + {b.numerator}."
                )
            else:
                kpk = math.lcm(a.denominator, b.denominator)
                langkah = (
                    f"1. Cari KPK dari {a.denominator} dan "
                    f"{b.denominator}, yaitu {kpk}.\n"
                    f"2. Ubah pecahan menjadi "
                    f"{a.numerator * (kpk // a.denominator)}/{kpk} "
                    f"dan {b.numerator * (kpk // b.denominator)}/{kpk}.\n"
                    f"3. Jumlahkan pembilangnya."
                )

        elif operasi == "-":
            hasil = a - b
            keterangan = "Pengurangan pecahan"
            kpk = math.lcm(a.denominator, b.denominator)
            langkah = (
                f"1. Samakan penyebut menggunakan KPK, yaitu {kpk}.\n"
                f"2. Ubah pecahan menjadi "
                f"{a.numerator * (kpk // a.denominator)}/{kpk} "
                f"dan {b.numerator * (kpk // b.denominator)}/{kpk}.\n"
                f"3. Kurangkan pembilangnya."
            )

        elif operasi in ("*", "×"):
            hasil = a * b
            keterangan = "Perkalian pecahan"
            langkah = (
                f"1. Kalikan pembilang: "
                f"{a.numerator} × {b.numerator}.\n"
                f"2. Kalikan penyebut: "
                f"{a.denominator} × {b.denominator}.\n"
                f"3. Sederhanakan hasilnya jika memungkinkan."
            )

        else:
            if b == 0:
                return "Pecahan tidak dapat dibagi dengan nol."

            hasil = a / b
            keterangan = "Pembagian pecahan"
            langkah = (
                f"1. Balik pecahan kedua, yaitu {b}.\n"
                f"2. Ubah pembagian menjadi perkalian.\n"
                f"3. Kalikan pembilang dan penyebut.\n"
                f"4. Sederhanakan hasilnya jika memungkinkan."
            )

        hasil_akhir = (
            str(hasil.numerator)
            if hasil.denominator == 1
            else f"{hasil.numerator}/{hasil.denominator}"
        )

        return (
            "Yuk, kita kerjakan bersama!\n\n"
            f"Soal: {angka1} {operasi} {angka2}\n"
            f"Jenis operasi: {keterangan}\n\n"
            f"Langkah penyelesaian:\n{langkah}\n\n"
            f"Hasil perhitungan: {hasil_akhir}\n\n"
            "Semoga membantu memahami langkahnya!"
        )

    except (ValueError, ZeroDivisionError):
        return "Maaf, format pecahannya belum dapat dihitung."


def jawab_soal_cerita(pertanyaan):
    teks = pertanyaan.lower()

    pola_kue = (
        r"(?:dipotong|dibagi)\s+menjadi\s+(\d+)\s+bagian"
        r".*?(?:memakan|dimakan|mengambil)\s+(\d+)\s+bagian"
    )

    hasil_cari = re.search(pola_kue, teks)

    if hasil_cari:
        total = int(hasil_cari.group(1))
        dimakan = int(hasil_cari.group(2))

        if total <= 0 or dimakan > total:
            return "Jumlah bagian pada soal tidak sesuai. Coba periksa kembali, ya!"

        sisa = total - dimakan
        pecahan_sisa = Fraction(sisa, total)

        return (
            "Yuk, kita kerjakan bersama!\n\n"
            "Diketahui:\n"
            f"- Jumlah seluruh bagian kue = {total}\n"
            f"- Bagian yang dimakan = {dimakan}\n\n"
            "Penyelesaian:\n"
            f"1. Kurangkan seluruh bagian dengan bagian yang dimakan.\n"
            f"   {total} - {dimakan} = {sisa}\n"
            f"2. Bagian yang tersisa adalah {sisa} dari {total} bagian.\n"
            f"3. Pecahan sisanya = {sisa}/{total}.\n\n"
            f"Jadi, kue yang tersisa adalah "
            f"{pecahan_sisa.numerator}/{pecahan_sisa.denominator}."
        )

    return None


def jawab_dengan_python(pertanyaan):
    teks = pertanyaan.lower().strip()

    # 0. Mengenali soal cerita
    hasil_cerita = jawab_soal_cerita(pertanyaan)

    if hasil_cerita:
        return hasil_cerita

    # 1. Menghitung operasi pecahan
    hasil_hitung = hitung_pecahan(teks)

    if hasil_hitung:
        return (
            "Yuk, kita kerjakan bersama!\n\n"
            + hasil_hitung
            + "\n\nSemoga membantu memahami langkahnya!"
        )

    # 2. Pembilang dan penyebut
    if any(kata in teks for kata in [
        "pembilang", "angka atas", "angka bawah",
        "bagian pecahan"
    ]):
        return (
            "Dalam pecahan terdapat dua bagian:\n\n"
            "1. Pembilang adalah angka di atas garis pecahan.\n"
            "2. Penyebut adalah angka di bawah garis pecahan.\n\n"
            "Contoh: 2/3\n"
            "- 2 adalah pembilang.\n"
            "- 3 adalah penyebut."
        )

    # 3. Pengertian pecahan
    if any(kata in teks for kata in [
        "apa itu pecahan", "pengertian pecahan",
        "arti pecahan", "maksud pecahan"
    ]):
        return (
            "Pecahan adalah bilangan yang menyatakan "
            "bagian dari suatu keseluruhan.\n\n"
            "Contoh: 1/2 artinya satu dari dua bagian "
            "yang sama besar."
        )

    # 4. Jenis pecahan
    if any(kata in teks for kata in [
        "jenis pecahan", "macam pecahan",
        "pecahan biasa", "pecahan campuran"
    ]):
        return (
            "Ada beberapa jenis pecahan:\n\n"
            "1. Pecahan biasa, contohnya 2/3.\n"
            "2. Pecahan campuran, contohnya 1 1/2.\n"
            "3. Pecahan desimal, contohnya 0,5.\n"
            "4. Persen, contohnya 50%."
        )

    # 5. Pecahan senilai
    if any(kata in teks for kata in [
        "pecahan senilai", "nilai sama",
        "pecahan yang sama"
    ]):
        return (
            "Pecahan senilai adalah pecahan yang "
            "memiliki nilai sama meskipun angkanya berbeda.\n\n"
            "Contoh:\n"
            "1/2 = 2/4 = 3/6\n\n"
            "Ketiganya memiliki nilai yang sama."
        )

    # 6. Menyederhanakan pecahan
    if any(kata in teks for kata in [
        "menyederhanakan", "sederhanakan pecahan",
        "menyederhanakan pecahan"
    ]):
        return (
            "Menyederhanakan pecahan berarti membuat "
            "angka pembilang dan penyebut menjadi lebih kecil "
            "tanpa mengubah nilainya.\n\n"
            "Contoh:\n"
            "4/8\n"
            "= (4 : 4)/(8 : 4)\n"
            "= 1/2\n\n"
            "Jadi, bentuk sederhana dari 4/8 adalah 1/2."
        )

    # 7. KPK dan penyebut
    if any(kata in teks for kata in [
        "kpk", "menyamakan penyebut",
        "penyebut berbeda", "penyebutnya berbeda"
    ]):
        return (
            "KPK adalah Kelipatan Persekutuan Terkecil.\n\n"
            "KPK digunakan untuk menyamakan penyebut "
            "ketika menjumlahkan atau mengurangkan pecahan.\n\n"
            "Contoh KPK dari 2 dan 3:\n"
            "Kelipatan 2: 2, 4, 6, 8, ...\n"
            "Kelipatan 3: 3, 6, 9, 12, ...\n\n"
            "Jadi, KPK dari 2 dan 3 adalah 6."
        )

    # 8. Penjumlahan
    if any(kata in teks for kata in [
        "penjumlahan", "menjumlahkan",
        "ditambah", "tambah pecahan"
    ]):

        return (
            "Cara menjumlahkan pecahan:\n\n"
            "1. Periksa penyebut kedua pecahan.\n"
            "2. Jika berbeda, samakan penyebutnya.\n"
            "3. Jumlahkan pembilangnya.\n"
            "4. Sederhanakan hasil jika memungkinkan.\n\n"
            "Contoh:\n"
            "1/2 + 1/3\n"
            "= 3/6 + 2/6\n"
            "= 5/6"
        )

    # 9. Pengurangan
    if any(kata in teks for kata in [
        "pengurangan", "mengurangkan",
        "dikurangi", "kurang pecahan"
    ]):
        return (
            "Cara mengurangkan pecahan:\n\n"
            "1. Samakan penyebut jika berbeda.\n"
            "2. Kurangkan pembilangnya.\n"
            "3. Sederhanakan hasilnya.\n\n"
            "Contoh:\n"
            "3/4 - 1/4\n"
            "= 2/4\n"
            "= 1/2"
        )

    # 10. Perkalian
    if any(kata in teks for kata in [
        "perkalian", "mengalikan",
        "dikali", "kali pecahan"
    ]):
        return (
            "Cara mengalikan pecahan:\n\n"
            "1. Kalikan pembilang dengan pembilang.\n"
            "2. Kalikan penyebut dengan penyebut.\n"
            "3. Sederhanakan hasilnya.\n\n"
            "Contoh:\n"
            "1/2 x 2/3\n"
            "= (1 x 2)/(2 x 3)\n"
            "= 2/6\n"
            "= 1/3"
        )

    # 11. Pembagian
    if any(kata in teks for kata in [
        "pembagian", "membagi",
        "dibagi", "bagi pecahan"
    ]):
        return (
            "Cara membagi pecahan:\n\n"
            "1. Biarkan pecahan pertama.\n"
            "2. Ubah pembagian menjadi perkalian.\n"
            "3. Balik posisi pembilang dan penyebut "
            "pecahan kedua.\n"
            "4. Kalikan kedua pecahan.\n\n"
            "Contoh:\n"
            "1/2 : 1/4\n"
            "= 1/2 x 4/1\n"
            "= 4/2\n"
            "= 2"
        )

    # 12. Operasi campuran
    if any(kata in teks for kata in [
        "operasi campuran", "hitung campuran",
        "operasi hitung campuran"
    ]):
        
        return (
            "Operasi hitung campuran adalah soal yang "
            "memiliki lebih dari satu jenis operasi.\n\n"
            "Urutan pengerjaan:\n"
            "1. Kerjakan bagian dalam tanda kurung.\n"
            "2. Kerjakan perkalian dan pembagian.\n"
            "3. Kerjakan penjumlahan dan pengurangan.\n\n"
            "Kerjakan secara berurutan sesuai aturan operasi."
        )

    # 13. Pertanyaan belum dikenali
    return (
        "Hai! Aku Pecahania, teman belajarmu. 🌷\n\n"
        "Aku bisa membantu kamu mempelajari:\n"
        "- Pengertian dan jenis pecahan.\n"
        "- Pembilang dan penyebut.\n"
        "- Pecahan senilai.\n"
        "- Menyederhanakan pecahan.\n"
        "- KPK dan menyamakan penyebut.\n"
        "- Penjumlahan dan pengurangan.\n"
        "- Perkalian dan pembagian.\n"
        "- Operasi hitung campuran.\n\n"
        "Coba tanyakan salah satu materi tersebut, ya!"
    )


@app.post("/tanya")
def tanya_pecahan(data: Pertanyaan):
    pertanyaan = data.pesan.strip()

    if not pertanyaan:
        raise HTTPException(
            status_code=400,
            detail="Pertanyaan tidak boleh kosong."
        )

    if len(pertanyaan) > 1000:
        raise HTTPException(
            status_code=400,
            detail="Pertanyaan terlalu panjang."
        )

    balasan = jawab_dengan_python(pertanyaan)

    return {"balasan": balasan}
