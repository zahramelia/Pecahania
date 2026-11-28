
from pathlib import Path
import re
import math
import os
from fractions import Fraction

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from dotenv import load_dotenv
from openai import OpenAI

# Memuat API Key dari file .env
load_dotenv(dotenv_path=Path(__file__).resolve().parent / ".env")

# Pengaturan DeepSeek
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY")

deepseek_client = None

if DEEPSEEK_API_KEY:
    deepseek_client = OpenAI(
        api_key=DEEPSEEK_API_KEY,
        base_url="https://api.deepseek.com"
    )
if deepseek_client:
    print("DeepSeek API Key berhasil dimuat.")
else:
    print("DeepSeek API Key belum ditemukan.")

# ==========================================
# 1. PENGATURAN APLIKASI
# ==========================================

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
        "https://pecahania.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# 2. MODEL DATA
# ==========================================

class Pertanyaan(BaseModel):
    pesan: str


# ==========================================
# 3. HALAMAN UTAMA BACKEND
# ==========================================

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


# ==========================================
# 4. FUNGSI FORMAT PECAHAN
# ==========================================

def format_pecahan(pecahan):
    if pecahan.denominator == 1:
        return str(pecahan.numerator)

    return f"{pecahan.numerator}/{pecahan.denominator}"


# ==========================================
# 5. MENGHITUNG OPERASI PECAHAN
# ==========================================

