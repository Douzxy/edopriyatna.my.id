# 🚀 Roadmap & Blueprint Project Portofolio Pasar Indonesia (SaaS, POS & B2B)

Dokumen ini berisi panduan, ide proyek, dan standar teknis bernilai tinggi untuk menggantikan proyek portofolio yang masih tergolong *latihan / dummy* menjadi sistem aplikasi bisnis nyata (*production-grade*) yang relevan dengan kebutuhan industri dan klien di Indonesia.

---

## 1. Ide Proyek Unggulan

### 💡 Pilihan 1: Cloud POS & Kitchen Management System (SaaS Kasir F&B/Retail)
> **Inspirasi Produk:** Moka POS, Majoo, Pawoon  
> **Target Pengguna:** Kafe, resto, kedai kopi, toko retail UMKM di Indonesia

Bisnis F&B dan retail di Indonesia sangat bergantung pada sistem kasir yang tahan banting, cepat, dan mudah dioperasikan oleh kasir dengan tingkat literasi digital beragam.

* **Tech Stack Rekomendasi:**
  * **Frontend:** Next.js (App Router), Tailwind CSS, Lucide Icons, Shadcn UI
  * **Backend / Database:** Supabase (PostgreSQL, Supabase Realtime, Storage)
  * **Hardware/Periferal:** Web Audio API (suara notifikasi order), Web Bluetooth / Web Serial (opsional untuk printer thermal)
* **Fitur Khas Indonesia yang Wajib Ada:**
  1. **Kasir Cepat (Numpad / Barcode Mode):** Desain UI *touch-friendly* optimal untuk tablet dan layar sentuh kasir.
  2. **Manajemen Meja & Dine-In / Takeaway:** Status denah meja (*Kosong, Terisi, Reservasi*) serta fitur *split bill* (pembayaran pisah).
  3. **Kitchen Display System (KDS):** Layar khusus dapur/barista yang otomatis terupdate secara *real-time* (via Supabase Realtime / WebSockets) saat kasir menekan tombol order.
  4. **Simulasi Pembayaran QRIS Dinamis:** Integrasi sandbox Midtrans/Xendit yang memunculkan QRIS dinamis di layar kasir dengan hitung mundur expired (120 detik) dan verifikasi status instan.
  5. **Cetak Struk Thermal:** Fitur cetak ukuran 58mm / 80mm format struk belanja Indonesia (logo toko, detail item, PPN 11%, footer nomor telepon / IG).
  6. **Rekap Kas Kasir (Buka/Tutup Shift):** Pencatatan kas modal awal, total tunai, non-tunai (QRIS/Debit), dan kalkulasi otomatis selisih kas saat pergantian kasir.

---

### 💡 Pilihan 2: WhatsApp Order & Follow-Up Automation SaaS (E-Commerce UMKM)
> **Inspirasi Produk:** OrderOnline.id, Lummo/TokoTalk, Starsender, WatZap  
> **Target Pengguna:** Pemilik toko online, UMKM fashion, kosmetik, F&B kemasan

Perilaku belanja online di Indonesia lebih dari 80% bermuara di WhatsApp. Pemilik toko online sering mengalami *human error* pada konfirmasi manual transfer bank, input resi manual, dan follow-up prospek yang belum bayar.

* **Tech Stack Rekomendasi:**
  * **Frontend & Dashboard:** Next.js, Tailwind CSS, Recharts / Tremor
  * **Backend & API:** Node.js / Next.js Serverless API, Prisma ORM, PostgreSQL
  * **Integrasi Eksternal:** WhatsApp Gateway (Fonnte / Wablas API / WA Cloud API Sandbox), API Cek Ongkir (Biteship / RajaOngkir API)
* **Fitur Khas Indonesia yang Wajib Ada:**
  1. **Mini Toko Online (Link bio):** Form checkout kilat 1 halaman (Input Nama, No WhatsApp, Alamat bertingkat: Provinsi > Kota/Kab > Kecamatan > Kelurahan).
  2. **Cek Ongkir Otomatis:** Hitung tarif real kurir lokal (JNE, J&T, SiCepat, Anteraja) berdasarkan bobot gramasi produk.
  3. **Otomasi WhatsApp (Webhook Triggers):**
     * **Saat Checkout:** Otomatis kirim pesan WA: *"Halo Kak [Nama], pesanan #[ID] menunggu pembayaran sebesar Rp [Total] ke Rekening BCA..."*
     * **Setelah Terbayar:** Notifikasi konfirmasi pembayaran otomatis + tautan faktur/invoice digital.
     * **Saat Dikirim:** Notifikasi nomor resi + direct link pelacakan paket.
     * **Abandoned Cart Follow-Up:** Pengingat otomatis 3 jam setelah checkout bila belum ada pembayaran.
  4. **Dasbor Manajemen Order & Ekspor Resi:** Generator label pengiriman thermal 100x150 mm (format label kurir standar marketplace Indonesia).

---

### 💡 Pilihan 3: B2B Distribution, Invoice & Surat Jalan (Sistem Operasional Supplier)
> **Inspirasi Produk:** Jurnal by Mekari, Kledo  
> **Target Pengguna:** Distributor, supplier alat kesehatan, supplier F&B, toko bahan bangunan

