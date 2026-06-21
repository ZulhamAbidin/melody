Tentu, ini adalah **PRD (Product Requirements Document)** yang komprehensif, terstruktur, dan siap untuk Anda *copy-paste* ke dalam editor teks atau sistem manajemen proyek Anda (seperti Notion, Jira, atau Obsidian).

---

# PRD: Platform Latihan Soal Mandiri (PPK Edition)

**Status:** In-Development | **Stack:** Next.js, NestJS, PostgreSQL, Tailwind CSS

## 1. Ringkasan Eksekutif

Platform ini merupakan aplikasi simulasi ujian daring yang dirancang untuk membantu peserta tes PPK berlatih secara efisien. Menggunakan sistem berbasis data JSON, aplikasi ini memungkinkan pembaruan materi soal secara cepat dan terstruktur.

## 2. Target Pengguna

* **User Utama:** Peserta tes seleksi PPK.
* **User Sekunder:** Admin/Konten kreator yang mengelola bank soal.

## 3. Spesifikasi Teknis & Desain

* **Frontend:** Next.js (React) dengan Tailwind CSS.
* **Backend:** Node.js (NestJS) dengan TypeScript.
* **Data Handling:** Format JSON (tervalidasi via DTO).
* **Visual Style:** Professional Glassmorphism (White base, Teal accents, High readability).
* **Caching:** Redis (untuk sesi latihan).

## 4. Fitur Utama (Core Features)

1. **Bank Soal (Modular JSON):** Sistem *ingestion* untuk file soal berbasis JSON.
2. **Mode Simulasi:** Timer hitung mundur, sistem navigasi soal, dan *state persistence* (jawaban tidak hilang saat *refresh*).
3. **Sistem Pembahasan:** Tampilan kunci jawaban dan penjelasan setelah sesi berakhir.
4. **Mode Offline (PWA):** *Service workers* untuk akses soal yang sudah terunduh.

## 5. Struktur Data (JSON Schema)

Setiap file JSON harus mengikuti skema berikut untuk validasi backend:

```json
{
  "metadata": { "kategori": "string", "version": "string" },
  "soal": [
    {
      "id": "number",
      "pertanyaan": "string",
      "pilihan": { "A": "string", "B": "string", "C": "string", "D": "string" },
      "kunci": "string",
      "pembahasan": "string"
    }
  ]
}
```

## 6. User Stories

* **Pilihan Kategori:** "Sebagai pengguna, saya ingin memilih paket soal spesifik agar latihan lebih fokus."
* **Feedback Instan:** "Sebagai pengguna, saya ingin melihat skor dan pembahasan setelah selesai agar saya bisa belajar dari kesalahan."
* **UI Nyaman:** "Sebagai pengguna, saya ingin antarmuka yang bersih dan modern (Glassmorphism) agar tidak lelah saat belajar lama."

## 7. Kebutuhan Non-Fungsional (Performance)

* **Responsivitas:** *Mobile-first approach*.
* **Kecepatan:** *Load time* < 2 detik.
* **Keamanan:** JWT-based authentication dan *rate limiting* pada API jawaban.

---

### Tips untuk implementasi di editor Anda:

1. **Folder Structure:** Buat direktori khusus `/data/questions` untuk menampung semua file JSON Anda.
2. **Validation:** Di NestJS, buatlah sebuah `Pipe` yang memvalidasi `JSON` yang di-upload agar sesuai dengan interface yang kita sepakati di poin nomor 5.
3. **UI:** Gunakan library seperti `framer-motion` untuk memberikan efek transisi halus antar soal, ini akan sangat mempercantik tampilan *Glassmorphism* Anda.

Apakah Anda sudah siap untuk mulai membangun struktur folder proyeknya, atau ingin mendiskusikan *logic* untuk kalkulasi skor akhir di backend?
