/**
 * ============================================================================
 * EDUKTI IPII ANTASARI — js/demo.js
 * Dataset Autentik (Pedoman UIN 2021, FTK 2022, SK Kode Etik 699/2025) &
 * Simulator Backend Lokal lengkap agar seluruh fitur bisa langsung diuji
 * seketika bahkan sebelum URL Google Apps Script dipasang.
 * ============================================================================
 */
(function (root) {
  'use strict';

  var NOW = new Date().toISOString();

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function buatStateAwal() {
    return {
      settings: {
        nama_app: 'EduKTI IPII Antasari',
        subjudul_app: 'Ruang Belajar Penulisan Karya Tulis Ilmiah — Prodi IPII FTK UIN Antasari Banjarmasin',
        instansi: 'UIN Antasari Banjarmasin',
        prodi: 'Ilmu Perpustakaan & Informasi Islam (FTK)',
        pedoman_uin_url: '',
        pedoman_ftk_url: '',
        sk_etika_url: '',
        min_progres_sertifikat: '100',
        allow_auto_register: 'true',
        domain_kampus: 'uin-antasari.ac.id',
        warna_primer: '#6C43CE',
        logo_url: '',
        favicon_url: '',
        cert_logo_url: '',
        cert_bg_url: '',
        cert_ttd_url: '',
        cert_kop_1: 'KEMENTERIAN AGAMA REPUBLIK INDONESIA',
        cert_kop_2: 'PROGRAM STUDI ILMU PERPUSTAKAAN DAN INFORMASI ISLAM',
        cert_kop_3: 'FAKULTAS TARBIYAH DAN KEGURUAN',
        cert_kop_4: 'UNIVERSITAS ISLAM NEGERI ANTASARI BANJARMASIN',
        cert_judul: 'SERTIFIKAT PENYELESAIAN KURIKULUM KTI',
        cert_subjudul: 'Program Studi Ilmu Perpustakaan dan Informasi Islam (IPII)',
        cert_teks_pembuka: 'Diberikan sebagai penghargaan atas ketuntasan mempelajari seluruh modul kurikulum penulisan Karya Tulis Ilmiah (Makalah, Proposal & Skripsi, Artikel Jurnal IMRAD, Sitasi & Etika AI SK Rektor No. 699/2025) kepada:',
        cert_teks_penutup: 'Dinyatakan tuntas memenuhi standar kompetensi pedoman penulisan Karya Tulis Ilmiah UIN Antasari 2021, FTK 2022, dan Kode Etik Penelitian & Publikasi 2025.',
        cert_nomor_format: 'B-{NO}/Un.14/III.1/{KLASIFIKASI}/{BLN}/{THN}',
        cert_nomor_klasifikasi: 'PP.00.9',
        cert_nomor_mulai: '1',
        cert_total_jp: '',
        cert_pejabat_nama: 'Ketua Prodi IPII FTK UIN Antasari',
        cert_pejabat_jabatan: 'Koordinator Program Studi Ilmu Perpustakaan & Informasi Islam',
        cert_pejabat_nip: '198501012015031001',
        report_logo_url: '',
        report_ttd_url: '',
        report_kop_1: 'KEMENTERIAN AGAMA REPUBLIK INDONESIA',
        report_kop_2: 'UNIVERSITAS ISLAM NEGERI ANTASARI BANJARMASIN',
        report_kop_3: 'FAKULTAS TARBIYAH DAN KEGURUAN',
        report_kop_4: 'PROGRAM STUDI ILMU PERPUSTAKAAN DAN INFORMASI ISLAM',
        report_alamat: 'Jl. A. Yani Km. 4,5 Banjarmasin 70235 • Telp. (0511) 3253939 • Website: ftk.uin-antasari.ac.id',
        report_nomor_format: 'B-{NO}/Un.14/III.1/PP.00.9/{BLN}/{THN}',
        report_judul: 'LAPORAN REKAPITULASI PROGRES & EVALUASI PEMBELAJARAN EDUKTI',
        report_kota: 'Banjarmasin',
        report_pejabat_nama: 'Ketua Prodi IPII FTK UIN Antasari',
        report_pejabat_jabatan: 'Koordinator Program Studi Ilmu Perpustakaan & Informasi Islam',
        report_pejabat_nip: '198501012015031001',
        printer_lebar: '58',
        printer_nama: 'Thermal 58mm Prodi IPII'
      },
      secrets: {
        GOOGLE_CLIENT_ID: '',
        ADMIN_EMAILS: 'dosen.ipii@uin-antasari.ac.id',
        APP_PUBLIC_URL: '',
        PEDOMAN_UIN_URL: '',
        PEDOMAN_FTK_URL: '',
        SK_ETIKA_URL: ''
      },
      users: [
        { user_id: 'USR-ADMIN-001', email: 'dosen.ipii@uin-antasari.ac.id', nama_lengkap: 'Dosen Pengampu KTI IPII', nim: '', angkatan: '', prodi: 'Prodi IPII FTK UIN Antasari', role: 'admin', status_aktif: true, last_login_at: NOW, created_at: NOW },
        { user_id: 'USR-MHS-001', email: 'nabila.azzahra@mhs.uin-antasari.ac.id', nama_lengkap: 'Nabila Azzahra', nim: '220101120014', angkatan: '2022', prodi: 'IPII FTK UIN Antasari', role: 'peserta', status_aktif: true, last_login_at: NOW, created_at: NOW },
        { user_id: 'USR-MHS-002', email: 'm.rizky.pratama@mhs.uin-antasari.ac.id', nama_lengkap: 'Muhammad Rizky Pratama', nim: '220101120027', angkatan: '2022', prodi: 'IPII FTK UIN Antasari', role: 'peserta', status_aktif: true, last_login_at: NOW, created_at: NOW },
        { user_id: 'USR-MHS-003', email: 'siti.rahmawati@mhs.uin-antasari.ac.id', nama_lengkap: 'Siti Rahmawati', nim: '230101120008', angkatan: '2023', prodi: 'IPII FTK UIN Antasari', role: 'peserta', status_aktif: true, last_login_at: NOW, created_at: NOW },
        { user_id: 'USR-MHS-004', email: 'ahmad.fauzan@mhs.uin-antasari.ac.id', nama_lengkap: 'Ahmad Fauzan', nim: '230101120041', angkatan: '2023', prodi: 'IPII FTK UIN Antasari', role: 'peserta', status_aktif: true, last_login_at: NOW, created_at: NOW },
        { user_id: 'USR-MHS-005', email: 'aulia.hasanah@mhs.uin-antasari.ac.id', nama_lengkap: 'Aulia Hasanah', nim: '240101120019', angkatan: '2024', prodi: 'IPII FTK UIN Antasari', role: 'peserta', status_aktif: true, last_login_at: NOW, created_at: NOW }
      ],
      modules: [
        { module_id: 'MOD-01', urutan: 1, kategori_kti: 'Makalah', judul_modul: 'Dasar KTI, Etika & Penggunaan AI', deskripsi_singkat: 'Orisinalitas, batas similarity FTK <=25%, parafrase, dan kode etik AI SK 699/2025.', tema_pastel: 'lavender', ikon: 'shield-check', pedoman_ref: 'SK 699/2025 & FTK 2022', cover_url: '', jp: 6, is_published: true },
        { module_id: 'MOD-02', urutan: 2, kategori_kti: 'Makalah', judul_modul: 'Sistematika Makalah (IMReDCo)', deskripsi_singkat: 'Struktur makalah 1.500–3.000 kata pola IMReDCo, rubrik penilaian & teknik analisis.', tema_pastel: 'sky', ikon: 'file-text', pedoman_ref: 'FTK 2022 & UIN 2021', cover_url: '', jp: 5, is_published: true },
        { module_id: 'MOD-03', urutan: 3, kategori_kti: 'Skripsi', judul_modul: 'Proposal & Skripsi FTK (Bab I–V)', deskripsi_singkat: 'Format A4 4-4-3-3, abstrak <=250 kata, Bab I–V/VI, bimbingan min. 8x & munaqasyah.', tema_pastel: 'mint', ikon: 'graduation-cap', pedoman_ref: 'FTK 2022', cover_url: '', jp: 6, is_published: true },
        { module_id: 'MOD-04', urutan: 4, kategori_kti: 'Skripsi', judul_modul: 'Metodologi & Keabsahan Data', deskripsi_singkat: 'Kualitatif, kuantitatif, PTK, R&D, library research, instrumen & triangulasi data.', tema_pastel: 'teal', ikon: 'compass', pedoman_ref: 'FTK 2022 & UIN 2021', cover_url: '', jp: 5, is_published: true },
        { module_id: 'MOD-05', urutan: 5, kategori_kti: 'Makalah', judul_modul: 'Sitasi APA 7th, IEEE & Transliterasi', deskripsi_singkat: 'Manajemen Zotero/Mendeley, gaya APA 7th, IEEE, Chicago 17th & transliterasi Arab–Latin.', tema_pastel: 'peach', ikon: 'quote', pedoman_ref: 'UIN 2021 & FTK 2022', cover_url: '', jp: 5, is_published: true },
        { module_id: 'MOD-06', urutan: 6, kategori_kti: 'Artikel Jurnal', judul_modul: 'Artikel Jurnal IMRAD & Publikasi', deskripsi_singkat: '13 unsur anatomi artikel, 14 tahap konversi skripsi ke jurnal & authorship SK 699/2025.', tema_pastel: 'lavender', ikon: 'book-marked', pedoman_ref: 'FTK 2022 & SK 699/2025', cover_url: '', jp: 5, is_published: true }
      ],
      lessons: [
        {
          lesson_id: 'LES-01', module_id: 'MOD-01', urutan: 1,
          judul_materi: 'Hakikat & Peta Ragam KTI UIN Antasari',
          subjudul: 'Perbedaan Makalah, Proposal, Skripsi, dan Artikel Jurnal sesuai Pedoman 2021–2022',
          durasi: '11:30', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Ragam Karya Tulis Ilmiah di FTK UIN Antasari', tag: 'UIN 2021 & FTK 2022', poin: [
              'Makalah FTK 2022: 1.500–3.000 kata (7–15 halaman), spasi 1,5, pola IMReDCo tanpa bab/kata pengantar.',
              'Proposal Skripsi FTK 2022: 10–15 halaman tanpa bab, syarat mahasiswa aktif, min. 100 SKS & lulus Metodologi Penelitian.',
              'Skripsi FTK 2022: 20.000–40.000 kata, Bab I–V (lapangan/kuantitatif/R&D) atau Bab I–VI (library research), sampul hijau (B3).',
              'Artikel Jurnal FTK 2022: 2.500–7.000 kata (5–20 halaman), 13 unsur anatomi standar OJS/SINTA.'
            ]},
            { judul: 'Empat Ciri Mutlak Tulisan Ilmiah', tag: 'Prinsip Dasar', poin: [
              'Objektif & berbasis bukti empiris/tekstual yang dapat diverifikasi ulang.',
              'Sistematis mengikuti struktur logis antar bagian (masalah -> metode -> temuan -> simpulan).',
              'Memiliki kebaruan (novelty) dan menjembatani kesenjangan riset (research gap).',
              'Tunduk pada Kode Etik Penelitian & Publikasi (SK Rektor No. 699 Tahun 2025).'
            ]},
            { judul: 'Hierarki Rujukan Pedoman Prodi IPII', tag: 'Acuan Resmi', poin: [
              'Pedoman Karya Ilmiah UIN Antasari Tahun 2021 (SK Rektor No. 722 A Tahun 2021).',
              'Buku Pedoman Karya Tulis Ilmiah FTK Tahun 2022 (SK Dekan FTK No. 127 Tahun 2022).',
              'Pedoman Kode Etik Penelitian & Publikasi UIN Antasari Tahun 2025 (SK Rektor No. 699 Tahun 2025).'
            ]}
          ],
          ringkasan_teks: 'Kenali 4 ragam KTI di Prodi IPII FTK: Makalah IMReDCo (1.500–3.000 kata), Proposal Skripsi (10–15 hlm, syarat >=100 SKS), Skripsi (Bab I–V/VI, sampul hijau B3), dan Artikel Jurnal (2.500–7.000 kata).',
          lampiran_nama: 'Ringkasan_Ragam_KTI_FTK2022.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-02', module_id: 'MOD-01', urutan: 2,
          judul_materi: '10 Jenis Plagiarisme, Batas Turnitin <=25% & Sanksi Hukum',
          subjudul: 'Aturan Turnitin FTK 2022 (hal. 9–15), UU No. 20/2003, Permendikbudristek 39/2021 & Pasal 5 SK 699/2025',
          durasi: '16:20', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Batas Similarity Turnitin FTK <=25% vs UIN <=30%', tag: 'FTK 2022 hal. 14 & 64', poin: [
              'Standar maksimal kemiripan (similarity index) di FTK UIN Antasari adalah <= 25% sebagai syarat mutlak pendaftaran ujian munaqasyah.',
              'Lebih ketat dari batas umum UIN 2021 (30%, hal. 35) demi menjamin mutu publikasi mahasiswa FTK.',
              'Pemeriksaan dilakukan oleh Tim Deteksi Plagiasi FTK bermandat LP2M.'
            ]},
            { judul: '10 Jenis Plagiarisme yang Wajib Dihindari (FTK 2022, hal. 10–12)', tag: 'Klasifikasi Plagiat', poin: [
              '1) Complete & Verbatim/Patchwork Plagiarism; 2) Paraphrasing tanpa sitasi sumber asli.',
              '3) Self-Plagiarism / Repetitive Research & Duplication / Salami Slicing.',
              '4) Secondary Source (mengutip sumber primer tanpa membaca langsung) & Invalid Source.',
              '5) Misleading Attribution / Ghost Author, Replication, dan Unethical Collaboration.'
            ]},
            { judul: '11 Bentuk Pelanggaran Etika Penelitian (SK 699/2025 Pasal 5, hal. 7–8)', tag: 'SK 699/2025', poin: [
              'Klasik: Fabrication, Falsification, Plagiarism & Self-Plagiarism, Exploitation, Injustice Authorship, Intended Careless, Duplication/Salami Slicing.',
              'Era AI (huruf h–k): membuat data/referensi palsu dengan AI, unggah data sensitif ke AI publik, tidak deklarasi AI signifikan, dan pakai luaran AI tanpa verifikasi.'
            ]},
            { judul: 'Konsekuensi Hukum & 6 Sanksi Berjenjang (FTK 2022 hal. 14–15; SK 699/2025 hal. 20)', tag: 'Sanksi Resmi', poin: [
              'UU No. 20/2003 Pasal 25 ayat (2): pencabutan gelar; Pasal 70: pidana penjara maks. 2 tahun dan/atau denda maks. Rp 200 juta.',
              'Permendikbudristek No. 39/2021 Pasal 17 & SK 699/2025 Pasal 35: 6 sanksi berjenjang mulai peringatan tertulis hingga pembatalan ijazah bagi alumni.'
            ]}
          ],
          ringkasan_teks: 'FTK 2022 (hal. 9–15, 64) menetapkan batas similarity Turnitin maksimal 25% dan memerinci 10 jenis plagiarisme. Pelanggaran FFP & AI (SK 699/2025 Pasal 5 & 35) berujung 6 sanksi berjenjang hingga pencabutan gelar/ijazah sesuai UU No. 20/2003.',
          lampiran_nama: 'Checklist_Bebas_Plagiarisme_FTK.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-03', module_id: 'MOD-01', urutan: 3,
          judul_materi: 'Kode Etik Penggunaan AI (Pasal 21–26 SK 699/2025)',
          subjudul: 'Definisi AI (Pasal 1), 7 Prinsip Etis, batas boleh-tidak Generative AI, catatan prompt & audit LP2M',
          durasi: '17:10', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Landasan & Posisi AI dalam KTI (Pasal 1, 2 & 21 SK 699/2025, hal. 4–5, 14–15)', tag: 'BAB IX SK 699/2025', poin: [
              'Pasal 2 ayat (7): penggunaan teknologi digital & AI wajib etis, transparan, dan bertanggung jawab.',
              'Pasal 21: AI hanya ALAT BANTU (brainstorming, pengecekan tata bahasa, kerangka awal); tidak boleh menggantikan berpikir kritis dan tanggung jawab penulis.'
            ]},
            { judul: 'Kewajiban Deklarasi & Dokumentasi Prompt (Pasal 22, hal. 15)', tag: 'Transparansi AI', poin: [
              'Wajib mencantumkan nama & versi perangkat AI (ChatGPT, Gemini, Copilot, Grammarly) dan tujuan penggunaannya.',
              'Simpan catatan prompt utama; AI tidak dapat diakui sebagai penulis/ko-penulis dan wajib disertai pernyataan keaslian.'
            ]},
            { judul: 'Privasi Data & Larangan Halusinasi Referensi (Pasal 23–26, hal. 15–17)', tag: 'Larangan & Audit', poin: [
              'Pasal 23: Dilarang mengunggah data sensitif/pribadi partisipan ke AI publik (wajib patuh UU PDP).',
              'Pasal 24 ayat (3)–(4): Membuat referensi/kutipan palsu dengan AI adalah PELANGGARAN ETIKA AKADEMIK BERAT.',
              'Pasal 26: Universitas berwenang melakukan audit etika & pemeriksaan acak (metadata, log) di bawah koordinasi LP2M & LPM bersama Dewan Etik.'
            ]}
          ],
          ringkasan_teks: 'SK Rektor No. 699/2025 (hal. 4–5, 7–8, 14–17): AI hanya alat bantu; wajib deklarasi nama & versi + catatan prompt (Pasal 22); dilarang unggah data sensitif (Pasal 23); referensi fiktif AI adalah pelanggaran etika berat (Pasal 24); diaudit LP2M & LPM (Pasal 26).',
          lampiran_nama: 'Form_Deklarasi_AI_SK699_2025.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-04', module_id: 'MOD-01', urutan: 4,
          judul_materi: 'Teknik Parafrase Akademik, Sintesis & Anti-Patchwriting',
          subjudul: 'Metode 4 langkah, perbandingan teks asli vs patchwriting (salah) vs parafrase ilmiah (benar)',
          durasi: '14:45', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Mengapa Sekadar Mengganti Sinonim Tetap Terdeteksi?', tag: 'Anti-Patchwriting', poin: [
              'Patchwriting (ganti kata pakai sinonim tapi struktur klausa tetap sama) termasuk plagiarisme (FTK 2022 hal. 11) dan tetap terbaca Turnitin.',
              'Parafrase sejati lahir dari pemahaman gagasan utuh lalu membangun ulang struktur kalimat sendiri.'
            ]},
            { judul: 'Metode 4 Langkah & Contoh Studi Kasus IPII', tag: 'Praktik IPII', poin: [
              '1) Baca & tutup sumber -> 2) Catat 3–5 kata kunci -> 3) Ubah pola aktif/pasif & sintesis multi-sumber -> 4) Cek akurasi makna & pasang sitasi.',
              'Contoh BENAR: "Kemudahan mahasiswa menelusuri koleksi perpustakaan sangat ditentukan oleh seberapa intuitif desain katalog daring yang tersedia (Azzahra, 2025)."'
            ]}
          ],
          ringkasan_teks: 'Hindari patchwriting. Lakukan 4 langkah parafrase: pahami & tutup sumber -> catat kata kunci -> bangun sintaksis baru -> verifikasi makna & cantumkan sitasi.',
          lampiran_nama: 'Latihan_Parafrase_Akademik.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-05', module_id: 'MOD-01', urutan: 5,
          judul_materi: 'Etika Kepenulisan (Authorship), Retensi Data & Dewan Etik',
          subjudul: 'Hak penulis pertama (Pasal 10–20), simpan data 10 tahun (Pasal 7) & banding Dewan Etik (Pasal 31–39)',
          durasi: '14:15', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Mahasiswa sebagai Penulis Pertama & Larangan Guest/Ghost Author', tag: 'Pasal 10–20 SK 699', poin: [
              'Pasal 11 ayat (5) & 13–14 (hal. 10–12): mahasiswa peneliti adalah PENULIS PERTAMA pada publikasi hasil skripsi/tesis/disertasi; pembimbing penulis pendamping.',
              'Pasal 16–17: peneliti wafat tidak boleh dihapus namanya; wajib cantumkan afiliasi home base universitas.',
              'Pasal 20 (hal. 14): melarang keras guest/gift author dan ghost author.'
            ]},
            { judul: 'Retensi Data 10 Tahun & Dewan Etik (Pasal 7 & 31–39)', tag: 'Tata Kelola Etik', poin: [
              'Pasal 7 ayat (4) (hal. 9): data penelitian wajib disimpan aman minimal 10 tahun setelah dipublikasikan.',
              'Pasal 31 & 33 (hal. 19–20): Dewan Etik Fakultas (5 orang) menangani mahasiswa; terlapor berhak maks. 2 pembela.',
              'Pasal 37 (hal. 21): keberatan tertulis maksimal 30 hari sejak keputusan diterima.'
            ]}
          ],
          ringkasan_teks: 'SK 699/2025: mahasiswa penulis pertama publikasi skripsi (Pasal 11–14), guest/ghost author dilarang (Pasal 20), retensi data >=10 tahun (Pasal 7), dan banding Dewan Etik maks. 30 hari (Pasal 37).',
          lampiran_nama: 'Panduan_Authorship_SK699.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-06', module_id: 'MOD-02', urutan: 1,
          judul_materi: 'Makalah Biasa vs Posisi & Anatomi Pola IMReDCo',
          subjudul: 'Perbandingan Pedoman UIN 2021 (hal. 9–12) vs FTK 2022 (hal. 16–19) beserta syarat referensi',
          durasi: '16:00', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Makalah Biasa vs Makalah Posisi (UIN 2021 hal. 9–10; FTK 2022 hal. 16–17)', tag: 'Jenis Makalah', poin: [
              'Makalah Biasa menelaah topik objektif; Makalah Posisi menuntut keberpihakan sikap ilmiah atas isu problematis dengan argumen kuat.',
              'Disusun langsung tanpa Kata Pengantar, Daftar Isi, dan pembagian Bab I/II/III (UIN 2021 hal. 11).'
            ]},
            { judul: 'Standar Panjang FTK 2022 vs UIN 2021 & Syarat Referensi (hal. 18–19)', tag: 'IMReDCo', poin: [
              'FTK 2022 (hal. 18): 1.500–3.000 kata (7–15 halaman) pola IMReDCo; UIN 2021 (hal. 10–12): 3.000–5.000 kata, spasi 1,5, A4 4-4-3-3 cm.',
              'Syarat referensi FTK: minimal 10 sumber, minimal 5 berbahasa internasional (Arab/Inggris), >=30% artikel jurnal <=10 tahun, dikelola via Zotero/Mendeley.'
            ]}
          ],
          ringkasan_teks: 'Makalah FTK 2022 (hal. 16–19) memakai pola IMReDCo 1.500–3.000 kata (7–15 hlm), spasi 1,5, tanpa Kata Pengantar/Bab, min. 10 referensi (5 bahasa asing, >=30% artikel jurnal <=10 tahun).',
          lampiran_nama: 'Template_Makalah_IMReDCo_FTK2022.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-07', module_id: 'MOD-02', urutan: 2,
          judul_materi: 'Merumuskan Fokus Masalah & Piramida Terbalik Pendahuluan',
          subjudul: 'Dari kondisi ideal (das sollen) dan fakta lapangan (das sein) menuju research gap topik IPII',
          durasi: '14:20', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Alur Piramida Terbalik Pendahuluan', tag: 'Struktur Logis', poin: [
              '1. Kondisi normatif / ideal (das sollen) bidang Ilmu Perpustakaan & Informasi Islam.',
              '2. Fenomena aktual / data lapangan (das sein) yang memperlihatkan masalah nyata.',
              '3. Kesenjangan kajian terdahulu (research gap) -> 4. Tujuan dan kontribusi analitis makalah.'
            ]}
          ],
          ringkasan_teks: 'Bangun pendahuluan dengan piramida terbalik (das sollen -> das sein -> research gap -> tujuan) dan fokus pada sintesis argumen.',
          lampiran_nama: 'Lembar_Kerja_Gap_Makalah.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-21', module_id: 'MOD-02', urutan: 3,
          judul_materi: 'Menulis Hasil, Pembahasan Kritis & Simpulan Makalah',
          subjudul: 'Membedakan deskripsi vs analisis, dialog literatur mutakhir & menyusun simpulan non-ringkasan',
          durasi: '13:40', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Mengubah Paparan Deskriptif Menjadi Analisis Kritis (Bobot 40%)', tag: 'Analisis Kritis', poin: [
              'Gunakan pola 3 lapis: Klaim/Temuan -> Bukti data atau kutipan jurnal mutakhir -> Interpretasi kritis penulis.',
              'Bandingkan antar-sumber, evaluasi kelebihan/kelemahan, dan sintesiskan implikasinya bagi perpustakaan Islam.'
            ]},
            { judul: 'Aturan Simpulan Ilmiah (UIN 2021 hal. 17–18)', tag: 'Penutup Tepat', poin: [
              'Simpulan BUKAN ringkasan salin-tempel pembahasan, melainkan jawaban sintesis lugas atas fokus masalah.',
              'Jangan sisipkan kutipan baru atau tabel baru di Simpulan; tutup dengan saran operasional spesifik.'
            ]}
          ],
          ringkasan_teks: 'Paparan & Analisis bernilai 40% pada makalah. Gunakan pola klaim -> bukti jurnal -> interpretasi kritis, dan tulis simpulan sebagai jawaban sintesis tanpa kutipan baru.',
          lampiran_nama: 'Panduan_Pembahasan_Simpulan_Makalah.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-08', module_id: 'MOD-02', urutan: 4,
          judul_materi: 'Rubrik Penilaian Makalah (Tabel 3.1) & Revisi Pra-Kumpul',
          subjudul: 'Bobot nilai resmi: Pendahuluan 15%, Paparan 40%, Penutup 15%, Teknik 30% (UIN 2021 hal. 13; FTK 2022 hal. 19–20)',
          durasi: '11:05', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Tabel 3.1 Standar Penilaian Makalah (UIN 2021 hal. 13 & FTK 2022 hal. 19–20)', tag: 'Rubrik Resmi', poin: [
              'Pendahuluan (15%), Paparan & Analisis (40% — bobot terbesar), Penutup (15%), dan Teknik Penulisan (30%).',
              'Audit sebelum kumpul: cek 1.500–3.000 kata, >=10 referensi (5 asing, >=30% jurnal), dan kesinkronan kutipan.'
            ]}
          ],
          ringkasan_teks: 'Tabel 3.1 (UIN 2021 hal. 13; FTK 2022 hal. 19–20): Pendahuluan 15%, Paparan & Analisis 40%, Penutup 15%, Teknik Penulisan 30%.',
          lampiran_nama: 'Rubrik_Evaluasi_Makalah_UIN2021.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-09', module_id: 'MOD-03', urutan: 1,
          judul_materi: 'Syarat Proposal Skripsi & Seminar Proposal FTK',
          subjudul: 'Struktur 10–15 halaman tanpa bab, syarat >=100 SKS, dan komposisi majelis seminar',
          durasi: '14:10', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Syarat Pengajuan Proposal Skripsi (FTK 2022)', tag: 'Administrasi', poin: [
              'Mahasiswa berstatus aktif, telah menempuh minimal 100 SKS, dan lulus mata kuliah Metodologi Penelitian.',
              'Format naskah proposal: 1 bagian utuh TANPA pembagian bab, panjang 10–15 halaman, spasi 1,5.',
              'Seminar luring dihadiri pembimbing, 1 moderator, dan 4 penanggap (1 utama + 3 umum).'
            ]}
          ],
          ringkasan_teks: 'Proposal skripsi FTK terdiri dari 1 bagian tanpa bab (10–15 halaman, spasi 1,5), disyaratkan minimal 100 SKS & lulus Metodologi Penelitian, serta diseminarkan bersama 1 moderator dan 4 penanggap.',
          lampiran_nama: 'Template_Proposal_Skripsi_FTK2022.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-10', module_id: 'MOD-03', urutan: 2,
          judul_materi: 'Format Fisik Skripsi: Margin 4-4-3-3 & Penomoran',
          subjudul: 'Kertas A4, TNR 12pt, Traditional Arabic 18pt, sampul hijau (B3) & abstrak <=250 kata',
          durasi: '16:00', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Spesifikasi Tipografi & Tata Letak (UIN 2021 & FTK 2022)', tag: 'Format Baku', poin: [
              'Kertas A4 (21 x 29,7 cm) 70–80 gr; Margin: Atas 4 cm, Kiri 4 cm, Bawah 3 cm, Kanan 3 cm.',
              'Font Latin: Times New Roman 12 pt (judul bab 14 pt bold; catatan kaki 10 pt). Font Arab: Traditional Arabic 18 pt.',
              'Spasi isi 2,0; indentasi paragraf 1,27 cm; sampul hard cover HIJAU (B3), logo UIN 3x6 cm, tahun Masehi & Hijriah.',
              'Abstrak: 1 paragraf maksimal 250 kata (spasi 1) dengan 3–5 kata kunci.'
            ]}
          ],
          ringkasan_teks: 'Format baku Skripsi FTK: A4, margin 4-4-3-3 cm, TNR 12pt (Arab 18pt), spasi 2, sampul hijau B3, abstrak maks 250 kata (1 spasi), serta daftar pustaka minimal 30 sumber (min. 5 bahasa asing).',
          lampiran_nama: 'Panduan_Margin_Penomoran_Skripsi.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-11', module_id: 'MOD-03', urutan: 3,
          judul_materi: 'Sistematika Bab I–V (Lapangan) vs Bab I–VI (Pustaka)',
          subjudul: 'Membedakan isi setiap bab untuk riset kualitatif, kuantitatif, PTK, R&D & library research',
          durasi: '18:30', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Struktur Bab I–V vs Bab I–VI', tag: 'Sistematika', poin: [
              'Bab I Pendahuluan -> Bab II Kajian Teori & Kerangka Pikir (>=80% rujukan primer 10 tahun terakhir) -> Bab III Metode -> Bab IV Hasil & Pembahasan -> Bab V Penutup.',
              'Khusus Library Research (kajian naskah, pemikiran tokoh kepustakawanan Islam, bibliometrik) menggunakan struktur Bab I–VI.'
            ]}
          ],
          ringkasan_teks: 'Skripsi lapangan FTK tersusun dalam Bab I–V (Bab II >=80% rujukan primer 10 tahun terakhir), sedangkan kajian kepustakaan (library research) menggunakan struktur Bab I–VI.',
          lampiran_nama: 'Template_Skripsi_Bab1_5_FTK2022.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-12', module_id: 'MOD-03', urutan: 4,
          judul_materi: 'Proses Pembimbingan Skripsi (Min. 8x Konsultasi)',
          subjudul: 'Peran 2 dosen pembimbing dan tata tertib Buku Konsultasi Bimbingan Skripsi',
          durasi: '11:45', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Ketentuan Pembimbingan FTK 2022', tag: 'Bimbingan', poin: [
              'Masa bimbingan ideal 6–12 bulan dengan minimal 8x konsultasi terdokumentasi di Buku Konsultasi.',
              'Pembimbing I mengawal Konten & Metodologi; Pembimbing II mengawal Bahasa & Teknik Penulisan.',
              'Gunakan menu E-Sertifikat & QR di EduKTI untuk mencetak Tiket Konsultasi ber-QR.'
            ]}
          ],
          ringkasan_teks: 'Pembimbingan skripsi FTK berlangsung 6–12 bulan dengan minimal 8x konsultasi terdokumentasi bersama Pembimbing I dan Pembimbing II.',
          lampiran_nama: 'Lembar_Konsultasi_Skripsi_FTK2022.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-13', module_id: 'MOD-03', urutan: 5,
          judul_materi: 'Ujian Munaqasyah, Bobot Nilai & Revisi 15 Hari',
          subjudul: 'Komponen penilaian sidang (4:3:3), skala huruf A+ s.d. C, dan tenggat pengesahan',
          durasi: '12:50', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Komponen Penilaian Munaqasyah FTK', tag: 'Sidang', poin: [
              'Wawasan & Teori Keilmuan (bobot 4), Metode & Hasil Penelitian (bobot 3), Bahasa/Teknik/Presentasi (bobot 3).',
              'Skala nilai: A+ (90–100 = 4,00), A (80–89,99 = 3,75), B+ (75–79,99 = 3,50), B (70–74,99 = 3,00).',
              'Revisi pascasidang wajib diselesaikan maksimal 15 hari kerja.'
            ]}
          ],
          ringkasan_teks: 'Penilaian munaqasyah FTK berbobot 4:3:3 dengan skala A+ sampai C dan tenggat revisi maksimal 15 hari kerja.',
          lampiran_nama: 'Checklist_Kesiapan_Munaqasyah.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-14', module_id: 'MOD-04', urutan: 1,
          judul_materi: 'Desain Kualitatif, Kuantitatif, PTK, R&D & Bibliometrik IPII',
          subjudul: '3 level rumusan masalah, fokus kualitatif, definisi operasional vs istilah & hipotesis (FTK 2022 hal. 37–49)',
          durasi: '18:20', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Pemetaan 5 Pendekatan Penelitian Prodi IPII (FTK 2022 hal. 37–39)', tag: 'Metodologi', poin: [
              'Kualitatif: perilaku pencarian informasi, preservasi manuskrip, layanan pemustaka.',
              'Kuantitatif: uji kepuasan layanan OPAC/SLiMS, indeks literasi informasi (statistik).',
              'PTK & R&D: pengembangan sistem repositori, katalog digital, modul literasi.',
              'Bibliometrik / Library Research (Bab I–VI): pemetaan tren publikasi & literatur Islam.'
            ]},
            { judul: 'Rumusan Masalah (3 Level) vs Fokus Penelitian (FTK 2022 hal. 42–49)', tag: 'Bab I Kritis', poin: [
              'Kuantitatif memakai Definisi Operasional, Rumusan Masalah (Deskriptif/Komparatif/Asosiatif), dan Hipotesis Ha/H0.',
              'Kualitatif memakai Definisi Istilah dan Fokus Penelitian (dapat berbentuk pernyataan, UIN 2021 hal. 28–29).'
            ]}
          ],
          ringkasan_teks: 'FTK 2022 (hal. 37–49): selaraskan pendekatan riset IPII; bedakan Definisi Operasional + 3 level Rumusan Masalah + Hipotesis Ha/H0 vs Definisi Istilah + Fokus Penelitian.',
          lampiran_nama: 'Matriks_Pemilihan_Metodologi_IPII.xlsx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-22', module_id: 'MOD-04', urutan: 2,
          judul_materi: 'Instrumen, Teknik Pengumpulan & Analisis Data Riset IPII',
          subjudul: 'Kisi-kisi instrumen dari Bab II, skala Likert, wawancara & alur Miles-Huberman (FTK 2022 hal. 52–56)',
          durasi: '15:40', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Kisi-Kisi Instrumen & Teknik Pengumpulan Data (FTK 2022 hal. 52–54)', tag: 'Instrumen', poin: [
              'Butir angket/wawancara wajib diturunkan dari dimensi teori Bab II (teori sebagai "pisau" analisis, UIN 2021 hal. 29).',
              'Kuantitatif lazim memakai kuesioner skala Likert 4–5 titik; kualitatif memakai wawancara semi-terstruktur, observasi, dan dokumentasi.'
            ]},
            { judul: 'Analisis Data Kuantitatif, Kualitatif & Bibliometrik', tag: 'Analisis', poin: [
              'Kuantitatif: deskriptif & inferensial (uji asumsi klasik -> korelasi/regresi/uji-t SPSS/JASP).',
              'Kualitatif: kondensasi/reduksi data -> penyajian data -> penarikan & verifikasi simpulan (Miles-Huberman).'
            ]}
          ],
          ringkasan_teks: 'Turunkan instrumen dari indikator Bab II, pilih analisis statistik atau reduksi-penyajian-verifikasi data secara selaras dengan desain riset.',
          lampiran_nama: 'Template_Kisi_Kisi_Instrumen_IPII.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-15', module_id: 'MOD-04', urutan: 3,
          judul_materi: 'Validitas Instrumen & 4 Kriteria Keabsahan Data',
          subjudul: 'Uji validitas/reliabilitas kuantitatif vs Kredibilitas, Transferabilitas, Dependabilitas, Konfirmabilitas (FTK 2022 hal. 56)',
          durasi: '15:15', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Keabsahan Data Kuantitatif vs 4 Kriteria Kualitatif (FTK 2022 hal. 56)', tag: 'Kredibilitas', poin: [
              'Kuantitatif: expert judgment, uji validitas konstruk (r hitung > r tabel), dan reliabilitas Cronbach Alpha >= 0,70.',
              'Kualitatif: 1) Kredibilitas (triangulasi sumber/teknik/waktu & member check), 2) Transferabilitas, 3) Dependabilitas, 4) Konfirmabilitas.',
              'Lindungi privasi informan sesuai SK 699/2025 Pasal 23.'
            ]}
          ],
          ringkasan_teks: 'FTK 2022 (hal. 56): validitas-reliabilitas untuk kuantitatif serta 4 kriteria keabsahan (Kredibilitas, Transferabilitas, Dependabilitas, Konfirmabilitas) untuk kualitatif.',
          lampiran_nama: 'Panduan_Triangulasi_Validitas.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-16', module_id: 'MOD-05', urutan: 1,
          judul_materi: 'Zotero/Mendeley, 8 Gaya Sitasi LIS & Aturan Daftar Pustaka',
          subjudul: 'Min. 30 referensi skripsi, hanging indent 1,27 cm, aturan et al. & 3-em dash (UIN 2021 hal. 54–64)',
          durasi: '17:40', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Standar Daftar Pustaka UIN 2021 (hal. 54–64)', tag: 'Sitasi', poin: [
              'Skripsi min. 30 sumber (5 asing), Tesis min. 50 (15 asing), Disertasi min. 125 (25 asing); hanging indent 1,27 cm.',
              '4+ pengarang: footnote memakai et al./dkk., Daftar Pustaka mencantumkan semua nama pengarang; pengarang sama berurutan memakai 3-em dash (———).',
              'Nama Arab "al-" tidak masuk huruf A (al-Ghazâlî masuk huruf G). Gunakan Zotero/Mendeley & Lab Sitasi 20 jenis sumber di EduKTI.'
            ]}
          ],
          ringkasan_teks: 'UIN 2021 (hal. 54–64): Skripsi min. 30 sumber (5 asing), hanging indent 1,27 cm, 4+ pengarang lengkap di daftar pustaka, dan awalan al- tidak masuk abjad A.',
          lampiran_nama: 'Panduan_Zotero_Mendeley_APA7.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-17', module_id: 'MOD-05', urutan: 2,
          judul_materi: 'Pedoman Transliterasi Arab–Indonesia UIN Antasari',
          subjudul: 'SKB 2 Menteri: vokal panjang, al- syamsiyah, syiddah, ta marbûthah & tokoh Nusantara (UIN 2021 hal. 65–68)',
          durasi: '14:10', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Kaidah Transliterasi Arab–Latin (UIN 2021 Bab X, hal. 65–68)', tag: 'Transliterasi', poin: [
              'Vokal panjang (madd): â/ā, î/ī, û/ū.',
              'Kata sandang al- selalu ditulis "l" termasuk sebelum huruf syamsiyah (al-rijâl bukan ar-rijâl) dan syiddah tidak digandakan (al-dharûrah).',
              'Ta marbûthah ditulis /h/ saat berdiri sendiri atau diikuti na‘t, dan /t/ saat idhâfah dengan ism. Tokoh Nusantara ditulis lazim (Abdussamad al-Palimbani).'
            ]}
          ],
          ringkasan_teks: 'Patuhi pedoman transliterasi Arab–Indonesia UIN 2021 Bab X (hal. 65–68): al- selalu ditulis "l", syiddah tidak digandakan setelah al- syamsiyah, ta marbûthah jadi /h/ atau /t/.',
          lampiran_nama: 'Tabel_Transliterasi_UIN_Antasari.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-19', module_id: 'MOD-05', urutan: 3,
          judul_materi: 'Kaidah Bahasa Ilmiah, Ejaan Baku & Kutipan Langsung',
          subjudul: 'Aturan kutipan <=2 vs >=3 baris, elipsis, [sic], di/ke, 12 kata padu pun & kata asing (UIN 2021 hal. 38–44, 50–53)',
          durasi: '15:30', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Kaidah Kutipan Langsung (UIN 2021 Bab IX, hal. 50–53)', tag: 'Kutipan', poin: [
              'Kutipan langsung <= 2 baris: masuk dalam teks diapit tanda kutip ganda.',
              'Kutipan langsung >= 3 baris: paragraf tersendiri, spasi 1, tanpa tanda kutip, menjorok 0,63 cm.',
              'Elipsis (...) tengah kalimat vs (....) akhir kalimat; tanda [sic] menandakan kesalahan berasal dari sumber asli.'
            ]},
            { judul: 'Bahasa & Ejaan Akademik (UIN 2021 Bab VII, hal. 38–44)', tag: 'Bahasa Baku', poin: [
              'Gunakan "penulis/peneliti", hindari "saya/kami". Bedakan kata depan di/ke (dipisah) vs awalan di-/ke- (disambung).',
              'Partikel "pun" dipisah (apa pun), kecuali 12 kata padu baku (adapun, walaupun, meskipun, maupun, dll.).',
              'Imbuhan pada kata asing dihubungkan dengan tanda hubung (di-upload, men-charter).'
            ]}
          ],
          ringkasan_teks: 'UIN 2021 Bab VII (hal. 38–44) & Bab IX (hal. 50–53): kutipan langsung >=3 baris terpisah 1 spasi menjorok 0,63 cm; pakai [sic] untuk kesalahan asli; bedakan di/ke kata depan vs imbuhan.',
          lampiran_nama: 'Ringkasan_Ejaan_Kutipan_UIN2021.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-23', module_id: 'MOD-05', urutan: 4,
          judul_materi: 'Kutipan Ayat Al-Qur\'an, Hadis & Kitab Klasik dalam KTI IPII',
          subjudul: 'Format Q.S. al-Baqarah/2: 127., font Arab 18pt, terjemahan resmi & penulisan turats (UIN 2021 hal. 52–54)',
          durasi: '13:15', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Format Baku Pengutipan Al-Qur\'an & Hadis (UIN 2021 hal. 52–54)', tag: 'Sumber Islam', poin: [
              'Penulisan rujukan surah & ayat: Q.S. al-Baqarah/2: 127. dengan font Traditional Arabic 18 pt (FTK 2022 hal. 60) dan terjemahan resmi Kemenag RI.',
              'Kutipan hadis menyertakan matan Arab, terjemahan, serta sumber kitab muktabar lengkap (mukharrij, kitab, bab, nomor hadis, juz/halaman).'
            ]}
          ],
          ringkasan_teks: 'UIN 2021 (hal. 52–54): kutipan Al-Qur\'an memakai format Q.S. al-Baqarah/2: 127. dengan terjemahan Kemenag RI; sumber hadis dan kitab klasik dicantumkan lengkap.',
          lampiran_nama: 'Panduan_Kutipan_Quran_Hadis_UIN2021.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-18', module_id: 'MOD-06', urutan: 1,
          judul_materi: '13 Unsur Anatomi Artikel Jurnal & Standar Mutu SINTA',
          subjudul: 'Permenristekdikti 9/2018, judul maks 14/10 kata, Pendahuluan <=20% & rujukan >80% primer (FTK 2022 hal. 21–28)',
          durasi: '17:00', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: '13 Unsur Anatomi Artikel Jurnal (FTK 2022, hal. 23–28)', tag: 'Artikel Jurnal', poin: [
              'Judul maks 14 kata ID / 10 kata EN, Nama tanpa gelar, Afiliasi & Email, Abstrak 1 paragraf + 3–5 Kata Kunci urut abjad.',
              'Pendahuluan maks 20% panjang naskah, Metode, Hasil, Pembahasan, Simpulan, Pengakuan, Daftar Pustaka (>80% primer <=10 tahun, buku <20%).',
              'Mahasiswa wajib tercatat sebagai Penulis Pertama pada publikasi skripsi (Pasal 11 SK 699/2025).'
            ]}
          ],
          ringkasan_teks: 'Artikel jurnal FTK 2022 (hal. 21–28) memuat 13 unsur IMRAD, Pendahuluan <=20%, >80% rujukan primer mutakhir (<20% buku teks), dengan mahasiswa sebagai penulis pertama.',
          lampiran_nama: 'Template_Artikel_Jurnal_IMRAD_SINTA.docx', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-24', module_id: 'MOD-06', urutan: 2,
          judul_materi: '14 Tahap Konversi Skripsi Menjadi Artikel Jurnal SINTA',
          subjudul: 'Menyuling naskah 20.000–40.000 kata menjadi artikel tajam 2.500–7.000 kata (FTK 2022 hal. 29)',
          durasi: '14:50', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: '14 Tahap Konversi Skripsi -> Artikel Jurnal (FTK 2022 hal. 29)', tag: 'Konversi Skripsi', poin: [
              'Skripsi (20.000–40.000 kata) disuling menjadi artikel jurnal (2.500–7.000 kata) berfokus pada 1–2 temuan paling novelti.',
              'Langkah inti: pilih jurnal sesuai Focus & Scope -> ikuti template OJS -> padatkan Pendahuluan <=20% -> perdalam Pembahasan -> cek Turnitin <=20–25% -> submit OJS.'
            ]}
          ],
          ringkasan_teks: 'FTK 2022 (hal. 29): 14 tahap konversi skripsi (20.000–40.000 kata) ke artikel jurnal (2.500–7.000 kata) untuk mencegah Desk Rejection.',
          lampiran_nama: 'Checklist_14_Tahap_Konversi_Jurnal.pdf', lampiran_url: '', is_published: true
        },
        {
          lesson_id: 'LES-20', module_id: 'MOD-06', urutan: 3,
          judul_materi: 'Alur OJS UIN Antasari & 14 Istilah Kunci Publikasi',
          subjudul: 'Portal jurnal.uin-antasari.ac.id & 14 istilah OJS (FTK 2022 hal. 30; UIN 2021 hal. 18)',
          durasi: '12:40', tipe_media: 'slides', video_url: '',
          slides: [
            { judul: 'Alur & 14 Istilah OJS (FTK 2022 hal. 30 & UIN 2021 hal. 18)', tag: 'OJS Publikasi', poin: [
              'Portal resmi: https://jurnal.uin-antasari.ac.id/ berbasis OJS.',
              'Alur: Submission -> Desk Screening (cegah Desk Rejection) -> In Review -> Revision Required -> Accepted Submission -> Proofreading -> Published.'
            ]}
          ],
          ringkasan_teks: 'Kenali alur OJS dan 14 istilah kunci OJS (FTK 2022 hal. 30: Open Access, APC, Desk Rejection, In Review, Revision Required, Accepted Submission, Proofreading).',
          lampiran_nama: 'Panduan_OJS_Dan_Dewan_Etik.pdf', lampiran_url: '', is_published: true
        }
      ],
      progress: [
        { user_id: 'USR-MHS-001', lesson_id: 'LES-01', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-02', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-03', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-04', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-05', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-06', module_id: 'MOD-02', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-07', module_id: 'MOD-02', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-08', module_id: 'MOD-02', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-09', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-10', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-11', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-12', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-13', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-14', module_id: 'MOD-04', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-001', lesson_id: 'LES-16', module_id: 'MOD-05', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-01', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-02', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-03', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-06', module_id: 'MOD-02', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-07', module_id: 'MOD-02', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-09', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-10', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-11', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-14', module_id: 'MOD-04', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-16', module_id: 'MOD-05', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-002', lesson_id: 'LES-18', module_id: 'MOD-06', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-003', lesson_id: 'LES-01', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-003', lesson_id: 'LES-02', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-003', lesson_id: 'LES-06', module_id: 'MOD-02', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-003', lesson_id: 'LES-07', module_id: 'MOD-02', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-003', lesson_id: 'LES-09', module_id: 'MOD-03', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-003', lesson_id: 'LES-16', module_id: 'MOD-05', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-004', lesson_id: 'LES-01', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-004', lesson_id: 'LES-02', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-004', lesson_id: 'LES-03', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW },
        { user_id: 'USR-MHS-005', lesson_id: 'LES-01', module_id: 'MOD-01', status: 'Selesai', updated_at: NOW }
      ],
      chats: [
        { chat_id: 'CHT-1', module_id: 'MOD-01', user_id: 'USR-MHS-001', nama_pengirim: 'Nabila Azzahra', role_pengirim: 'peserta', pesan: 'Assalamualaikum Pak/Bu, jika saya memakai AI hanya untuk mengecek ejaan EYD dan merapikan kalimat abstrak bahasa Inggris, apakah tetap wajib dicantumkan di lembar deklarasi?', attachment_tag: 'Sitasi', attachment_ref: 'SK 699/2025 Pasal 22', created_at: NOW },
        { chat_id: 'CHT-2', module_id: 'MOD-01', user_id: 'USR-ADMIN-001', nama_pengirim: 'Dosen Pengampu KTI IPII', role_pengirim: 'admin', pesan: 'Waalaikumsalam Nabila. Betul sekali! Sesuai Pasal 22 SK Rektor No. 699/2025, cantumkan nama & versi perangkat AI serta tujuan penyuntingan bahasanya, dan jangan unggah data sensitif partisipan.', attachment_tag: 'File', attachment_ref: 'Form_Deklarasi_AI_SK699_2025.docx', created_at: NOW },
        { chat_id: 'CHT-3', module_id: 'MOD-03', user_id: 'USR-MHS-002', nama_pengirim: 'Muhammad Rizky Pratama', role_pengirim: 'peserta', pesan: 'Izin bertanya terkait skripsi kajian literatur bibliometrik di Prodi IPII, apakah memakai struktur Bab I–V atau Bab I–VI sesuai Pedoman FTK 2022?', attachment_tag: 'File', attachment_ref: 'Pedoman FTK 2022', created_at: NOW }
      ],
      outlines: [
        {
          outline_id: 'OUT-DEMO-1', user_id: 'USR-MHS-001', jenis_kti: 'Skripsi',
          judul_rencana: 'Pengaruh Literasi Informasi Digital dan Kualitas Layanan SLiMS terhadap Kepuasan Pemustaka di Perpustakaan UIN Antasari Banjarmasin',
          latar_belakang_gap: 'Transformasi katalog digital perpustakaan perguruan tinggi Islam menuntut tingkat literasi informasi pemustaka yang tinggi. Studi terdahulu umumnya meneliti kualitas layanan OPAC secara terpisah tanpa menguji interaksi literasi informasi mahasiswa di lingkungan PTKIN Kalimantan Selatan (research gap).',
          rumusan_masalah: '1. Bagaimana tingkat literasi informasi digital mahasiswa Prodi IPII?\n2. Bagaimana kualitas layanan SLiMS di Perpustakaan UIN Antasari?\n3. Seberapa besar pengaruh literasi informasi digital dan kualitas layanan SLiMS terhadap kepuasan pemustaka?',
          metode_penelitian: 'Kuantitatif deskriptif korelasional, populasi mahasiswa aktif FTK, sampel random proporsional (Slovin), instrumen kuesioner Likert teruji validitas & Cronbach Alpha >= 0,70, analisis regresi linier berganda.',
          kata_kunci: 'kepuasan pemustaka; literasi informasi; perpustakaan perguruan tinggi; SLiMS',
          daftar_pustaka: 'Creswell, J. W., & Creswell, J. D. (2023). Research design: Qualitative, quantitative, and mixed methods approaches (6th ed.). SAGE.',
          created_at: NOW, updated_at: NOW
        }
      ],
      resources: [
        {
          resource_id: 'RES-01', kategori: 'Makalah', urutan: 1, status_aktif: 'aktif', revisi_ke_id: '', catatan_status: 'Template resmi berlaku aktif',
          judul_template: 'Template Makalah Ilmiah Pola IMReDCo (FTK 2022)',
          deskripsi: 'Kerangka baku makalah 1.500–3.000 kata (7–15 halaman), spasi 1,5, tanpa bab/kata pengantar, min. 10 referensi.',
          pedoman_ref: 'Pedoman KTI FTK 2022', drive_url: '',
          konten_teks: 'JUDUL MAKALAH ILMIAH (SINGKAT, PADAT, MAKSIMAL 14 KATA)\n\nNama Mahasiswa (NIM)\nProgram Studi Ilmu Perpustakaan dan Informasi Islam — FTK UIN Antasari Banjarmasin\n\nA. PENDAHULUAN (INTRODUCTION)\n1. Konteks ideal topik dalam bidang Ilmu Perpustakaan & Informasi Islam.\n2. Fenomena/masalah aktual beserta data pendukung.\n3. Kesenjangan kajian (research gap) dan tujuan makalah.\n\nB. METODE KAJIAN (METHOD)\nJelaskan jenis kajian (studi literatur sistematis / observasi ringkas), sumber data, dan teknik analisis.\n\nC. HASIL DAN PEMBAHASAN (RESULT & DISCUSSION)\n1. Subtopik Temuan & Analisis Kritis.\n2. Dialog Temuan dengan Literatur Terdahulu.\n\nD. SIMPULAN (CONCLUSION)\nJawaban lugas atas fokus masalah + saran aplikatif.\n\nDAFTAR PUSTAKA\n(Min. 10 sumber, min. 5 bahasa asing, >=30% artikel jurnal <=10 tahun terakhir — APA 7th / Chicago 17th)'
        },
        {
          resource_id: 'RES-02', kategori: 'Skripsi', urutan: 2, status_aktif: 'aktif', revisi_ke_id: '', catatan_status: 'Template resmi berlaku aktif',
          judul_template: 'Template Proposal & Skripsi Lengkap Bab I–V (FTK 2022)',
          deskripsi: 'Format lengkap margin 4-4-3-3 cm, A4, TNR 12pt, Arab 18pt, abstrak <=250 kata, sampul hijau B3, dan struktur Bab I–V.',
          pedoman_ref: 'Pedoman KTI FTK 2022 & UIN 2021', drive_url: '',
          konten_teks: 'SISTEMATIKA SKRIPSI PRODI IPII — FTK UIN ANTASARI BANJARMASIN\nKertas A4 | Margin 4-4-3-3 cm | TNR 12 pt | Arab Traditional Arabic 18 pt | Spasi 2 | Sampul Hijau (B3)\n\nBAGIAN AWAL (Romawi kecil tengah bawah)\n- Sampul (Logo UIN 3x6 cm, Tahun Masehi & Hijriah)\n- Pernyataan Keaslian & Deklarasi Etika AI (SK 699/2025)\n- Persetujuan & Pengesahan Tim Penguji\n- Abstrak (<=250 kata, 1 spasi, 3–5 Kata Kunci)\n- Kata Pengantar, Daftar Isi/Tabel/Gambar, Transliterasi\n\nBAB I PENDAHULUAN (Latar Belakang, Definisi Operasional, Rumusan Masalah, Tujuan, Signifikansi, Penelitian Terdahulu, Hipotesis/Asumsi, Sistematika)\nBAB II KAJIAN TEORI & KERANGKA PIKIR (>=80% rujukan primer 10 tahun terakhir)\nBAB III METODE PENELITIAN (Jenis/Pendekatan, Desain, Setting, Populasi/Sampel, Data & Sumber, TPD, Instrumen, Analisis, Keabsahan)\nBAB IV HASIL PENELITIAN & PEMBAHASAN\nBAB V PENUTUP (Simpulan & Saran)\n\nDAFTAR PUSTAKA (Min. 30 sumber, min. 5 bahasa asing, hanging indent 1,27 cm)\nLAMPIRAN (Instrumen, Izin Riset, Turnitin <=25%, Buku Konsultasi >=8x)'
        },
        {
          resource_id: 'RES-03', kategori: 'Artikel Jurnal', urutan: 3, status_aktif: 'aktif', revisi_ke_id: '', catatan_status: 'Template resmi berlaku aktif',
          judul_template: 'Template Artikel Jurnal IMRAD SINTA/Scopus (FTK 2022)',
          deskripsi: '13 unsur anatomi artikel 2.500–7.000 kata siap submit OJS UIN Antasari / SINTA (>80% rujukan primer).',
          pedoman_ref: 'Pedoman KTI FTK 2022', drive_url: '',
          konten_teks: 'JUDUL ARTIKEL JURNAL (MAKS 14 KATA ID / 10 KATA EN)\nNama Penulis Pertama (Mahasiswa)*, Pembimbing I, Pembimbing II\nProdi IPII FTK UIN Antasari Banjarmasin | *email@mhs.uin-antasari.ac.id\n\nABSTRAK (1 paragraf, 150–250 kata: konteks, gap, tujuan, metode, hasil, kontribusi)\nKata Kunci: istilah 1; istilah 2; istilah 3; istilah 4 (urut abjad)\n\n1. PENDAHULUAN (Maks. 20% panjang naskah)\n2. METODE PENELITIAN\n3. HASIL DAN PEMBAHASAN\n4. SIMPULAN\nPENGAKUAN & DEKLARASI ETIKA AI (SK 699/2025)\nDAFTAR PUSTAKA (>80% artikel jurnal primer <=10 tahun, buku <20%, sertakan DOI)'
        },
        {
          resource_id: 'RES-04', kategori: 'Checklist', urutan: 4, status_aktif: 'aktif', revisi_ke_id: '', catatan_status: 'Template resmi berlaku aktif',
          judul_template: 'Checklist Uji Mandiri Pra-Submit & Pra-Munaqasyah',
          deskripsi: '10 poin audit wajib sebelum cek Turnitin, seminar proposal, atau mendaftar ujian munaqasyah FTK.',
          pedoman_ref: 'FTK 2022, UIN 2021 & SK 699/2025', drive_url: '',
          konten_teks: 'CHECKLIST UJI MANDIRI KTI PRODI IPII FTK UIN ANTASARI\n[ ] 1. Skor Similarity Turnitin <= 25% (Tim FTK).\n[ ] 2. Margin tepat 4-4-3-3 cm pada kertas A4.\n[ ] 3. Font TNR 12 pt & Traditional Arabic 18 pt konsisten.\n[ ] 4. Abstrak <= 250 kata, spasi 1, 3–5 kata kunci.\n[ ] 5. Penomoran Romawi (awal) & Arab kanan atas / tengah bawah awal bab.\n[ ] 6. Jumlah referensi >= 10 (Makalah) / >= 30 (Skripsi, min. 5 asing).\n[ ] 7. Seluruh sitasi disusun via Zotero/Mendeley & bebas halusinasi AI.\n[ ] 8. Transliterasi Arab–Indonesia sesuai SKB 2 Menteri.\n[ ] 9. Konsultasi bimbingan skripsi >= 8 kali tercatat.\n[ ] 10. Pernyataan Keaslian & Deklarasi AI (SK 699/2025) ditandatangani.'
        },
        {
          resource_id: 'RES-05', kategori: 'Etika & AI', urutan: 5, status_aktif: 'aktif', revisi_ke_id: '', catatan_status: 'Template resmi berlaku aktif',
          judul_template: 'Pernyataan Keaslian & Deklarasi Etika AI (SK 699/2025)',
          deskripsi: 'Format resmi pernyataan orisinalitas dan transparansi penggunaan AI sesuai BAB IX Pasal 21–26 SK 699/2025.',
          pedoman_ref: 'SK Rektor No. 699 Tahun 2025', drive_url: '',
          konten_teks: 'SURAT PERNYATAAN KEASLIAN TULISAN & DEKLARASI PENGGUNAAN AI\n(SK Rektor UIN Antasari Banjarmasin No. 699 Tahun 2025)\n\nNama / NIM : ........................ / ........................\nProdi      : Ilmu Perpustakaan dan Informasi Islam (FTK)\nJudul KTI  : ........................................................\n\nMenyatakan bahwa:\n1. Naskah ini asli karya saya sendiri, bebas FFP & plagiarisme, similarity Turnitin <= 25%.\n2. Seluruh rujukan diverifikasi keberadaannya secara langsung.\n3. Deklarasi AI (Pasal 22): [ ] Tidak menggunakan AI  [ ] Menggunakan AI sebagai alat bantu (Nama/Versi: .........; Tujuan: .........) tanpa mengunggah data sensitif.\n\nBanjarmasin, .................... 2026\nYang menyatakan,\n(Nama Lengkap & NIM)'
        }
      ],
      quizAttempts: [],
      quizQuestions: [
        { soal_id: 'QST-01', urutan: 1, kategori: 'Etika & AI', modul_id: 'MOD-01', link_materi_id: 'LES-02', pertanyaan: 'Berapakah batas maksimal skor kemiripan (similarity index) Turnitin yang ditetapkan FTK UIN Antasari sebagai syarat pendaftaran ujian munaqasyah skripsi?', opsi: ['Maksimal 15%', 'Maksimal 25%', 'Maksimal 30%', 'Maksimal 35%'], kunci_idx: 1, pembahasan: 'Berdasarkan Buku Pedoman KTI FTK 2022, pemeriksaan plagiasi dilakukan oleh tim FTK yang mendapat mandat LP2M dengan batas toleransi kemiripan maksimal 25%. Mahasiswa dengan skor di atas 25% belum dapat mendaftar munaqasyah (berbeda dengan batas umum UIN 2021 sebesar 30%).', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB II — Etika Penulisan Ilmiah (Cek Plagiasi Turnitin)', sumber_halaman: 'hal. 14 & hal. 64', is_published: true },
        { soal_id: 'QST-02', urutan: 2, kategori: 'Etika & AI', modul_id: 'MOD-01', link_materi_id: 'LES-03', pertanyaan: 'Menurut SK Rektor No. 699 Tahun 2025, bagaimana klasifikasi pelanggaran apabila seorang mahasiswa menggunakan perangkat AI generatif untuk membuat daftar referensi atau kutipan fiktif yang tidak tertelusur?', opsi: ['Kesalahan teknis administratif yang cukup diperbaiki saat revisi', 'Pelanggaran etika ringan jika jumlah referensi fiktif kurang dari 3', 'Pelanggaran etika akademik berat yang dilarang keras', 'Diperbolehkan sepanjang nama perangkat AI dicantumkan di lampiran'], kunci_idx: 2, pembahasan: 'Pasal 5 ayat (1) huruf h dan Pasal 24 ayat (3)–(4) SK Rektor No. 699 Tahun 2025 secara tegas melarang penggunaan AI untuk menghasilkan data, kutipan, atau referensi palsu/tidak tertelusur dan mengkategorikannya sebagai pelanggaran etika akademik berat.', sumber_dokumen: 'SK Rektor No. 699 Tahun 2025 (Kode Etik Penelitian & Publikasi)', sumber_bab: 'BAB IV Pasal 5 ayat (1) huruf h & BAB IX Pasal 24 ayat (3)–(4)', sumber_halaman: 'hal. 7–8 & hal. 16', is_published: true },
        { soal_id: 'QST-03', urutan: 3, kategori: 'Etika & AI', modul_id: 'MOD-01', link_materi_id: 'LES-03', pertanyaan: 'Apa kewajiban penulis apabila memanfaatkan perangkat AI (seperti ChatGPT, Gemini, atau Grammarly) secara terbatas sebagai alat bantu penyuntingan bahasa dalam penyusunan KTI menurut Pasal 22 SK 699/2025?', opsi: ['Mencantumkan AI sebagai penulis pendamping (co-author) di halaman judul', 'Mencantumkan nama dan versi perangkat AI, menyimpan catatan prompt, dan menyertakan pernyataan keaslian tanpa mengakui AI sebagai penulis', 'Tidak perlu dideklarasikan selama hasil cek Turnitin di bawah 25%', 'Cukup melaporkan secara lisan kepada moderator seminar proposal'], kunci_idx: 1, pembahasan: 'Pasal 22 SK Rektor No. 699 Tahun 2025 mewajibkan transparansi: penulis harus mencantumkan nama & versi AI yang dipakai, mendokumentasikan catatan prompt, menyertakan pernyataan keaslian, dan menegaskan bahwa AI tidak dapat diakui sebagai penulis maupun ko-penulis.', sumber_dokumen: 'SK Rektor No. 699 Tahun 2025 (Kode Etik Penelitian & Publikasi)', sumber_bab: 'BAB IX — Penggunaan Kecerdasan Buatan, Pasal 21–22', sumber_halaman: 'hal. 14–15', is_published: true },
        { soal_id: 'QST-04', urutan: 4, kategori: 'Etika & AI', modul_id: 'MOD-01', link_materi_id: 'LES-03', pertanyaan: 'Seorang mahasiswa Prodi IPII mengunggah transkrip wawancara lengkap berisi nama asli, alamat, dan data pribadi informan perpustakaan ke chatbot AI publik untuk diringkas. Mengapa tindakan ini melanggar Kode Etik UIN Antasari 2025?', opsi: ['Karena AI publik hanya boleh dipakai untuk data kuantitatif SPSS', 'Karena melanggar larangan pengunggahan data sensitif/pribadi partisipan ke AI publik dan UU Perlindungan Data Pribadi (UU PDP)', 'Karena batas unggah teks maksimal hanya 500 kata', 'Karena transkrip wawancara wajib diterjemahkan ke bahasa Inggris dahulu'], kunci_idx: 1, pembahasan: 'Pasal 5 ayat (1) huruf i dan Pasal 23 SK Rektor No. 699 Tahun 2025 melarang peneliti mengunggah data sensitif, data pribadi, maupun identitas partisipan penelitian ke platform AI publik demi melindungi privasi sesuai UU Perlindungan Data Pribadi (UU PDP).', sumber_dokumen: 'SK Rektor No. 699 Tahun 2025 (Kode Etik Penelitian & Publikasi)', sumber_bab: 'BAB IV Pasal 5 ayat (1) huruf i & BAB IX Pasal 23', sumber_halaman: 'hal. 8 & hal. 15', is_published: true },
        { soal_id: 'QST-05', urutan: 5, kategori: 'Etika & AI', modul_id: 'MOD-01', link_materi_id: 'LES-05', pertanyaan: 'Dalam publikasi artikel jurnal yang berasal dari hasil penelitian skripsi mahasiswa bersama dosen pembimbing, siapakah yang berhak ditempatkan sebagai Penulis Pertama (First Author) menurut SK 699/2025?', opsi: ['Dosen Pembimbing I secara otomatis karena jabatan fungsionalnya lebih tinggi', 'Mahasiswa peneliti yang menyusun skripsi tersebut, sedangkan pembimbing sebagai penulis pendamping', 'Diurutkan berdasarkan abjad huruf awal nama masing-masing', 'Ketua Program Studi sebagai penanggung jawab mata kuliah'], kunci_idx: 1, pembahasan: 'Pasal 11 ayat (5) serta Pasal 13–14 SK Rektor No. 699 Tahun 2025 menegaskan bahwa mahasiswa peneliti adalah penulis pertama pada publikasi ilmiah yang bersumber dari skripsi, tesis, atau disertasinya, sedangkan pembimbing menjadi penulis pendamping. Praktik guest author dan ghost author juga dilarang pada Pasal 20.', sumber_dokumen: 'SK Rektor No. 699 Tahun 2025 (Kode Etik Penelitian & Publikasi)', sumber_bab: 'BAB VIII — Kepenulisan (Pasal 11 ayat 5, Pasal 13–14 & Pasal 20)', sumber_halaman: 'hal. 10–12 & hal. 14', is_published: true },
        { soal_id: 'QST-06', urutan: 6, kategori: 'Etika & AI', modul_id: 'MOD-06', link_materi_id: 'LES-20', pertanyaan: 'Berapa lama data penelitian wajib disimpan secara aman setelah karya ilmiah dipublikasikan, dan berapa hari batas pengajuan keberatan tertulis terhadap keputusan sanksi Dewan Etik menurut SK 699/2025?', opsi: ['Disimpan minimal 3 tahun; batas keberatan 14 hari', 'Disimpan minimal 5 tahun; batas keberatan 15 hari', 'Disimpan minimal 10 tahun; batas keberatan 30 hari', 'Disimpan minimal 2 tahun; batas keberatan 7 hari'], kunci_idx: 2, pembahasan: 'Pasal 7 ayat (4) SK 699/2025 menetapkan peneliti wajib menyimpan data penelitian minimal 10 tahun setelah publikasi untuk keperluan verifikasi/audit. Adapun Pasal 37 memberi hak pengajuan keberatan tertulis paling lama 30 hari sejak keputusan sanksi diterima.', sumber_dokumen: 'SK Rektor No. 699 Tahun 2025 (Kode Etik Penelitian & Publikasi)', sumber_bab: 'BAB VI Pasal 7 ayat (4) & BAB XIV Pasal 37', sumber_halaman: 'hal. 9 & hal. 21', is_published: true },
        { soal_id: 'QST-07', urutan: 7, kategori: 'Makalah (IMReDCo)', modul_id: 'MOD-02', link_materi_id: 'LES-06', pertanyaan: 'Berapakah standar panjang naskah dan pola sistematika penulisan Makalah mahasiswa yang ditetapkan dalam Buku Pedoman KTI FTK UIN Antasari 2022?', opsi: ['500–1.000 kata (3–5 halaman) dengan pola Bab I–V lengkap', '1.500–3.000 kata (7–15 halaman) dengan pola IMReDCo', '5.000–8.000 kata (20–30 halaman) disertai Kata Pengantar dan Daftar Isi', '10.000–15.000 kata menggunakan spasi ganda'], kunci_idx: 1, pembahasan: 'Pedoman KTI FTK 2022 menetapkan panjang makalah mahasiswa sebesar 1.500–3.000 kata (sekitar 7–15 halaman) menggunakan pola IMReDCo (Introduction, Method, Result, Discussion, Conclusion) dengan spasi 1,5 (Latin) atau 1 (Arab).', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB III — Penulisan Makalah (Sistematika IMReDCo)', sumber_halaman: 'hal. 18', is_published: true },
        { soal_id: 'QST-08', urutan: 8, kategori: 'Makalah (IMReDCo)', modul_id: 'MOD-02', link_materi_id: 'LES-06', pertanyaan: 'Apa syarat minimum komposisi daftar referensi untuk sebuah Makalah mahasiswa menurut Pedoman KTI FTK 2022?', opsi: ['Minimal 5 buku teks tanpa batasan tahun terbit', 'Minimal 10 referensi, di antaranya minimal 5 berbahasa internasional (Arab/Inggris), 30% artikel jurnal, dan terbitan maksimal 10 tahun terakhir', 'Minimal 30 referensi dengan 100% harus berasal dari jurnal Scopus', 'Minimal 8 referensi yang seluruhnya boleh berasal dari blog dan Wikipedia'], kunci_idx: 1, pembahasan: 'Pada BAB III Pedoman KTI FTK 2022, makalah wajib memuat minimal 10 referensi yang terdiri dari minimal 5 sumber berbahasa internasional (Arab/Inggris), minimal 30% berupa artikel jurnal ilmiah, serta terbitan maksimal 10 tahun terakhir dengan sitasi dikelola via Zotero/Mendeley.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB III — Penulisan Makalah (Ketentuan Referensi)', sumber_halaman: 'hal. 18–19', is_published: true },
        { soal_id: 'QST-09', urutan: 9, kategori: 'Makalah (IMReDCo)', modul_id: 'MOD-02', link_materi_id: 'LES-06', pertanyaan: 'Manakah bagian yang TIDAK perlu dicantumkan dalam format baku Makalah Ilmiah UIN Antasari?', opsi: ['Judul dan identitas penulis', 'Kata Pengantar, Daftar Isi, dan pembagian Bab I/II/III seperti skripsi', 'Pendahuluan dan tujuan penulisan', 'Daftar Pustaka di bagian akhir naskah'], kunci_idx: 1, pembahasan: 'Pedoman Karya Ilmiah UIN Antasari 2021 BAB III menjelaskan bahwa makalah disusun secara langsung dan ringkas tanpa Kata Pengantar, tanpa Daftar Isi, dan tanpa pembagian Bab agar fokus pada paparan argumen ilmiah.', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari Banjarmasin 2021', sumber_bab: 'BAB III — Penulisan Makalah (Format Penulisan)', sumber_halaman: 'hal. 11', is_published: true },
        { soal_id: 'QST-10', urutan: 10, kategori: 'Makalah (IMReDCo)', modul_id: 'MOD-02', link_materi_id: 'LES-08', pertanyaan: 'Dalam Tabel 3.1 Standar Penilaian Makalah (Pedoman UIN 2021 & FTK 2022), komponen manakah yang memiliki bobot penilaian PALING BESAR?', opsi: ['Pendahuluan (15%)', 'Paparan dan Analisis (40%)', 'Penutup / Simpulan (15%)', 'Teknik Penulisan (30%)'], kunci_idx: 1, pembahasan: 'Tabel 3.1 menetapkan distribusi bobot penilaian makalah: Pendahuluan 15%, Paparan dan Analisis 40% (terbesar), Penutup 15%, dan Teknik Penulisan 30%. Oleh karena itu kedalaman analisis dan ketertiban format sangat menentukan nilai akhir.', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari 2021 & FTK 2022', sumber_bab: 'BAB III — Tabel 3.1 Standar Penilaian Makalah', sumber_halaman: 'UIN 2021 hal. 13; FTK 2022 hal. 19–20', is_published: true },
        { soal_id: 'QST-11', urutan: 11, kategori: 'Makalah (IMReDCo)', modul_id: 'MOD-02', link_materi_id: 'LES-07', pertanyaan: 'Apa perbedaan utama antara "makalah biasa" (common paper) dan "makalah posisi" (position paper) menurut Pedoman Karya Ilmiah UIN Antasari?', opsi: ['Makalah biasa ditulis berkelompok, sedangkan makalah posisi selalu individu', 'Makalah biasa mendeskripsikan/menelaah topik secara objektif, sedangkan makalah posisi menuntut penulis menunjukkan sikap/keberpihakan teoretis yang didukung argumen ilmiah kuat', 'Makalah biasa tidak memakai daftar pustaka, sedangkan makalah posisi memakai catatan kaki', 'Makalah posisi hanya boleh ditulis oleh mahasiswa pascasarjana S2/S3'], kunci_idx: 1, pembahasan: 'Pedoman UIN 2021 (hal. 9–10) dan FTK 2022 (hal. 16–17) membedakan makalah biasa (memaparkan pemahaman atau telaah masalah secara umum) dengan makalah posisi (menuntut penulis mengambil posisi sikap ilmiah atas suatu persoalan kontroversial atau problematis disertai argumentasi akademis).', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari 2021 & FTK 2022', sumber_bab: 'BAB III — Jenis Makalah (Biasa vs Posisi)', sumber_halaman: 'UIN 2021 hal. 9–10; FTK 2022 hal. 16–17', is_published: true },
        { soal_id: 'QST-12', urutan: 12, kategori: 'Proposal & Skripsi', modul_id: 'MOD-03', link_materi_id: 'LES-09', pertanyaan: 'Manakah syarat akademik yang wajib dipenuhi mahasiswa FTK UIN Antasari sebelum mengajukan Proposal Skripsi?', opsi: ['Minimal telah menempuh 80 SKS dan sudah menyelesaikan KKN', 'Berstatus mahasiswa aktif, telah menempuh minimal 100 SKS, dan lulus mata kuliah Metodologi Penelitian', 'Minimal semester 4 dengan IPK di atas 3,50 tanpa syarat SKS', 'Sudah memiliki artikel terbit di jurnal internasional bereputasi'], kunci_idx: 1, pembahasan: 'BAB V Buku Pedoman KTI FTK 2022 (hal. 34) menetapkan bahwa pengajuan proposal skripsi mensyaratkan mahasiswa berstatus aktif, telah menempuh sekurang-kurangnya 100 SKS, dan dinyatakan lulus mata kuliah Metodologi Penelitian. Format naskah proposal disusun 1 bagian tanpa bab (10–15 halaman, spasi 1,5).', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB V — Proposal Skripsi (Syarat Pengajuan & Format)', sumber_halaman: 'hal. 32–34', is_published: true },
        { soal_id: 'QST-13', urutan: 13, kategori: 'Proposal & Skripsi', modul_id: 'MOD-03', link_materi_id: 'LES-09', pertanyaan: 'Bagaimana komposisi peserta wajib dalam pelaksanaan Seminar Proposal Skripsi luring di lingkungan FTK UIN Antasari?', opsi: ['Hanya mahasiswa pemakalah dan Ketua Prodi tanpa moderator', 'Dosen pembimbing, 1 moderator, dan 4 mahasiswa penanggap (1 penanggap utama + 3 penanggap umum)', '3 dosen penguji dan minimal 20 mahasiswa audiens', '2 pembimbing tanpa kehadiran mahasiswa penanggap'], kunci_idx: 1, pembahasan: 'Sesuai Pedoman KTI FTK 2022 BAB V (hal. 35), seminar proposal luring dihadiri dosen pembimbing, 1 orang moderator, serta 4 orang penanggap mahasiswa yang terdiri dari 1 penanggap utama dan 3 penanggap umum.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB V — Pelaksanaan Seminar Proposal', sumber_halaman: 'hal. 35', is_published: true },
        { soal_id: 'QST-14', urutan: 14, kategori: 'Proposal & Skripsi', modul_id: 'MOD-03', link_materi_id: 'LES-11', pertanyaan: 'Jenis penelitian skripsi manakah di FTK UIN Antasari yang menggunakan sistematika 6 Bab (Bab I–VI), berbeda dari penelitian lapangan/kuantitatif/PTK/R&D yang memakai 5 Bab (Bab I–V)?', opsi: ['Penelitian Tindakan Kelas (PTK)', 'Penelitian Pengembangan (R&D)', 'Penelitian Kepustakaan (Library Research)', 'Penelitian Eksperimen Kuantitatif'], kunci_idx: 2, pembahasan: 'Pedoman KTI FTK 2022 BAB VI (hal. 37–39) mengatur bahwa skripsi penelitian lapangan (kuantitatif, kualitatif), PTK, dan R&D menggunakan sistematika Bab I–V, sedangkan Penelitian Kepustakaan (Library Research) menggunakan sistematika Bab I–VI.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB VI — Sistematika Skripsi (Lapangan vs Library Research)', sumber_halaman: 'hal. 37–39', is_published: true },
        { soal_id: 'QST-15', urutan: 15, kategori: 'Proposal & Skripsi', modul_id: 'MOD-03', link_materi_id: 'LES-11', pertanyaan: 'Dalam penyusunan Bab II Kajian Teori Skripsi menurut Pedoman KTI FTK 2022, bagaimana standar keprimeran dan kemutakhiran sumber rujukan yang dianjurkan?', opsi: ['Minimal 50% buku teks terbitan 20 tahun terakhir', 'Minimal 80% bersumber dari hasil penelitian/rujukan primer dan minimal 80% terbitan 10 tahun terakhir', 'Minimal 30% jurnal dan 70% diktat perkuliahan dosen', 'Tidak ada batasan tahun terbit selama berasal dari perpustakaan kampus'], kunci_idx: 1, pembahasan: 'Bab II Kajian Teori pada Pedoman KTI FTK 2022 (hal. 50–51) menekankan tiga prinsip: relevansi, keprimeran (minimal 80% bersumber dari hasil penelitian primer), dan kemutakhiran (minimal 80% terbitan 10 tahun terakhir).', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB VI — Bab II Kajian Teori (Prinsip Relevansi, Keprimeran, Kemutakhiran)', sumber_halaman: 'hal. 50–51', is_published: true },
        { soal_id: 'QST-16', urutan: 16, kategori: 'Proposal & Skripsi', modul_id: 'MOD-03', link_materi_id: 'LES-12', pertanyaan: 'Berapakah ketentuan masa bimbingan ideal dan jumlah minimal sesi konsultasi skripsi (setelah seminar proposal) yang wajib terdokumentasi di Buku Konsultasi FTK 2022?', opsi: ['3–6 bulan dengan minimal 4 kali konsultasi', '6–12 bulan dengan minimal 8 kali konsultasi', '12–24 bulan dengan minimal 15 kali konsultasi', '1–3 bulan dengan minimal 3 kali konsultasi'], kunci_idx: 1, pembahasan: 'BAB VIII Pedoman KTI FTK 2022 (hal. 78–79) menetapkan masa pembimbingan skripsi berlangsung 6–12 bulan dengan minimal 8 kali konsultasi yang tercatat pada Buku Konsultasi (dihitung setelah seminar proposal), dengan tenggang waktu koreksi dosen 1–2 minggu per bab.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB VIII — Pembimbingan Skripsi', sumber_halaman: 'hal. 78–79', is_published: true },
        { soal_id: 'QST-17', urutan: 17, kategori: 'Proposal & Skripsi', modul_id: 'MOD-03', link_materi_id: 'LES-13', pertanyaan: 'Bagaimana perbandingan bobot komponen penilaian Sidang Munaqasyah (Wawasan & Teori : Metode & Hasil : Bahasa/Teknik/Presentasi) dan batas waktu maksimal revisi pascasidang di FTK?', opsi: ['Bobot 5 : 3 : 2 dengan batas revisi 30 hari', 'Bobot 4 : 3 : 3 dengan batas revisi maksimal 15 hari', 'Bobot 3 : 4 : 3 dengan batas revisi maksimal 7 hari', 'Bobot 4 : 4 : 2 dengan batas revisi 60 hari'], kunci_idx: 1, pembahasan: 'Lampiran 33 Pedoman KTI FTK 2022 (hal. 127–128) menetapkan bobot penilaian munaqasyah: Wawasan & Teori = 4, Metode & Hasil = 3, serta Bahasa/Teknik/Presentasi = 3 (skala A+ = 90–100 / 4,00), dengan batas waktu revisi pascasidang maksimal 15 hari.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'Lampiran 33 — Ketentuan & Penilaian Ujian Munaqasyah', sumber_halaman: 'hal. 127–128', is_published: true },
        { soal_id: 'QST-18', urutan: 18, kategori: 'Tata Tulis & Transliterasi', modul_id: 'MOD-03', link_materi_id: 'LES-10', pertanyaan: 'Bagaimana aturan margin halaman (Atas–Kiri–Bawah–Kanan) dan ukuran font isi Latin serta Arab untuk skripsi berbahasa Indonesia di FTK UIN Antasari 2022?', opsi: ['Margin 3-3-3-3 cm; Times New Roman 11 pt; Traditional Arabic 14 pt', 'Margin 4-4-3-3 cm; Times New Roman 12 pt; Traditional Arabic 18 pt', 'Margin 4-3-3-4 cm; Arial 12 pt; Traditional Arabic 16 pt', 'Margin 2,5-2,5-2,5-2,5 cm; Calibri 12 pt; Sakkal Majalla 16 pt'], kunci_idx: 1, pembahasan: 'BAB VII Pedoman KTI FTK 2022 (hal. 60) mengatur kertas A4 dengan margin Atas 4 cm, Kiri 4 cm, Bawah 3 cm, dan Kanan 3 cm (4-4-3-3 cm; khusus naskah berbahasa Arab 4-3-3-4 cm), font Latin Times New Roman 12 pt, dan font Arab Traditional Arabic 18 pt (catatan kaki TNR 10 pt / Arab 12 pt).', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB VII — Teknik Penulisan (Margin & Jenis Huruf)', sumber_halaman: 'hal. 60', is_published: true },
        { soal_id: 'QST-19', urutan: 19, kategori: 'Tata Tulis & Transliterasi', modul_id: 'MOD-03', link_materi_id: 'LES-10', pertanyaan: 'Apa warna baku sampul hard cover Skripsi FTK UIN Antasari dan berapakah batas maksimal panjang kata Abstrak skripsi menurut Pedoman FTK 2022?', opsi: ['Sampul biru tua; abstrak maksimal 500 kata spasi ganda', 'Sampul hijau (kode B3); abstrak maksimal 250 kata spasi 1', 'Sampul kuning emas; abstrak maksimal 150 kata spasi 1,5', 'Sampul merah marun; abstrak maksimal 400 kata spasi 1'], kunci_idx: 1, pembahasan: 'Pedoman KTI FTK 2022 BAB VII menetapkan sampul hard cover skripsi FTK berwarna hijau (kode B3) dengan logo UIN ukuran 3x6 cm serta tahun Masehi & Hijriah (hal. 63), dan panjang abstrak maksimal 250 kata diketik 1 spasi (hal. 65).', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB VII — Sampul Skripsi & Ketentuan Abstrak', sumber_halaman: 'hal. 63 & hal. 65', is_published: true },
        { soal_id: 'QST-20', urutan: 20, kategori: 'Tata Tulis & Transliterasi', modul_id: 'MOD-03', link_materi_id: 'LES-10', pertanyaan: 'Di manakah letak nomor halaman yang benar pada bagian isi skripsi (Bab I–V) menurut Pedoman Karya Ilmiah UIN Antasari 2021?', opsi: ['Seluruh halaman menggunakan angka Arab di tengah bawah', 'Angka Arab di sudut kanan atas, KECUALI pada halaman pertama setiap Bab diletakkan di tengah bawah', 'Angka Romawi kecil di sudut kanan atas untuk seluruh halaman isi', 'Angka Arab di sudut kiri atas untuk halaman genap dan kanan atas untuk ganjil'], kunci_idx: 1, pembahasan: 'BAB VII Pedoman Karya Ilmiah UIN Antasari 2021 (hal. 37) mengatur penomoran bagian awal memakai angka Romawi kecil (i, ii, iii) di tengah bawah, sedangkan bagian inti memakai angka Arab (1, 2, 3) di sudut kanan atas KECUALI halaman awal setiap Bab yang diletakkan di tengah bawah.', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari Banjarmasin 2021', sumber_bab: 'BAB VII — Format Penulisan (Penomoran Halaman)', sumber_halaman: 'hal. 37', is_published: true },
        { soal_id: 'QST-21', urutan: 21, kategori: 'Tata Tulis & Transliterasi', modul_id: 'MOD-03', link_materi_id: 'LES-10', pertanyaan: 'Bagaimana ketentuan letak penulisan judul Tabel dibandingkan dengan judul Gambar/Grafik dalam skripsi FTK UIN Antasari?', opsi: ['Keduanya selalu diletakkan di atas objek', 'Keduanya selalu diletakkan di bawah objek', 'Judul Tabel diletakkan di ATAS tabel, sedangkan judul Gambar/Grafik diletakkan di BAWAH gambar/grafik', 'Judul Tabel di bawah tabel, sedangkan judul Gambar/Grafik di atas gambar'], kunci_idx: 2, pembahasan: 'Pedoman KTI FTK 2022 BAB VII (hal. 66–67) menetapkan aturan akademik baku: nomor dan judul Tabel ditulis di bagian atas tabel, sedangkan nomor dan judul Gambar/Grafik/Bagan ditulis di bagian bawah gambar/grafik.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB VII — Penyajian Tabel dan Gambar/Grafik', sumber_halaman: 'hal. 66–67', is_published: true },
        { soal_id: 'QST-22', urutan: 22, kategori: 'Tata Tulis & Transliterasi', modul_id: 'MOD-05', link_materi_id: 'LES-19', pertanyaan: 'Manakah penulisan partikel "pun", kata depan "di", dan imbuhan pada kata asing yang 100% BENAR sesuai kaidah ejaan BAB VII Pedoman UIN Antasari 2021?', opsi: ['Walaupun diteliti diperpustakaan, apapun hasilnya tetap diupload.', 'Walau pun di teliti di perpustakaan, apa pun hasilnya tetap di upload.', 'Walaupun diteliti di perpustakaan, apa pun hasilnya tetap di-upload.', 'Walaupun diteliti di perpustakaan, apapun hasilnya tetap diupload.'], kunci_idx: 2, pembahasan: 'UIN 2021 BAB VII (hal. 40–44): "walaupun" termasuk 12 kata padu sehingga ditulis serangkai; "apa pun" dipisah; "diteliti" adalah awalan pasif (disambung) sedangkan "di perpustakaan" adalah kata depan tempat (dipisah); dan imbuhan pada kata asing dihubungkan dengan tanda hubung (di-upload / men-charter).', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari Banjarmasin 2021', sumber_bab: 'BAB VII — Bahasa dan Ejaan (di/ke, Partikel pun, Tanda Hubung)', sumber_halaman: 'hal. 40–44', is_published: true },
        { soal_id: 'QST-23', urutan: 23, kategori: 'Tata Tulis & Transliterasi', modul_id: 'MOD-05', link_materi_id: 'LES-17', pertanyaan: 'Bagaimana penulisan transliterasi Arab–Indonesia yang tepat untuk kata sandang "ال" (al-) yang bertemu huruf syamsiyah seperti "الرجال" atau "الضرورة" menurut BAB X Pedoman UIN Antasari 2021?', opsi: ['ar-rijâl dan adh-dharûrah (mengikuti pelafalan idgham syamsiyah)', 'al-rijâl dan al-dharûrah (huruf "l" tetap ditulis dan syiddah tidak digandakan)', 'al-rrijâl dan al-dhdharûrah (huruf "l" ditulis dan huruf berikutnya digandakan)', 'arrijal dan adhdharurah tanpa tanda hubung'], kunci_idx: 1, pembahasan: 'BAB X Pedoman Transliterasi UIN Antasari 2021 (hal. 66–67) menegaskan bahwa kata sandang al- selalu ditransliterasikan dengan huruf "l" baik pada huruf qamariyah maupun syamsiyah (al-rijâl, bukan ar-rijâl), dan tanda syiddah tidak digandakan setelah al- syamsiyah (al-dharûrah).', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari Banjarmasin 2021', sumber_bab: 'BAB X — Pedoman Transliterasi Arab–Indonesia (Kata Sandang al-)', sumber_halaman: 'hal. 66–67', is_published: true },
        { soal_id: 'QST-24', urutan: 24, kategori: 'Artikel Jurnal & Sitasi', modul_id: 'MOD-06', link_materi_id: 'LES-18', pertanyaan: 'Dalam penulisan Artikel Jurnal Ilmiah menurut Pedoman KTI FTK 2022, berapakah batas maksimal panjang bagian Pendahuluan serta batas panjang Judul artikel?', opsi: ['Pendahuluan maksimal 40% naskah; judul maksimal 25 kata', 'Pendahuluan maksimal 20% panjang naskah; judul maksimal 14 kata (Indonesia) atau 10 kata (Inggris)', 'Pendahuluan maksimal 50% naskah; judul minimal 15 kata disertai gelar penulis', 'Pendahuluan tidak dibatasi proporsinya; judul bebas panjangnya'], kunci_idx: 1, pembahasan: 'BAB IV Pedoman KTI FTK 2022 menetapkan anatomi artikel jurnal terdiri dari 13 unsur, dengan proporsi Pendahuluan maksimal 20% dari keseluruhan naskah (hal. 23–25), judul maksimal 14 kata bahasa Indonesia / 10 kata bahasa Inggris (hal. 26–27), dan nama penulis dicantumkan tanpa gelar akademik.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB IV — Artikel Jurnal Ilmiah (Anatomi 13 Unsur & Ketentuan Judul)', sumber_halaman: 'hal. 23–27', is_published: true },
        { soal_id: 'QST-25', urutan: 25, kategori: 'Artikel Jurnal & Sitasi', modul_id: 'MOD-06', link_materi_id: 'LES-18', pertanyaan: 'Bagaimana komposisi sumber rujukan yang ideal pada Daftar Pustaka Artikel Jurnal Ilmiah menurut Pedoman KTI FTK 2022?', opsi: ['Minimal 60% buku teks dan maksimal 40% artikel jurnal', 'Lebih dari 80% berasal dari rujukan mutakhir (10 tahun terakhir / primer) dan kurang dari 20% berasal dari buku teks', '50% berasal dari skripsi mahasiswa dan 50% dari media daring', 'Minimal 100 referensi tanpa memperhatikan tahun publikasi'], kunci_idx: 1, pembahasan: 'Pedoman KTI FTK 2022 BAB IV (hal. 28) menetapkan standar kualitas daftar pustaka artikel jurnal: lebih dari 80% rujukan harus berasal dari publikasi mutakhir dalam 10 tahun terakhir (utamanya artikel jurnal primer), sementara porsi buku teks dibatasi kurang dari 20%.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB IV — Ketentuan Artikel Jurnal (Komposisi Rujukan)', sumber_halaman: 'hal. 28', is_published: true },
        { soal_id: 'QST-26', urutan: 26, kategori: 'Artikel Jurnal & Sitasi', modul_id: 'MOD-05', link_materi_id: 'LES-19', pertanyaan: 'Bagaimana tata cara penulisan kutipan langsung yang panjangnya 3 baris atau lebih, dan apa fungsi tanda "[sic]" dalam kutipan langsung menurut BAB IX Pedoman UIN 2021?', opsi: ['Tetap menyatu dalam paragraf dengan tanda kutip; [sic] menandakan kata yang diterjemahkan penulis', 'Dipisahkan sebagai paragraf tersendiri, spasi 1, menjorok 0,63 cm tanpa tanda kutip; [sic] menandakan kesalahan ejaan/fakta memang berasal dari teks sumber asli', 'Dicetak tebal dan miring dengan spasi ganda; [sic] adalah singkatan sumber internet', 'Diletakkan di catatan kaki seluruhnya; [sic] berarti kutipan dipotong'], kunci_idx: 1, pembahasan: 'BAB IX Pedoman Karya Ilmiah UIN Antasari 2021 (hal. 50–52) membedakan kutipan langsung <=2 baris (masuk dalam teks dengan tanda kutip) dan >=3 baris (terpisah spasi 1, menjorok 0,63 cm, tanpa tanda kutip). Tanda [sic] disisipkan bila terdapat kesalahan pada teks asli agar diketahui bukan salah ketik pengutip.', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari Banjarmasin 2021', sumber_bab: 'BAB IX — Sitasi dan Referensi (Teknik Kutipan Langsung)', sumber_halaman: 'hal. 50–52', is_published: true },
        { soal_id: 'QST-27', urutan: 27, kategori: 'Artikel Jurnal & Sitasi', modul_id: 'MOD-05', link_materi_id: 'LES-16', pertanyaan: 'Berapakah jumlah minimal sumber pada Daftar Pustaka Skripsi (S1) dan berapakah ukuran indentasi menggantung (hanging indent) pada tiap entri Daftar Pustaka menurut Pedoman UIN 2021?', opsi: ['Minimal 15 sumber (2 asing); hanging indent 0,5 cm', 'Minimal 30 sumber (minimal 5 berbahasa asing); hanging indent 1,27 cm', 'Minimal 50 sumber (minimal 15 berbahasa asing); hanging indent 2,0 cm', 'Minimal 20 sumber (tanpa syarat bahasa asing); rata kiri tanpa hanging indent'], kunci_idx: 1, pembahasan: 'BAB IX Pedoman UIN Antasari 2021 (hal. 54) menetapkan jumlah minimal daftar pustaka: Skripsi min. 30 sumber (min. 5 bahasa asing), Tesis min. 50 (15 asing), Disertasi min. 125 (25 asing). Baris kedua dan seterusnya tiap entri menjorok (hanging indent) sebesar 1,27 cm.', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari Banjarmasin 2021', sumber_bab: 'BAB IX — Ketentuan Daftar Pustaka', sumber_halaman: 'hal. 54', is_published: true },
        { soal_id: 'QST-28', urutan: 28, kategori: 'Artikel Jurnal & Sitasi', modul_id: 'MOD-05', link_materi_id: 'LES-16', tingkat: 'sulit', durasi_detik: 90, pertanyaan: 'Bagaimana aturan pengurutan abjad nama pengarang Arab yang diawali "al-" (misalnya al-Ghazâlî) pada Daftar Pustaka serta penggunaan "et al." pada karya berpengarang 4 orang atau lebih menurut Pedoman UIN 2021?', opsi: ['al-Ghazâlî diurutkan pada huruf A; pada Daftar Pustaka cukup ditulis pengarang pertama + et al.', 'Kata sandang "al-" tidak diperhitungkan dalam abjad (diurutkan pada huruf G untuk Ghazâlî); pada catatan kaki ditulis pengarang pertama + et al./dkk., sedangkan di Daftar Pustaka semua nama pengarang ditulis lengkap', 'Kata sandang "al-" dihapus sama sekali dari nama penulis; et al. hanya dipakai untuk buku terjemahan', 'Nama Arab tidak dibalik dan selalu diletakkan di bagian paling akhir Daftar Pustaka'], kunci_idx: 1, pembahasan: 'Pedoman UIN Antasari 2021 BAB IX menjelaskan bahwa awalan "al-" pada nama pengarang Arab tidak masuk urutan huruf A melainkan diurutkan berdasarkan huruf pokok setelahnya (hal. 54). Pada sumber dengan 4+ pengarang, catatan kaki menyingkat dengan "et al."/"dkk." sementara Daftar Pustaka mencantumkan seluruh nama pengarang (hal. 58–60).', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari Banjarmasin 2021', sumber_bab: 'BAB IX — Pengurutan Nama Arab & Penulisan 4+ Pengarang', sumber_halaman: 'hal. 54 & hal. 58–60', is_published: true },
        { soal_id: 'QST-29', urutan: 29, kategori: 'Tata Tulis & Transliterasi', modul_id: 'MOD-05', link_materi_id: 'LES-23', tingkat: 'sedang', durasi_detik: 60, pertanyaan: 'Manakah penulisan rujukan ayat Al-Qur\'an yang tepat sesuai format baku BAB IX Pedoman Karya Ilmiah UIN Antasari 2021?', opsi: ['QS. Al Baqarah ayat 127', 'Q.S. al-Baqarah/2: 127.', 'Al-Qur\'an Surat 2, Ayat 127', '(Al-Baqarah: 2/127)'], kunci_idx: 1, pembahasan: 'BAB IX Pedoman Karya Ilmiah UIN Antasari 2021 (hal. 53) menetapkan format baku pengutipan ayat Al-Qur\'an dengan singkatan "Q.S." diikuti nama surah, garis miring nomor surah, tanda titik dua, spasi, dan nomor ayat, contoh: Q.S. al-Baqarah/2: 127.', sumber_dokumen: 'Pedoman Karya Ilmiah UIN Antasari Banjarmasin 2021', sumber_bab: 'BAB IX — Kutipan Ayat Al-Qur\'an', sumber_halaman: 'hal. 53', is_published: true },
        { soal_id: 'QST-30', urutan: 30, kategori: 'Artikel Jurnal & Sitasi', modul_id: 'MOD-06', link_materi_id: 'LES-24', tingkat: 'sulit', durasi_detik: 90, pertanyaan: 'Dalam proses konversi skripsi (20.000–40.000 kata) menjadi artikel jurnal ilmiah (2.500–7.000 kata) serta proses submit di OJS menurut Pedoman FTK 2022, apa penyebab paling umum terjadinya "Desk Rejection"?', opsi: ['Karena artikel memiliki lebih dari 80% referensi jurnal terbaru', 'Karena naskah tidak sesuai Focus & Scope jurnal, tidak mengikuti Author Guidelines/template, atau skor kemiripan plagiasi terlalu tinggi sebelum masuk tahap peer-review', 'Karena mahasiswa ditempatkan sebagai penulis pertama', 'Karena jumlah kata kunci disusun urut abjad sebanyak 4 istilah'], kunci_idx: 1, pembahasan: 'BAB IV Pedoman KTI FTK 2022 (hal. 26–30) menjelaskan bahwa Desk Rejection adalah penolakan langsung oleh editor jurnal sebelum proses telaah sejawat (peer-review) karena naskah melenceng dari Focus & Scope jurnal, tidak mengikuti template/gaya selingkung, atau memiliki kemiripan teks yang tinggi.', sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: 'BAB IV — Ketentuan Artikel, 14 Tahap Konversi & Istilah OJS', sumber_halaman: 'hal. 26–30', is_published: true }
      ],
      docTemplates: [
        {
          template_id: 'DET-SERTIF-01', kode: 'SERTIFIKAT_KTI',
          nama: 'E-Sertifikat Penyelesaian Kurikulum KTI IPII',
          kategori: 'Sertifikat', jenis_google: 'BUILTIN', file_id: '', butuh_ttd: true, pejabat_id: 'PJB-IPII-01', prefix_nomor: 'SERT/IPII-FTK',
          skema: [
            { kunci: 'NAMA_MAHASISWA', label: 'Nama Lengkap Mahasiswa', tipe: 'text', wajib: true },
            { kunci: 'NIM', label: 'NIM', tipe: 'text', wajib: true },
            { kunci: 'ANGKATAN', label: 'Angkatan', tipe: 'text', wajib: true },
            { kunci: 'PERSENTASE_PROGRES', label: 'Capaian Kurikulum (%)', tipe: 'text', wajib: true },
            { kunci: 'JUDUL_RENCANA_KTI', label: 'Judul Rencana KTI / Skripsi', tipe: 'textarea', wajib: false }
          ]
        },
        {
          template_id: 'DET-ETIKA-02', kode: 'PERNYATAAN_KEASLIAN_AI',
          nama: 'Surat Pernyataan Keaslian & Deklarasi Etika AI (SK 699/2025)',
          kategori: 'Surat Pernyataan', jenis_google: 'BUILTIN', file_id: '', butuh_ttd: false, pejabat_id: 'PJB-IPII-01', prefix_nomor: 'ETIKA/IPII-FTK',
          skema: [
            { kunci: 'NAMA_MAHASISWA', label: 'Nama Lengkap', tipe: 'text', wajib: true },
            { kunci: 'NIM', label: 'NIM', tipe: 'text', wajib: true },
            { kunci: 'JENIS_KTI', label: 'Jenis KTI (Makalah/Skripsi/Artikel)', tipe: 'text', wajib: true },
            { kunci: 'JUDUL_KTI', label: 'Judul Karya Tulis Ilmiah', tipe: 'textarea', wajib: true },
            { kunci: 'SKOR_TURNITIN', label: 'Skor Similarity Turnitin (%)', tipe: 'text', wajib: true },
            { kunci: 'DEKLARASI_AI', label: 'Deklarasi Penggunaan AI (Nama/Versi & Tujuan)', tipe: 'textarea', wajib: true }
          ]
        },
        {
          template_id: 'DET-KONSUL-03', kode: 'REKAP_KONSULTASI',
          nama: 'Lembar Rekap Konsultasi Bimbingan Skripsi (FTK 2022)',
          kategori: 'Bimbingan', jenis_google: 'BUILTIN', file_id: '', butuh_ttd: true, pejabat_id: 'PJB-IPII-01', prefix_nomor: 'BIMB/IPII-FTK',
          skema: [
            { kunci: 'NAMA_MAHASISWA', label: 'Nama Mahasiswa', tipe: 'text', wajib: true },
            { kunci: 'NIM', label: 'NIM', tipe: 'text', wajib: true },
            { kunci: 'JUDUL_SKRIPSI', label: 'Judul Skripsi', tipe: 'textarea', wajib: true },
            { kunci: 'PEMBIMBING_1', label: 'Dosen Pembimbing I', tipe: 'text', wajib: true },
            { kunci: 'PEMBIMBING_2', label: 'Dosen Pembimbing II', tipe: 'text', wajib: true },
            { kunci: 'JUMLAH_KONSULTASI', label: 'Jumlah Konsultasi (Min. 8x)', tipe: 'number', wajib: true }
          ]
        }
      ],
      pejabats: [
        { pejabat_id: 'PJB-IPII-01', nama: 'Dr. H. Ahmad Syadzali, M.Hum.', nip: '197804122005011004', jabatan: 'Koordinator Prodi IPII FTK', email_google: 'dosen.ipii@uin-antasari.ac.id', pin_terpasang: true, pin_demo: '123456', aktif: true }
      ],
      dokumen: [
        {
          dok_id: 'DOK-DEMO-01', kode_verifikasi: 'EDK2026IPII8841A9C2F', nomor_surat: '001/SERT/IPII-FTK/IV/2026',
          template_id: 'DET-SERTIF-01', template_nama: 'E-Sertifikat Penyelesaian Kurikulum KTI IPII',
          pemohon_id: 'USR-MHS-001', pemohon_nama: 'Nabila Azzahra', pemohon_email: 'nabila.azzahra@mhs.uin-antasari.ac.id',
          data: { NAMA_MAHASISWA: 'Nabila Azzahra', NIM: '220101120014', ANGKATAN: '2022', PERSENTASE_PROGRES: '83%' },
          status: 'TERBIT', pejabat_id: 'PJB-IPII-01', pejabat_nama: 'Dr. H. Ahmad Syadzali, M.Hum.',
          pdf_url: '', pdf_sha256: '8f3c91a4d7e02b6154c98e1a3d0f72b9c441e80b2a5f6d19', hmac_sig: 'A94F8C21E07B55D19C40F8A21B6E3D77',
          created_at: NOW, terbit_at: NOW
        }
      ],
      strukTemplates: [
        {
          jenis: 'bukti_progres', versi: 1, nama: 'Bukti Progres Kurikulum KTI', lebar: 58,
          isi: '[C][BIG]EDUKTI IPII ANTASARI\n[C]FTK UIN Antasari Banjarmasin\n[HR]\n[C][B]BUKTI PROGRES KTI\n[HR]\n[LR]Nama|{{NAMA_MAHASISWA}}\n[LR]NIM|{{NIM}}\n[LR]Angkatan|{{ANGKATAN}}\n[LR]Tanggal|{{TANGGAL}}\n[HR]\n[LR]Modul Aktif|{{TOTAL_MODUL}} Modul\n[LR]Materi Selesai|{{MATERI_SELESAI}}/{{TOTAL_MATERI}}\n[LR]Capaian|[B]{{PERSENTASE}}%\n[LR]Draf Outline|{{JUMLAH_OUTLINE}} Draf\n[LR]Status|{{STATUS_KELAYAKAN}}\n[HR]\n[C]Scan QR untuk Verifikasi\n[QR]{{URL_VERIFIKASI}}\n[BAR]{{KODE_BUKTI}}\n[C]Kode: {{KODE_BUKTI}}\n[C]Pedoman UIN 2021 • FTK 2022\n[CUT]'
        },
        {
          jenis: 'tiket_konsultasi', versi: 1, nama: 'Tiket Konsultasi Bimbingan Skripsi', lebar: 58,
          isi: '[C][BIG]BIMBINGAN SKRIPSI\n[C]Prodi IPII FTK UIN Antasari\n[HR]\n[C][B]TIKET KONSULTASI KE-{{SESI_KE}}\n[HR]\n[LR]Mahasiswa|{{NAMA_MAHASISWA}}\n[LR]NIM|{{NIM}}\n[LR]Pembimbing|{{PEMBIMBING}}\n[LR]Topik|{{TOPIK_BIMBINGAN}}\n[LR]Tanggal|{{TANGGAL}}\n[HR]\nTarget Min. 8x Konsultasi (FTK 2022)\nBatas Similarity Turnitin: <= 25%\n[HR]\n[QR]{{URL_VERIFIKASI}}\n[BAR]{{KODE_BUKTI}}\n[C]Ref: {{KODE_BUKTI}}\n[CUT]'
        },
        {
          jenis: 'slip_sertifikat', versi: 1, nama: 'Slip Verifikasi E-Sertifikat KTI', lebar: 58,
          isi: '[C][BIG]E-SERTIFIKAT KTI\n[C]Prodi IPII UIN Antasari\n[HR]\n[C][B]SLIP VERIFIKASI RESMI\n[HR]\n[LR]Nomor|{{NOMOR_SURAT}}\n[LR]Penerima|{{NAMA_MAHASISWA}}\n[LR]Terbit|{{TANGGAL}}\n[LR]Pejabat|{{NAMA_PEJABAT}}\n[HR]\n[C]Pindai QR untuk Cek Keaslian\n[QR]{{URL_VERIFIKASI}}\n[BAR]{{KODE_BUKTI}}\n[C]HMAC: {{HMAC_SINGKAT}}\n[CUT]'
        }
      ]
    };
  }

  var DB_DEMO = buatStateAwal();
  var TINGKAT_DEMO = {
    'QST-01': 'mudah', 'QST-02': 'mudah', 'QST-03': 'sedang', 'QST-04': 'sedang', 'QST-05': 'mudah', 'QST-06': 'sulit',
    'QST-07': 'mudah', 'QST-08': 'sedang', 'QST-09': 'mudah', 'QST-10': 'mudah', 'QST-11': 'sedang',
    'QST-12': 'mudah', 'QST-13': 'sedang', 'QST-14': 'mudah', 'QST-15': 'sedang', 'QST-16': 'mudah', 'QST-17': 'sulit',
    'QST-18': 'mudah', 'QST-19': 'mudah', 'QST-20': 'sedang', 'QST-21': 'mudah', 'QST-22': 'sulit', 'QST-23': 'sulit',
    'QST-24': 'sedang', 'QST-25': 'sedang', 'QST-26': 'sulit', 'QST-27': 'sedang', 'QST-28': 'sulit', 'QST-29': 'sedang', 'QST-30': 'sulit'
  };
  DB_DEMO.quizQuestions.forEach(function (q) {
    if (!q.tingkat) q.tingkat = TINGKAT_DEMO[q.soal_id] || 'sedang';
    if (!q.durasi_detik) q.durasi_detik = q.tingkat === 'mudah' ? 45 : (q.tingkat === 'sulit' ? 90 : 60);
  });
  var VERSI_DEMO = 1;

  function cariUserToken(token) {
    if (!token) return null;
    if (token === 'DEMO_ADMIN') return DB_DEMO.users[0];
    if (token === 'DEMO_PESERTA') return DB_DEMO.users[1];
    for (var i = 0; i < DB_DEMO.users.length; i++) {
      if ('DEMO_' + DB_DEMO.users[i].user_id === token) return DB_DEMO.users[i];
    }
    return null;
  }

  function hitungSummary(uid) {
    var pubMods = DB_DEMO.modules.filter(function (m) { return m.is_published !== false; });
    var pubLes = DB_DEMO.lessons.filter(function (l) { return l.is_published !== false; });
    var doneIds = DB_DEMO.progress.filter(function (p) { return p.user_id === uid && p.status === 'Selesai'; }).map(function (p) { return p.lesson_id; });
    var doneMap = {};
    doneIds.forEach(function (id) { doneMap[id] = true; });
    var selesai = pubLes.filter(function (l) { return doneMap[l.lesson_id]; }).length;
    return {
      completedIds: doneIds,
      summary: {
        totalModul: pubMods.length,
        totalMateri: pubLes.length,
        materiSelesai: selesai,
        persentase: pubLes.length ? Math.round((selesai / pubLes.length) * 100) : 0
      }
    };
  }

  function menuRole(role) {
    var m = [
      { id: 'dashboard', label: 'Dashboard', ikon: 'home' },
      { id: 'belajar', label: 'Silabus KTI', ikon: 'book-open' },
      { id: 'soal', label: 'Evaluasi Pembelajaran', ikon: 'help-circle' },
      { id: 'lab', label: 'Lab Outline & Sitasi', ikon: 'file-pen' },
      { id: 'template', label: 'Bank Template', ikon: 'folder-open' },
      { id: 'dokumen', label: 'E-Sertifikat & QR', ikon: 'award' }
    ];
    if (role === 'admin') m.push({ id: 'admin', label: 'Panel Admin', ikon: 'shield' });
    return m;
  }

  function hitungAnalytics() {
    var students = DB_DEMO.users.filter(function (u) { return u.role !== 'admin'; });
    var mods = DB_DEMO.modules.filter(function (m) { return m.is_published !== false; });
    var les = DB_DEMO.lessons.filter(function (l) { return l.is_published !== false; });
    var totalLes = les.length;

    var lesPerMod = {};
    mods.forEach(function (m) { lesPerMod[m.module_id] = 0; });
    les.forEach(function (l) { if (lesPerMod[l.module_id] !== undefined) lesPerMod[l.module_id]++; });

    var doneByUser = {};
    var doneByMod = {};
    DB_DEMO.progress.forEach(function (p) {
      if (p.status !== 'Selesai') return;
      if (!doneByUser[p.user_id]) doneByUser[p.user_id] = {};
      doneByUser[p.user_id][p.lesson_id] = true;
      doneByMod[p.module_id] = (doneByMod[p.module_id] || 0) + 1;
    });

    var buckets = [
      { label: '0–24% (Baru Mulai)', min: 0, max: 24, count: 0, color: '#EF4444' },
      { label: '25–49% (Berproses)', min: 25, max: 49, count: 0, color: '#F59E0B' },
      { label: '50–74% (Hampir Tuntas)', min: 50, max: 74, count: 0, color: '#2E86C1' },
      { label: '75–100% (Siap Sertifikat)', min: 75, max: 100, count: 0, color: '#10B981' }
    ];

    var totalPct = 0, siap = 0;
    var minCertPct = Math.max(1, Math.min(100, Number(DB_DEMO.settings.min_progres_sertifikat) || 100));
    var rows = students.map(function (u) {
      var cnt = Object.keys(doneByUser[u.user_id] || {}).length;
      var pct = totalLes ? Math.round((cnt / totalLes) * 100) : 0;
      totalPct += pct;
      if (pct >= minCertPct) siap++;
      for (var b = 0; b < buckets.length; b++) {
        if (pct >= buckets[b].min && pct <= buckets[b].max) { buckets[b].count++; break; }
      }
      var outCnt = DB_DEMO.outlines.filter(function (o) { return o.user_id === u.user_id; }).length;
      var qAtt = (DB_DEMO.quizAttempts || []).filter(function (a) { return a.user_id === u.user_id; });
      var bestQ = qAtt.length ? Math.max.apply(null, qAtt.map(function (a) { return Number(a.skor) || 0; })) : null;
      return {
        user_id: u.user_id, nama_lengkap: u.nama_lengkap, nim: u.nim || '-', email: u.email,
        angkatan: u.angkatan || '-', prodi: u.prodi, selesai: cnt, totalMateri: totalLes,
        persentase: pct, jumlahOutline: outCnt, skorEvaluasi: bestQ, jumlahUjian: qAtt.length, last_activity: u.last_login_at
      };
    }).sort(function (a, b) { return b.persentase - a.persentase; });

    var modSeries = mods.map(function (m) {
      var jm = lesPerMod[m.module_id] || 0;
      var denom = students.length * jm;
      var avg = denom ? Math.min(100, Math.round(((doneByMod[m.module_id] || 0) / denom) * 100)) : 0;
      return { module_id: m.module_id, judul_modul: m.judul_modul, kategori_kti: m.kategori_kti, tema_pastel: m.tema_pastel, jp: Number(m.jp) || 4, jumlahMateri: jm, rataPersen: avg };
    });

    var katMap = {};
    modSeries.forEach(function (ms) {
      if (!katMap[ms.kategori_kti]) katMap[ms.kategori_kti] = { s: 0, c: 0 };
      katMap[ms.kategori_kti].s += ms.rataPersen;
      katMap[ms.kategori_kti].c++;
    });
    var catSeries = Object.keys(katMap).map(function (k) {
      return { kategori: k, rataPersen: Math.round(katMap[k].s / katMap[k].c) };
    });

    var sumQuiz = 0;
    (DB_DEMO.quizAttempts || []).forEach(function (a) { sumQuiz += Number(a.skor) || 0; });

    return {
      kpi: {
        totalMahasiswa: students.length,
        rataProgres: students.length ? Math.round(totalPct / students.length) : 0,
        siapSertifikat: siap,
        minProgresSertifikat: minCertPct,
        totalOutline: DB_DEMO.outlines.length,
        totalDiskusi: DB_DEMO.chats.length,
        totalModul: mods.length,
        totalMateri: totalLes,
        totalPercobaanKuis: (DB_DEMO.quizAttempts || []).length,
        rataSkorKuis: (DB_DEMO.quizAttempts || []).length ? Math.round(sumQuiz / DB_DEMO.quizAttempts.length) : 0
      },
      donut: buckets,
      moduleSeries: modSeries,
      categorySeries: catSeries,
      students: rows
    };
  }

  function eksekusiAksiDemo(aksi, data, sesi) {
    data = data || {};
    var now = new Date().toISOString();

    if (aksi === 'auth.config') {
      return { versi: '1.1.0-demo', googleClientId: DB_DEMO.secrets.GOOGLE_CLIENT_ID, googleReady: !!DB_DEMO.secrets.GOOGLE_CLIENT_ID, daruratAktif: true, settings: clone(DB_DEMO.settings) };
    }
    if (aksi === 'auth.demo') {
      var role = data.role === 'admin' ? 'admin' : 'peserta';
      var usr = role === 'admin' ? DB_DEMO.users[0] : DB_DEMO.users[1];
      var tok = role === 'admin' ? 'DEMO_ADMIN' : 'DEMO_PESERTA';
      return { token: tok, user: clone(usr), _tokenBaru: tok };
    }
    if (aksi === 'auth.login') {
      var adm = DB_DEMO.users[0];
      return { token: 'DEMO_ADMIN', user: clone(adm), _tokenBaru: 'DEMO_ADMIN' };
    }
    if (aksi === 'doc.verifikasi') {
      var kode = String(data.kode || '').trim().toUpperCase();
      var found = DB_DEMO.dokumen.find(function (d) { return d.kode_verifikasi.toUpperCase() === kode; });
      if (found) {
        return {
          ditemukan: true, valid: found.status === 'TERBIT', status: found.status,
          kode_verifikasi: found.kode_verifikasi, nomor_surat: found.nomor_surat,
          template_nama: found.template_nama, pemohon_nama: found.pemohon_nama,
          pejabat_nama: found.pejabat_nama, terbit_at: found.terbit_at,
          pdf_sha256_singkat: (found.pdf_sha256 || '').substring(0, 16) + '…', hmac_valid: true
        };
      }
      if (kode.indexOf('EDK-') === 0) {
        return {
          ditemukan: true, valid: true, status: 'TERVERIFIKASI',
          kode_verifikasi: kode, nomor_surat: 'BUKTI-QR/' + kode,
          template_nama: 'Bukti Progres / Tiket Konsultasi KTI IPII',
          pemohon_nama: 'Mahasiswa Prodi IPII UIN Antasari', pejabat_nama: 'Sistem Verifikasi HMAC EduKTI',
          terbit_at: now, pdf_sha256_singkat: 'HMAC-SHA256-OK', hmac_valid: true
        };
      }
      return { ditemukan: false, valid: false, pesan: 'Kode verifikasi tidak ditemukan.' };
    }

    if (!sesi) throw new Error('Silakan masuk terlebih dahulu.');

    if (aksi === 'auth.boot') {
      var sum = hitungSummary(sesi.user_id);
      var myAutoCert = DB_DEMO.dokumen.find(function (d) { return d.pemohon_id === sesi.user_id && d.template_id === 'AUTO-CERT-A4' && d.status === 'TERBIT'; }) || null;
      return {
        me: clone(sesi),
        menu: menuRole(sesi.role),
        settings: clone(DB_DEMO.settings),
        googleReady: !!DB_DEMO.secrets.GOOGLE_CLIENT_ID,
        kurikulum: {
          modules: clone(DB_DEMO.modules),
          lessons: clone(DB_DEMO.lessons),
          completedIds: sum.completedIds,
          summary: sum.summary
        },
        resources: clone(DB_DEMO.resources),
        outlines: clone(DB_DEMO.outlines.filter(function (o) { return o.user_id === sesi.user_id || sesi.role === 'admin'; })),
        quizQuestions: clone(DB_DEMO.quizQuestions),
        quizHistory: clone((DB_DEMO.quizAttempts || []).filter(function (a) { return a.user_id === sesi.user_id; })),
        myCert: myAutoCert ? clone(myAutoCert) : null,
        strukTemplates: clone(DB_DEMO.strukTemplates),
        docTemplates: clone(DB_DEMO.docTemplates),
        versi: '1.1.0-demo'
      };
    }

    if (aksi === 'kurikulum.list') {
      var s2 = hitungSummary(sesi.user_id);
      return { modules: clone(DB_DEMO.modules), lessons: clone(DB_DEMO.lessons), completedIds: s2.completedIds, summary: s2.summary };
    }

    if (aksi === 'progress.toggle') {
      var lid = data.lesson_id;
      var les = DB_DEMO.lessons.find(function (l) { return l.lesson_id === lid; });
      if (!les) throw new Error('Materi tidak ditemukan.');
      var ex = DB_DEMO.progress.find(function (p) { return p.user_id === sesi.user_id && p.lesson_id === lid; });
      var next = data.selesai !== undefined ? (data.selesai ? 'Selesai' : 'Belum') : (ex && ex.status === 'Selesai' ? 'Belum' : 'Selesai');
      if (ex) { ex.status = next; ex.updated_at = now; }
      else DB_DEMO.progress.push({ user_id: sesi.user_id, lesson_id: lid, module_id: les.module_id, status: next, updated_at: now });
      VERSI_DEMO++;
      var s3 = hitungSummary(sesi.user_id);
      return { lesson_id: lid, status: next, completedIds: s3.completedIds, summary: s3.summary };
    }

    if (aksi === 'chat.list') {
      var items = DB_DEMO.chats.filter(function (c) { return !data.module_id || c.module_id === data.module_id; });
      return { module_id: data.module_id || '', items: clone(items) };
    }

    if (aksi === 'chat.send') {
      var rec = {
        chat_id: 'CHT-' + Date.now(),
        module_id: data.module_id,
        user_id: sesi.user_id,
        nama_pengirim: sesi.nama_lengkap,
        role_pengirim: sesi.role,
        pesan: String(data.pesan || '').trim(),
        attachment_tag: data.attachment_tag || '',
        attachment_ref: data.attachment_ref || '',
        created_at: now
      };
      DB_DEMO.chats.push(rec);
      VERSI_DEMO++;
      return { item: clone(rec) };
    }

    if (aksi === 'outline.list') {
      return { items: clone(DB_DEMO.outlines.filter(function (o) { return o.user_id === sesi.user_id || sesi.role === 'admin'; })) };
    }

    if (aksi === 'outline.save') {
      var exO = data.outline_id ? DB_DEMO.outlines.find(function (o) { return o.outline_id === data.outline_id; }) : null;
      if (exO) {
        Object.assign(exO, data, { updated_at: now });
      } else {
        exO = Object.assign({ outline_id: 'OUT-' + Date.now(), user_id: sesi.user_id, created_at: now, updated_at: now }, data);
        DB_DEMO.outlines.unshift(exO);
      }
      VERSI_DEMO++;
      return { item: clone(exO) };
    }

    if (aksi === 'outline.delete') {
      DB_DEMO.outlines = DB_DEMO.outlines.filter(function (o) { return o.outline_id !== data.outline_id; });
      VERSI_DEMO++;
      return { deleted: true, outline_id: data.outline_id };
    }

    if (aksi === 'resource.list') return { items: clone(DB_DEMO.resources) };
    if (aksi === 'resource.updateStatus') {
      var rTarget = DB_DEMO.resources.find(function (r) { return r.resource_id === data.resource_id; });
      if (!rTarget) throw new Error('Template tidak ditemukan.');
      var stVal = String(data.status_aktif || 'aktif').toLowerCase();
      if (stVal !== 'aktif' && stVal !== 'nonaktif' && stVal !== 'revisi') stVal = 'aktif';
      rTarget.status_aktif = stVal;
      rTarget.revisi_ke_id = stVal === 'revisi' ? String(data.revisi_ke_id || '').trim() : '';
      rTarget.catatan_status = String(data.catatan_status || '').trim();
      rTarget.updated_at = now;
      VERSI_DEMO++;
      return { item: clone(rTarget) };
    }
    if (aksi === 'resource.delete') {
      DB_DEMO.resources = DB_DEMO.resources.filter(function (r) { return r.resource_id !== data.resource_id; });
      VERSI_DEMO++;
      return { deleted: true };
    }

    if (aksi === 'admin.analytics') return hitungAnalytics();

    if (aksi === 'admin.module.save') {
      var exM = data.module_id ? DB_DEMO.modules.find(function (m) { return m.module_id === data.module_id; }) : null;
      var jpVal = Math.max(1, Number(data.jp) || (exM && Number(exM.jp)) || 4);
      var covVal = data.cover_url !== undefined ? String(data.cover_url || '') : ((exM && exM.cover_url) || '');
      if (exM) Object.assign(exM, data, { module_id: exM.module_id, urutan: Number(data.urutan) || exM.urutan, jp: jpVal, cover_url: covVal });
      else {
        var newModId = 'MOD-' + (DB_DEMO.modules.length + 1) + '-' + Date.now().toString(36).slice(-3).toUpperCase();
        exM = Object.assign({ is_published: true, ikon: 'book-open' }, data, { module_id: newModId, urutan: Number(data.urutan) || (DB_DEMO.modules.length + 1), jp: jpVal, cover_url: covVal });
        DB_DEMO.modules.push(exM);
      }
      VERSI_DEMO++;
      return { item: clone(exM) };
    }

    if (aksi === 'admin.module.delete') {
      DB_DEMO.modules = DB_DEMO.modules.filter(function (m) { return m.module_id !== data.module_id; });
      DB_DEMO.lessons = DB_DEMO.lessons.filter(function (l) { return l.module_id !== data.module_id; });
      VERSI_DEMO++;
      return { deleted: true };
    }

    if (aksi === 'admin.lesson.save') {
      var exL = data.lesson_id ? DB_DEMO.lessons.find(function (l) { return l.lesson_id === data.lesson_id; }) : null;
      var slides = Array.isArray(data.slides) ? data.slides : [];
      if (exL) Object.assign(exL, data, { lesson_id: exL.lesson_id, slides: slides, urutan: Number(data.urutan) || exL.urutan });
      else {
        var newLesId = 'LES-' + Date.now().toString(36).toUpperCase();
        exL = Object.assign({ is_published: true }, data, { lesson_id: newLesId, slides: slides, urutan: Number(data.urutan) || (DB_DEMO.lessons.length + 1) });
        DB_DEMO.lessons.push(exL);
      }
      VERSI_DEMO++;
      return { item: clone(exL) };
    }

    if (aksi === 'admin.lesson.delete') {
      DB_DEMO.lessons = DB_DEMO.lessons.filter(function (l) { return l.lesson_id !== data.lesson_id; });
      VERSI_DEMO++;
      return { deleted: true };
    }

    if (aksi === 'admin.users.list') return { items: clone(DB_DEMO.users) };

    if (aksi === 'admin.users.save') {
      var em = String(data.email || '').trim().toLowerCase();
      var exU = DB_DEMO.users.find(function (u) { return u.user_id === data.user_id || u.email.toLowerCase() === em; });
      if (exU) Object.assign(exU, data, { email: em });
      else {
        exU = Object.assign({ user_id: 'USR-' + Date.now(), status_aktif: true, created_at: now, last_login_at: '' }, data, { email: em });
        DB_DEMO.users.push(exU);
      }
      VERSI_DEMO++;
      return { item: clone(exU) };
    }

    if (aksi === 'admin.users.delete') {
      DB_DEMO.users = DB_DEMO.users.filter(function (u) { return u.user_id !== data.user_id; });
      VERSI_DEMO++;
      return { deleted: true };
    }

    if (aksi === 'admin.users.importBatch') {
      var rows = data.rows || [];
      var ditambah = 0, diperbarui = 0, dilewati = 0, galat = [];
      var rx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      rows.forEach(function (r, idx) {
        var e = String(r.email || '').trim().toLowerCase();
        var n = String(r.nama_lengkap || r.nama || '').trim();
        if (!rx.test(e) || !n) { galat.push({ baris: idx + 1, email: e, alasan: 'Email atau nama tidak valid' }); return; }
        var exU = DB_DEMO.users.find(function (u) { return u.email.toLowerCase() === e; });
        if (exU) {
          if (data.modeDuplikat === 'lewati') { dilewati++; return; }
          Object.assign(exU, { nama_lengkap: n, nim: r.nim || exU.nim, angkatan: r.angkatan || exU.angkatan, prodi: r.prodi || exU.prodi, role: r.role === 'admin' ? 'admin' : 'peserta' });
          diperbarui++;
        } else {
          DB_DEMO.users.push({ user_id: 'USR-IMP-' + Date.now() + '-' + idx, email: e, nama_lengkap: n, nim: r.nim || '', angkatan: r.angkatan || '2024', prodi: r.prodi || 'IPII FTK UIN Antasari', role: r.role === 'admin' ? 'admin' : 'peserta', status_aktif: true, created_at: now, last_login_at: '' });
          ditambah++;
        }
      });
      VERSI_DEMO++;
      return { totalDiproses: rows.length, ditambah: ditambah, diperbarui: diperbarui, dilewati: dilewati, galat: galat };
    }

    if (aksi === 'doc.templates.list') return { items: clone(DB_DEMO.docTemplates) };
    if (aksi === 'doc.pejabat.list') return { items: clone(DB_DEMO.pejabats) };
    if (aksi === 'doc.pejabat.save') {
      var pjb = DB_DEMO.pejabats[0];
      Object.assign(pjb, { nama: data.nama || pjb.nama, nip: data.nip || pjb.nip, jabatan: data.jabatan || pjb.jabatan, email_google: data.email_google || pjb.email_google, pin_terpasang: true });
      if (data.pin) pjb.pin_demo = data.pin;
      return { pejabat_id: pjb.pejabat_id, nama: pjb.nama, pin_terpasang: true };
    }
    if (aksi === 'doc.list') {
      return { items: clone(DB_DEMO.dokumen.filter(function (d) { return sesi.role === 'admin' || d.pemohon_id === sesi.user_id; })) };
    }
    if (aksi === 'doc.ajukan') {
      var tpl = DB_DEMO.docTemplates.find(function (t) { return t.template_id === data.template_id; });
      if (!tpl) throw new Error('Template dokumen tidak ditemukan.');
      var kodeV = 'EDK' + Math.random().toString(36).substring(2, 12).toUpperCase() + '99';
      var nomor = '00' + (DB_DEMO.dokumen.length + 1) + '/' + tpl.prefix_nomor + '/IV/2026';
      var baru = {
        dok_id: 'DOK-' + Date.now(), kode_verifikasi: kodeV,
        nomor_surat: tpl.butuh_ttd ? '' : nomor,
        template_id: tpl.template_id, template_nama: tpl.nama,
        pemohon_id: sesi.user_id, pemohon_nama: sesi.nama_lengkap, pemohon_email: sesi.email,
        data: data.nilai || {}, status: tpl.butuh_ttd ? 'MENUNGGU_TTD' : 'TERBIT',
        pejabat_id: 'PJB-IPII-01', pejabat_nama: DB_DEMO.pejabats[0].nama,
        pdf_url: '', pdf_sha256: tpl.butuh_ttd ? '' : 'demo_sha256_' + kodeV.toLowerCase(),
        hmac_sig: tpl.butuh_ttd ? '' : 'HMAC' + kodeV.substring(0, 14),
        created_at: now, terbit_at: tpl.butuh_ttd ? '' : now
      };
      DB_DEMO.dokumen.unshift(baru);
      VERSI_DEMO++;
      return { item: clone(baru) };
    }
    if (aksi === 'doc.setujui') {
      var dok = DB_DEMO.dokumen.find(function (d) { return d.dok_id === data.dok_id; });
      if (!dok) throw new Error('Dokumen tidak ditemukan.');
      if (data.keputusan === 'TOLAK') { dok.status = 'DITOLAK'; return { dok_id: dok.dok_id, status: 'DITOLAK' }; }
      if (!data.bypass && data.pin && data.pin !== (DB_DEMO.pejabats[0].pin_demo || '123456')) {
        throw new Error('PIN Pejabat tidak cocok (PIN Demo bawaan: 123456).');
      }
      dok.status = 'TERBIT';
      dok.nomor_surat = '00' + (DB_DEMO.dokumen.length + 1) + '/SERT/IPII-FTK/IV/2026';
      dok.terbit_at = now;
      dok.pdf_sha256 = 'sha256_verified_' + dok.kode_verifikasi.toLowerCase();
      dok.hmac_sig = 'HMAC' + dok.kode_verifikasi.substring(0, 14);
      VERSI_DEMO++;
      return clone(dok);
    }

    if (aksi === 'struk.list') return { items: clone(DB_DEMO.strukTemplates) };
    if (aksi === 'struk.simpan') {
      var st = DB_DEMO.strukTemplates.find(function (s) { return s.jenis === data.jenis; });
      if (st) { st.isi = data.isi; st.lebar = Number(data.lebar) || 58; st.versi = (st.versi || 1) + 1; }
      return { item: clone(st) };
    }
    if (aksi === 'struk.tandaiQr') {
      var kb = 'EDK-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      return { kode_bukti: kb, url_verifikasi: '#verifikasi/' + kb };
    }

    if (aksi === 'migrasi.pindai' || aksi === 'migrasi.eksekusi') {
      var dry = aksi === 'migrasi.pindai';
      return {
        dryRun: dry,
        sumberNama: 'Spreadsheet_EduKTI_Lama_Simulasi',
        sumberId: data.source_id || data.source_url || 'SIMULASI-ID',
        ringkasan: { baru: 12, diperbarui: 3, dilewati: 5, anomali: 0 },
        laporan: [
          { tabel: 'Users', sheetSumber: 'Users', dibaca: 10, baru: 6, diperbarui: 1, dilewati: 3, anomali: 0 },
          { tabel: 'Modules', sheetSumber: 'Modules', dibaca: 5, baru: 0, diperbarui: 2, dilewati: 3, anomali: 0 },
          { tabel: 'UserProgress', sheetSumber: 'Progress', dibaca: 8, baru: 4, diperbarui: 0, dilewati: 4, anomali: 0 },
          { tabel: 'Outlines', sheetSumber: 'KTI_Outlines', dibaca: 2, baru: 2, diperbarui: 0, dilewati: 0, anomali: 0 }
        ]
      };
    }

    if (aksi === 'admin.statusRahasia') {
      return {
        GOOGLE_CLIENT_ID: DB_DEMO.secrets.GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_ID_SET: !!DB_DEMO.secrets.GOOGLE_CLIENT_ID,
        ADMIN_EMAILS: DB_DEMO.secrets.ADMIN_EMAILS,
        APP_PUBLIC_URL: DB_DEMO.secrets.APP_PUBLIC_URL,
        PEDOMAN_UIN_URL: DB_DEMO.secrets.PEDOMAN_UIN_URL,
        PEDOMAN_FTK_URL: DB_DEMO.secrets.PEDOMAN_FTK_URL,
        SK_ETIKA_URL: DB_DEMO.secrets.SK_ETIKA_URL,
        EMERGENCY_PASS_SET: true,
        SESSION_SECRET_MASK: 'demo••••••9a2',
        DOC_HMAC_SECRET_MASK: 'hmac••••••7f1',
        SPREADSHEET_ID: '(Mode Demo Lokal)',
        DRIVE_FOLDER_ID: '(Mode Demo Lokal)'
      };
    }

    if (aksi === 'admin.simpanRahasia') {
      DB_DEMO.secrets[data.kunci] = data.nilai;
      return { tersimpan: true, kunci: data.kunci };
    }

    if (aksi === 'admin.settings.save') {
      Object.assign(DB_DEMO.settings, data.settings || {});
      VERSI_DEMO++;
      return { settings: clone(DB_DEMO.settings) };
    }

    if (aksi === 'user.profile.save') {
      var uTarget = DB_DEMO.users.find(function (u) { return u.user_id === sesi.user_id; });
      if (!uTarget) throw new Error('Pengguna tidak ditemukan.');
      if (data.nama_lengkap !== undefined && String(data.nama_lengkap).trim()) uTarget.nama_lengkap = String(data.nama_lengkap).trim();
      if (data.nim !== undefined) uTarget.nim = String(data.nim).trim();
      if (data.angkatan !== undefined) uTarget.angkatan = String(data.angkatan).trim();
      if (data.prodi !== undefined) uTarget.prodi = String(data.prodi).trim() || 'IPII FTK UIN Antasari';
      if (data.hapus_avatar === true) uTarget.avatar_url = '';
      else if (data.avatar_data_url) uTarget.avatar_url = String(data.avatar_data_url);
      VERSI_DEMO++;
      return { me: clone(uTarget) };
    }

    if (aksi === 'admin.branding.uploadAsset') {
      var j = String(data.jenis || '').trim();
      DB_DEMO.settings[j] = data.hapus ? '' : String(data.data_url || '');
      VERSI_DEMO++;
      return { jenis: j, url: DB_DEMO.settings[j], settings: clone(DB_DEMO.settings) };
    }

    if (aksi === 'admin.media.upload') {
      return { url: String(data.data_url || '') };
    }

    if (aksi === 'resource.uploadFile') {
      var fName = String(data.file_name || 'Template.docx').trim();
      var ext = fName.toLowerCase().split('.').pop();
      var mime = ext === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      var exR = data.resource_id ? DB_DEMO.resources.find(function (r) { return r.resource_id === data.resource_id; }) : null;
      var payloadR = {
        kategori: data.kategori || 'Skripsi',
        judul_template: data.judul_template || fName,
        deskripsi: data.deskripsi || ('Berkas template resmi (' + fName + ') siap unduh.'),
        pedoman_ref: data.pedoman_ref || 'FTK 2022',
        konten_teks: data.konten_teks || '',
        drive_url: data.file_base64 || '',
        file_name: fName,
        file_mime: mime,
        file_size: String(data.file_size || Math.round(((data.file_base64 || '').length * 3) / 4)),
        status_aktif: data.status_aktif || 'aktif',
        revisi_ke_id: data.revisi_ke_id || '',
        catatan_status: data.catatan_status || 'Template resmi berlaku aktif',
        uploaded_at: now,
        updated_at: now
      };
      if (exR) Object.assign(exR, payloadR);
      else {
        exR = Object.assign({ resource_id: 'RES-' + Date.now(), urutan: DB_DEMO.resources.length + 1 }, payloadR);
        DB_DEMO.resources.push(exR);
      }
      VERSI_DEMO++;
      return { item: clone(exR) };
    }

    if (aksi === 'cert.autoIssue') {
      var sm = hitungSummary(sesi.user_id).summary;
      var minP = Math.max(1, Math.min(100, Number(DB_DEMO.settings.min_progres_sertifikat) || 100));
      var isPrev = (sesi.role === 'admin' && data.preview === true);
      if (sm.persentase < minP && !isPrev) {
        return { eligible: false, persentase: sm.persentase, minPersentase: minP, materiSelesai: sm.materiSelesai, totalMateri: sm.totalMateri, sisaMateri: Math.max(0, sm.totalMateri - sm.materiSelesai), cert: null };
      }
      var exC = DB_DEMO.dokumen.find(function (d) { return d.pemohon_id === sesi.user_id && d.template_id === 'AUTO-CERT-A4' && d.status === 'TERBIT'; });
      if (exC) return { eligible: true, persentase: sm.persentase, minPersentase: minP, cert: clone(exC) };
      var kodeV2 = ('EDUKTI' + Math.random().toString(36).substring(2, 12).toUpperCase() + 'A426').substring(0, 20);
      var dCert = new Date();
      var blnC = (dCert.getMonth() + 1 < 10 ? '0' : '') + (dCert.getMonth() + 1);
      var romC = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][dCert.getMonth()] || 'I';
      var seqC = Math.max(1, Number(DB_DEMO.settings.cert_nomor_mulai) || 1) + (isPrev ? 0 : DB_DEMO.dokumen.length);
      var fmtC = String(DB_DEMO.settings.cert_nomor_format || 'B-{NO}/Un.14/III.1/{KLASIFIKASI}/{BLN}/{THN}');
      var klasC = String(DB_DEMO.settings.cert_nomor_klasifikasi || 'PP.00.9');
      var numSert = fmtC
        .replace(/\{NO4\}/g, ('0000' + seqC).slice(-4))
        .replace(/\{NO\}/g, ('000' + seqC).slice(-3))
        .replace(/\{KLASIFIKASI\}/g, klasC)
        .replace(/\{BLN\}/g, blnC)
        .replace(/\{ROMAWI\}/g, romC)
        .replace(/\{THN\}/g, String(dCert.getFullYear()))
        .replace(/\{PRODI\}/g, 'IPII');
      var totJpD = Number(DB_DEMO.settings.cert_total_jp) || DB_DEMO.modules.reduce(function (acc, m) { return acc + (Number(m.jp) || 4); }, 0);
      var certObj = {
        dok_id: isPrev ? 'DOC-PREVIEW-A4' : ('DOK-A4-' + Date.now()),
        kode_verifikasi: isPrev ? 'EDUKTI-PREVIEW-A4001' : kodeV2,
        nomor_surat: numSert,
        template_id: 'AUTO-CERT-A4',
        template_nama: DB_DEMO.settings.cert_judul || 'SERTIFIKAT PENYELESAIAN KURIKULUM KTI',
        pemohon_id: sesi.user_id,
        pemohon_nama: sesi.nama_lengkap,
        pemohon_email: sesi.email,
        data_json: JSON.stringify({
          NAMA_MAHASISWA: sesi.nama_lengkap,
          NIM: sesi.nim || '-',
          ANGKATAN: sesi.angkatan || '-',
          PRODI: sesi.prodi || DB_DEMO.settings.prodi,
          AVATAR_URL: sesi.avatar_url || '',
          TOTAL_JP: String(totJpD),
          PERSENTASE_PROGRES: sm.persentase + '%',
          TOTAL_MATERI: String(sm.totalMateri)
        }),
        status: 'TERBIT',
        pejabat_nama: DB_DEMO.settings.cert_pejabat_nama || 'Ketua Prodi IPII FTK UIN Antasari',
        pdf_sha256: 'A4_AUTO_CERT',
        hmac_sig: 'HMAC' + kodeV2.substring(0, 14),
        created_at: now,
        terbit_at: now
      };
      if (!isPrev) {
        DB_DEMO.dokumen.unshift(certObj);
        VERSI_DEMO++;
      }
      return { eligible: true, isPreview: isPrev, persentase: sm.persentase, minPersentase: minP, cert: clone(certObj) };
    }

    if (aksi === 'quiz.list') return { items: clone(DB_DEMO.quizQuestions) };
    if (aksi === 'quiz.history') {
      return { items: clone((DB_DEMO.quizAttempts || []).filter(function (a) { return a.user_id === sesi.user_id; })) };
    }
    if (aksi === 'quiz.submit') {
      var jaw = data.jawaban || {};
      var ids = Array.isArray(data.soal_ids) ? data.soal_ids : Object.keys(jaw);
      var tot = 0, bnr = 0, rinci = [];
      ids.forEach(function (sid) {
        var q = DB_DEMO.quizQuestions.find(function (x) { return x.soal_id === sid; });
        if (!q) return;
        tot++;
        var p = jaw[sid] !== undefined ? Number(jaw[sid]) : -1;
        var ok = p === Number(q.kunci_idx);
        if (ok) bnr++;
        rinci.push({ soal_id: sid, pilih: p, kunci: Number(q.kunci_idx), benar: ok, sumber_dokumen: q.sumber_dokumen, sumber_bab: q.sumber_bab, sumber_halaman: q.sumber_halaman });
      });
      var skor = tot ? Math.round((bnr / tot) * 100) : 0;
      var att = {
        attempt_id: 'QZ-' + Date.now(), user_id: sesi.user_id, kategori: data.kategori || 'Semua',
        total_soal: tot, benar: bnr, skor: skor, detail_json: JSON.stringify(rinci), created_at: now,
        mode_uji: data.mode_uji || 'tryout',
        durasi_pakai_detik: Number(data.durasi_pakai_detik) || 0,
        batas_waktu_detik: Number(data.batas_waktu_detik) || 0
      };
      DB_DEMO.quizAttempts.unshift(att);
      VERSI_DEMO++;
      return { attempt: clone(att), total_soal: tot, benar: bnr, skor: skor, rincian: rinci };
    }
    if (aksi === 'admin.quiz.save') {
      var exQ = data.soal_id ? DB_DEMO.quizQuestions.find(function (q) { return q.soal_id === data.soal_id; }) : null;
      var tgkD = String(data.tingkat || 'sedang').toLowerCase();
      var durD = Number(data.durasi_detik) || (tgkD === 'mudah' ? 45 : (tgkD === 'sulit' ? 90 : 60));
      var qObj = {
        kategori: data.kategori || 'Etika & AI',
        modul_id: data.modul_id || 'MOD-01',
        tingkat: (tgkD === 'mudah' || tgkD === 'sulit') ? tgkD : 'sedang',
        durasi_detik: durD,
        pertanyaan: data.pertanyaan || '',
        opsi: Array.isArray(data.opsi) ? data.opsi : [],
        kunci_idx: Number(data.kunci_idx) || 0,
        pembahasan: data.pembahasan || '',
        sumber_dokumen: data.sumber_dokumen || 'Buku Pedoman KTI FTK UIN Antasari 2022',
        sumber_bab: data.sumber_bab || '',
        sumber_halaman: data.sumber_halaman || '',
        link_materi_id: data.link_materi_id || 'LES-01',
        urutan: Number(data.urutan) || (DB_DEMO.quizQuestions.length + 1),
        is_published: true
      };
      if (exQ) Object.assign(exQ, qObj);
      else {
        exQ = Object.assign({ soal_id: 'QST-' + Date.now() }, qObj);
        DB_DEMO.quizQuestions.push(exQ);
      }
      VERSI_DEMO++;
      return { item: clone(exQ) };
    }
    if (aksi === 'admin.quiz.delete') {
      DB_DEMO.quizQuestions = DB_DEMO.quizQuestions.filter(function (q) { return q.soal_id !== data.soal_id; });
      VERSI_DEMO++;
      return { deleted: true };
    }

    return {};
  }

  root.EduKTIDemo = {
    handle: function (req) {
      var t0 = performance.now();
      try {
        var sesi = cariUserToken(req.token);
        if (req.aksi === 'batch') {
          var hasil = (req.daftar || []).map(function (it) {
            try { return { ok: true, data: eksekusiAksiDemo(it.aksi, it.data, sesi), cached: false }; }
            catch (e) { return { ok: false, pesan: e.message }; }
          });
          return { ok: true, success: true, hasil: hasil, v: String(VERSI_DEMO), ms: Math.round(performance.now() - t0) };
        }
        var resData = eksekusiAksiDemo(req.aksi, req.data, sesi);
        var tokBaru = resData && resData._tokenBaru ? resData._tokenBaru : null;
        if (tokBaru) sesi = cariUserToken(tokBaru);
        var ekstra = null;
        if (Array.isArray(req._sesudah) && req._sesudah.length) {
          ekstra = {};
          req._sesudah.forEach(function (f) {
            var fa = typeof f === 'string' ? f : f.aksi;
            var fd = typeof f === 'string' ? {} : (f.data || {});
            ekstra[fa] = eksekusiAksiDemo(fa, fd, sesi);
          });
        }
        var out = { ok: true, success: true, data: resData, v: String(VERSI_DEMO), cached: false, ms: Math.round(performance.now() - t0) };
        if (tokBaru) out.tokenBaru = tokBaru;
        if (ekstra) out._sesudah = ekstra;
        return out;
      } catch (err) {
        return { ok: false, success: false, pesan: err.message || 'Gagal memproses demo.', ms: Math.round(performance.now() - t0) };
      }
    }
  };
})(window);