Mayoritas distributor dan supplier lokal masih memakai nota rangkap 3 berkarbon yang rentan terselip, menimbulkan selisih stok gudang, dan membuat penagihan piutang terlambat berbulan-bulan.

* **Fitur Utama:**
  1. **Alur Dokumen Formal B2B:**  
     $$\text{Purchase Order (PO)} \longrightarrow \text{Surat Jalan (Delivery Order)} \longrightarrow \text{Invoice Penagihan} \longrightarrow \text{Kwitansi Lunas}$$
  2. **Term of Payment (TOP):** Pengaturan termin jatuh tempo tagihan (Cash on Delivery, TOP 14 / 30 / 60 Hari).
  3. **Aging Accounts Receivable (Umur Piutang):** Indikator visual faktur yang mendekati jatuh tempo atau sudah menunggak (*Overdue*), dilengkapi tombol *One-Click WhatsApp Payment Reminder*.
  4. **Generator PDF Siap Cetak:** Format surat jalan resmi Indonesia (kolom: Pengirim, Penerima, Sopir/Ekspedisi, stempel digital/materai, dan QR-code verifikasi berkas).
  5. **Multi-Warehouse / Multi-Gudang:** Fitur mutasi barang antar gudang utama dan depo cabang beserta riwayat log kartu stok.

---

### 💡 Pilihan 4: HRIS & Payroll Ringkas (Spesifik Regulasi Indonesia)
> **Inspirasi Produk:** Gadjian, Talenta lite  
> **Target Pengguna:** Perusahaan lokal skala kecil–menengah, yayasan, sekolah

Perusahaan lokal sangat mengapresiasi engineer yang memahami logika bisnis dan regulasi ketenagakerjaan Indonesia.

* **Fitur Utama:**
  1. **Kalkulator Payroll Otomatis:** Perhitungan Gaji Pokok, Tunjangan Jabatan, Uang Makan, dan Uang Lembur.
  2. **Potongan Regulasi Indonesia:**
     * **BPJS Ketenagakerjaan:** JKK, JKM, JHT, JP (porsi perusahaan vs porsi karyawan).
     * **BPJS Kesehatan:** 4% ditanggung perusahaan, 1% ditanggung karyawan.
     * **PPh 21 Skema TER:** Tarif Efektif Rata-rata sesuai PMK No. 168 Tahun 2023 (Kategori A, B, C).
  3. **Absensi Geofencing & Selfie:** Absensi masuk/pulang berbasis radius GPS kantor + tangkapan kamera selfie anti-fake GPS.
  4. **Slip Gaji PDF Terenkripsi:** Otomatis digenerate dalam format PDF rapi dan dapat didistribusikan langsung ke email / WhatsApp karyawan.

---

## 2. "Secret Sauce" Standar Engineer Senior

Agar reviewer, HR, atau calon klien langsung terkesan saat melihat demo aplikasi:

| Aspek | Yang Harus Dihindari | Standar Senior (Yang Wajib Dibuat) |
| :--- | :--- | :--- |
| **Login Demo** | Memaksa user register akun baru dan mengisi data kosong. | Sediakan tombol **1-Click Demo Login**: `[Login sebagai Owner]`, `[Login sebagai Kasir]`, `[Login sebagai Admin Gudang]`. |
| **Data Contoh (Mock Data)** | Menggunakan teks generik seperti `Lorem Ipsum` atau `Product 123`. | Gunakan **data riil Indonesia**: *"Kopi Susu Gula Aren 250ml (Rp 18.000)"*, *"Kecamatan Kebayoran Baru, Jakarta Selatan"*, *"BCA Virtual Account"*, *"PT Sinar Surya Abadi"*. |
| **Hak Akses (RBAC)** | Semua user bisa mengakses semua halaman tanpa batasan. | Terapkan **Role-Based Access Control**: Kasir hanya melihat transaksi & tutup kas; Owner memiliki akses ke laba kotor, HPP, dan laporan keuangan. |
| **Dokumentasi & Kasus Bisnis** | Hanya link demo tanpa penjelasan masalah. | Jelaskan dengan format: **Problem $\rightarrow$ Solution $\rightarrow$ Tech Architecture $\rightarrow$ Business Impact**. |

---

## 3. Rencana Aksi Kurasi Portofolio di `projects-data.ts`

1. **Hapus / Arsipkan Proyek Dummy / Template:**
   * Sembunyikan `portfolio-v3-douzxy`, `portfolio-v2-douzxy`, dan `squid`.
2. **Tonjolkan Proyek Nyata yang Sudah Ada:**
   * `spmb-student-one-islamic-school`: Sorot volume pendaftar, keamanan berkas pendaftaran, dan otomasi nomor ujian.
   * `haze-diva-medika`: Pertegas alur ERP (surat jalan, faktur, inventori stok medis).
3. **Bangun 1 "Hero Project" Baru:**
   * Pilih antara **Cloud POS F&B** atau **WhatsApp Commerce SaaS** sebagai proyek andalan utama dengan demo live dan kode bersih di GitHub.
