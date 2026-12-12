/**
 * ============================================================================
 * EDUKTI IPII ANTASARI — js/config.js
 * ATURAN KEAMANAN: File ini HANYA menyimpan URL Web App GAS publik & metadata
 * versi aplikasi. DILARANG menaruh API key, sandi, token, atau rahasia apa pun.
 * ============================================================================
 */
window.EDUKTI_CONFIG = {
  NAMA_APP: "EduKTI IPII Antasari",
  VERSI: "1.1.0",
  TANGGAL_RILIS: "12 Desember 2026",
  COPYRIGHT:
    "Copyright © 2026 EduKTI IPII UIN Antasari oleh Muhammad Alfin Ramadhan, M.A.",
  // Tempel URL Web App (/exec) dari Google Apps Script Anda di sini.
  // Biarkan kosong atau 'GANTI_URL_WEB_APP_GAS_ANDA' untuk otomatis berjalan di Mode Demo Interaktif.
  GAS_API_URL:
    "https://script.google.com/macros/s/AKfycbxJbvGI0ng-pamtcLqtjkGTjIfZIfvaAVKcJRw2Nxh_zeYNsOb5xt19V3DX2Bi4xP7C/exec",
  // Opsional: set false bila sudah terhubung ke GAS produksi agar Mode Demo tidak ditawarkan.
  IZINKAN_DEMO: false,
  CHANGELOG: [
    {
      versi: "v1.1.0",
      tanggal: "12 Desember 2026",
      ringkasan:
        "Upgrade Sertifikat A4 2-Halaman (Kop 4 Baris, Foto, JP & QR Asli), Laporan PDF Formal A4, Perbaikan YouTube Error 153, Cover Modul & Gambar Slide Custom",
      perubahan: [
        "Penomoran E-Sertifikat A4 kustom sesuai klasifikasi & format surat baku (token {NO}, {KLASIFIKASI}, {BLN}, {ROMAWI}, {THN}).",
        "Kop E-Sertifikat diperluas menjadi 4 baris resmi (Kementerian Agama, Prodi IPII, FTK, UIN Antasari Banjarmasin).",
        "Perbaikan total QR Code E-Sertifikat memakai encoder ISO/IEC 18004 asli (Reed-Solomon GF256) agar 100% dapat dipindai kamera HP.",
        "Foto profil mahasiswa 3×4, total Jam Pelajaran (JP), serta Halaman 2 Tabel Transkrip Materi & JP pada E-Sertifikat A4.",
        "Pengaturan upload Logo Favicon tab browser di Panel Admin → Branding & Tampilan.",
        "Ekspor Laporan EduKTI formal ukuran A4 PDF (bukan tampilan grid Excel) dengan kop surat, logo, nomor, alamat & tanda tangan Kaprodi yang dapat dicustom.",
        "Paginasi geser kiri/kanan + opsi tampil 5/10/15/20 soal (default 10) pada Panel Admin → Evaluasi & Soal.",
        "Perbaikan pemutar YouTube Error 153 (referrerpolicy strict-origin-when-cross-origin, youtube-nocookie & smart fallback).",
        "Cover gambar untuk Modul Pembelajaran dan Visual Slide Builder dengan unggah gambar studi kasus (custom lebar horizontal & tinggi vertikal + zoom).",
        "Status ON/OFF & keterangan Revisi (lengkap tautan ke template pengganti) pada Bank Template.",
        "Footer Copyright resmi di Frontoffice & Backoffice beserta catatan pembaruan versi interaktif.",
      ],
    },
    {
      versi: "v1.0.0",
      tanggal: "11 Desember 2026",
      ringkasan:
        "Rilis Perdana EduKTI IPII Antasari — Silabus 24 Materi, Evaluasi Pembelajaran Berwaktu & 20 Tipe Sitasi Mendeley",
      perubahan: [
        "Dashboard read-only + halaman Edit Profil & Foto Diri terpisah.",
        "24 materi mendalam berbasis Pedoman KTI UIN 2021, FTK 2022, dan Kode Etik SK Rektor No. 699/2025.",
        "Evaluasi Pembelajaran 30 soal dengan mode Quiz & Try Out berwaktu dinamis (Mudah 45d / Sedang 60d / Sulit 90d) dan feedback halaman sumber resmi.",
        "Lab Penulisan Outline (.doc/.pdf) & Generator Sitasi 20 tipe sumber Mendeley × 8 gaya sitasi LIS.",
        "Bank Template unggah .docx/.pdf, E-Sertifikat A4 otomatis, Doc Engine PIN, Bukti Thermal QR, Impor Mahasiswa CSV/XLSX & Migrasi Database.",
      ],
    },
  ],
};