def hitung_pecahan(pertanyaan):

    pola = (
        r"(\d+\s*/\s*\d+)\s*"
        r"([+×xX*÷:\/-])\s*"
        r"(\d+\s*/\s*\d+)"
    )

    hasil_cari = re.search(pola, pertanyaan)

    if not hasil_cari:
        return None

    angka1, operasi, angka2 = hasil_cari.groups()

    angka1 = angka1.replace(" ", "")
    angka2 = angka2.replace(" ", "")

    try:
        a = Fraction(angka1)
        b = Fraction(angka2)

        if operasi == "+":
            hasil = a + b
            keterangan = "Penjumlahan pecahan"

            kpk = math.lcm(a.denominator, b.denominator)

            pembilang1 = a.numerator * (kpk // a.denominator)
            pembilang2 = b.numerator * (kpk // b.denominator)

            langkah = (
                f"1. Cari KPK dari {a.denominator} dan "
                f"{b.denominator}, yaitu {kpk}.\n"
                f"2. Ubah pecahan pertama menjadi "
                f"{pembilang1}/{kpk}.\n"
                f"3. Ubah pecahan kedua menjadi "
                f"{pembilang2}/{kpk}.\n"
                f"4. Jumlahkan pembilangnya.\n"
                f"   {pembilang1} + {pembilang2} = "
                f"{pembilang1 + pembilang2}."
            )

        elif operasi == "-":
            hasil = a - b
            keterangan = "Pengurangan pecahan"

            kpk = math.lcm(a.denominator, b.denominator)

            pembilang1 = a.numerator * (kpk // a.denominator)
            pembilang2 = b.numerator * (kpk // b.denominator)

            langkah = (
                f"1. Cari KPK dari {a.denominator} dan "
                f"{b.denominator}, yaitu {kpk}.\n"
                f"2. Ubah pecahan pertama menjadi "
                f"{pembilang1}/{kpk}.\n"
                f"3. Ubah pecahan kedua menjadi "
                f"{pembilang2}/{kpk}.\n"
                f"4. Kurangkan pembilangnya.\n"
                f"   {pembilang1} - {pembilang2} = "
                f"{pembilang1 - pembilang2}."
            )

        elif operasi in ("×", "x", "X", "*"):
            hasil = a * b
            keterangan = "Perkalian pecahan"

            langkah = (
                f"1. Kalikan pembilang: "
                f"{a.numerator} × {b.numerator}.\n"
                f"2. Kalikan penyebut: "
                f"{a.denominator} × {b.denominator}.\n"
                f"3. Hasilnya adalah "
                f"{a.numerator * b.numerator}/"
                f"{a.denominator * b.denominator}.\n"
                f"4. Sederhanakan jika memungkinkan."
            )

        else:
            if b == 0:
                return "Pecahan tidak dapat dibagi dengan nol."

            hasil = a / b
            keterangan = "Pembagian pecahan"

            langkah = (
                f"1. Pertahankan pecahan pertama, yaitu {a}.\n"
                f"2. Ubah tanda pembagian menjadi perkalian.\n"
                f"3. Balik pecahan kedua menjadi "
                f"{b.denominator}/{b.numerator}.\n"
                f"4. Kalikan kedua pecahan.\n"
                f"5. Sederhanakan hasilnya jika memungkinkan."
            )

        hasil_akhir = format_pecahan(hasil)

        return (
            "Yuk, kita kerjakan bersama!\n\n"
            f"Soal: {angka1} {operasi} {angka2}\n"
            f"Jenis operasi: {keterangan}\n\n"
            f"Langkah penyelesaian:\n{langkah}\n\n"
            f"Jadi, hasil perhitungannya adalah {hasil_akhir}.\n\n"
            "Semoga membantu memahami langkahnya!"
        )

    except (ValueError, ZeroDivisionError):
        return "Maaf, format pecahannya belum dapat dihitung."


# ==========================================
# 6. MENYELESAIKAN SOAL CERITA
# ==========================================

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
            return (
                "Jumlah bagian pada soal tidak sesuai. "
                "Coba periksa kembali, ya!"
            )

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
            f"2. Bagian yang tersisa adalah {sisa} dari "
            f"{total} bagian.\n"
            f"3. Pecahan sisanya = {sisa}/{total}.\n\n"
            f"Jadi, kue yang tersisa adalah "
            f"{format_pecahan(pecahan_sisa)}."
        )

    return None

# ==========================================
# ASISTEN AI DEEPSEEK
# ==========================================


def jawab_dengan_deepseek(pertanyaan):
    if deepseek_client is None:
        return None

    try:
        response = deepseek_client.chat.completions.create(
            model="deepseek-flash",
            messages=[
                {
                    "role": "system",
                    "content": (
                        "Kamu adalah Pecahania, tutor matematika "
                        "untuk siswa SMP. "
                        "Fokus hanya pada materi operasi bilangan "
                        "pecahan. "
                        "Gunakan bahasa Indonesia yang sederhana, "
                        "ramah, dan mudah dipahami. "
                        "Jelaskan penyelesaian secara bertahap. "
                        "Berikan contoh jika diperlukan. "
                        "Jika pertanyaan di luar materi pecahan, "
                        "arahkan siswa kembali ke materi pecahan. "
                        "Jangan mengarang hasil perhitungan."
                    )
                },
                {
                    "role": "user",
                    "content": pertanyaan
                }
            ],
            max_tokens=400,
            temperature=0.3,
            extra_body={"thinking": {"type": "disabled"}}
        )

        return response.choices[0].message.content

    except Exception as e:
        print("Kesalahan DeepSeek:", e)
        return None
    
# ==========================================
# 7. FUNGSI UTAMA ASISTEN PECAHANIA
# ==========================================

def jawab_dengan_python(pertanyaan):

    teks = pertanyaan.lower().strip()

    # Mengenali soal cerita tentang bagian kue
    pola_total = re.search(
        r"(?:dipotong|dibagi)\s+menjadi\s+(\d+)\s+bagian",
        teks
    )

    pola_dimakan = re.search(
        r"(\d+)\s+bagian\s+dimakan",
        teks
    )

    pola_memakan = re.search(
        r"(?:memakan|makan)\s+(\d+)\s+bagian",
        teks
    )

    if pola_total and (pola_dimakan or pola_memakan):
        total = int(pola_total.group(1))

        if pola_dimakan:
            dimakan = int(pola_dimakan.group(1))
        else:
            dimakan = int(pola_memakan.group(1))

        if total > 0 and 0 <= dimakan <= total:
            sisa = total - dimakan

            return (
                "Yuk, kita kerjakan bersama!\n\n"
                "Diketahui:\n"
                f"- Jumlah seluruh bagian kue = {total}.\n"
                f"- Bagian yang dimakan = {dimakan}.\n\n"
                "Penyelesaian:\n"
                f"1. Kurangkan seluruh bagian dengan bagian yang dimakan.\n"
                f"   {total} - {dimakan} = {sisa}.\n"
                f"2. Bagian yang tersisa adalah {sisa} dari {total} bagian.\n"
                f"3. Pecahan sisanya = {sisa}/{total}.\n\n"
                f"Jadi, kue yang tersisa adalah {sisa}/{total}."
            )

    # 1. Mengenali soal cerita
    hasil_cerita = jawab_soal_cerita(pertanyaan)

    if hasil_cerita:
        return hasil_cerita

    # 2. Menghitung operasi pecahan langsung
    hasil_hitung = hitung_pecahan(teks)

    if hasil_hitung:
        return hasil_hitung

    # 3. Pengurangan pecahan
    if any(kata in teks for kata in [
        "pengurangan",
        "mengurangkan",
        "dikurangi",
        "kurang pecahan",
    ]):
        return (
            "Cara Mengurangkan Pecahan dengan Penyebut Berbeda\n\n"
            "Contoh:\n"
            "3/4 - 1/2\n\n"
            "Langkah penyelesaian:\n"
            "1. Cari KPK dari 4 dan 2, yaitu 4.\n"
            "2. Samakan penyebut kedua pecahan.\n"
            "   3/4 tetap 3/4.\n"
            "   1/2 menjadi 2/4.\n"
            "3. Kurangkan pembilangnya.\n"
            "   3/4 - 2/4 = 1/4.\n\n"
            "Jadi, hasil pengurangannya adalah 1/4."
        )

    # 4. Penjumlahan pecahan
    if any(kata in teks for kata in [
        "penjumlahan",
        "menjumlahkan",
        "ditambah",
        "tambah pecahan",
    ]):
        return (
            "Cara Menjumlahkan Pecahan dengan Penyebut Berbeda\n\n"
            "Contoh:\n"
            "1/2 + 1/3\n\n"
            "Langkah penyelesaian:\n"
            "1. Cari KPK dari 2 dan 3, yaitu 6.\n"
            "2. Ubah 1/2 menjadi 3/6.\n"
            "3. Ubah 1/3 menjadi 2/6.\n"
            "4. Jumlahkan pembilangnya.\n"
            "   3/6 + 2/6 = 5/6.\n\n"
            "Jadi, hasil penjumlahannya adalah 5/6."
        )

    # 5. KPK dan menyamakan penyebut
    if any(kata in teks for kata in [
        "kpk",
        "menyamakan penyebut",
        "apa itu penyebut berbeda",
    ]):
        return (
            "Apa Itu KPK?\n\n"
            "KPK adalah Kelipatan Persekutuan Terkecil. "
            "KPK digunakan untuk membantu menyamakan penyebut pecahan.\n\n"
            "Contoh mencari KPK dari 2 dan 3:\n"
            "Kelipatan 2: 2, 4, 6, 8, ...\n"
            "Kelipatan 3: 3, 6, 9, 12, ...\n\n"
            "Kelipatan persekutuan terkecilnya adalah 6.\n"
            "Jadi, KPK dari 2 dan 3 adalah 6."
        )

    # 6. Pembagian pecahan
    if any(kata in teks for kata in [
        "pembagian pecahan",
        "membagi pecahan",
        "cara membagi",
        "apa itu pembagian",
    ]):
        return (
            "Apa Itu Pembagian Pecahan?\n\n"
            "Pembagian pecahan adalah operasi hitung untuk "
            "membagi suatu pecahan dengan pecahan lainnya.\n\n"
            "Contoh:\n"
            "1/2 : 1/4\n\n"
            "Langkah penyelesaian:\n"
            "1. Pertahankan pecahan pertama, yaitu 1/2.\n"
            "2. Ubah tanda pembagian menjadi perkalian.\n"
            "3. Balik pecahan kedua menjadi 4/1.\n"
            "4. Kalikan kedua pecahan.\n"
            "   1/2 × 4/1 = 4/2 = 2.\n\n"
            "Jadi, hasil pembagian tersebut adalah 2."
        )

    # 7. Perkalian pecahan
    if any(kata in teks for kata in [
        "perkalian pecahan",
        "mengalikan pecahan",
        "cara mengalikan",
        "apa itu perkalian",
    ]):
        return (
            "Cara Mengalikan Pecahan\n\n"
            "Contoh:\n"
            "2/3 × 1/4\n\n"
            "Langkah penyelesaian:\n"
            "1. Kalikan pembilang: 2 × 1 = 2.\n"
            "2. Kalikan penyebut: 3 × 4 = 12.\n"
            "3. Sederhanakan 2/12 menjadi 1/6.\n\n"
            "Jadi, hasil perkaliannya adalah 1/6."
        )

    # 8. Operasi hitung campuran
    if any(kata in teks for kata in [
        "operasi campuran",
        "hitung campuran",
        "operasi hitung campuran",
    ]):
        return (
            "Operasi Hitung Campuran Pecahan\n\n"
            "Operasi hitung campuran adalah perhitungan "
            "yang menggabungkan beberapa operasi matematika.\n\n"
            "Urutan pengerjaan:\n"
            "1. Kerjakan operasi dalam tanda kurung terlebih dahulu.\n"
            "2. Kerjakan perkalian dan pembagian.\n"
            "3. Kerjakan penjumlahan dan pengurangan.\n\n"
            "Ingat, kerjakan sesuai urutan operasi tersebut."
        )

    # 9. Pengertian pecahan
    if any(kata in teks for kata in [
        "apa itu pecahan",
        "pengertian pecahan",
        "arti pecahan",
        "maksud pecahan",
    ]):
        return (
            "Apa Itu Pecahan?\n\n"
            "Pecahan adalah bilangan yang menyatakan bagian "
            "dari suatu keseluruhan.\n\n"
            "Contoh: 1/2 artinya satu dari dua bagian "
            "yang sama besar."
        )

    # 10. Jenis-jenis pecahan
    if any(kata in teks for kata in [
        "jenis pecahan",
        "macam pecahan",
        "pecahan biasa",
        "pecahan campuran",
    ]):
        return (
            "Jenis-Jenis Pecahan\n\n"
            "1. Pecahan biasa, contohnya 2/3.\n"
            "2. Pecahan campuran, contohnya 1 1/2.\n"
            "3. Pecahan desimal, contohnya 0,5.\n"
            "4. Persen, contohnya 50%."
        )

    # 11. Pembilang dan penyebut
    if any(kata in teks for kata in [
        "pembilang",
        "penyebut",
        "angka atas",
        "angka bawah",
    ]):
        return (
            "Pembilang dan Penyebut\n\n"
            "Pembilang adalah angka yang berada di bagian atas "
            "pecahan.\n"
            "Penyebut adalah angka yang berada di bagian bawah "
            "pecahan.\n\n"
            "Contoh: 2/3\n"
            "- 2 adalah pembilang.\n"
            "- 3 adalah penyebut."
        )

    # 12. Pecahan senilai
    if "pecahan senilai" in teks or "nilai sama" in teks:
        return (
            "Pecahan Senilai\n\n"
            "Pecahan senilai adalah pecahan yang memiliki nilai "
            "sama meskipun pembilang dan penyebutnya berbeda.\n\n"
            "Contoh:\n"
            "1/2 = 2/4 = 3/6.\n\n"
            "Ketiganya memiliki nilai yang sama."
        )

    # 13. Menyederhanakan pecahan
    if any(kata in teks for kata in [
        "menyederhanakan",
        "sederhanakan pecahan",
    ]):
        return (
            "Cara Menyederhanakan Pecahan\n\n"
            "Pecahan disederhanakan dengan membagi pembilang "
            "dan penyebut menggunakan FPB.\n\n"
            "Contoh:\n"
            "4/8\n"
            "= (4 : 4)/(8 : 4)\n"
            "= 1/2\n\n"
            "Jadi, bentuk sederhana dari 4/8 adalah 1/2."
        )

    # 14. Pertanyaan yang belum dikenali
    return None

# ==========================================
# 8. MENGGABUNGKAN PYTHON DAN DEEPSEEK
# ==========================================

def jawab_pecahania(pertanyaan):

    # 1. Coba jawab menggunakan Python
    jawaban_python = jawab_dengan_python(pertanyaan)

    if jawaban_python:
        return jawaban_python

    # 2. Jika belum dikenali, coba DeepSeek
    jawaban_deepseek = jawab_dengan_deepseek(pertanyaan)

    if jawaban_deepseek:
        return jawaban_deepseek

    # 3. Jika DeepSeek tidak tersedia
    return (
        "Hai! Aku Pecahania, teman belajarmu! 🌷\n\n"
        "Aku bisa membantu mempelajari operasi bilangan pecahan. "
        "Silakan tanyakan tentang penjumlahan, pengurangan, "
        "perkalian, atau pembagian pecahan."
    )

# ==========================================
# 8. ENDPOINT TANYA JAWAB
# ==========================================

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

    balasan = jawab_pecahania(pertanyaan)

    return {
        "balasan": balasan
    }
