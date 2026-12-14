# From Raw Data to Business Intelligence: Understanding Modern Data Warehouse Architecture

Website artikel teknis statis bergaya dokumentasi engineering modern (terinspirasi dari Stripe Docs, Vercel Docs, dan Linear) yang dibangun untuk portofolio pribadi di bidang **Data Science** dan **Data Engineering** serta tugas individu mata kuliah **Data Warehouse**.

---

## Project Overview

Proyek ini menyajikan artikel teknis komprehensif berbahasa Indonesia berjudul:

> **From Raw Data to Business Intelligence: Understanding Modern Data Warehouse Architecture**  
> *A Practical Guide to Cloud Data Warehouse, ETL/ELT, Physical Design, Implementation, and Data Mart Development.*

Website dirancang tanpa ketergantungan backend maupun build step yang rumit sehingga ringan, responsif, mendukung **Light Mode & Dark Mode**, memiliki **Table of Contents** interaktif dengan *scroll spy*, *reading progress bar*, tombol salin kode SQL dengan *syntax highlighting*, serta diagram arsitektur vektor (`.svg`) kustom.

---

## Article Scope

1. **Introduction** — Pertumbuhan data perusahaan, keterbatasan data mentah, masalah *data silos*, dan peran Data Warehouse sebagai *single source of truth*.
2. **Chapter 1: Cloud Data Warehouse & ETL/ELT** — Definisi Data Warehouse, perbandingan OLTP vs OLAP, arsitektur Cloud DW (*decoupled storage & compute*), komparasi Google BigQuery, Amazon Redshift, dan Snowflake, alur ETL vs ELT, serta contoh transformasi SQL e-commerce.
3. **Chapter 2: Physical Design & Data Warehouse Implementation** — Perancangan tabel Fact & Dimension (*grain*, *surrogate keys*, SCD Type 1/2), Star Schema vs Snowflake Schema, Partitioning & *partition pruning*, Clustering & Sort Keys, Indexing lintas teknologi database, 7 tahapan implementasi DW, DDL SQL, dan *trade-off* performa.
4. **Chapter 3: Data Mart Development** — Perbedaan DW vs Data Mart, tipe *Dependent*, *Independent*, dan *Hybrid*, arsitektur *hub-and-spoke*, siklus pengembangan, implementasi SQL Data Mart Sales & Marketing, serta kelebihan dan risikonya.
5. **Chapter 4: Practical Case Study (E-Commerce Sales Data Warehouse)** — Studi kasus *end-to-end* menghubungkan *Order System*, *Customer System*, *Product Catalog*, dan *Payment System* menuju Staging, ELT, Cloud DW, Data Mart, dan BI Dashboard lengkap dengan query analitik SQL.
6. **Conclusion & APA References** — Sintesis konseptual dan daftar pustaka resmi yang dapat diverifikasi.

---

## Technologies Used

- **HTML5** — Struktur semantik artikel teknis dan aksesibilitas.
- **CSS3** — Custom properties untuk Light/Dark theme, CSS Grid responsif, tipografi (`Inter` & `JetBrains Mono`), dan animasi transisi ringan.
- **Vanilla JavaScript** — *Scroll spy* Table of Contents, *reading progress bar*, perhitungan *reading time* dinamis, *single-pass SQL syntax highlighter*, tombol salin kode, serta toggle Dark/Light Mode dengan `localStorage`.
- **SVG** — Tujuh diagram arsitektur kustom yang tajam di semua resolusi layar.
- **GitHub Pages** — Hosting statis gratis langsung dari repositori GitHub.

---

## Project Structure

```text
data-warehouse-technical-article/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       ├── hero-architecture.svg
│       ├── cloud-dw-architecture.svg
│       ├── etl-pipeline.svg
│       ├── elt-pipeline.svg
│       ├── star-schema.svg
│       ├── data-mart-architecture.svg
│       └── ecommerce-end-to-end.svg
├── README.md
└── LICENSE
```

> **Catatan Placeholder Tautan GitHub:** Sebelum mempublikasikan ke GitHub, ganti `username` pada tautan `https://github.com/username/data-warehouse-technical-article` di `index.html` dengan username GitHub Anda sendiri.

---

## Cara Menjalankan Secara Lokal

Anda dapat membuka website ini langsung atau menjalankannya melalui server HTTP lokal agar seluruh fitur berjalan optimal:

### Opsi 1: Menggunakan Python (Direkomendasikan)
```bash
cd data-warehouse-technical-article
python -m http.server 8000
```
Kemudian buka `http://localhost:8000` di browser.

### Opsi 2: Menggunakan VS Code Live Server
1. Buka folder `data-warehouse-technical-article` di Visual Studio Code.
2. Klik kanan pada `index.html` → pilih **Open with Live Server**.

---

## Cara Deployment Menggunakan GitHub Pages

Ikuti langkah-langkah berikut untuk mempublikasikan website ini ke GitHub Pages:

1. **Buat Repository Baru di GitHub**
   - Masuk ke akun GitHub Anda, lalu klik **New repository**.
   - Beri nama repository, misalnya `data-warehouse-technical-article`, pilih **Public**, lalu klik **Create repository**.

2. **Unggah Project ke Repository**
   - Jalankan perintah berikut dari dalam folder `data-warehouse-technical-article`:
     ```bash
     git init
     git add .
     git commit -m "Initial commit: Data Warehouse technical article website"
     git branch -M main
     git remote add origin https://github.com/<username>/data-warehouse-technical-article.git
     git push -u origin main
     ```
   - *(Alternatif tanpa CLI: Anda dapat mengunggah seluruh isi folder melalui menu **Add file → Upload files** pada halaman repository GitHub).*

3. **Atur Pengaturan GitHub Pages**
   - Buka tab **Settings** pada repository GitHub Anda.
   - Di menu sebelah kiri, klik **Pages**.

4. **Pilih Branch dan Folder Deployment**
   - Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**.
   - Pada dropdown **Branch**, pilih **`main`** dan folder **`/ (root)`**, lalu klik **Save**.

5. **Pastikan Website Berhasil Dipublikasikan**
   - Tunggu sekitar 1–3 menit hingga proses build selesai (dapat dipantau melalui tab **Actions**).
   - Refresh halaman **Settings → Pages**; URL publik Anda akan muncul dengan format:  
     `https://<username>.github.io/data-warehouse-technical-article/`
   - Klik URL tersebut untuk memastikan halaman artikel, diagram SVG, CSS, dan seluruh fitur JavaScript termuat sempurna.

6. **Memperbarui Artikel Setelah Deployment**
   - Lakukan perubahan pada `index.html`, `style.css`, atau gambar SVG di komputer lokal.
   - Simpan perubahan, lalu kirim ulang ke GitHub:
     ```bash
     git add .
     git commit -m "Update article content and diagrams"
     git push origin main
     ```
   - GitHub Pages akan otomatis membangun ulang dan memperbarui halaman publik dalam hitungan menit.

---

## Author

- **Name:** Devy Roszalina Putri
- **Focus Area:** Data Science & Data Engineering
- **License:** MIT License (lihat berkas `LICENSE`)
