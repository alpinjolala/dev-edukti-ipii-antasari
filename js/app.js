/**
 * ============================================================================
 * EDUKTI IPII ANTASARI — js/app.js
 * Controller SPA Murni (0ms pindah menu, anti-reload Google Sites iframe,
 * Optimistic UI, Slide Horizontal Modul & Playlist, Lab Outline + Unduh .doc/.pdf,
 * Generator Sitasi APA 7th/IEEE/Chicago 17th, Bank Template, Doc Engine & Bukti QR).
 * ============================================================================
 */
(function (root) {
  'use strict';

  var Api = root.EduKTIApi;
  var Exp = root.EduKTIExport;
  var Struk = root.EduKTIStruk;
  var Store = root.SafeStore;
  var esc = Exp.escHtml;

  var MOD_PER_SLIDE = 4;
  var LES_PER_SLIDE = 4;

  var S = {
    booted: false,
    routeSeq: 0,
    view: 'dashboard', // dashboard | belajar | soal | lab | template | dokumen | admin
    theme: Store.getLocal('EDUKTI_THEME') || 'light',
    authMode: 'google', // google | darurat
    publicConfig: null,
    me: null,
    menu: [],
    settings: {},
    modules: [],
    lessons: [],
    completedIds: [],
    summary: { totalModul: 0, totalMateri: 0, materiSelesai: 0, persentase: 0 },
    resources: [],
    outlines: [],
    quizQuestions: [],
    quizHistory: [],
    myCert: null,
    certStatus: null,
    docTemplates: [],
    docList: [],
    docPejabats: [],
    strukTemplates: [],

    // Learning Workspace state
    searchMod: '',
    filterCat: 'Semua',
    modSlidePage: 0,
    lesSlidePage: 0,
    activeModId: '',
    activeLesId: '',
    activeSlideIdx: 0,
    playlistTab: 'video', // file | video | ringkasan
    chatsByMod: {},
    chatTag: '',
    chatRef: '',
    autoPlayTimer: null,

    // Evaluasi Pembelajaran (Quiz & Try Out Berwaktu) state
    evalPhase: 'lobby', // lobby | running | result
    quizCat: 'Semua',
    quizDiff: 'semua', // semua | mudah | sedang | sulit
    quizCount: '10', // '5' | '10' | '15' | 'all'
    quizMode: 'tryout', // tryout | latihan
    evalPool: [],
    evalTotalSec: 0,
    evalLeftSec: 0,
    evalElapsedSec: 0,
    evalTimer: null,
    evalReviewFilter: 'salah', // salah | semua
    quizIdx: 0,
    quizAnswers: {},
    quizSubmitted: false,
    quizLastResult: null,

    // Lab state
    labTab: 'outline', // outline | sitasi
    outlineForm: { outline_id: '', jenis_kti: 'Skripsi', judul_rencana: '', latar_belakang_gap: '', rumusan_masalah: '', metode_penelitian: '', kata_kunci: '', daftar_pustaka: '' },
    citForm: {
      jenis: 'journal_article',
      penulis: 'Azzahra, Nabila & Pratama, M. Rizky',
      editor: 'Syadzali, Ahmad',
      tahun: '2025',
      tanggalTerbit: '15 Oktober 2025',
      judul: 'Transformasi Literasi Informasi Digital Mahasiswa PTKIN',
      jurnal: 'Jurnal Ilmu Perpustakaan dan Informasi Islam',
      judulBuku: 'Transformasi Perpustakaan Islam di Era Digital',
      edisi: '2',
      volume: '8',
      nomor: '2',
      halaman: '112-128',
      nomorDokumen: 'SK Rektor No. 699 Tahun 2025',
      jenisThesis: 'Skripsi',
      versi: '1.0.0',
      medium: 'Video Dokumenter',
      doi: '10.18592/jipii.v8i2.2025',
      penerbit: 'UIN Antasari Press',
      kota: 'Banjarmasin',
      url: 'https://jurnal.uin-antasari.ac.id',
      tanggalAkses: '12 Desember 2026',
      abstrak: '',
      tags: 'literasi informasi, PTKIN, perpustakaan digital'
    },
    citStyleFilter: 'all',
    citLibrary: [],

    // Template Bank state
    tplFilter: 'Semua',
    activeResId: '',
    showUploadTplForm: false,

    // Dokumen & Bukti QR state
    dokTab: 'sertifikat-a4', // sertifikat-a4 | doc-engine | bukti-qr | verifikasi
    certPreviewPage: 'both', // hal1 | hal2 | both
    selectedDocTplId: '',
    selectedStrukJenis: 'bukti_progres',
    strukExtra: { sesi_ke: '1', pembimbing: 'Dr. H. Ahmad Syadzali, M.Hum.', topik: 'Review Bab I & Research Gap' },
    strukQrInfo: null,
    verifKode: '',
    verifResult: null,

    // Admin state
    adminTab: 'analytics',
    adminAnalytics: null,
    adminUsers: null,
    adminSecrets: null,
    adminSearch: '',
    adminFilterAngkatan: 'Semua',
    adminQuizPage: 0,
    adminQuizPerPage: 10,
    adminQuizSearch: '',
    adminQuizCat: 'Semua',
    editMod: null,
    editLes: null,
    editSlides: null,
    editQuiz: null,
    forceYtEmbed: {},
    importPreview: null,
    scannedDocSchema: null,
    adminStrukJenis: 'bukti_progres',
    adminStrukDraft: null,
    adminStrukLebar: 58,
    migSource: '',
    migrasiResult: null,

    modalHtml: '',
    deferredPwa: null
  };

  function hexToRgb(hex) {
    var clean = String(hex || '').replace('#', '').trim();
    if (clean.length === 3) clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 108, g: 67, b: 206 };
    return { r: parseInt(clean.substring(0, 2), 16), g: parseInt(clean.substring(2, 4), 16), b: parseInt(clean.substring(4, 6), 16) };
  }

  function mixRgb(c1, c2, ratio) {
    return 'rgb(' +
      Math.round(c1.r * (1 - ratio) + c2.r * ratio) + ',' +
      Math.round(c1.g * (1 - ratio) + c2.g * ratio) + ',' +
      Math.round(c1.b * (1 - ratio) + c2.b * ratio) + ')';
  }

  function applyBrandingColor(hexColor) {
    var hex = /^#[0-9a-fA-F]{6}$/.test(String(hexColor || '').trim()) ? String(hexColor).trim() : '#6C43CE';
    var rgb = hexToRgb(hex);
    var rootStyle = document.documentElement.style;
    var isDark = S.theme === 'dark';
    var darkBg = { r: 18, g: 18, b: 27 };
    var white = { r: 255, g: 255, b: 255 };
    var black = { r: 0, g: 0, b: 0 };
    if (isDark) {
      rootStyle.setProperty('--primary', mixRgb(rgb, white, 0.22));
      rootStyle.setProperty('--primary-hover', mixRgb(rgb, white, 0.1));
      rootStyle.setProperty('--primary-tint', mixRgb(darkBg, rgb, 0.26));
      rootStyle.setProperty('--primary-border', mixRgb(darkBg, rgb, 0.44));
    } else {
      rootStyle.setProperty('--primary', hex);
      rootStyle.setProperty('--primary-hover', mixRgb(rgb, black, 0.16));
      rootStyle.setProperty('--primary-tint', mixRgb(white, rgb, 0.11));
      rootStyle.setProperty('--primary-border', mixRgb(white, rgb, 0.24));
      rootStyle.setProperty('--canvas', mixRgb(white, rgb, 0.10));
    }
  }

  function applyBranding() {
    var cfg = (S.settings && S.settings.nama_app) ? S.settings : ((S.publicConfig && S.publicConfig.settings) || {});
    applyBrandingColor(cfg.warna_primer || '#6C43CE');
    if (cfg.nama_app) document.title = cfg.nama_app;
    var favSrc = cfg.favicon_url || cfg.logo_url || '';
    if (favSrc) {
      var fav = document.getElementById('app-favicon') || document.querySelector('link[rel*="icon"]');
      if (!fav) {
        fav = document.createElement('link');
        fav.id = 'app-favicon';
        fav.rel = 'icon';
        document.head.appendChild(fav);
      }
      fav.href = favSrc;
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', S.theme === 'dark' ? 'dark' : 'light');
    Store.setLocal('EDUKTI_THEME', S.theme);
    applyBranding();
  }

  function toast(msg, jenis) {
    var stack = document.getElementById('toast-stack');
    if (!stack) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (jenis || '');
    el.innerHTML = Ikon(jenis === 'err' ? 'x' : 'check-circle', 16) + '<span>' + esc(msg) + '</span>';
    stack.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 250);
    }, 3200);
  }

  function formatJam(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }

  function youtubeVideoId(url) {
    if (!url) return '';
    var s = String(url).trim();
    var m = s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    return '';
  }

  function youtubeEmbedUrl(url, useNoCookie) {
    var id = youtubeVideoId(url);
    if (!id) return '';
    var host = useNoCookie ? 'https://www.youtube-nocookie.com' : 'https://www.youtube.com';
    return host + '/embed/' + id + '?rel=0&modestbranding=1&playsinline=1';
  }

  function appVersiStr() {
    return (root.EDUKTI_CONFIG && root.EDUKTI_CONFIG.VERSI) || '1.1.0';
  }

  function renderCopyrightFooter(isFront) {
    var copyTxt = (root.EDUKTI_CONFIG && root.EDUKTI_CONFIG.COPYRIGHT) || 'Copyright © 2026 EduKTI IPII UIN Antasari oleh Muhammad Alfin Ramadhan, M.A.';
    var vStr = appVersiStr();
    var cls = isFront ? 'auth-footer-bar' : 'app-footer';
    return '<footer class="' + cls + '">' +
      '<span><strong>' + esc(copyTxt) + '</strong></span>' +
      '<button type="button" class="ver-pill-btn" data-act="open-changelog" title="Lihat catatan pembaruan versi">' +
        Ikon('info', 13) + ' v' + esc(vStr) + ' &bull; Catatan Pembaruan' +
      '</button>' +
    '</footer>';
  }

  function buildChangelogModalHtml() {
    var list = (root.EDUKTI_CONFIG && root.EDUKTI_CONFIG.CHANGELOG) || [];
    return '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
      '<div><h3 style="margin:0;font-size:16.5px">Riwayat Versi &amp; Catatan Pembaruan EduKTI</h3>' +
      '<div style="font-size:11.5px;color:var(--ink-muted)">Versi terpasang saat ini: <strong class="mono">v' + esc(appVersiStr()) + '</strong></div></div>' +
      '<button class="btn-icon" data-act="close-modal">' + Ikon('x', 16) + '</button>' +
    '</div>' +
    list.map(function (rel, idx) {
      return '<div style="padding:13px 15px;border-radius:16px;background:' + (idx === 0 ? 'var(--primary-tint)' : 'var(--surface-alt)') + ';border:1px solid ' + (idx === 0 ? 'var(--primary-border)' : 'var(--border-soft)') + ';margin-bottom:10px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">' +
          '<span class="badge ' + (idx === 0 ? 'badge-violet' : 'badge-muted') + ' mono">' + esc(rel.versi) + (idx === 0 ? ' (Terbaru)' : '') + '</span>' +
          '<span style="font-size:11px;color:var(--ink-muted)">' + esc(rel.tanggal) + '</span>' +
        '</div>' +
        '<div style="font-size:13px;font-weight:800;color:var(--ink-primary);margin-bottom:6px">' + esc(rel.ringkasan) + '</div>' +
        '<ul style="margin:0;padding-left:18px;font-size:12px;color:var(--ink-body);line-height:1.55">' +
          (rel.perubahan || []).map(function (p) { return '<li style="margin-bottom:3px">' + esc(p) + '</li>'; }).join('') +
        '</ul>' +
      '</div>';
    }).join('');
  }

  function inisial(nama) {
    var parts = String(nama || 'EU').trim().split(/\s+/);
    return ((parts[0] ? parts[0][0] : '') + (parts[1] ? parts[1][0] : '')).toUpperCase() || 'EU';
  }

  // ==================== GENERATOR SITASI 8 GAYA POPULER JURNAL ILMU PERPUSTAKAAN (LIS) ====================

  function parseAuthorsList(raw) {
    var list = String(raw || '').split(/\s*(?:&|;| dan )\s*/i).map(function (s) { return s.trim(); }).filter(Boolean);
    if (!list.length) return [{ last: 'Anonim', firstFull: '', initsDot: '', initsNoDot: '' }];
    return list.map(function (p) {
      var last = '', firsts = [];
      if (p.indexOf(',') > 0) {
        var sp = p.split(',');
        last = sp[0].trim();
        firsts = sp[1].trim().split(/\s+/).filter(Boolean);
      } else {
        var w = p.split(/\s+/).filter(Boolean);
        last = w.pop() || 'Anonim';
        firsts = w;
      }
      var firstFull = firsts.join(' ');
      var initsDot = firsts.map(function (x) { return x.replace(/\.$/, '')[0].toUpperCase() + '.'; }).join(' ');
      var initsNoDot = firsts.map(function (x) { return x.replace(/\.$/, '')[0].toUpperCase(); }).join('');
      return { last: last, firstFull: firstFull, initsDot: initsDot, initsNoDot: initsNoDot };
    });
  }

  function joinAuthors(arr, conj, oxComma) {
    if (!arr.length) return 'Anonim';
    if (arr.length === 1) return arr[0];
    if (arr.length === 2) return arr[0] + (oxComma ? ', ' : ' ') + conj + ' ' + arr[1];
    return arr.slice(0, -1).join(', ') + ', ' + conj + ' ' + arr[arr.length - 1];
  }

  function inTextAuthorDate(authors, thn, useComma, useAmp) {
    var conj = useAmp ? '&' : 'and';
    var sep = useComma ? ', ' : ' ';
    if (authors.length === 1) return '(' + authors[0].last + sep + thn + ')';
    if (authors.length === 2) return '(' + authors[0].last + ' ' + conj + ' ' + authors[1].last + sep + thn + ')';
    return '(' + authors[0].last + ' et al.' + sep + thn + ')';
  }

  var REFERENCE_TYPES = [
    { id: 'journal_article', label: 'Journal Article (Artikel Jurnal)' },
    { id: 'book', label: 'Book (Buku / Monograf)' },
    { id: 'book_section', label: 'Book Section (Bab Buku / Bunga Rampai)' },
    { id: 'conference_proceedings', label: 'Conference Proceedings (Prosiding Konferensi)' },
    { id: 'thesis', label: 'Thesis (Skripsi / Tesis / Disertasi)' },
    { id: 'web_page', label: 'Web Page (Halaman Web / Repositori)' },
    { id: 'report', label: 'Report (Laporan Penelitian / Lembaga)' },
    { id: 'working_paper', label: 'Working Paper (Kertas Kerja / Preprint)' },
    { id: 'encyclopedia_article', label: 'Encyclopedia Article (Artikel Ensiklopedia / Kamus)' },
    { id: 'magazine_article', label: 'Magazine Article (Artikel Majalah)' },
    { id: 'newspaper_article', label: 'Newspaper Article (Artikel Surat Kabar / Koran)' },
    { id: 'statute', label: 'Statute (Undang-Undang / Peraturan / SK)' },
    { id: 'bill', label: 'Bill (Rancangan Undang-Undang / RUU)' },
    { id: 'case', label: 'Case (Putusan Pengadilan / Yurisprudensi)' },
    { id: 'hearing', label: 'Hearing (Rapat Dengar Pendapat / Sidang)' },
    { id: 'patent', label: 'Patent (Paten / HKI)' },
    { id: 'computer_program', label: 'Computer Program (Perangkat Lunak / Aplikasi)' },
    { id: 'film', label: 'Film (Film / Video Dokumenter / YouTube)' },
    { id: 'television_broadcast', label: 'Television Broadcast (Siaran Televisi / Podcast)' },
    { id: 'generic', label: 'Generic (Dokumen Umum / Arsip / Manuskrip)' }
  ];

  var CITATION_STYLES = [
    { id: 'apa', nama: 'APA 7th Edition', tag: 'FTK 2022 & Jurnal LIS SINTA/Scopus' },
    { id: 'chicago_note', nama: 'Chicago 17th (Notes / Footnote)', tag: 'UIN Antasari 2021 & Studi Islam' },
    { id: 'chicago_ad', nama: 'Chicago 17th (Author-Date)', tag: 'Ilmu Sosial & Manajemen Informasi' },
    { id: 'harvard', nama: 'Harvard Style', tag: 'Journal of Documentation & Emerald LIS' },
    { id: 'mla', nama: 'MLA 9th Edition', tag: 'Literasi, Humaniora & Preservasi Naskah' },
    { id: 'turabian', nama: 'Turabian 9th Edition', tag: 'Skripsi/Tesis PTKIN & Manuskrip' },
    { id: 'ieee', nama: 'IEEE Style', tag: 'Sistem Informasi, SLiMS, OPAC & Bibliometrik' },
    { id: 'vancouver', nama: 'Vancouver Style', tag: 'Perpustakaan Medis & Sains Informasi Terapan' }
  ];

  function generateCitations(f) {
    var jenis = f.jenis || 'journal_article';
    if (jenis === 'jurnal') jenis = 'journal_article';
    if (jenis === 'buku') jenis = 'book';
    if (jenis === 'skripsi') jenis = 'thesis';
    if (jenis === 'web') jenis = 'web_page';

    var authors = parseAuthorsList(f.penulis);
    var editors = parseAuthorsList(f.editor || 'Tim Editor');
    var thn = (f.tahun || 'n.d.').trim();
    var tgl = (f.tanggalTerbit || thn).trim();
    var jdl = (f.judul || 'Judul Karya Ilmiah').trim();
    var jrn = (f.jurnal || 'Nama Publikasi').trim();
    var jdlBuku = (f.judulBuku || 'Judul Buku Induk / Prosiding').trim();
    var edisi = (f.edisi || '').trim();
    var vol = (f.volume || '').trim();
    var no = (f.nomor || '').trim();
    var hal = (f.halaman || '').trim();
    var noDok = (f.nomorDokumen || '').trim();
    var jThesis = (f.jenisThesis || 'Skripsi').trim();
    var versi = (f.versi || '1.0').trim();
    var medium = (f.medium || 'Video').trim();
    var doi = (f.doi || '').trim();
    var penerbit = (f.penerbit || 'UIN Antasari Press').trim();
    var kota = (f.kota || 'Banjarmasin').trim();
    var url = (f.url || '').trim();
    var akses = (f.tanggalAkses || new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })).trim();
    var doiLink = doi ? (doi.indexOf('http') === 0 ? doi : 'https://doi.org/' + doi) : url;

    var pApa = joinAuthors(authors.map(function (a) { return a.initsDot ? (a.last + ', ' + a.initsDot) : a.last; }), '&', true);
    var pHarv = joinAuthors(authors.map(function (a) { return a.initsDot ? (a.last + ', ' + a.initsDot) : a.last; }), 'and', false);
    var pIeee = joinAuthors(authors.map(function (a) { return (a.initsDot ? a.initsDot + ' ' : '') + a.last; }), 'and', false);
    var pVanc = authors.map(function (a) { return a.last + (a.initsNoDot ? ' ' + a.initsNoDot : ''); }).join(', ');
    var pChiBib = authors.map(function (a, i) {
      if (i === 0) return a.last + (a.firstFull ? ', ' + a.firstFull : '');
      return (a.firstFull ? a.firstFull + ' ' : '') + a.last;
    });
    var pChiBibStr = joinAuthors(pChiBib, 'and', true);
    var pChiNote = joinAuthors(authors.map(function (a) { return (a.firstFull ? a.firstFull + ' ' : '') + a.last; }), 'and', false);
    var pMla = authors.length === 1
      ? pChiBib[0]
      : (authors.length === 2 ? pChiBib[0] + ', and ' + pChiBib[1] : pChiBib[0] + ', et al.');

    var edApa = joinAuthors(editors.map(function (a) { return (a.initsDot ? a.initsDot + ' ' : '') + a.last; }), '&', true);
    var edChi = joinAuthors(editors.map(function (a) { return (a.firstFull ? a.firstFull + ' ' : '') + a.last; }), 'and', false);
    var halFirst = hal ? hal.split(/[-–]/)[0].trim() : '1';
    var volNoApa = vol ? (vol + (no ? '(' + no + ')' : '')) : '';
    var inMlaBase = '(' + authors[0].last + (authors.length > 2 ? ' et al.' : (authors.length === 2 ? ' and ' + authors[1].last : '')) + (hal ? ' ' + halFirst : '') + ')';

    function pack(apaBib, chiNBib, chiNNote, chiADBib, harvBib, mlaBib, turBib, turNote, ieeeBib, vancBib, customInText) {
      return {
        apa: { intext: customInText || inTextAuthorDate(authors, thn, true, true), bib: apaBib },
        chicago_note: { intext: '1. ' + chiNNote, bib: chiNBib },
        chicago_ad: { intext: customInText || inTextAuthorDate(authors, thn, false, false), bib: chiADBib },
        harvard: { intext: customInText || inTextAuthorDate(authors, thn, false, false), bib: harvBib },
        mla: { intext: customInText || inMlaBase, bib: mlaBib },
        turabian: { intext: '1. ' + (turNote || chiNNote), bib: turBib || chiNBib },
        ieee: { intext: '[1]', bib: '[1] ' + ieeeBib },
        vancouver: { intext: '(1)', bib: '1. ' + vancBib }
      };
    }

    if (jenis === 'book') {
      var edTag = edisi ? ' (Ed. ' + edisi + ')' : '';
      return pack(
        pApa + ' (' + thn + '). ' + jdl + edTag + '. ' + penerbit + '.' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + '. ' + jdl + (edisi ? ', ed. ' + edisi : '') + '. ' + kota + ': ' + penerbit + ', ' + thn + '.',
        pChiNote + ', ' + jdl + ' (' + kota + ': ' + penerbit + ', ' + thn + '), ' + halFirst + '.',
        pChiBibStr + '. ' + thn + '. ' + jdl + '. ' + kota + ': ' + penerbit + '.',
        pHarv + ' (' + thn + ') ' + jdl + (edisi ? ', ed. ' + edisi : '') + '. ' + kota + ': ' + penerbit + '.',
        pMla + '. ' + jdl + '. ' + penerbit + ', ' + thn + '.',
        null, null,
        pIeee + ', ' + jdl + (edisi ? ', ed. ' + edisi : '') + '. ' + kota + ': ' + penerbit + ', ' + thn + '.',
        pVanc + '. ' + jdl + '. ' + kota + ': ' + penerbit + '; ' + thn + '.'
      );
    }

    if (jenis === 'book_section' || jenis === 'encyclopedia_article') {
      var bukuLbl = jdlBuku || (jenis === 'encyclopedia_article' ? 'Ensiklopedia Ilmu Perpustakaan' : 'Judul Buku Induk');
      return pack(
        pApa + ' (' + thn + '). ' + jdl + '. Dalam ' + edApa + ' (Ed.), ' + bukuLbl + (hal ? ' (hlm. ' + hal + ')' : '') + '. ' + penerbit + '.' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + '. "' + jdl + '." Dalam ' + bukuLbl + ', disunting oleh ' + edChi + (hal ? ', ' + hal : '') + '. ' + kota + ': ' + penerbit + ', ' + thn + '.',
        pChiNote + ', "' + jdl + '," dalam ' + bukuLbl + ', ed. ' + edChi + ' (' + kota + ': ' + penerbit + ', ' + thn + '), ' + halFirst + '.',
        pChiBibStr + '. ' + thn + '. "' + jdl + '." Dalam ' + bukuLbl + ', disunting oleh ' + edChi + (hal ? ', ' + hal : '') + '. ' + kota + ': ' + penerbit + '.',
        pHarv + ' (' + thn + ') "' + jdl + '", dalam ' + edApa + ' (ed.) ' + bukuLbl + '. ' + kota + ': ' + penerbit + (hal ? ', hlm. ' + hal : '') + '.',
        pMla + '. "' + jdl + '." ' + bukuLbl + ', disunting oleh ' + edChi + ', ' + penerbit + ', ' + thn + (hal ? ', hlm. ' + hal : '') + '.',
        null, null,
        pIeee + ', "' + jdl + '," dalam ' + bukuLbl + ', ' + edApa + ', Ed. ' + kota + ': ' + penerbit + ', ' + thn + (hal ? ', hlm. ' + hal : '') + '.',
        pVanc + '. ' + jdl + '. Dalam: ' + edApa + ', editor. ' + bukuLbl + '. ' + kota + ': ' + penerbit + '; ' + thn + (hal ? '. hlm. ' + hal : '') + '.'
      );
    }

    if (jenis === 'conference_proceedings') {
      var pros = jdlBuku || jrn || 'Prosiding Seminar Nasional IPII';
      return pack(
        pApa + ' (' + thn + '). ' + jdl + '. Dalam ' + pros + (hal ? ' (hlm. ' + hal + ')' : '') + '. ' + penerbit + '.' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + '. "' + jdl + '." Dalam ' + pros + (hal ? ', ' + hal : '') + '. ' + kota + ': ' + penerbit + ', ' + thn + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
        pChiNote + ', "' + jdl + '," dalam ' + pros + ' (' + kota + ': ' + penerbit + ', ' + thn + '), ' + halFirst + '.',
        pChiBibStr + '. ' + thn + '. "' + jdl + '." Dalam ' + pros + (hal ? ', ' + hal : '') + '. ' + kota + ': ' + penerbit + '.',
        pHarv + ' (' + thn + ') "' + jdl + '", ' + pros + ', ' + kota + ': ' + penerbit + (hal ? ', hlm. ' + hal : '') + '.',
        pMla + '. "' + jdl + '." ' + pros + ', ' + penerbit + ', ' + thn + (hal ? ', pp. ' + hal : '') + '.',
        null, null,
        pIeee + ', "' + jdl + '," dalam ' + pros + ', ' + kota + ', ' + thn + (hal ? ', pp. ' + hal : '') + '.' + (doi ? ' doi: ' + doi + '.' : ''),
        pVanc + '. ' + jdl + '. Dalam: ' + pros + '; ' + thn + '; ' + kota + '. ' + penerbit + (hal ? '. hlm. ' + hal : '') + '.'
      );
    }

    if (jenis === 'thesis') {
      return pack(
        pApa + ' (' + thn + '). ' + jdl + ' [' + jThesis + ', ' + penerbit + '].' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + '. "' + jdl + '." ' + jThesis + ', ' + penerbit + ', ' + thn + '.',
        pChiNote + ', "' + jdl + '" (' + jThesis + ', ' + penerbit + ', ' + thn + '), ' + halFirst + '.',
        pChiBibStr + '. ' + thn + '. "' + jdl + '." ' + jThesis + ', ' + penerbit + '.',
        pHarv + ' (' + thn + ') "' + jdl + '". ' + jThesis + '. ' + penerbit + '.',
        pMla + '. "' + jdl + '." ' + jThesis + ', ' + penerbit + ', ' + thn + '.',
        null, null,
        pIeee + ', "' + jdl + '," ' + jThesis + ', ' + penerbit + ', ' + kota + ', ' + thn + '.',
        pVanc + '. ' + jdl + ' [' + jThesis.toLowerCase() + ']. ' + kota + ': ' + penerbit + '; ' + thn + '.'
      );
    }

    if (jenis === 'magazine_article' || jenis === 'newspaper_article') {
      var pubName = jrn || (jenis === 'newspaper_article' ? 'Kompas' : 'Majalah Tempo');
      return pack(
        pApa + ' (' + tgl + '). ' + jdl + '. ' + pubName + (vol ? ', ' + vol : '') + (hal ? ', ' + hal : '') + '.' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + '. "' + jdl + '." ' + pubName + ', ' + tgl + (hal ? ', ' + hal : '') + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
        pChiNote + ', "' + jdl + '," ' + pubName + ', ' + tgl + (hal ? ', ' + halFirst : '') + '.',
        pChiBibStr + '. ' + thn + '. "' + jdl + '." ' + pubName + ', ' + tgl + (hal ? ', ' + hal : '') + '.',
        pHarv + ' (' + thn + ') "' + jdl + '", ' + pubName + ', ' + tgl + (hal ? ', hlm. ' + hal : '') + '.' + (doiLink ? ' Tersedia di: ' + doiLink : ''),
        pMla + '. "' + jdl + '." ' + pubName + ', ' + tgl + (hal ? ', pp. ' + hal : '') + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
        null, null,
        pIeee + ', "' + jdl + '," ' + pubName + (vol ? ', vol. ' + vol : '') + (hal ? ', pp. ' + hal : '') + ', ' + tgl + '.',
        pVanc + '. ' + jdl + '. ' + pubName + '. ' + tgl + (hal ? ':' + hal : '') + '.'
      );
    }

    if (jenis === 'statute' || jenis === 'bill' || jenis === 'case' || jenis === 'hearing') {
      var docNo = noDok || 'Nomor Dokumen';
      var legIn = '(' + (noDok || jdl) + ', ' + thn + ')';
      var jenisTag = jenis === 'bill' ? 'RUU' : (jenis === 'case' ? 'Putusan' : (jenis === 'hearing' ? 'Risalah Sidang' : 'Peraturan'));
      return pack(
        penerbit + '. (' + thn + '). ' + jdl + ' (' + docNo + '). ' + kota + '.' + (doiLink ? ' ' + doiLink : ''),
        penerbit + '. ' + jdl + ', ' + docNo + ' (' + thn + '). ' + kota + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
        penerbit + ', ' + jdl + ', ' + docNo + ' (' + thn + ').',
        penerbit + '. ' + thn + '. ' + jdl + ', ' + docNo + '. ' + kota + '.',
        penerbit + ' (' + thn + ') ' + jdl + ' (' + docNo + '). ' + kota + '.',
        penerbit + '. ' + jdl + '. ' + docNo + ', ' + thn + '.',
        null, null,
        penerbit + ', "' + jdl + '," ' + jenisTag + ' ' + docNo + ', ' + thn + '.',
        penerbit + '. ' + jdl + ', ' + docNo + '. ' + kota + '; ' + thn + '.',
        legIn
      );
    }

    if (jenis === 'patent') {
      var patNo = noDok || 'IDP000012345';
      return pack(
        pApa + ' (' + thn + '). ' + jdl + ' (Nomor Paten ' + patNo + '). ' + penerbit + '.' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + '. ' + jdl + '. Paten ' + patNo + ', diterbitkan ' + tgl + ' oleh ' + penerbit + '.',
        pChiNote + ', ' + jdl + ', Paten ' + patNo + ' (' + penerbit + ', ' + tgl + ').',
        pChiBibStr + '. ' + thn + '. ' + jdl + '. Paten ' + patNo + '. ' + penerbit + '.',
        pHarv + ' (' + thn + ') ' + jdl + '. Nomor Paten ' + patNo + ' (' + penerbit + ').',
        pMla + '. ' + jdl + '. Paten ' + patNo + ', ' + tgl + '.',
        null, null,
        pIeee + ', "' + jdl + '," Paten ' + patNo + ', ' + tgl + '.',
        pVanc + ', inventor; ' + penerbit + ', assignee. ' + jdl + '. Paten ' + patNo + '. ' + tgl + '.'
      );
    }

    if (jenis === 'computer_program') {
      var verStr = versi ? ' (Versi ' + versi + ')' : '';
      return pack(
        pApa + ' (' + thn + '). ' + jdl + verStr + ' [Perangkat lunak komputer]. ' + penerbit + '.' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + '. ' + jdl + '. Versi ' + versi + '. ' + penerbit + ', ' + thn + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
        pChiNote + ', ' + jdl + ', versi ' + versi + ' (' + penerbit + ', ' + thn + ').',
        pChiBibStr + '. ' + thn + '. ' + jdl + ' (versi ' + versi + '). ' + penerbit + '.',
        pHarv + ' (' + thn + ') ' + jdl + ' (Versi ' + versi + ') [Program komputer]. Tersedia di: ' + (doiLink || penerbit) + ' (Diakses: ' + akses + ').',
        pMla + '. ' + jdl + '. Versi ' + versi + ', ' + penerbit + ', ' + thn + '.',
        null, null,
        pIeee + ', "' + jdl + '," Versi ' + versi + ', ' + penerbit + ', ' + thn + '. [Perangkat Lunak].' + (doiLink ? ' Tersedia: ' + doiLink : ''),
        pVanc + '. ' + jdl + ' [program komputer]. Versi ' + versi + '. ' + kota + ': ' + penerbit + '; ' + thn + '.'
      );
    }

    if (jenis === 'film' || jenis === 'television_broadcast') {
      var medTag = jenis === 'television_broadcast' ? 'Siaran televisi' : (medium || 'Film');
      return pack(
        pApa + ' (Sutradara/Produser). (' + thn + '). ' + jdl + ' [' + medTag + ']. ' + penerbit + '.' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + ', sutradara. ' + jdl + '. ' + penerbit + ', ' + thn + '. ' + medTag + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
        jdl + ', disutradarai oleh ' + pChiNote + ' (' + penerbit + ', ' + thn + '), ' + medTag + '.',
        pChiBibStr + '. ' + thn + '. ' + jdl + '. ' + medTag + '. ' + penerbit + '.',
        jdl + ' (' + thn + ') [' + medTag + ']. Disutradarai oleh ' + pHarv + '. ' + kota + ': ' + penerbit + '.',
        jdl + '. Disutradarai oleh ' + pChiNote + ', ' + penerbit + ', ' + thn + '.',
        null, null,
        pIeee + ', "' + jdl + '," [' + medTag + '], ' + penerbit + ', ' + thn + '.' + (doiLink ? ' Tersedia: ' + doiLink : ''),
        pVanc + '. ' + jdl + ' [' + medTag.toLowerCase() + ']. ' + kota + ': ' + penerbit + '; ' + thn + '.'
      );
    }

    if (jenis === 'report' || jenis === 'working_paper' || jenis === 'generic') {
      var repTag = jenis === 'working_paper' ? 'Working Paper' : (jenis === 'generic' ? 'Dokumen' : 'Laporan');
      var repNo = noDok ? ' (' + repTag + ' No. ' + noDok + ')' : ' [' + repTag + ']';
      return pack(
        pApa + ' (' + thn + '). ' + jdl + repNo + '. ' + penerbit + '.' + (doiLink ? ' ' + doiLink : ''),
        pChiBibStr + '. ' + jdl + (noDok ? ', ' + repTag + ' No. ' + noDok : '') + '. ' + kota + ': ' + penerbit + ', ' + thn + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
        pChiNote + ', ' + jdl + (noDok ? ', ' + repTag + ' No. ' + noDok : '') + ' (' + kota + ': ' + penerbit + ', ' + thn + '), ' + halFirst + '.',
        pChiBibStr + '. ' + thn + '. ' + jdl + '. ' + kota + ': ' + penerbit + '.',
        pHarv + ' (' + thn + ') ' + jdl + (noDok ? '. ' + repTag + ' No. ' + noDok : '') + '. ' + kota + ': ' + penerbit + '.',
        pMla + '. ' + jdl + '. ' + penerbit + ', ' + thn + '.',
        null, null,
        pIeee + ', "' + jdl + '," ' + penerbit + ', ' + kota + ', ' + repTag + (noDok ? ' ' + noDok : '') + ', ' + thn + '.',
        pVanc + '. ' + jdl + '. ' + kota + ': ' + penerbit + '; ' + thn + (noDok ? '. ' + repTag + ' No.: ' + noDok : '') + '.'
      );
    }

    if (jenis === 'web_page') {
      var siteUrl = url || doiLink || 'https://jurnal.uin-antasari.ac.id';
      return pack(
        pApa + ' (' + thn + '). ' + jdl + '. ' + penerbit + '. ' + siteUrl,
        pChiBibStr + '. "' + jdl + '." ' + penerbit + '. Diakses ' + akses + '. ' + siteUrl + '.',
        pChiNote + ', "' + jdl + '," ' + penerbit + ', diakses ' + akses + ', ' + siteUrl + '.',
        pChiBibStr + '. ' + thn + '. "' + jdl + '." ' + penerbit + '. ' + siteUrl + '.',
        pHarv + ' (' + thn + ') ' + jdl + '. Tersedia di: ' + siteUrl + ' (Diakses: ' + akses + ').',
        pMla + '. "' + jdl + '." ' + penerbit + ', ' + thn + ', ' + siteUrl + '. Diakses ' + akses + '.',
        null, null,
        pIeee + ', "' + jdl + '," ' + penerbit + ', ' + thn + '. [Online]. Tersedia: ' + siteUrl + '. [Diakses: ' + akses + '].',
        pVanc + '. ' + jdl + ' [Internet]. ' + penerbit + '; ' + thn + ' [dikutip ' + akses + ']. Tersedia dari: ' + siteUrl
      );
    }

    // Default: journal_article
    return pack(
      pApa + ' (' + thn + '). ' + jdl + '. ' + jrn + (volNoApa ? ', ' + volNoApa : '') + (hal ? ', ' + hal : '') + '.' + (doiLink ? ' ' + doiLink : ''),
      pChiBibStr + '. "' + jdl + '." ' + jrn + (vol ? ' ' + vol : '') + (no ? ', no. ' + no : '') + ' (' + thn + ')' + (hal ? ': ' + hal : '') + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
      pChiNote + ', "' + jdl + '," ' + jrn + (vol ? ' ' + vol : '') + (no ? ', no. ' + no : '') + ' (' + thn + '): ' + halFirst + (doiLink ? ', ' + doiLink : '') + '.',
      pChiBibStr + '. ' + thn + '. "' + jdl + '." ' + jrn + (vol ? ' ' + vol : '') + (no ? ' (' + no + ')' : '') + (hal ? ': ' + hal : '') + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
      pHarv + ' (' + thn + ') "' + jdl + '", ' + jrn + (vol ? ', ' + vol : '') + (no ? '(' + no + ')' : '') + (hal ? ', hlm. ' + hal : '') + '.' + (doiLink ? ' Tersedia di: ' + doiLink : ''),
      pMla + '. "' + jdl + '." ' + jrn + (vol ? ', vol. ' + vol : '') + (no ? ', no. ' + no : '') + ', ' + thn + (hal ? ', pp. ' + hal : '') + '.' + (doiLink ? ' ' + doiLink + '.' : ''),
      null, null,
      pIeee + ', "' + jdl + '," ' + jrn + (vol ? ', vol. ' + vol : '') + (no ? ', no. ' + no : '') + (hal ? ', pp. ' + hal : '') + ', ' + thn + '.' + (doi ? ' doi: ' + doi + '.' : ''),
      pVanc + '. ' + jdl + '. ' + jrn + '. ' + thn + ';' + volNoApa + (hal ? ':' + hal : '') + '.' + (doi ? ' doi:' + doi : '')
    );
  }

  // ==================== FILTERED SYLLABUS & ACTIVE LESSON ====================

  function filteredModules() {
    var q = (S.searchMod || '').trim().toLowerCase();
    return S.modules.filter(function (m) {
      var okCat = S.filterCat === 'Semua' || m.kategori_kti === S.filterCat;
      var okQ = !q || (m.judul_modul + ' ' + m.deskripsi_singkat + ' ' + m.kategori_kti + ' ' + m.pedoman_ref).toLowerCase().indexOf(q) >= 0;
      return okCat && okQ;
    });
  }

  function lessonsForModule(modId) {
    return S.lessons.filter(function (l) { return l.module_id === modId; })
      .sort(function (a, b) { return (a.urutan || 0) - (b.urutan || 0); });
  }

  function ensureActiveSelection() {
    var mods = filteredModules();
    if (!mods.length) mods = S.modules;
    if (!S.activeModId || !S.modules.some(function (m) { return m.module_id === S.activeModId; })) {
      S.activeModId = mods[0] ? mods[0].module_id : '';
    }
    var mLes = lessonsForModule(S.activeModId);
    if (!S.activeLesId || !mLes.some(function (l) { return l.lesson_id === S.activeLesId; })) {
      S.activeLesId = mLes[0] ? mLes[0].lesson_id : '';
      S.activeSlideIdx = 0;
      S.lesSlidePage = 0;
    }
  }

  function activeModule() {
    return S.modules.find(function (m) { return m.module_id === S.activeModId; }) || S.modules[0] || null;
  }

  function activeLesson() {
    return S.lessons.find(function (l) { return l.lesson_id === S.activeLesId; }) || null;
  }

  function isCompleted(lesId) {
    return S.completedIds.indexOf(lesId) >= 0;
  }

  // ==================== RENDERERS ====================

  function renderAuthView() {
    var cfg = S.publicConfig || {};
    var pubSet = cfg.settings || S.settings || {};
    var appName = pubSet.nama_app || 'EduKTI IPII Antasari';
    var appSub = pubSet.subjudul_app || 'Pelajari sistematika Makalah IMReDCo, Proposal & Skripsi Bab I–V, hingga Artikel Jurnal IMRAD SINTA lengkap dengan Evaluasi Pembelajaran berwaktu, penyusun outline, 20 tipe sumber & 8 gaya sitasi LIS, E-Sertifikat A4 otomatis, dan verifikasi QR.';
    var instansi = pubSet.instansi || 'FTK UIN Antasari Banjarmasin';
    var logoHtml = pubSet.logo_url ? '<img src="' + esc(pubSet.logo_url) + '" alt="Logo">' : Ikon('graduation-cap', 26);
    var googleReady = !!cfg.googleReady && Api.hasLiveApi();
    var showDarurat = S.authMode === 'darurat';

    return '<div class="auth-wrap"><div class="auth-card">' +
      '<div class="auth-hero">' +
        '<div>' +
          '<div class="auth-brand"><div class="auth-logo">' + logoHtml + '</div><div><div style="font-size:16px;font-weight:800">' + esc(appName) + '</div><div style="font-size:11.5px;opacity:.82">' + esc(instansi) + '</div></div></div>' +
          '<h1>Ruang Belajar Penulisan Karya Tulis Ilmiah Terpadu</h1>' +
          '<p>' + esc(appSub) + '</p>' +
          '<div class="auth-pills">' +
            '<span class="auth-pill">Pedoman UIN 2021</span>' +
            '<span class="auth-pill">Pedoman FTK 2022</span>' +
            '<span class="auth-pill">Kode Etik &amp; AI SK 699/2025</span>' +
            '<span class="auth-pill">Turnitin &le; 25%</span>' +
          '</div>' +
        '</div>' +
        '<div class="auth-foot">' +
          '<strong>Cek Keaslian E-Sertifikat / Bukti QR?</strong><br>' +
          'Masukkan kode verifikasi di samping untuk validasi publik instan tanpa perlu masuk akun.' +
        '</div>' +
      '</div>' +

      '<div class="auth-form-pane">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
          '<span class="badge badge-violet">' + (Api.hasLiveApi() ? 'Terhubung ke Cloud GAS' : 'Mode Pratinjau & Demo') + '</span>' +
          '<button class="btn-icon" data-act="toggle-theme" title="Ganti Tema">' + Ikon(S.theme === 'dark' ? 'sun' : 'moon', 16) + '</button>' +
        '</div>' +
        '<h2>' + (showDarurat ? 'Akses Darurat Administrator' : 'Selamat Datang di EduKTI') + '</h2>' +
        '<p class="auth-sub">' + (showDarurat
          ? 'Gunakan sandi akses darurat dari Execution Log Apps Script untuk masuk pertama kali dan mengatur Google Client ID.'
          : 'Masuk dengan akun Google kampus untuk menyimpan progres belajar, draf outline KTI, dan pengajuan E-Sertifikat.') + '</p>' +

        (!showDarurat ? (
          '<div class="google-box">' +
            (googleReady
              ? '<div id="gsi-btn-slot" style="display:flex;justify-content:center;min-height:44px"></div><div style="font-size:11.5px;color:var(--ink-muted);margin-top:8px">Autentikasi Google OAuth 2.0 diverifikasi di server</div>'
              : '<div style="font-size:12.5px;color:var(--ink-body);font-weight:700;margin-bottom:6px">Google OAuth 2.0 Siap Diaktifkan</div>' +
                '<div style="font-size:11.5px;color:var(--ink-muted);line-height:1.5">Setelah Anda menempel URL Web App GAS &amp; mengatur <span class="mono">GOOGLE_CLIENT_ID</span> di Panel Admin, tombol Masuk dengan Google muncul otomatis di sini.</div>') +
          '</div>' +
          (root.EDUKTI_CONFIG && root.EDUKTI_CONFIG.IZINKAN_DEMO !== false ? (
            '<div class="divider">ATAU COBA LANGSUNG (MODE DEMO)</div>' +
            '<div class="demo-grid">' +
              '<button class="btn btn-primary" data-act="demo-login" data-role="peserta">' + Ikon('graduation-cap', 16) + ' Masuk Mahasiswa</button>' +
              '<button class="btn btn-soft" data-act="demo-login" data-role="admin">' + Ikon('shield', 16) + ' Masuk Admin/Dosen</button>' +
            '</div>'
          ) : '') +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;font-size:12px">' +
            '<button style="color:var(--primary);font-weight:700" data-act="switch-auth" data-mode="darurat">' + Ikon('lock', 13) + ' Akses Darurat Admin</button>' +
            '<button style="color:var(--ink-muted);font-weight:700" data-act="open-verif-modal">' + Ikon('qr', 13) + ' Verifikasi Kode QR</button>' +
          '</div>'
        ) : (
          '<form data-submit="login-darurat">' +
            '<div class="field"><label>Email Admin</label><input class="input" type="email" name="email" placeholder="admin.ipii@uin-antasari.ac.id" required></div>' +
            '<div class="field"><label>Sandi Akses Darurat</label><input class="input mono" type="password" name="sandi" placeholder="Sandi dari Execution Log setupAppEnvironment()" required></div>' +
            '<button class="btn btn-primary" style="width:100%" type="submit">' + Ikon('lock', 15) + ' Masuk sebagai Administrator</button>' +
            '<div style="text-align:center;margin-top:14px"><button type="button" style="font-size:12px;color:var(--primary);font-weight:700" data-act="switch-auth" data-mode="google">&larr; Kembali ke Login Google</button></div>' +
          '</form>'
        )) +
      '</div>' +
    '</div>' + renderCopyrightFooter(true) + '</div>';
  }

  // ==================== DASHBOARD READ-ONLY & HALAMAN EDIT PROFIL + FOTO ====================

  function renderDashboardView() {
    var u = S.me || {};
    var isAdmin = u.role === 'admin';
    var cfg = S.settings || {};
    var minCert = Math.max(1, Math.min(100, Number(cfg.min_progres_sertifikat) || 100));
    var certReady = S.summary.persentase >= minCert;
    var sisaMat = Math.max(0, (S.summary.totalMateri || 0) - (S.summary.materiSelesai || 0));
    var bestQuiz = S.quizHistory.length ? Math.max.apply(null, S.quizHistory.map(function (q) { return Number(q.skor) || 0; })) : 0;
    var latestEval = S.quizHistory[0] || null;
    var nextLesson = S.lessons.find(function (l) { return !isCompleted(l.lesson_id); }) || null;
    var avHtml = u.avatar_url ? '<img src="' + esc(u.avatar_url) + '" alt="Foto Profil">' : esc(inisial(u.nama_lengkap));

    return '<div class="page-wrap">' +
      '<div class="dash-hero">' +
        '<div class="dash-user-row">' +
          '<div class="avatar-xl">' + avHtml + '</div>' +
          '<div style="min-width:0">' +
            '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px">' +
              '<span class="auth-pill" style="font-size:11px">' + (isAdmin ? 'Administrator / Dosen Pengampu' : 'Mahasiswa Prodi IPII') + '</span>' +
              (u.nim ? '<span class="auth-pill mono" style="font-size:11px">NIM ' + esc(u.nim) + '</span>' : '') +
              (u.angkatan ? '<span class="auth-pill" style="font-size:11px">Angkatan ' + esc(u.angkatan) + '</span>' : '') +
            '</div>' +
            '<h1 style="margin:2px 0 4px;font-size:23px;font-weight:800;color:#FFF">Assalamualaikum, ' + esc(u.nama_lengkap || 'Pengguna') + '</h1>' +
            '<div style="font-size:12.5px;color:rgba(255,255,255,.86)">' + esc(u.prodi || cfg.prodi || 'Ilmu Perpustakaan & Informasi Islam (FTK)') + ' &bull; ' + esc(u.email || '') + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button class="btn btn-sm" style="background:#FFF;color:var(--primary)" data-act="nav" data-view="belajar">' + Ikon('book-open', 15) + ' Lanjutkan Silabus</button>' +
          '<button class="btn btn-sm" style="background:rgba(255,255,255,.16);color:#FFF;border:1px solid rgba(255,255,255,.28)" data-act="nav" data-view="soal">' + Ikon('help-circle', 15) + ' Evaluasi Pembelajaran</button>' +
          '<button class="btn btn-sm" style="background:rgba(255,255,255,.16);color:#FFF;border:1px solid rgba(255,255,255,.28)" data-act="nav" data-view="profil">' + Ikon('edit', 15) + ' Edit Profil &amp; Foto</button>' +
          (isAdmin ? '<button class="btn btn-sm" style="background:rgba(255,255,255,.16);color:#FFF;border:1px solid rgba(255,255,255,.28)" data-act="nav" data-view="admin">' + Ikon('shield', 15) + ' Panel Admin</button>' : '') +
        '</div>' +
      '</div>' +

      '<div class="grid-4">' +
        '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-lavender-bg);color:var(--pastel-lavender-ico)">' + Ikon('book-open', 22) + '</div><div><div class="kpi-num">' + S.summary.persentase + '%</div><div class="kpi-lbl">Progres Silabus (' + S.summary.materiSelesai + '/' + S.summary.totalMateri + ')</div></div></div>' +
        '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-sky-bg);color:var(--pastel-sky-ico)">' + Ikon('help-circle', 22) + '</div><div><div class="kpi-num">' + (S.quizHistory.length ? bestQuiz : '-') + '</div><div class="kpi-lbl">Skor Evaluasi Terbaik (' + S.quizHistory.length + 'x sesi)</div></div></div>' +
        '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-peach-bg);color:var(--pastel-peach-ico)">' + Ikon('file-pen', 22) + '</div><div><div class="kpi-num">' + S.outlines.length + '</div><div class="kpi-lbl">Draf Outline KTI Tersimpan</div></div></div>' +
        '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-mint-bg);color:var(--pastel-mint-ico)">' + Ikon('award', 22) + '</div><div><div class="kpi-num">' + (certReady ? 'Siap!' : (sisaMat + ' lagi')) + '</div><div class="kpi-lbl">E-Sertifikat A4 (&ge;' + minCert + '%)</div></div></div>' +
      '</div>' +

      '<div class="grid-2">' +
        // Kiri: Informasi Diri & Akun (Read-only) + Tombol Edit Profil & Foto
        '<div class="card">' +
          '<div class="card-title">' +
            '<span>Informasi Diri &amp; Identitas Akun</span>' +
            '<button class="btn btn-soft btn-xs" data-act="nav" data-view="profil">' + Ikon('edit', 13) + ' Edit Profil &amp; Foto</button>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:16px;background:var(--surface-alt);border:1px solid var(--border-soft);margin-bottom:14px">' +
            '<div class="avatar-dot" style="width:56px;height:56px;font-size:19px;flex-shrink:0">' + avHtml + '</div>' +
            '<div style="min-width:0;flex:1">' +
              '<div style="font-size:15px;font-weight:800;color:var(--ink-primary)">' + esc(u.nama_lengkap || 'Pengguna') + '</div>' +
              '<div style="font-size:12px;color:var(--ink-muted);word-break:break-all">' + esc(u.email || '-') + '</div>' +
              '<div style="margin-top:4px"><span class="badge badge-violet">' + (isAdmin ? 'Administrator / Dosen' : 'Mahasiswa IPII') + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="profile-kv-list">' +
            '<div class="profile-kv-row"><span class="profile-kv-lbl">Nama Lengkap</span><span class="profile-kv-val">' + esc(u.nama_lengkap || '-') + '</span></div>' +
            '<div class="profile-kv-row"><span class="profile-kv-lbl">NIM / NIP</span><span class="profile-kv-val mono">' + esc(u.nim || 'Belum diisi') + '</span></div>' +
            '<div class="profile-kv-row"><span class="profile-kv-lbl">Angkatan</span><span class="profile-kv-val mono">' + esc(u.angkatan || '-') + '</span></div>' +
            '<div class="profile-kv-row"><span class="profile-kv-lbl">Program Studi</span><span class="profile-kv-val">' + esc(u.prodi || cfg.prodi || 'IPII FTK UIN Antasari') + '</span></div>' +
            '<div class="profile-kv-row"><span class="profile-kv-lbl">Status E-Sertifikat</span><span class="profile-kv-val">' + (certReady ? '<span class="badge badge-success">Tuntas &bull; Siap Unduh</span>' : '<span class="badge badge-warning">Progres ' + S.summary.persentase + '% / ' + minCert + '%</span>') + '</span></div>' +
          '</div>' +
          '<div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
            '<span style="font-size:11.5px;color:var(--ink-muted)">Identitas di atas digunakan otomatis pada E-Sertifikat A4.</span>' +
            '<button class="btn btn-primary btn-sm" data-act="nav" data-view="profil">' + Ikon('edit', 14) + ' Buka Halaman Edit Profil</button>' +
          '</div>' +
        '</div>' +

        // Kanan: Informasi Pembelajaran & Capaian Modul
        '<div class="card">' +
          '<h3 class="card-title"><span>Informasi Pembelajaran &amp; Capaian Modul</span></h3>' +
          (nextLesson ? '<div style="padding:14px;border-radius:16px;background:var(--primary-tint);border:1px solid var(--primary-border);margin-bottom:14px">' +
            '<div style="font-size:11px;font-weight:800;color:var(--primary);text-transform:uppercase">Materi Disarankan Selanjutnya</div>' +
            '<div style="font-size:14.5px;font-weight:800;color:var(--ink-primary);margin:4px 0">' + esc(nextLesson.judul_materi) + '</div>' +
            '<div style="font-size:12px;color:var(--ink-muted);margin-bottom:10px">' + esc(nextLesson.subjudul) + '</div>' +
            '<button class="btn btn-primary btn-sm" data-act="jump-lesson" data-id="' + esc(nextLesson.lesson_id) + '">' + Ikon('play', 14) + ' Buka Materi Ini</button>' +
          '</div>' : '<div style="padding:14px;border-radius:16px;background:var(--success-bg);border:1px solid rgba(16,185,129,.3);margin-bottom:14px">' +
            '<div style="font-size:14px;font-weight:800;color:var(--success)">Selamat! Seluruh Silabus KTI Telah Tuntas 100%</div>' +
            '<div style="font-size:12px;color:var(--ink-body);margin:4px 0 10px">E-Sertifikat A4 resmi Anda sudah otomatis tersedia dan siap diunduh!</div>' +
            '<button class="btn btn-success btn-sm" data-act="nav" data-view="dokumen">' + Ikon('award', 15) + ' Unduh E-Sertifikat A4 Sekarang</button>' +
          '</div>') +

          '<div style="padding:11px 14px;border-radius:14px;background:var(--surface-alt);border:1px solid var(--border-soft);margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
            '<div style="min-width:0">' +
              '<div style="font-size:11px;font-weight:800;color:var(--ink-muted);text-transform:uppercase">Evaluasi Pembelajaran Terakhir</div>' +
              (latestEval
                ? '<div style="font-size:13px;font-weight:800;color:var(--ink-primary)">Skor ' + esc(latestEval.skor) + '/100 &bull; ' + esc(latestEval.kategori) + ' (' + esc(latestEval.benar + '/' + latestEval.total_soal) + ' benar)</div>'
                : '<div style="font-size:12.5px;color:var(--ink-body)">Belum ada sesi Quiz/Try Out. Uji pemahaman pedoman KTI Anda!</div>') +
            '</div>' +
            '<button class="btn btn-soft btn-xs" data-act="nav" data-view="soal">' + Ikon('clock', 13) + ' Mulai Evaluasi</button>' +
          '</div>' +

          '<div style="margin-bottom:14px">' +
            S.modules.map(function (m) {
              var sub = lessonsForModule(m.module_id);
              var dn = sub.filter(function (l) { return isCompleted(l.lesson_id); }).length;
              var pct = sub.length ? Math.round((dn / sub.length) * 100) : 0;
              return '<div class="bar-row"><div class="bar-head"><span>' + esc(m.judul_modul) + '</span><span class="mono">' + dn + '/' + sub.length + ' (' + pct + '%)</span></div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;background:var(--primary)"></div></div></div>';
            }).join('') +
          '</div>' +

          (isAdmin ? '<div style="border-top:1px solid var(--border-soft);padding-top:12px;display:flex;gap:8px;flex-wrap:wrap">' +
            '<button class="btn btn-soft btn-xs" data-act="jump-admin-tab" data-tab="branding">' + Ikon('palette', 13) + ' Kustomisasi Branding</button>' +
            '<button class="btn btn-soft btn-xs" data-act="jump-admin-tab" data-tab="users">' + Ikon('users', 13) + ' Impor Mahasiswa</button>' +
            '<button class="btn btn-soft btn-xs" data-act="jump-admin-tab" data-tab="doc">' + Ikon('award', 13) + ' Template Sertifikat A4</button>' +
            '<button class="btn btn-soft btn-xs" data-act="nav" data-view="template">' + Ikon('upload', 13) + ' Unggah Template .docx/.pdf</button>' +
          '</div>' : '<div style="border-top:1px solid var(--border-soft);padding-top:12px;display:flex;gap:8px;flex-wrap:wrap">' +
            '<button class="btn btn-soft btn-xs" data-act="nav" data-view="lab">' + Ikon('quote', 13) + ' 20 Tipe &amp; 8 Gaya Sitasi</button>' +
            '<button class="btn btn-soft btn-xs" data-act="nav" data-view="template">' + Ikon('folder-open', 13) + ' Unduh Template Resmi</button>' +
            '<button class="btn btn-soft btn-xs" data-act="nav" data-view="dokumen">' + Ikon('award', 13) + ' Cek E-Sertifikat A4</button>' +
          '</div>') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderProfileEditView() {
    var u = S.me || {};
    var isAdmin = u.role === 'admin';
    var cfg = S.settings || {};
    var avHtml = u.avatar_url ? '<img src="' + esc(u.avatar_url) + '" alt="Foto Profil">' : esc(inisial(u.nama_lengkap));

    return '<div class="page-wrap">' +
      '<div class="page-head">' +
        '<div>' +
          '<h1>Edit Profil &amp; Foto Diri</h1>' +
          '<p>Perbarui identitas diri yang tampil pada Dashboard &amp; E-Sertifikat A4, serta unggah foto profil akun Anda.</p>' +
        '</div>' +
        '<button class="btn btn-ghost btn-sm" data-act="nav" data-view="dashboard">' + Ikon('arrow-left', 15) + ' Kembali ke Dashboard</button>' +
      '</div>' +

      '<div class="grid-2">' +
        '<div class="card">' +
          '<h3 class="card-title"><span>Foto Profil Akun</span><span class="badge badge-violet">Rasio 1:1</span></h3>' +
          '<div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;margin-bottom:16px">' +
            '<div class="avatar-xl" style="width:112px;height:112px;font-size:36px;border-color:var(--primary-border);background:var(--primary-tint);color:var(--primary)">' + avHtml + '</div>' +
            '<div>' +
              '<div style="font-size:15px;font-weight:800;color:var(--ink-primary)">' + esc(u.nama_lengkap || 'Pengguna') + '</div>' +
              '<div style="font-size:12px;color:var(--ink-muted)">' + esc(u.email || '-') + '</div>' +
            '</div>' +
          '</div>' +
          '<label class="dropzone dropzone-compact" for="file-user-avatar">' +
            '<div style="color:var(--primary)">' + Ikon('camera', 26) + '</div>' +
            '<div style="font-size:13.5px;font-weight:800;color:var(--ink-primary)">Klik untuk Memilih &amp; Unggah Foto Profil</div>' +
            '<div style="font-size:11.5px;color:var(--ink-muted)">Format JPG, PNG, atau WebP &bull; Otomatis dipotong rapi 1:1 dan dikompresi</div>' +
            '<input type="file" id="file-user-avatar" accept="image/png,image/jpeg,image/webp" style="display:none" data-change="upload-user-avatar">' +
          '</label>' +
          (u.avatar_url ? '<div style="margin-top:12px;display:flex;justify-content:center">' +
            '<button class="btn btn-danger btn-sm" data-act="remove-user-avatar">' + Ikon('trash', 14) + ' Hapus Foto Profil Saat Ini</button>' +
          '</div>' : '') +
        '</div>' +

        '<div class="card">' +
          '<h3 class="card-title"><span>Edit Informasi Diri</span><span class="badge badge-muted">' + (isAdmin ? 'Admin / Dosen' : 'Mahasiswa') + '</span></h3>' +
          '<form data-submit="save-user-profile">' +
            '<div class="field"><label>Nama Lengkap (Otomatis Dicetak di E-Sertifikat A4)</label><input class="input" name="nama_lengkap" required value="' + esc(u.nama_lengkap || '') + '"></div>' +
            '<div class="grid-2">' +
              '<div class="field"><label>NIM / NIP</label><input class="input mono" name="nim" value="' + esc(u.nim || '') + '" placeholder="220101120014"></div>' +
              '<div class="field"><label>Angkatan</label><input class="input mono" name="angkatan" value="' + esc(u.angkatan || '') + '" placeholder="2024"></div>' +
            '</div>' +
            '<div class="field"><label>Program Studi / Unit</label><input class="input" name="prodi" value="' + esc(u.prodi || cfg.prodi || 'IPII FTK UIN Antasari') + '"></div>' +
            '<div class="field"><label>Email Akun (Terkunci oleh Autentikasi)</label><input class="input mono" value="' + esc(u.email || '-') + '" disabled></div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
              '<button class="btn btn-primary" type="submit">' + Ikon('check-circle', 15) + ' Simpan Perubahan</button>' +
              '<button class="btn btn-ghost" type="button" data-act="nav" data-view="dashboard">Batal</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ==================== EVALUASI PEMBELAJARAN (QUIZ & TRY OUT BERWAKTU) ====================

  function formatCountdown(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var mm = Math.floor(s / 60);
    var ss = s % 60;
    return (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
  }

  function formatDurasiHuman(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var mm = Math.floor(s / 60);
    var ss = s % 60;
    if (mm === 0) return ss + ' detik';
    if (ss === 0) return mm + ' menit';
    return mm + ' menit ' + ss + ' detik';
  }

  function soalTingkat(q) {
    var t = String((q && q.tingkat) || 'sedang').toLowerCase();
    return (t === 'mudah' || t === 'sulit') ? t : 'sedang';
  }

  function soalDurasi(q) {
    var d = Number(q && q.durasi_detik);
    if (d >= 15) return d;
    var t = soalTingkat(q);
    return t === 'mudah' ? 45 : (t === 'sulit' ? 90 : 60);
  }

  function buildEvalPool() {
    var all = (S.quizQuestions || []).filter(function (q) {
      var okCat = S.quizCat === 'Semua' || q.kategori === S.quizCat;
      var okDiff = S.quizDiff === 'semua' || soalTingkat(q) === S.quizDiff;
      return okCat && okDiff;
    });
    if (S.quizCount !== 'all') {
      var lim = Number(S.quizCount) || 10;
      return all.slice(0, lim);
    }
    return all;
  }

  function calcPoolTiming(pool) {
    var totalSec = 0, mudah = 0, sedang = 0, sulit = 0;
    (pool || []).forEach(function (q) {
      var t = soalTingkat(q);
      if (t === 'mudah') mudah++;
      else if (t === 'sulit') sulit++;
      else sedang++;
      totalSec += soalDurasi(q);
    });
    return { totalSec: totalSec, mudah: mudah, sedang: sedang, sulit: sulit };
  }

  function stopEvalTimer() {
    if (S.evalTimer) {
      clearInterval(S.evalTimer);
      S.evalTimer = null;
    }
  }

  function startEvalTimer() {
    stopEvalTimer();
    if (S.evalPhase !== 'running' || S.evalLeftSec <= 0) return;
    S.evalTimer = setInterval(function () {
      if (S.evalPhase !== 'running') { stopEvalTimer(); return; }
      S.evalElapsedSec++;
      S.evalLeftSec = Math.max(0, S.evalLeftSec - 1);
      var txtEl = document.getElementById('eval-timer-text');
      var pillEl = document.getElementById('eval-timer-pill');
      if (txtEl) txtEl.textContent = formatCountdown(S.evalLeftSec);
      if (pillEl) {
        pillEl.classList.remove('warn', 'danger');
        if (S.evalLeftSec <= 60) pillEl.classList.add('danger');
        else if (S.evalLeftSec <= Math.max(60, Math.round(S.evalTotalSec * 0.25))) pillEl.classList.add('warn');
      }
      if (S.evalLeftSec <= 0) {
        finishEvaluation(true);
      }
    }, 1000);
  }

  function finishEvaluation(isTimeout) {
    stopEvalTimer();
    var pool = S.evalPool.length ? S.evalPool : buildEvalPool();
    var benar = 0;
    var salah = 0;
    pool.forEach(function (q) {
      var a = S.quizAnswers[q.soal_id];
      if (a !== undefined && Number(a) === Number(q.kunci_idx)) benar++;
      else salah++;
    });
    var skor = pool.length ? Math.round((benar / pool.length) * 100) : 0;
    S.quizSubmitted = true;
    S.evalPhase = 'result';
    S.evalReviewFilter = salah > 0 ? 'salah' : 'semua';
    S.quizLastResult = {
      skor: skor,
      benar: benar,
      salah: salah,
      total_soal: pool.length,
      timeout: !!isTimeout,
      mode_uji: S.quizMode,
      durasi_pakai_detik: S.evalElapsedSec,
      batas_waktu_detik: S.evalTotalSec
    };
    render();
    if (isTimeout) toast('Waktu habis! Jawaban evaluasi otomatis dikumpulkan.', 'err');

    var qIds = pool.map(function (x) { return x.soal_id; });
    Api.write('quiz.submit', {
      kategori: S.quizCat,
      mode_uji: S.quizMode,
      durasi_pakai_detik: S.evalElapsedSec,
      batas_waktu_detik: S.evalTotalSec,
      soal_ids: qIds,
      jawaban: S.quizAnswers
    }, ['quiz.history']).then(function (res) {
      if (res.data) {
        S.quizLastResult = Object.assign({}, S.quizLastResult, res.data);
      }
      if (res._sesudah && res._sesudah['quiz.history']) S.quizHistory = res._sesudah['quiz.history'].items;
      else if (res.data && res.data.attempt) S.quizHistory.unshift(res.data.attempt);
      if (S.view === 'soal' && S.evalPhase === 'result') render();
      if (!isTimeout) toast('Hasil Evaluasi Pembelajaran tersimpan: ' + skor + '/100!', 'ok');
    }).catch(function (e) { toast(e.message, 'err'); });
  }

  function getPdfUrlForSource(sumberDok) {
    var sd = String(sumberDok || '').toLowerCase();
    if (sd.indexOf('699') >= 0 && S.settings.sk_etika_url) return S.settings.sk_etika_url;
    if (sd.indexOf('ftk') >= 0 && S.settings.pedoman_ftk_url) return S.settings.pedoman_ftk_url;
    if (sd.indexOf('2021') >= 0 && S.settings.pedoman_uin_url) return S.settings.pedoman_uin_url;
    return '';
  }

  function renderQuizView() {
    var cats = ['Semua', 'Etika & AI', 'Makalah (IMReDCo)', 'Proposal & Skripsi', 'Tata Tulis & Transliterasi', 'Artikel Jurnal & Sitasi'];
    var letters = ['A', 'B', 'C', 'D', 'E'];

    // === TAHAP 1: LOBBY PENGATURAN QUIZ / TRY OUT BERWAKTU ===
    if (S.evalPhase === 'lobby') {
      var previewPool = buildEvalPool();
      var timing = calcPoolTiming(previewPool);
      var bestScore = S.quizHistory.length ? Math.max.apply(null, S.quizHistory.map(function (h) { return Number(h.skor) || 0; })) : 0;
      var avgScore = S.quizHistory.length ? Math.round(S.quizHistory.reduce(function (a, h) { return a + (Number(h.skor) || 0); }, 0) / S.quizHistory.length) : 0;

      return '<div class="page-wrap">' +
        '<div class="page-head">' +
          '<div>' +
            '<h1>Evaluasi Pembelajaran KTI (Quiz &amp; Try Out)</h1>' +
            '<p>Uji penguasaan Pedoman UIN Antasari 2021, FTK 2022, dan Kode Etik SK 699/2025 dengan <strong>batas waktu otomatis sesuai jumlah soal &amp; tingkat kesulitan</strong> (Mudah 45 dtk &bull; Sedang 60 dtk &bull; Sulit 90 dtk).</p>' +
          '</div>' +
          (S.me && S.me.role === 'admin' ? '<button class="btn btn-soft btn-sm" data-act="jump-admin-tab" data-tab="quiz">' + Ikon('edit', 14) + ' Kelola Soal Evaluasi</button>' : '') +
        '</div>' +

        '<div class="grid-4">' +
          '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-lavender-bg);color:var(--pastel-lavender-ico)">' + Ikon('help-circle', 20) + '</div><div><div class="kpi-num">' + S.quizQuestions.length + '</div><div class="kpi-lbl">Total Soal Evaluasi Resmi</div></div></div>' +
          '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-sky-bg);color:var(--pastel-sky-ico)">' + Ikon('clock', 20) + '</div><div><div class="kpi-num">' + S.quizHistory.length + 'x</div><div class="kpi-lbl">Sesi Evaluasi Selesai</div></div></div>' +
          '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-mint-bg);color:var(--pastel-mint-ico)">' + Ikon('award', 20) + '</div><div><div class="kpi-num">' + (S.quizHistory.length ? bestScore : '-') + '</div><div class="kpi-lbl">Skor Terbaik (/100)</div></div></div>' +
          '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-peach-bg);color:var(--pastel-peach-ico)">' + Ikon('chart', 20) + '</div><div><div class="kpi-num">' + (S.quizHistory.length ? avgScore : '-') + '</div><div class="kpi-lbl">Rata-rata Skor</div></div></div>' +
        '</div>' +

        '<div class="card">' +
          '<h3 class="card-title"><span>Konfigurasi Paket Quiz / Try Out Berwaktu</span><span class="badge badge-violet">Timer Otomatis</span></h3>' +
          '<div class="field"><label>1. Pilih Topik Evaluasi</label>' +
            '<div class="filter-chips">' +
              cats.map(function (c) {
                return '<button class="chip' + (S.quizCat === c ? ' active' : '') + '" data-act="eval-cat" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="grid-3">' +
            '<div class="field"><label>2. Mode Pengerjaan</label><select class="select" data-eval-opt="mode">' +
              '<option value="tryout"' + (S.quizMode === 'tryout' ? ' selected' : '') + '>Try Out Simulasi Ujian (Skor &amp; Pembahasan di Akhir)</option>' +
              '<option value="latihan"' + (S.quizMode === 'latihan' ? ' selected' : '') + '>Quiz Latihan Berwaktu (Feedback Instan per Soal)</option>' +
            '</select></div>' +
            '<div class="field"><label>3. Tingkat Kesulitan</label><select class="select" data-eval-opt="diff">' +
              '<option value="semua"' + (S.quizDiff === 'semua' ? ' selected' : '') + '>Semua Tingkat (Campuran)</option>' +
              '<option value="mudah"' + (S.quizDiff === 'mudah' ? ' selected' : '') + '>Mudah (45 detik / soal)</option>' +
              '<option value="sedang"' + (S.quizDiff === 'sedang' ? ' selected' : '') + '>Sedang (60 detik / soal)</option>' +
              '<option value="sulit"' + (S.quizDiff === 'sulit' ? ' selected' : '') + '>Sulit (90 detik / soal)</option>' +
            '</select></div>' +
            '<div class="field"><label>4. Jumlah Soal Paket</label><select class="select" data-eval-opt="count">' +
              '<option value="5"' + (S.quizCount === '5' ? ' selected' : '') + '>5 Soal (Quiz Kilat)</option>' +
              '<option value="10"' + (S.quizCount === '10' ? ' selected' : '') + '>10 Soal (Standar)</option>' +
              '<option value="15"' + (S.quizCount === '15' ? ' selected' : '') + '>15 Soal (Try Out Intensif)</option>' +
              '<option value="all"' + (S.quizCount === 'all' ? ' selected' : '') + '>Semua Soal Tersedia</option>' +
            '</select></div>' +
          '</div>' +

          '<div style="padding:16px 18px;border-radius:18px;background:var(--primary-tint);border:1px solid var(--primary-border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-top:4px">' +
            '<div>' +
              '<div style="font-size:11.5px;font-weight:800;color:var(--primary);text-transform:uppercase;margin-bottom:4px">Kalkulasi Waktu Pengerjaan Otomatis</div>' +
              '<div style="font-size:17px;font-weight:800;color:var(--ink-primary)">' + previewPool.length + ' Soal Terpilih &bull; Batas Waktu: <span class="mono" style="color:var(--primary)">' + formatDurasiHuman(timing.totalSec) + ' (' + formatCountdown(timing.totalSec) + ')</span></div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;font-size:12px">' +
                '<span class="badge diff-mudah">Mudah: ' + timing.mudah + ' (&times;45d)</span>' +
                '<span class="badge diff-sedang">Sedang: ' + timing.sedang + ' (&times;60d)</span>' +
                '<span class="badge diff-sulit">Sulit: ' + timing.sulit + ' (&times;90d)</span>' +
              '</div>' +
            '</div>' +
            '<button class="btn btn-primary" data-act="eval-start"' + (previewPool.length === 0 ? ' disabled' : '') + '>' + Ikon('play', 16) + ' Mulai Evaluasi Sekarang</button>' +
          '</div>' +
        '</div>' +

        (S.quizHistory.length ? '<div class="card">' +
          '<h3 class="card-title"><span>Riwayat Evaluasi Pembelajaran Saya (' + S.quizHistory.length + ')</span></h3>' +
          '<div class="table-wrap"><table class="data-table" style="min-width:620px"><thead><tr><th>Tanggal</th><th>Topik</th><th>Mode</th><th>Durasi Pakai</th><th>Benar / Total</th><th>Skor</th></tr></thead><tbody>' +
            S.quizHistory.slice(0, 10).map(function (h) {
              var sc = Number(h.skor) || 0;
              var bc = sc >= 80 ? 'badge-success' : (sc >= 60 ? 'badge-violet' : 'badge-warning');
              var mLbl = h.mode_uji === 'latihan' ? 'Quiz Latihan' : 'Try Out';
              var durStr = Number(h.batas_waktu_detik) > 0 ? (formatCountdown(h.durasi_pakai_detik || 0) + ' / ' + formatCountdown(h.batas_waktu_detik)) : '-';
              return '<tr><td class="mono">' + esc(String(h.created_at || '').substring(0, 16).replace('T', ' ')) + '</td><td>' + esc(h.kategori) + '</td><td><span class="badge badge-muted">' + mLbl + '</span></td><td class="mono">' + durStr + '</td><td class="mono">' + esc(h.benar + '/' + h.total_soal) + '</td><td><span class="badge ' + bc + '">' + sc + '/100</span></td></tr>';
            }).join('') +
          '</tbody></table></div>' +
        '</div>' : '') +
      '</div>';
    }

    // === TAHAP 2: PENGERJAAN QUIZ / TRY OUT BERWAKTU ===
    if (S.evalPhase === 'running') {
      var list = S.evalPool || [];
      if (S.quizIdx >= list.length) S.quizIdx = 0;
      if (S.quizIdx < 0) S.quizIdx = 0;
      var q = list[S.quizIdx] || null;
      var answeredCount = list.filter(function (it) { return S.quizAnswers[it.soal_id] !== undefined; }).length;
      var curAns = q && S.quizAnswers[q.soal_id] !== undefined ? Number(S.quizAnswers[q.soal_id]) : null;
      var showLiveFeedback = q && curAns !== null && S.quizMode === 'latihan';
      var isRight = q && curAns !== null && curAns === Number(q.kunci_idx);
      var tCls = S.evalLeftSec <= 60 ? ' danger' : (S.evalLeftSec <= Math.max(60, Math.round(S.evalTotalSec * 0.25)) ? ' warn' : '');
      var qDiff = q ? soalTingkat(q) : 'sedang';
      var qDur = q ? soalDurasi(q) : 60;
      var srcPdfUrl = q ? getPdfUrlForSource(q.sumber_dokumen) : '';

      return '<div class="page-wrap">' +
        '<div class="card" style="padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
            '<span class="badge badge-violet">' + (S.quizMode === 'latihan' ? 'Quiz Latihan Berwaktu' : 'Try Out Simulasi Ujian') + '</span>' +
            '<span class="badge badge-muted">' + esc(S.quizCat) + '</span>' +
            '<span style="font-size:12.5px;font-weight:700;color:var(--ink-muted)">Dijawab: <strong style="color:var(--ink-primary)">' + answeredCount + '/' + list.length + '</strong></span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
            '<div id="eval-timer-pill" class="timer-pill' + tCls + '">' + Ikon('clock', 16) + ' <span id="eval-timer-text">' + formatCountdown(S.evalLeftSec) + '</span></div>' +
            '<button class="btn btn-primary btn-sm" data-act="eval-finish">' + Ikon('check-circle', 15) + ' Kumpulkan &amp; Selesai</button>' +
            '<button class="btn btn-ghost btn-sm" data-act="eval-back-lobby">Keluar</button>' +
          '</div>' +
        '</div>' +

        (q ? '<div class="quiz-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px">' +
            '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
              '<span class="badge badge-violet">Soal ' + (S.quizIdx + 1) + ' dari ' + list.length + '</span>' +
              '<span class="badge diff-' + qDiff + '">' + (qDiff === 'mudah' ? 'Mudah' : (qDiff === 'sulit' ? 'Sulit' : 'Sedang')) + ' &bull; ' + qDur + ' dtk</span>' +
              '<span class="badge badge-muted">' + esc(q.kategori) + '</span>' +
            '</div>' +
            '<span style="font-size:11.5px;color:var(--ink-muted)">Rujukan: ' + esc(q.sumber_dokumen) + '</span>' +
          '</div>' +

          '<div class="quiz-num-strip" style="margin-bottom:16px">' +
            list.map(function (it, idx) {
              var a = S.quizAnswers[it.soal_id];
              var cls = 'quiz-num-btn' + (idx === S.quizIdx ? ' active' : '');
              if (idx !== S.quizIdx && a !== undefined) {
                if (S.quizMode === 'latihan') cls += (Number(a) === Number(it.kunci_idx) ? ' ans-ok' : ' ans-err');
                else cls += ' ans-sel';
              }
              return '<button class="' + cls + '" data-act="quiz-jump" data-idx="' + idx + '">' + (idx + 1) + '</button>';
            }).join('') +
          '</div>' +

          '<h2 style="margin:0 0 16px;font-size:16.5px;line-height:1.5;color:var(--ink-primary)">' + esc(q.pertanyaan) + '</h2>' +

          '<div>' +
            (q.opsi || []).map(function (opt, oi) {
              var cls = 'quiz-option';
              if (showLiveFeedback) {
                if (oi === Number(q.kunci_idx)) cls += ' correct';
                else if (oi === curAns) cls += ' wrong';
              } else if (curAns === oi) {
                cls += ' selected';
              }
              return '<button class="' + cls + '" data-act="quiz-answer" data-id="' + esc(q.soal_id) + '" data-idx="' + oi + '"' + (showLiveFeedback ? ' disabled' : '') + '>' +
                '<span class="quiz-letter">' + (letters[oi] || (oi + 1)) + '</span>' +
                '<span>' + esc(opt) + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +

          (showLiveFeedback ? (
            '<div class="feedback-box ' + (isRight ? 'ok' : 'err') + '" id="quiz-feedback-box">' +
              '<div style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:14.5px;margin-bottom:6px;color:' + (isRight ? 'var(--success)' : 'var(--danger)') + '">' +
                Ikon(isRight ? 'check-circle' : 'alert-circle', 18) +
                (isRight ? 'Jawaban Anda Tepat!' : 'Jawaban Belum Tepat — Jawaban Benar: ' + letters[Number(q.kunci_idx)] + '. ' + esc((q.opsi || [])[Number(q.kunci_idx)] || '')) +
              '</div>' +
              '<div style="color:var(--ink-primary)">' + esc(q.pembahasan) + '</div>' +
              '<div class="source-citation-card">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">' +
                  '<span style="font-size:11.5px;font-weight:800;color:var(--primary);text-transform:uppercase">' + Ikon('book-marked', 14) + ' Sumber Bacaan Resmi</span>' +
                  '<span class="badge badge-violet mono">' + esc(q.sumber_halaman || 'Lihat Pedoman') + '</span>' +
                '</div>' +
                '<div style="font-size:13px;font-weight:800;color:var(--ink-primary)">' + esc(q.sumber_dokumen) + '</div>' +
                '<div style="font-size:12px;color:var(--ink-muted)">' + esc(q.sumber_bab) + ' &bull; <strong>' + esc(q.sumber_halaman) + '</strong></div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">' +
                  (q.link_materi_id ? '<button class="btn btn-primary btn-xs" data-act="jump-lesson" data-id="' + esc(q.link_materi_id) + '">' + Ikon('book-open', 13) + ' Baca Materi Terkait di Silabus</button>' : '') +
                  (srcPdfUrl ? '<a class="btn btn-soft btn-xs" href="' + esc(srcPdfUrl) + '" target="_blank" rel="noopener">' + Ikon('external-link', 13) + ' Buka PDF Pedoman</a>' : '') +
                '</div>' +
              '</div>' +
            '</div>'
          ) : '') +

          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:18px;padding-top:14px;border-top:1px solid var(--border-soft)">' +
            '<div style="display:flex;gap:8px">' +
              '<button class="btn btn-ghost btn-sm" data-act="quiz-prev"' + (S.quizIdx <= 0 ? ' disabled' : '') + '>' + Ikon('chevron-left', 15) + ' Sebelumnya</button>' +
              '<button class="btn btn-soft btn-sm" data-act="quiz-next"' + (S.quizIdx >= list.length - 1 ? ' disabled' : '') + '>Berikutnya ' + Ikon('chevron-right', 15) + '</button>' +
            '</div>' +
            '<button class="btn btn-primary btn-sm" data-act="eval-finish">' + Ikon('check-circle', 15) + ' Kumpulkan &amp; Lihat Pembahasan (' + answeredCount + '/' + list.length + ')</button>' +
          '</div>' +
        '</div>' : '') +
      '</div>';
    }

    // === TAHAP 3: HASIL, PREDIKAT & PEMBAHASAN + HALAMAN SUMBER ===
    var res = S.quizLastResult || { skor: 0, benar: 0, salah: 0, total_soal: S.evalPool.length, durasi_pakai_detik: S.evalElapsedSec, batas_waktu_detik: S.evalTotalSec };
    var predikat = res.skor >= 85 ? 'Sangat Baik (Lulus Unggul)' : (res.skor >= 70 ? 'Baik (Lulus Kompeten)' : (res.skor >= 55 ? 'Cukup (Perlu Penguatan)' : 'Perlu Pendalaman Pedoman'));
    var wrongList = S.evalPool.filter(function (q) {
      var a = S.quizAnswers[q.soal_id];
      return a === undefined || Number(a) !== Number(q.kunci_idx);
    });
    var reviewList = S.evalReviewFilter === 'salah' ? wrongList : S.evalPool;

    return '<div class="page-wrap">' +
      '<div class="eval-result-hero">' +
        '<div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap">' +
          '<div class="eval-score-ring">' + res.skor + '<small>/ 100</small></div>' +
          '<div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px">' +
              '<span class="auth-pill" style="font-size:11px">' + (res.mode_uji === 'latihan' ? 'Quiz Latihan Berwaktu' : 'Try Out Simulasi Ujian') + '</span>' +
              (res.timeout ? '<span class="auth-pill" style="background:rgba(239,68,68,.35);font-size:11px">Otomatis Dikumpulkan (Waktu Habis)</span>' : '') +
            '</div>' +
            '<h1 style="margin:0 0 4px;font-size:22px;color:#FFF">' + predikat + '</h1>' +
            '<div style="font-size:13px;color:rgba(255,255,255,.88)">Benar <strong>' + res.benar + '</strong> &bull; Salah/Kosong <strong>' + (res.total_soal - res.benar) + '</strong> dari <strong>' + res.total_soal + ' soal</strong> &bull; Waktu: <strong class="mono">' + formatCountdown(res.durasi_pakai_detik || 0) + '</strong> / ' + formatCountdown(res.batas_waktu_detik || 0) + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button class="btn btn-sm" style="background:#FFF;color:var(--primary)" data-act="eval-start">' + Ikon('rotate-ccw', 14) + ' Ulangi Paket Ini</button>' +
          '<button class="btn btn-sm" style="background:rgba(255,255,255,.16);color:#FFF;border:1px solid rgba(255,255,255,.28)" data-act="eval-back-lobby">' + Ikon('arrow-left', 14) + ' Kembali ke Lobby</button>' +
        '</div>' +
      '</div>' +

      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
        '<div class="subnav-pills">' +
          '<button class="subnav-btn' + (S.evalReviewFilter === 'salah' ? ' active' : '') + '" data-act="eval-review-filter" data-filter="salah">Fokus Soal Salah (' + wrongList.length + ')</button>' +
          '<button class="subnav-btn' + (S.evalReviewFilter === 'semua' ? ' active' : '') + '" data-act="eval-review-filter" data-filter="semua">Semua Soal &amp; Pembahasan (' + S.evalPool.length + ')</button>' +
        '</div>' +
        '<span style="font-size:12px;color:var(--ink-muted)">Setiap pembahasan memuat dokumen, pasal/bab, dan halaman sumber resmi.</span>' +
      '</div>' +

      (reviewList.length ? reviewList.map(function (q) {
        var idxReal = S.evalPool.indexOf(q);
        var uAns = S.quizAnswers[q.soal_id];
        var ok = uAns !== undefined && Number(uAns) === Number(q.kunci_idx);
        var qDiff = soalTingkat(q);
        var pdfL = getPdfUrlForSource(q.sumber_dokumen);
        return '<div class="quiz-card" style="padding:18px 20px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<span class="badge ' + (ok ? 'badge-success' : 'badge-danger') + '">Soal #' + (idxReal + 1) + ' &bull; ' + (ok ? 'Benar' : (uAns === undefined ? 'Tidak Dijawab' : 'Salah')) + '</span>' +
              '<span class="badge diff-' + qDiff + '">' + (qDiff === 'mudah' ? 'Mudah' : (qDiff === 'sulit' ? 'Sulit' : 'Sedang')) + '</span>' +
              '<span class="badge badge-muted">' + esc(q.kategori) + '</span>' +
            '</div>' +
            '<span class="badge badge-violet mono">' + esc(q.sumber_halaman || 'Lihat Pedoman') + '</span>' +
          '</div>' +
          '<div style="font-size:15px;font-weight:800;color:var(--ink-primary);margin-bottom:10px;line-height:1.45">' + esc(q.pertanyaan) + '</div>' +
          '<div style="font-size:12.5px;margin-bottom:8px">' +
            '<div style="color:' + (ok ? 'var(--success)' : 'var(--danger)') + ';font-weight:700">Jawaban Anda: ' + (uAns !== undefined ? (letters[Number(uAns)] + '. ' + esc((q.opsi || [])[Number(uAns)] || '')) : '(Kosong / Tidak Dijawab)') + '</div>' +
            (!ok ? '<div style="color:var(--success);font-weight:800;margin-top:3px">Jawaban Benar: ' + letters[Number(q.kunci_idx)] + '. ' + esc((q.opsi || [])[Number(q.kunci_idx)] || '') + '</div>' : '') +
          '</div>' +
          '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '" style="margin-top:10px">' +
            '<div style="color:var(--ink-primary)">' + esc(q.pembahasan) + '</div>' +
            '<div class="source-citation-card">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">' +
                '<span style="font-size:11.5px;font-weight:800;color:var(--primary);text-transform:uppercase">' + Ikon('book-marked', 14) + ' Halaman Sumber Bacaan Resmi</span>' +
                '<span class="badge badge-violet mono">' + esc(q.sumber_halaman || '-') + '</span>' +
              '</div>' +
              '<div style="font-size:13px;font-weight:800;color:var(--ink-primary)">' + esc(q.sumber_dokumen) + '</div>' +
              '<div style="font-size:12px;color:var(--ink-muted)">' + esc(q.sumber_bab) + ' &bull; <strong>' + esc(q.sumber_halaman) + '</strong></div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">' +
                (q.link_materi_id ? '<button class="btn btn-primary btn-xs" data-act="jump-lesson" data-id="' + esc(q.link_materi_id) + '">' + Ikon('book-open', 13) + ' Baca Materi Terkait di Silabus</button>' : '') +
                (pdfL ? '<a class="btn btn-soft btn-xs" href="' + esc(pdfL) + '" target="_blank" rel="noopener">' + Ikon('external-link', 13) + ' Buka PDF Pedoman</a>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('') : '<div class="card" style="text-align:center;padding:28px"><div style="font-size:16px;font-weight:800;color:var(--success);margin-bottom:6px">Luar Biasa! Tidak Ada Jawaban Salah (Skor 100/100)</div><p style="margin:0;font-size:13px;color:var(--ink-muted)">Klik tab "Semua Soal &amp; Pembahasan" untuk meninjau kembali seluruh rujukan pedoman.</p></div>') +
    '</div>';
  }

  function renderLearningView() {
    ensureActiveSelection();
    var mods = filteredModules();
    var totalModPages = Math.max(1, Math.ceil(mods.length / MOD_PER_SLIDE));
    if (S.modSlidePage >= totalModPages) S.modSlidePage = totalModPages - 1;
    if (S.modSlidePage < 0) S.modSlidePage = 0;
    var visibleMods = mods.slice(S.modSlidePage * MOD_PER_SLIDE, (S.modSlidePage + 1) * MOD_PER_SLIDE);

    var curMod = activeModule();
    var curLes = activeLesson();
    var modLessons = curMod ? lessonsForModule(curMod.module_id) : [];

    var totalLesPages = Math.max(1, Math.ceil(modLessons.length / LES_PER_SLIDE));
    if (S.lesSlidePage >= totalLesPages) S.lesSlidePage = totalLesPages - 1;
    if (S.lesSlidePage < 0) S.lesSlidePage = 0;
    var visibleLes = modLessons.slice(S.lesSlidePage * LES_PER_SLIDE, (S.lesSlidePage + 1) * LES_PER_SLIDE);

    // Stage content (YouTube anti-Error 153 vs Whiteboard Slides + Custom Image)
    var stageBody = '';
    var stageControls = '';
    if (curLes) {
      var ytId = youtubeVideoId(curLes.video_url);
      var useNc = !!(S.ytNoCookie && S.ytNoCookie[curLes.lesson_id]);
      var yt = youtubeEmbedUrl(curLes.video_url, useNc);
      if (ytId && curLes.tipe_media === 'youtube') {
        var isLocalFile = window.location.protocol === 'file:';
        var ytWatchUrl = 'https://www.youtube.com/watch?v=' + ytId;
        if (isLocalFile && !S.forceYtEmbed[curLes.lesson_id]) {
          stageBody = '<div class="yt-fallback-box">' +
            '<img class="yt-thumb-bg" src="https://i.ytimg.com/vi/' + esc(ytId) + '/hqdefault.jpg" alt="Thumbnail YouTube">' +
            '<div class="yt-fallback-inner">' +
              '<span class="badge badge-violet">Video YouTube Pembelajaran</span>' +
              '<div style="font-size:16px;font-weight:800">' + esc(curLes.judul_materi) + '</div>' +
              '<div style="font-size:12px;opacity:.88;line-height:1.5">Anda membuka file secara lokal (<code>file://</code>). YouTube memblokir embed tanpa origin HTTP/HTTPS (Error 153). Klik tombol di bawah untuk menonton langsung di YouTube, atau buka lewat Vercel/GitHub Pages/Google Sites agar embed berjalan penuh.</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px">' +
                '<a class="btn btn-primary btn-sm" href="' + esc(ytWatchUrl) + '" target="_blank" rel="noopener">' + Ikon('play', 14) + ' Tonton di YouTube &rarr;</a>' +
                '<button class="btn btn-sm" style="background:rgba(255,255,255,.16);color:#FFF;border:1px solid rgba(255,255,255,.3)" data-act="yt-force-embed" data-id="' + esc(curLes.lesson_id) + '">Tetap Muat Embed</button>' +
              '</div>' +
            '</div>' +
          '</div>';
        } else {
          stageBody = '<div class="video-iframe-box"><iframe src="' + esc(yt) + '" title="' + esc(curLes.judul_materi) + '" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>';
        }
        stageControls = '<div class="stage-controls">' +
          '<span class="ctrl-time">VIDEO YOUTUBE &bull; ' + esc(curLes.durasi) + '</span>' +
          '<div class="scrubber"><div class="scrubber-fill" style="width:' + (isCompleted(curLes.lesson_id) ? '100' : '45') + '%"></div></div>' +
          '<button class="btn btn-xs btn-ghost" data-act="yt-toggle-host" data-id="' + esc(curLes.lesson_id) + '" title="Ganti server embed bila pemutar terblokir">' + (useNc ? 'Mode Standar' : 'Mode NoCookie') + '</button>' +
          '<a class="btn btn-xs btn-ghost" href="' + esc(ytWatchUrl) + '" target="_blank" rel="noopener">' + Ikon('external-link', 13) + ' YouTube</a>' +
          '<button class="btn btn-xs btn-soft" data-act="next-lesson">Materi Berikutnya &rarr;</button>' +
        '</div>';
      } else {
        var slides = (curLes.slides && curLes.slides.length) ? curLes.slides : [
          { judul: curLes.judul_materi, tag: curMod ? curMod.pedoman_ref : 'EduKTI', poin: [curLes.ringkasan_teks || curLes.subjudul] }
        ];
        if (S.activeSlideIdx >= slides.length) S.activeSlideIdx = 0;
        var sl = slides[S.activeSlideIdx];
        var pctSl = Math.round(((S.activeSlideIdx + 1) / slides.length) * 100);
        var slImgW = Math.min(900, Math.max(120, Number(sl.gambar_width) || 440));
        var slImgH = Math.min(650, Math.max(100, Number(sl.gambar_height) || 240));
        var slImgPos = sl.gambar_posisi || 'bawah';
        var slFigHtml = sl.gambar_url ? (
          '<figure class="wb-figure' + (slImgPos === 'kanan' ? ' side' : '') + '">' +
            '<div class="wb-img-frame" style="width:' + slImgW + 'px;height:' + slImgH + 'px" data-act="zoom-slide-img" data-src="' + esc(sl.gambar_url) + '" data-cap="' + esc(sl.gambar_caption || sl.judul) + '" title="Klik untuk memperbesar gambar">' +
              '<img src="' + esc(sl.gambar_url) + '" alt="' + esc(sl.gambar_caption || sl.judul) + '">' +
            '</div>' +
            (sl.gambar_caption ? '<figcaption class="wb-caption">' + esc(sl.gambar_caption) + ' (klik gambar untuk zoom)</figcaption>' : '<figcaption class="wb-caption">Klik gambar studi kasus untuk memperbesar</figcaption>') +
          '</figure>'
        ) : '';
        var poinListHtml = '<ul class="wb-list">' + (sl.poin || []).map(function (p, idx) {
          return '<li><span class="wb-bullet">' + (idx + 1) + '</span><span>' + esc(p) + '</span></li>';
        }).join('') + '</ul>';

        var wbInnerHtml = (sl.gambar_url && slImgPos === 'kanan')
          ? '<div class="wb-split"><div class="wb-split-text">' + poinListHtml + '</div>' + slFigHtml + '</div>'
          : (sl.gambar_url && slImgPos === 'atas' ? (slFigHtml + '<div style="margin-top:12px">' + poinListHtml + '</div>') : (poinListHtml + slFigHtml));

        stageBody = '<div class="whiteboard-wrap">' +
          '<div>' +
            '<div class="wb-header"><span class="wb-tag">' + esc(sl.tag || (curMod ? curMod.pedoman_ref : 'Pedoman KTI')) + '</span><span class="wb-counter">SLIDE ' + (S.activeSlideIdx + 1) + ' / ' + slides.length + '</span></div>' +
            '<h3 class="wb-title">' + esc(sl.judul) + '</h3>' +
            wbInnerHtml +
          '</div>' +
        '</div>';
        stageControls = '<div class="stage-controls">' +
          '<button class="ctrl-btn" data-act="slide-prev"' + (S.activeSlideIdx <= 0 ? ' disabled' : '') + ' title="Slide Sebelumnya">' + Ikon('chevron-left', 16) + '</button>' +
          '<button class="ctrl-btn play-main" data-act="slide-autoplay" title="Putar Slide Otomatis">' + Ikon(S.autoPlayTimer ? 'pause' : 'play', 16) + '</button>' +
          '<button class="ctrl-btn" data-act="slide-next"' + (S.activeSlideIdx >= slides.length - 1 ? ' disabled' : '') + ' title="Slide Berikutnya">' + Ikon('chevron-right', 16) + '</button>' +
          '<div class="scrubber" data-act="slide-scrub"><div class="scrubber-fill" style="width:' + pctSl + '%"></div></div>' +
          '<span class="ctrl-time">' + (S.activeSlideIdx + 1) + '/' + slides.length + ' &bull; ' + esc(curLes.durasi) + '</span>' +
        '</div>';
      }
    }

    // Course Chat list for active module
    var chats = (curMod && S.chatsByMod[curMod.module_id]) ? S.chatsByMod[curMod.module_id] : [];

    // Playlist Tab Content
    var playlistBody = '';
    if (S.playlistTab === 'video') {
      playlistBody = '<div class="slide-bar" style="margin-bottom:2px">' +
        '<span class="slide-title">Daftar Materi (' + modLessons.length + ')</span>' +
        (totalLesPages > 1 ? '<div class="slide-controls">' +
          '<span class="mono" style="font-size:11px;color:var(--ink-muted)">Slide ' + (S.lesSlidePage + 1) + '/' + totalLesPages + '</span>' +
          '<button class="slide-arrow" data-act="les-page-prev"' + (S.lesSlidePage <= 0 ? ' disabled' : '') + '>' + Ikon('chevron-left', 14) + '</button>' +
          '<button class="slide-arrow" data-act="les-page-next"' + (S.lesSlidePage >= totalLesPages - 1 ? ' disabled' : '') + '>' + Ikon('chevron-right', 14) + '</button>' +
        '</div>' : '') +
      '</div>' +
      '<div class="playlist-items">' +
        visibleLes.map(function (l) {
          var act = curLes && l.lesson_id === curLes.lesson_id;
          var done = isCompleted(l.lesson_id);
          return '<button class="play-item' + (act ? ' active' : '') + (done ? ' done' : '') + '" data-act="select-lesson" data-id="' + esc(l.lesson_id) + '">' +
            '<span class="play-circle">' + Ikon(done ? 'check-circle' : 'play', 15) + '</span>' +
            '<span class="play-text"><div class="play-title">' + esc(l.urutan + '. ' + l.judul_materi) + '</div><div class="play-sub">' + esc(l.subjudul) + '</div></span>' +
            '<span class="play-dur">' + esc(l.durasi) + '</span>' +
          '</button>';
        }).join('') +
      '</div>' +
      (totalLesPages > 1 ? '<div class="slide-dots" style="margin-top:4px">' +
        Array.from({ length: totalLesPages }).map(function (_, i) {
          return '<button class="slide-dot' + (i === S.lesSlidePage ? ' active' : '') + '" data-act="les-page-go" data-page="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>';
        }).join('') +
      '</div>' : '');
    } else if (S.playlistTab === 'file') {
      playlistBody = '<div class="playlist-items">' +
        modLessons.map(function (l) {
          return '<div class="play-item" style="cursor:default">' +
            '<span class="play-circle">' + Ikon('file-text', 15) + '</span>' +
            '<span class="play-text"><div class="play-title">' + esc(l.lampiran_nama || ('Ringkasan_' + l.lesson_id + '.doc')) + '</div><div class="play-sub">' + esc(l.judul_materi) + '</div></span>' +
            '<button class="btn btn-soft btn-xs" data-act="dl-lesson-doc" data-id="' + esc(l.lesson_id) + '">' + Ikon('download', 13) + ' Unduh</button>' +
          '</div>';
        }).join('') +
      '</div>';
    } else {
      playlistBody = curLes ? (
        '<div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:12px">' +
          '<div style="background:var(--surface-muted);border-radius:16px;padding:14px 16px;font-size:13px;line-height:1.65;color:var(--ink-primary)">' +
            '<div style="font-size:11px;font-weight:800;color:var(--primary);text-transform:uppercase;margin-bottom:6px">Intisari Materi Aktif</div>' +
            esc(curLes.ringkasan_teks) +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button class="btn btn-soft btn-sm" data-act="copy-lesson-summary">' + Ikon('copy', 14) + ' Salin Ringkasan</button>' +
            '<button class="btn btn-ghost btn-sm" data-act="dl-lesson-doc" data-id="' + esc(curLes.lesson_id) + '">' + Ikon('download', 14) + ' Unduh Catatan (.doc)</button>' +
          '</div>' +
        '</div>'
      ) : '';
    }

    return '<aside class="syllabus-col">' +
      '<div class="syllabus-top">' +
        '<div><div class="greeting">Halo, ' + esc(S.me ? S.me.nama_lengkap : 'Mahasiswa') + '</div><h1 class="hero-heading">Silabus KTI Kamu</h1></div>' +
        '<span class="badge badge-violet">' + esc(S.me && S.me.role === 'admin' ? 'Mentor' : 'IPII') + '</span>' +
      '</div>' +

      '<div class="search-pill">' +
        '<input type="search" placeholder="Cari modul, etika AI, skripsi…" value="' + esc(S.searchMod) + '" data-input="search-mod">' +
        '<span class="search-ico-btn">' + Ikon('search', 15) + '</span>' +
      '</div>' +

      '<div class="filter-chips">' +
        ['Semua', 'Makalah', 'Skripsi', 'Artikel Jurnal'].map(function (c) {
          return '<button class="chip' + (S.filterCat === c ? ' active' : '') + '" data-act="filter-cat" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
        }).join('') +
      '</div>' +

      '<div class="summary-hero">' +
        '<div style="flex:1">' +
          '<div class="summary-hero-title"><span>Progres Kurikulum</span><span class="pct-pill">' + S.summary.persentase + '%</span></div>' +
          '<div class="summary-metrics">' +
            '<div><div class="metric-val">' + S.summary.totalModul + '</div><div class="metric-lbl">Modul</div></div>' +
            '<div><div class="metric-val">' + S.summary.materiSelesai + '/' + S.summary.totalMateri + '</div><div class="metric-lbl">Materi Selesai</div></div>' +
          '</div>' +
          '<div class="prog-track"><div class="prog-fill" style="width:' + S.summary.persentase + '%"></div></div>' +
        '</div>' +
        '<div style="width:52px;height:52px;border-radius:16px;background:var(--surface);color:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0">' + Ikon('graduation-cap', 28) + '</div>' +
      '</div>' +

      '<div class="slide-bar">' +
        '<span class="slide-title">Daftar Modul (' + mods.length + ')</span>' +
        (totalModPages > 1 ? '<div class="slide-controls">' +
          '<span class="mono" style="font-size:11px;color:var(--ink-muted)">Hal ' + (S.modSlidePage + 1) + '/' + totalModPages + '</span>' +
          '<button class="slide-arrow" data-act="mod-page-prev"' + (S.modSlidePage <= 0 ? ' disabled' : '') + '>' + Ikon('chevron-left', 14) + '</button>' +
          '<button class="slide-arrow" data-act="mod-page-next"' + (S.modSlidePage >= totalModPages - 1 ? ' disabled' : '') + '>' + Ikon('chevron-right', 14) + '</button>' +
        '</div>' : '') +
      '</div>' +

      '<div class="module-stack">' +
        (visibleMods.length ? visibleMods.map(function (m) {
          var sub = lessonsForModule(m.module_id);
          var doneCnt = sub.filter(function (l) { return isCompleted(l.lesson_id); }).length;
          return '<button class="mod-card' + (curMod && m.module_id === curMod.module_id ? ' active' : '') + '" data-theme-p="' + esc(m.tema_pastel) + '" data-act="select-mod" data-id="' + esc(m.module_id) + '">' +
            (m.cover_url
              ? '<span class="mod-cover-thumb"><img src="' + esc(m.cover_url) + '" alt="Cover ' + esc(m.judul_modul) + '"></span>'
              : '<span class="mod-ico">' + Ikon(m.ikon || 'book-open', 20) + '</span>') +
            '<span class="mod-info">' +
              '<div class="mod-meta"><span class="mod-cat">' + esc(m.kategori_kti) + ' &bull; ' + esc(m.jp || 4) + ' JP</span><span class="mod-count">' + doneCnt + '/' + sub.length + ' selesai</span></div>' +
              '<div class="mod-title">' + esc(m.judul_modul) + '</div>' +
              '<div class="mod-desc">' + esc(m.deskripsi_singkat) + '</div>' +
            '</span>' +
          '</button>';
        }).join('') : '<div style="text-align:center;padding:24px;color:var(--ink-muted);font-size:12.5px">Tidak ada modul yang sesuai pencarian.</div>') +
      '</div>' +
      (totalModPages > 1 ? '<div class="slide-dots">' +
        Array.from({ length: totalModPages }).map(function (_, i) {
          return '<button class="slide-dot' + (i === S.modSlidePage ? ' active' : '') + '" data-act="mod-page-go" data-page="' + i + '" aria-label="Halaman modul ' + (i + 1) + '"></button>';
        }).join('') +
      '</div>' : '') +
    '</aside>' +

    '<section class="workspace-col">' +
      '<div class="lesson-stage">' +
        '<div class="stage-top">' +
          '<div style="flex:1;min-width:220px">' +
            '<div class="stage-eyebrow"><span>' + esc(curMod ? curMod.kategori_kti : 'KTI') + '</span> &bull; <span>' + esc(curMod ? curMod.pedoman_ref : 'FTK 2022') + '</span></div>' +
            '<h2 class="stage-title">' + esc(curLes ? curLes.judul_materi : 'Pilih Materi pada Silabus') + '</h2>' +
            '<p class="stage-sub">' + esc(curLes ? curLes.subjudul : '') + '</p>' +
          '</div>' +
          (curLes ? '<button class="stage-done-btn' + (isCompleted(curLes.lesson_id) ? ' done' : '') + '" data-act="toggle-complete" data-id="' + esc(curLes.lesson_id) + '">' +
            Ikon(isCompleted(curLes.lesson_id) ? 'check-circle' : 'circle', 16) +
            (isCompleted(curLes.lesson_id) ? 'Sudah Selesai' : 'Tandai Selesai') +
          '</button>' : '') +
        '</div>' +
        stageBody +
        stageControls +
      '</div>' +

      '<div class="bento-bottom">' +
        // Panel Kiri: Diskusi Kelas KTI
        '<div class="bento-panel">' +
          '<div class="panel-head">' +
            '<h3 class="panel-title">' + Ikon('message', 17) + ' Diskusi Kelas KTI</h3>' +
            '<span class="badge badge-muted">' + esc(curMod ? curMod.module_id : '') + ' &bull; ' + chats.length + ' pesan</span>' +
          '</div>' +
          '<div class="chat-list" id="chat-scroll-box">' +
            (chats.length ? chats.map(function (c) {
              var isMentor = c.role_pengirim === 'admin';
              return '<div class="chat-bubble ' + (isMentor ? 'mentor' : 'peserta') + '">' +
                '<div class="chat-meta"><span>' + esc(c.nama_pengirim) + '</span>' +
                  (isMentor ? '<span class="mentor-tag">Mentor IPII</span>' : '') +
                  '<span class="chat-time">' + formatJam(c.created_at) + '</span>' +
                '</div>' +
                '<div>' + esc(c.pesan) + '</div>' +
                (c.attachment_tag ? '<div class="chat-att">' + Ikon('paperclip', 12) + ' ' + esc(c.attachment_tag + (c.attachment_ref ? ': ' + c.attachment_ref : '')) + '</div>' : '') +
              '</div>';
            }).join('') : '<div style="text-align:center;color:var(--ink-muted);font-size:12.5px;margin:auto;padding:24px">Belum ada diskusi di modul ini. Ajukan pertanyaan pertama Anda!</div>') +
          '</div>' +
          '<form class="chat-composer" data-submit="send-chat">' +
            '<div class="chat-input-row">' +
              '<input type="text" name="pesan" placeholder="Tanyakan kendala KTI pada modul ini…" autocomplete="off" required>' +
              '<button class="btn btn-primary btn-sm" type="submit">' + Ikon('send', 14) + ' Kirim</button>' +
            '</div>' +
            '<div class="quick-tags">' +
              [['File', 'paperclip'], ['Gambar', 'image'], ['Audio', 'mic'], ['Sitasi', 'quote']].map(function (qt) {
                return '<button type="button" class="qtag' + (S.chatTag === qt[0] ? ' active' : '') + '" data-act="pick-chat-tag" data-tag="' + qt[0] + '">' + Ikon(qt[1], 12) + ' ' + qt[0] + '</button>';
              }).join('') +
              (S.chatTag ? '<input class="input" style="flex:1;min-width:120px;padding:4px 10px;font-size:11.5px;border-radius:99px" placeholder="Nama file/referensi (' + esc(S.chatTag) + ')…" value="' + esc(S.chatRef) + '" data-input="chat-ref">' : '') +
            '</div>' +
          '</form>' +
        '</div>' +

        // Panel Kanan: Playlist & Segmented Tabs
        '<div class="bento-panel">' +
          '<div class="seg-tabs">' +
            [['file', 'File'], ['video', 'Video'], ['ringkasan', 'Ringkasan']].map(function (st) {
              return '<button class="seg-tab' + (S.playlistTab === st[0] ? ' active' : '') + '" data-act="playlist-tab" data-tab="' + st[0] + '">' + st[1] + '</button>';
            }).join('') +
          '</div>' +
          playlistBody +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function renderLabView() {
    var tab = S.labTab;
    var f = S.outlineForm;
    var cf = S.citForm;
    var cits = generateCitations(cf);

    return '<div class="page-wrap">' +
      '<div class="page-head">' +
        '<div><h1>Laboratorium Penulisan KTI</h1><p>Susun kerangka (outline) KTI berstandar FTK 2022, unduh draf Word/PDF, dan buat kutipan &amp; daftar pustaka dalam <strong>8 gaya sitasi populer Ilmu Perpustakaan (LIS)</strong>.</p></div>' +
      '</div>' +
      '<div class="subnav-pills">' +
        '<button class="subnav-btn' + (tab === 'outline' ? ' active' : '') + '" data-act="lab-tab" data-tab="outline">' + Ikon('file-pen', 15) + ' Penyusun Outline KTI</button>' +
        '<button class="subnav-btn' + (tab === 'sitasi' ? ' active' : '') + '" data-act="lab-tab" data-tab="sitasi">' + Ikon('quote', 15) + ' Generator Sitasi (8 Gaya LIS)</button>' +
      '</div>' +

      (tab === 'outline' ? (
        '<div class="grid-2">' +
          '<div class="card">' +
            '<h3 class="card-title"><span>' + (f.outline_id ? 'Sunting Kerangka KTI' : 'Formulir Kerangka (Outline) Baru') + '</span>' +
              (f.outline_id ? '<button class="btn btn-ghost btn-xs" data-act="reset-outline">Buat Baru</button>' : '') + '</h3>' +
            '<form data-submit="save-outline">' +
              '<div class="grid-2">' +
                '<div class="field"><label>Jenis KTI</label><select class="select" name="jenis_kti" data-outline-field="jenis_kti">' +
                  ['Makalah', 'Skripsi', 'Artikel Jurnal'].map(function (j) { return '<option' + (f.jenis_kti === j ? ' selected' : '') + '>' + j + '</option>'; }).join('') +
                '</select></div>' +
                '<div class="field"><label>Kata Kunci (3–5 istilah)</label><input class="input" name="kata_kunci" data-outline-field="kata_kunci" value="' + esc(f.kata_kunci) + '" placeholder="literasi informasi; SLiMS; pemustaka"></div>' +
              '</div>' +
              '<div class="field"><label>Rencana Judul KTI</label><input class="input" name="judul_rencana" data-outline-field="judul_rencana" required value="' + esc(f.judul_rencana) + '" placeholder="Tulis rencana judul yang spesifik dan terukur"></div>' +
              '<div class="field"><label>Latar Belakang, Research Gap &amp; Novelty</label><textarea class="textarea" name="latar_belakang_gap" data-outline-field="latar_belakang_gap" placeholder="Paparkan kondisi ideal, masalah lapangan, dan kesenjangan penelitian terdahulu…">' + esc(f.latar_belakang_gap) + '</textarea></div>' +
              '<div class="field"><label>Rumusan Masalah / Fokus Penelitian</label><textarea class="textarea" style="min-height:74px" name="rumusan_masalah" data-outline-field="rumusan_masalah" placeholder="1. Bagaimana…&#10;2. Apa faktor…">' + esc(f.rumusan_masalah) + '</textarea></div>' +
              '<div class="field"><label>Metode Penelitian &amp; Rencana Uji Keabsahan</label><textarea class="textarea" style="min-height:74px" name="metode_penelitian" data-outline-field="metode_penelitian" placeholder="Pendekatan, subjek/sampel, teknik pengumpulan data, analisis, dan triangulasi/validitas…">' + esc(f.metode_penelitian) + '</textarea></div>' +
              '<div class="field"><label>Referensi Awal (Opsional)</label><textarea class="textarea" style="min-height:60px" name="daftar_pustaka" data-outline-field="daftar_pustaka" placeholder="Tempel sitasi dari Generator Sitasi…">' + esc(f.daftar_pustaka) + '</textarea></div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                '<button class="btn btn-primary btn-sm" type="submit">' + Ikon('check-circle', 15) + ' Simpan ke Cloud</button>' +
                '<button class="btn btn-soft btn-sm" type="button" data-act="copy-outline-now">' + Ikon('copy', 15) + ' Salin Format</button>' +
                '<button class="btn btn-ghost btn-sm" type="button" data-act="dl-outline-doc">' + Ikon('download', 15) + ' Unduh Word (.doc)</button>' +
                '<button class="btn btn-ghost btn-sm" type="button" data-act="dl-outline-pdf">' + Ikon('printer', 15) + ' Cetak / PDF</button>' +
              '</div>' +
            '</form>' +
          '</div>' +

          '<div class="card">' +
            '<h3 class="card-title"><span>Draf Kerangka Tersimpan (' + S.outlines.length + ')</span></h3>' +
            (S.outlines.length ? S.outlines.map(function (o) {
              return '<div style="padding:14px;border:1px solid var(--border-soft);border-radius:16px;margin-bottom:10px;background:var(--surface-alt)">' +
                '<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px"><span class="badge badge-violet">' + esc(o.jenis_kti) + '</span><span style="font-size:11px;color:var(--ink-muted)">' + esc((o.updated_at || '').substring(0, 10)) + '</span></div>' +
                '<div style="font-size:13.5px;font-weight:800;color:var(--ink-primary);margin-bottom:6px">' + esc(o.judul_rencana) + '</div>' +
                '<div style="font-size:12px;color:var(--ink-muted);margin-bottom:10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">' + esc(o.latar_belakang_gap) + '</div>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                  '<button class="btn btn-soft btn-xs" data-act="load-outline" data-id="' + esc(o.outline_id) + '">' + Ikon('edit', 13) + ' Muat</button>' +
                  '<button class="btn btn-ghost btn-xs" data-act="copy-outline-id" data-id="' + esc(o.outline_id) + '">' + Ikon('copy', 13) + ' Salin</button>' +
                  '<button class="btn btn-ghost btn-xs" data-act="dl-outline-id" data-id="' + esc(o.outline_id) + '">' + Ikon('download', 13) + ' .doc</button>' +
                  '<button class="btn btn-danger btn-xs" data-act="del-outline" data-id="' + esc(o.outline_id) + '">' + Ikon('trash', 13) + '</button>' +
                '</div>' +
              '</div>';
            }).join('') : '<p style="font-size:13px;color:var(--ink-muted)">Belum ada draf outline tersimpan. Susun kerangka di panel kiri lalu klik Simpan ke Cloud.</p>') +
          '</div>' +
        '</div>'
      ) : (
        '<div class="grid-2">' +
          '<div class="card">' +
            '<h3 class="card-title"><span>Metadata Sumber Rujukan</span><span class="badge badge-violet">20 Tipe Mendeley &bull; 8 Gaya LIS</span></h3>' +
            '<div class="grid-2">' +
              '<div class="field"><label>Jenis Sumber (Standar Mendeley)</label><select class="select" data-cit="jenis">' +
                REFERENCE_TYPES.map(function (rt) {
                  return '<option value="' + rt.id + '"' + ((cf.jenis || 'journal_article') === rt.id ? ' selected' : '') + '>' + esc(rt.label) + '</option>';
                }).join('') +
              '</select></div>' +
              '<div class="field"><label>Tahun Terbit</label><input class="input mono" data-cit="tahun" value="' + esc(cf.tahun) + '"></div>' +
            '</div>' +
            (function () {
              var jt = cf.jenis || 'journal_article';
              var isLegal = (jt === 'statute' || jt === 'bill' || jt === 'case' || jt === 'hearing');
              var authorLbl = jt === 'patent' ? 'Inventor / Pencipta Paten'
                : ((jt === 'film' || jt === 'television_broadcast') ? 'Sutradara / Produser / Kreator'
                : (jt === 'computer_program' ? 'Pengembang / Organisasi Perangkat Lunak'
                : 'Penulis (pisahkan multi-penulis dengan & atau ;)'));
              var html = (!isLegal ? '<div class="field"><label>' + authorLbl + '</label><input class="input" data-cit="penulis" value="' + esc(cf.penulis) + '" placeholder="Azzahra, Nabila & Pratama, M. Rizky"></div>' : '') +
                '<div class="field"><label>Judul Dokumen / Artikel / Karya</label><input class="input" data-cit="judul" value="' + esc(cf.judul) + '"></div>';

              if (jt === 'journal_article') {
                html += '<div class="field"><label>Nama Jurnal</label><input class="input" data-cit="jurnal" value="' + esc(cf.jurnal) + '"></div>' +
                  '<div class="grid-3">' +
                    '<div class="field"><label>Volume</label><input class="input" data-cit="volume" value="' + esc(cf.volume) + '"></div>' +
                    '<div class="field"><label>Nomor / Issue</label><input class="input" data-cit="nomor" value="' + esc(cf.nomor) + '"></div>' +
                    '<div class="field"><label>Halaman</label><input class="input" data-cit="halaman" value="' + esc(cf.halaman) + '"></div>' +
                  '</div>';
              } else if (jt === 'book') {
                html += '<div class="grid-3">' +
                    '<div class="field"><label>Edisi / Cetakan</label><input class="input" data-cit="edisi" value="' + esc(cf.edisi || '') + '" placeholder="2"></div>' +
                    '<div class="field"><label>Penerbit</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Kota Terbit</label><input class="input" data-cit="kota" value="' + esc(cf.kota) + '"></div>' +
                  '</div>';
              } else if (jt === 'book_section' || jt === 'encyclopedia_article') {
                html += '<div class="field"><label>' + (jt === 'encyclopedia_article' ? 'Nama Ensiklopedia / Kamus' : 'Judul Buku Induk / Bunga Rampai') + '</label><input class="input" data-cit="judulBuku" value="' + esc(cf.judulBuku || '') + '"></div>' +
                  '<div class="grid-2">' +
                    '<div class="field"><label>Editor / Penyunting</label><input class="input" data-cit="editor" value="' + esc(cf.editor || '') + '"></div>' +
                    '<div class="field"><label>Halaman Bab/Entri</label><input class="input" data-cit="halaman" value="' + esc(cf.halaman) + '"></div>' +
                  '</div>' +
                  '<div class="grid-2">' +
                    '<div class="field"><label>Penerbit</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Kota Terbit</label><input class="input" data-cit="kota" value="' + esc(cf.kota) + '"></div>' +
                  '</div>';
              } else if (jt === 'conference_proceedings') {
                html += '<div class="field"><label>Nama Prosiding / Konferensi</label><input class="input" data-cit="judulBuku" value="' + esc(cf.judulBuku || '') + '" placeholder="Prosiding Seminar Nasional IPII"></div>' +
                  '<div class="grid-3">' +
                    '<div class="field"><label>Penerbit / Penyelenggara</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Kota / Lokasi</label><input class="input" data-cit="kota" value="' + esc(cf.kota) + '"></div>' +
                    '<div class="field"><label>Halaman</label><input class="input" data-cit="halaman" value="' + esc(cf.halaman) + '"></div>' +
                  '</div>';
              } else if (jt === 'thesis') {
                html += '<div class="grid-3">' +
                    '<div class="field"><label>Jenjang</label><select class="select" data-cit="jenisThesis">' +
                      ['Skripsi', 'Tesis', 'Disertasi'].map(function (t) { return '<option' + ((cf.jenisThesis || 'Skripsi') === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') +
                    '</select></div>' +
                    '<div class="field"><label>Perguruan Tinggi / Fakultas</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Kota</label><input class="input" data-cit="kota" value="' + esc(cf.kota) + '"></div>' +
                  '</div>';
              } else if (jt === 'magazine_article' || jt === 'newspaper_article') {
                html += '<div class="grid-2">' +
                    '<div class="field"><label>' + (jt === 'newspaper_article' ? 'Nama Surat Kabar / Koran' : 'Nama Majalah') + '</label><input class="input" data-cit="jurnal" value="' + esc(cf.jurnal) + '"></div>' +
                    '<div class="field"><label>Tanggal Terbit Lengkap</label><input class="input" data-cit="tanggalTerbit" value="' + esc(cf.tanggalTerbit || '') + '" placeholder="15 Oktober 2025"></div>' +
                  '</div>' +
                  '<div class="grid-2">' +
                    '<div class="field"><label>Volume / Edisi (Opsional)</label><input class="input" data-cit="volume" value="' + esc(cf.volume) + '"></div>' +
                    '<div class="field"><label>Halaman / Kolom</label><input class="input" data-cit="halaman" value="' + esc(cf.halaman) + '"></div>' +
                  '</div>';
              } else if (isLegal) {
                html += '<div class="grid-2">' +
                    '<div class="field"><label>Nomor Peraturan / RUU / Putusan / SK</label><input class="input mono" data-cit="nomorDokumen" value="' + esc(cf.nomorDokumen || '') + '" placeholder="SK Rektor No. 699 Tahun 2025"></div>' +
                    '<div class="field"><label>Lembaga / Pengadilan / Instansi</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                  '</div>' +
                  '<div class="grid-2">' +
                    '<div class="field"><label>Kota / Yurisdiksi</label><input class="input" data-cit="kota" value="' + esc(cf.kota) + '"></div>' +
                    '<div class="field"><label>Tanggal Penetapan / Sidang</label><input class="input" data-cit="tanggalTerbit" value="' + esc(cf.tanggalTerbit || '') + '"></div>' +
                  '</div>';
              } else if (jt === 'patent') {
                html += '<div class="grid-3">' +
                    '<div class="field"><label>Nomor Paten / HKI</label><input class="input mono" data-cit="nomorDokumen" value="' + esc(cf.nomorDokumen || '') + '" placeholder="IDP000012345"></div>' +
                    '<div class="field"><label>Kantor Paten / DJKI</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Tanggal Terbit</label><input class="input" data-cit="tanggalTerbit" value="' + esc(cf.tanggalTerbit || '') + '"></div>' +
                  '</div>';
              } else if (jt === 'computer_program') {
                html += '<div class="grid-3">' +
                    '<div class="field"><label>Versi Perangkat Lunak</label><input class="input mono" data-cit="versi" value="' + esc(cf.versi || '') + '" placeholder="9.6.1"></div>' +
                    '<div class="field"><label>Penerbit / Repositori</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Tanggal Akses</label><input class="input" data-cit="tanggalAkses" value="' + esc(cf.tanggalAkses || '') + '"></div>' +
                  '</div>';
              } else if (jt === 'film' || jt === 'television_broadcast') {
                html += '<div class="grid-3">' +
                    '<div class="field"><label>Medium / Format</label><input class="input" data-cit="medium" value="' + esc(cf.medium || '') + '" placeholder="Video Dokumenter"></div>' +
                    '<div class="field"><label>Studio / Stasiun TV / Platform</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Kota / Negara</label><input class="input" data-cit="kota" value="' + esc(cf.kota) + '"></div>' +
                  '</div>';
              } else if (jt === 'web_page') {
                html += '<div class="grid-2">' +
                    '<div class="field"><label>Nama Situs / Lembaga</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Tanggal Akses</label><input class="input" data-cit="tanggalAkses" value="' + esc(cf.tanggalAkses || '') + '"></div>' +
                  '</div>' +
                  '<div class="field"><label>URL Sumber</label><input class="input mono" data-cit="url" value="' + esc(cf.url || '') + '" placeholder="https://jurnal.uin-antasari.ac.id/..."></div>';
              } else {
                // report, working_paper, generic
                html += '<div class="grid-3">' +
                    '<div class="field"><label>Nomor Laporan / Seri / Arsip</label><input class="input mono" data-cit="nomorDokumen" value="' + esc(cf.nomorDokumen || '') + '"></div>' +
                    '<div class="field"><label>Lembaga / Penerbit</label><input class="input" data-cit="penerbit" value="' + esc(cf.penerbit) + '"></div>' +
                    '<div class="field"><label>Kota Terbit</label><input class="input" data-cit="kota" value="' + esc(cf.kota) + '"></div>' +
                  '</div>';
              }
              return html;
            })() +
            '<div class="field"><label>DOI atau URL Resmi (Opsional)</label><input class="input mono" data-cit="doi" value="' + esc(cf.doi) + '" placeholder="10.18592/... atau https://..."></div>' +
            '<details style="margin-top:4px;border:1px solid var(--border-soft);border-radius:12px;padding:8px 12px;background:var(--surface-alt)">' +
              '<summary style="font-size:12px;font-weight:700;color:var(--ink-muted);cursor:pointer">Catatan Abstrak &amp; Tags Referensi (Opsional — Gaya Mendeley)</summary>' +
              '<div class="field" style="margin-top:10px"><label>Abstract / Ringkasan Sumber</label><textarea class="textarea" style="min-height:58px" data-cit="abstrak" placeholder="Ringkasan temuan penting dari sumber ini…">' + esc(cf.abstrak || '') + '</textarea></div>' +
              '<div class="field" style="margin-bottom:2px"><label>Tags / Kata Kunci</label><input class="input" data-cit="tags" value="' + esc(cf.tags || '') + '" placeholder="literasi informasi, PTKIN, katalog digital"></div>' +
            '</details>' +
          '</div>' +

          '<div class="card">' +
            '<h3 class="card-title"><span>Hasil Sitasi &amp; Daftar Pustaka (8 Gaya Jurnal LIS)</span></h3>' +
            '<div class="filter-chips" style="margin-bottom:14px;flex-wrap:wrap;overflow:visible">' +
              '<button class="chip' + (S.citStyleFilter === 'all' ? ' active' : '') + '" data-act="cit-filter" data-style="all">Semua (8)</button>' +
              CITATION_STYLES.map(function (st) {
                var shortN = st.nama.split(' ')[0] + (st.id === 'chicago_note' ? ' Note' : (st.id === 'chicago_ad' ? ' A-D' : ''));
                return '<button class="chip' + (S.citStyleFilter === st.id ? ' active' : '') + '" data-act="cit-filter" data-style="' + st.id + '">' + esc(shortN) + '</button>';
              }).join('') +
            '</div>' +

            '<div style="max-height:460px;overflow-y:auto;padding-right:4px">' +
              CITATION_STYLES.filter(function (st) { return S.citStyleFilter === 'all' || S.citStyleFilter === st.id; }).map(function (st) {
                var item = cits[st.id] || { intext: '', bib: '' };
                return '<div class="cite-result-card">' +
                  '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
                    '<div><strong style="font-size:13px;color:var(--primary)">' + esc(st.nama) + '</strong>' +
                    '<div style="font-size:11px;color:var(--ink-muted)">' + esc(st.tag) + '</div></div>' +
                    '<div style="display:flex;gap:5px;flex-wrap:wrap">' +
                      '<button class="btn btn-ghost btn-xs" data-act="copy-cit-intext" data-style="' + st.id + '">' + Ikon('copy', 12) + ' In-Text</button>' +
                      '<button class="btn btn-soft btn-xs" data-act="copy-cit" data-style="' + st.id + '">' + Ikon('copy', 12) + ' Pustaka</button>' +
                      '<button class="btn btn-primary btn-xs" data-act="add-cit-lib" data-style="' + st.id + '">' + Ikon('plus', 12) + ' Simpan</button>' +
                    '</div>' +
                  '</div>' +
                  '<div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:4px"><strong>Kutipan Teks / Footnote:</strong> <span class="mono" style="color:var(--ink-primary)">' + esc(item.intext) + '</span></div>' +
                  '<div class="code-preview" style="max-height:95px;background:var(--surface)">' + esc(item.bib) + '</div>' +
                '</div>';
              }).join('') +
            '</div>' +

            (S.citLibrary.length ? '<div style="border-top:1px solid var(--border-soft);padding-top:14px;margin-top:12px">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">' +
                '<strong style="font-size:13px">Kumpulan Daftar Pustaka (' + S.citLibrary.length + ')</strong>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                  '<button class="btn btn-soft btn-xs" data-act="copy-cit-all">' + Ikon('copy', 12) + ' Salin Semua</button>' +
                  '<button class="btn btn-primary btn-xs" data-act="dl-cit-doc">' + Ikon('download', 12) + ' Unduh .doc</button>' +
                  '<button class="btn btn-ghost btn-xs" data-act="dl-cit-txt">.txt</button>' +
                  '<button class="btn btn-danger btn-xs" data-act="clear-cit-lib">' + Ikon('trash', 12) + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="code-preview" style="max-height:140px">' + esc(S.citLibrary.join('\n\n')) + '</div>' +
            '</div>' : '') +
          '</div>' +
        '</div>'
      )) +
    '</div>';
  }

  function renderTemplateView() {
    var cats = ['Semua', 'Makalah', 'Skripsi', 'Artikel Jurnal', 'Checklist', 'Etika & AI'];
    var list = S.resources.filter(function (r) { return S.tplFilter === 'Semua' || r.kategori === S.tplFilter; });
    var active = list.find(function (r) { return r.resource_id === S.activeResId; }) || list[0] || null;
    if (active) S.activeResId = active.resource_id;
    var isAdmin = S.me && S.me.role === 'admin';

    return '<div class="page-wrap">' +
      '<div class="page-head">' +
        '<div><h1>Bank Template Baku &amp; Pedoman KTI</h1><p>Unduh file resmi <strong>.docx / .pdf</strong> terbaru dari Prodi IPII atau salin kerangka baku sesuai Pedoman UIN 2021, FTK 2022, dan SK 699/2025.</p></div>' +
        (isAdmin ? '<button class="btn btn-primary btn-sm" data-act="toggle-upload-tpl">' + Ikon('file-up', 15) + (S.showUploadTplForm ? ' Tutup Form Unggah' : ' Unggah File .docx / .pdf') + '</button>' : '') +
      '</div>' +

      (isAdmin && S.showUploadTplForm ? '<div class="card" style="border-color:var(--primary-border)">' +
        '<h3 class="card-title"><span>Unggah Berkas Template Resmi (.docx / .pdf) untuk Mahasiswa</span><span class="badge badge-violet">Admin Upload</span></h3>' +
        '<form data-submit="upload-resource-file">' +
          '<div class="grid-3">' +
            '<div class="field"><label>Kategori Template</label><select class="select" name="kategori">' +
              ['Makalah', 'Skripsi', 'Artikel Jurnal', 'Checklist', 'Etika & AI'].map(function (c) { return '<option>' + c + '</option>'; }).join('') +
            '</select></div>' +
            '<div class="field"><label>Judul Template Terbaru</label><input class="input" name="judul_template" required placeholder="Misal: Template Skripsi IPII Edisi Terbaru 2026 (.docx)"></div>' +
            '<div class="field"><label>Acuan Pedoman</label><input class="input" name="pedoman_ref" value="Pedoman KTI FTK 2022"></div>' +
          '</div>' +
          '<div class="field"><label>Deskripsi Singkat Perubahan / Kegunaan</label><input class="input" name="deskripsi" placeholder="File Microsoft Word dengan margin 4-4-3-3 cm & style heading siap pakai."></div>' +
          '<div class="field"><label>Pilih Berkas Resmi (.docx, .doc, atau .pdf — maks 8 MB)</label>' +
            '<label class="dropzone dropzone-compact" for="file-res-upload">' +
              '<div style="color:var(--primary)">' + Ikon('file-up', 24) + '</div>' +
              '<div style="font-size:13px;font-weight:800;color:var(--ink-primary)" id="res-upload-label">Klik untuk memilih file .DOCX atau .PDF</div>' +
              '<div style="font-size:11.5px;color:var(--ink-muted)">Otomatis tersimpan ke Google Drive folder Lampiran_Materi &amp; langsung bisa diunduh mahasiswa</div>' +
              '<input type="file" id="file-res-upload" name="file_template" accept=".docx,.doc,.pdf,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required style="display:none" data-change="res-file-picked">' +
            '</label>' +
          '</div>' +
          '<div class="field"><label>Catatan / Pratinjau Struktur Teks (Opsional)</label><textarea class="textarea" style="min-height:60px" name="konten_teks" placeholder="Ringkasan isi atau panduan pemakaian template ini…"></textarea></div>' +
          '<button class="btn btn-primary btn-sm" type="submit">' + Ikon('upload', 15) + ' Publikasikan File Template Sekarang</button>' +
        '</form>' +
      '</div>' : '') +

      '<div class="summary-hero" style="flex-wrap:wrap">' +
        '<div style="flex:1;min-width:240px">' +
          '<div class="summary-hero-title">' + Ikon('book-marked', 16) + ' ACUAN RESMI PRODI IPII FTK UIN ANTASARI</div>' +
          '<div style="font-size:13px;color:var(--ink-primary);font-weight:700;margin-top:4px">Margin Skripsi A4: Atas 4 cm • Kiri 4 cm • Bawah 3 cm • Kanan 3 cm | Similarity Turnitin FTK &le; 25%</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          (S.settings.pedoman_ftk_url ? '<a class="btn btn-primary btn-sm" href="' + esc(S.settings.pedoman_ftk_url) + '" target="_blank" rel="noopener">' + Ikon('external-link', 14) + ' PDF Pedoman FTK 2022</a>' : '') +
          (S.settings.pedoman_uin_url ? '<a class="btn btn-soft btn-sm" href="' + esc(S.settings.pedoman_uin_url) + '" target="_blank" rel="noopener">' + Ikon('external-link', 14) + ' PDF UIN 2021</a>' : '') +
        '</div>' +
      '</div>' +

      '<div class="filter-chips">' +
        cats.map(function (c) {
          return '<button class="chip' + (S.tplFilter === c ? ' active' : '') + '" data-act="tpl-filter" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
        }).join('') +
      '</div>' +

      '<div class="grid-2">' +
        '<div style="display:flex;flex-direction:column;gap:10px">' +
          list.map(function (r) {
            var isA = active && r.resource_id === active.resource_id;
            var hasFile = !!(r.file_name || r.drive_url);
            var extTag = r.file_name ? r.file_name.split('.').pop().toUpperCase() : 'FILE';
            var stTpl = String(r.status_aktif || 'aktif').toLowerCase();
            var stBadge = stTpl === 'revisi'
              ? '<span class="badge badge-warning">ADA REVISI</span>'
              : (stTpl === 'nonaktif' ? '<span class="badge badge-danger">NONAKTIF (OFF)</span>' : '<span class="badge badge-success">AKTIF (ON)</span>');
            return '<button class="card" style="text-align:left;cursor:pointer;opacity:' + (stTpl === 'nonaktif' ? '0.72' : '1') + ';border:1.5px solid ' + (isA ? 'var(--primary)' : 'var(--border-soft)') + ';background:' + (isA ? 'var(--primary-tint)' : 'var(--surface)') + '" data-act="select-res" data-id="' + esc(r.resource_id) + '">' +
              '<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap">' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge badge-violet">' + esc(r.kategori) + '</span>' + stBadge +
                (hasFile ? '<span class="badge badge-muted">.' + esc(extTag) + '</span>' : '') + '</div>' +
                '<span style="font-size:11px;color:var(--ink-muted)">' + esc(r.pedoman_ref) + '</span>' +
              '</div>' +
              '<div style="font-size:14.5px;font-weight:800;color:var(--ink-primary);margin-bottom:4px">' + esc(r.judul_template) + '</div>' +
              '<div style="font-size:12px;color:var(--ink-muted);line-height:1.45">' + esc(r.deskripsi) + '</div>' +
            '</button>';
          }).join('') +
        '</div>' +

        (active ? (function () {
          var stAct = String(active.status_aktif || 'aktif').toLowerCase();
          var revTarget = active.revisi_ke_id ? S.resources.find(function (x) { return x.resource_id === active.revisi_ke_id; }) : null;
          var statusBarHtml = '';
          if (stAct === 'revisi') {
            statusBarHtml = '<div class="tpl-status-bar revisi">' +
              '<div style="min-width:0">' +
                '<div style="font-weight:800;color:var(--warning)">' + Ikon('alert-circle', 14) + ' Status Template: ADA REVISI TERBARU</div>' +
                '<div style="font-size:12px;margin-top:2px">' + esc(active.catatan_status || 'Template ini telah diperbarui.') + (revTarget ? ' &bull; Silakan gunakan: <strong>' + esc(revTarget.judul_template) + '</strong>.' : '') + '</div>' +
              '</div>' +
              (revTarget ? '<button class="btn btn-primary btn-xs" data-act="select-res" data-id="' + esc(revTarget.resource_id) + '">Buka Template Revisi &rarr;</button>' : '') +
            '</div>';
          } else if (stAct === 'nonaktif') {
            statusBarHtml = '<div class="tpl-status-bar nonaktif">' +
              '<div><div style="font-weight:800;color:var(--danger)">' + Ikon('alert-circle', 14) + ' Status Template: NONAKTIF (OFF / ARSIP)</div>' +
              '<div style="font-size:12px;margin-top:2px">' + esc(active.catatan_status || 'Template ini tidak lagi berlaku untuk pengajuan terbaru.') + '</div></div>' +
            '</div>';
          } else {
            statusBarHtml = '<div class="tpl-status-bar aktif">' +
              '<div><strong style="color:var(--success)">' + Ikon('check-circle', 14) + ' Status Template: AKTIF (ON)</strong> &mdash; ' + esc(active.catatan_status || 'Berlaku resmi sebagai acuan mahasiswa Prodi IPII.') + '</div>' +
            '</div>';
          }

          var adminStatusForm = isAdmin ? (
            '<details style="margin-bottom:12px;border:1px solid var(--border-soft);border-radius:14px;padding:10px 12px;background:var(--surface-alt)">' +
              '<summary style="font-size:12px;font-weight:800;color:var(--primary);cursor:pointer">Atur Status Template (ON / OFF / Revisi ke Template Lain)</summary>' +
              '<form data-submit="update-res-status" style="margin-top:10px">' +
                '<input type="hidden" name="resource_id" value="' + esc(active.resource_id) + '">' +
                '<div class="grid-2">' +
                  '<div class="field" style="margin-bottom:8px"><label>Status Berlaku</label><select class="select" name="status_aktif">' +
                    '<option value="aktif"' + (stAct === 'aktif' ? ' selected' : '') + '>Aktif (ON — Berlaku Resmi)</option>' +
                    '<option value="revisi"' + (stAct === 'revisi' ? ' selected' : '') + '>Ada Revisi (Arahkan ke Template Baru)</option>' +
                    '<option value="nonaktif"' + (stAct === 'nonaktif' ? ' selected' : '') + '>Nonaktif (OFF — Arsip)</option>' +
                  '</select></div>' +
                  '<div class="field" style="margin-bottom:8px"><label>Direvisi ke Template Mana (Jika Revisi)</label><select class="select" name="revisi_ke_id">' +
                    '<option value="">-- Pilih Template Pengganti --</option>' +
                    S.resources.filter(function (x) { return x.resource_id !== active.resource_id; }).map(function (x) {
                      return '<option value="' + esc(x.resource_id) + '"' + (active.revisi_ke_id === x.resource_id ? ' selected' : '') + '>' + esc(x.judul_template) + '</option>';
                    }).join('') +
                  '</select></div>' +
                '</div>' +
                '<div class="field" style="margin-bottom:8px"><label>Catatan Status / Keterangan Revisi</label><input class="input" name="catatan_status" value="' + esc(active.catatan_status || '') + '" placeholder="Misal: Direvisi mengikuti format terbaru 2026"></div>' +
                '<button class="btn btn-primary btn-xs" type="submit">' + Ikon('check-circle', 13) + ' Simpan Status Template</button>' +
              '</form>' +
            '</details>'
          ) : '';

          return '<div class="card">' +
            '<div class="card-title">' +
              '<span>' + esc(active.judul_template) + '</span>' +
              (isAdmin ? '<button class="btn btn-danger btn-xs" data-act="del-res" data-id="' + esc(active.resource_id) + '">' + Ikon('trash', 13) + ' Hapus</button>' : '') +
            '</div>' +
            statusBarHtml +
            adminStatusForm +
            ((active.file_name || active.drive_url) ? '<div class="file-attached-pill">' +
              '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
                '<span style="color:var(--success)">' + Ikon('file-text', 22) + '</span>' +
                '<div style="min-width:0"><div style="font-size:13px;font-weight:800;color:var(--ink-primary);word-break:break-all">' + esc(active.file_name || 'Berkas_Template_Resmi') + '</div>' +
                '<div style="font-size:11px;color:var(--ink-muted)">File resmi terbaru' + (active.file_size ? ' &bull; ' + Exp.formatBytes(active.file_size) : '') + '</div></div>' +
              '</div>' +
              '<button class="btn btn-success btn-sm" data-act="dl-res-uploaded" data-id="' + esc(active.resource_id) + '">' + Ikon('download', 14) + ' Unduh File Resmi</button>' +
            '</div>' : '') +
            (active.konten_teks ? '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
              '<button class="btn btn-primary btn-sm" data-act="copy-res">' + Ikon('copy', 14) + ' Salin 1-Klik</button>' +
              '<button class="btn btn-soft btn-sm" data-act="dl-res-doc">' + Ikon('download', 14) + ' Unduh Word (.doc)</button>' +
              '<button class="btn btn-ghost btn-sm" data-act="dl-res-pdf">' + Ikon('printer', 14) + ' Cetak / PDF</button>' +
            '</div>' +
            '<div class="code-preview">' + esc(active.konten_teks) + '</div>' : '<p style="font-size:12.5px;color:var(--ink-muted)">Klik tombol <strong>Unduh File Resmi</strong> di atas untuk mengunduh berkas template asli (.docx / .pdf).</p>') +
          '</div>';
        })() : '') +
      '</div>' +
    '</div>';
  }

  function totalJpKurikulum(cfg) {
    var ov = Number(cfg && cfg.cert_total_jp);
    if (ov > 0) return ov;
    var sum = (S.modules || []).reduce(function (a, m) { return a + (Number(m.jp) || 4); }, 0);
    return sum || 32;
  }

  function buildCertQrPayload(cert) {
    var kode = (cert && cert.kode_verifikasi) || 'EDUKTI-A4';
    var pubUrl = S.appPublicUrl || (S.adminSecrets && S.adminSecrets.APP_PUBLIC_URL) || '';
    if (pubUrl && /^https?:\/\//i.test(pubUrl)) {
      return pubUrl.replace(/#.*$/, '') + '#verifikasi/' + encodeURIComponent(kode);
    }
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      return window.location.origin + window.location.pathname + '#verifikasi/' + encodeURIComponent(kode);
    }
    return 'EDUKTI-IPII|VERIF:' + kode + '|NO:' + ((cert && cert.nomor_surat) || '-');
  }

  function formatCustomCertNoPreview(cfg, seq) {
    var d = new Date();
    var bln = (d.getMonth() + 1 < 10 ? '0' : '') + (d.getMonth() + 1);
    var rom = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][d.getMonth()] || 'I';
    var n = Math.max(1, Number(seq) || Number(cfg && cfg.cert_nomor_mulai) || 1);
    return String((cfg && cfg.cert_nomor_format) || 'B-{NO}/Un.14/III.1/{KLASIFIKASI}/{BLN}/{THN}')
      .replace(/\{NO4\}/g, ('0000' + n).slice(-4))
      .replace(/\{NO\}/g, ('000' + n).slice(-3))
      .replace(/\{KLASIFIKASI\}/g, (cfg && cfg.cert_nomor_klasifikasi) || 'PP.00.9')
      .replace(/\{BLN\}/g, bln)
      .replace(/\{ROMAWI\}/g, rom)
      .replace(/\{THN\}/g, String(d.getFullYear()))
      .replace(/\{PRODI\}/g, 'IPII');
  }

  function buildCertA4SheetHtml(cfg, cert, forPrint) {
    cfg = cfg || {};
    var dObj = {};
    try { dObj = typeof cert.data_json === 'string' ? JSON.parse(cert.data_json || '{}') : (cert.data || {}); } catch (e) {}
    var nama = dObj.NAMA_MAHASISWA || cert.pemohon_nama || (S.me ? S.me.nama_lengkap : 'Mahasiswa');
    var nim = dObj.NIM || (S.me && S.me.nim) || '-';
    var prodi = dObj.PRODI || (S.me && S.me.prodi) || cfg.prodi || 'Ilmu Perpustakaan & Informasi Islam (FTK)';
    var avatarSrc = (S.me && S.me.avatar_url) || dObj.AVATAR_URL || '';
    var totJp = totalJpKurikulum(cfg);
    var tgl = new Date(cert.terbit_at || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    var logoSrc = cfg.cert_logo_url || cfg.logo_url || '';
    var bgStyle = cfg.cert_bg_url ? 'background-image:url(\'' + cfg.cert_bg_url.replace(/'/g, '%27') + '\');' : '';
    var qrPayload = buildCertQrPayload(cert);
    var qrSvg = Struk.qrSvg(qrPayload, forPrint ? 104 : 88);
    var k1 = cfg.cert_kop_1 || 'KEMENTERIAN AGAMA REPUBLIK INDONESIA';
    var k2 = cfg.cert_kop_2 || 'PROGRAM STUDI ILMU PERPUSTAKAAN DAN INFORMASI ISLAM';
    var k3 = cfg.cert_kop_3 || 'FAKULTAS TARBIYAH DAN KEGURUAN';
    var k4 = cfg.cert_kop_4 || 'UNIVERSITAS ISLAM NEGERI ANTASARI BANJARMASIN';

    return '<div class="cert-a4-sheet" style="' + bgStyle + '">' +
      '<div class="cert-a4-border-outer"></div>' +
      '<div class="cert-a4-border-inner"></div>' +
      '<div class="cert-a4-content">' +
        '<div class="cert-kop-wrap">' +
          (logoSrc ? '<img class="cert-kop-logo" src="' + esc(logoSrc) + '" alt="Logo Kop">' : '') +
          (k1 ? '<div class="cert-kop-1">' + esc(k1) + '</div>' : '') +
          (k2 ? '<div class="cert-kop-2">' + esc(k2) + '</div>' : '') +
          (k3 ? '<div class="cert-kop-3">' + esc(k3) + '</div>' : '') +
          (k4 ? '<div class="cert-kop-4">' + esc(k4) + '</div>' : '') +
        '</div>' +

        '<div>' +
          '<div class="cert-title-main">' + esc(cfg.cert_judul || 'SERTIFIKAT PENYELESAIAN KURIKULUM KTI') + '</div>' +
          '<div class="cert-nomor">Nomor: ' + esc(cert.nomor_surat || formatCustomCertNoPreview(cfg, 1)) + '</div>' +
        '</div>' +

        '<div>' +
          '<p class="cert-body-text" style="margin-bottom:5px">' + esc(cfg.cert_teks_pembuka || 'Diberikan sebagai penghargaan atas ketuntasan mempelajari seluruh modul kurikulum penulisan Karya Tulis Ilmiah kepada:') + '</p>' +
          '<div class="cert-recipient-name">' + esc(nama) + '</div>' +
          '<div class="cert-recipient-meta">NIM: ' + esc(nim) + ' &bull; ' + esc(prodi) + '</div>' +
          '<div class="cert-jp-pill">Total Beban Pembelajaran: ' + esc(totJp) + ' Jam Pelajaran (JP) &bull; ' + esc(S.lessons.length) + ' Materi Kurikulum</div>' +
          '<p class="cert-body-text">' + esc(cfg.cert_teks_penutup || 'Dinyatakan tuntas memenuhi standar kompetensi pedoman penulisan Karya Tulis Ilmiah UIN Antasari 2021, FTK 2022, dan Kode Etik Penelitian & Publikasi 2025.') + '</p>' +
        '</div>' +

        '<div class="cert-footer-row">' +
          '<div class="cert-qr-box">' +
            '<div style="background:#FFF;padding:2px;border-radius:4px">' + qrSvg + '</div>' +
            '<div style="font-size:10px;line-height:1.45;color:#374151">' +
              '<strong style="color:#111827">Verifikasi QR ISO-18004</strong><br>' +
              '<span class="mono">' + esc(cert.kode_verifikasi || '-') + '</span><br>' +
              'Capaian: <strong>' + esc(dObj.PERSENTASE_PROGRES || (S.summary.persentase + '%')) + ' (' + esc(totJp) + ' JP)</strong>' +
            '</div>' +
          '</div>' +

          '<div class="cert-photo-box" title="Foto Profil Mahasiswa 3x4">' +
            (avatarSrc ? '<img src="' + esc(avatarSrc) + '" alt="Foto ' + esc(nama) + '">' : '<div class="cert-photo-ph">FOTO 3&times;4<br><span style="font-weight:500;font-size:8px">Unggah di Edit Profil</span></div>') +
          '</div>' +

          '<div class="cert-sign-box">' +
            '<div style="font-size:11px;color:#374151">' + esc(cfg.report_kota || 'Banjarmasin') + ', ' + esc(tgl) + '</div>' +
            '<div style="font-size:11px;font-weight:700;color:#374151">' + esc(cfg.cert_pejabat_jabatan || 'Koordinator Program Studi IPII') + '</div>' +
            (cfg.cert_ttd_url ? '<img class="cert-ttd-img" src="' + esc(cfg.cert_ttd_url) + '" alt="TTD">' : '<div style="height:40px"></div>') +
            '<div style="font-size:12px;font-weight:800;color:#111827;text-decoration:underline">' + esc(cfg.cert_pejabat_nama || cert.pejabat_nama || 'Ketua Prodi IPII FTK UIN Antasari') + '</div>' +
            '<div class="mono" style="font-size:10px;color:#6B7280">NIP. ' + esc(cfg.cert_pejabat_nip || '-') + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function buildCertTranscriptHtml(cfg, cert) {
    cfg = cfg || {};
    var dObj = {};
    try { dObj = typeof cert.data_json === 'string' ? JSON.parse(cert.data_json || '{}') : (cert.data || {}); } catch (e) {}
    var nama = dObj.NAMA_MAHASISWA || cert.pemohon_nama || (S.me ? S.me.nama_lengkap : 'Mahasiswa');
    var nim = dObj.NIM || (S.me && S.me.nim) || '-';
    var tgl = new Date(cert.terbit_at || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    var totJp = 0;
    var totMat = 0;
    var rows = (S.modules || []).map(function (m, idx) {
      var mLes = lessonsForModule(m.module_id);
      var dn = mLes.filter(function (l) { return isCompleted(l.lesson_id); }).length;
      var jp = Number(m.jp) || 4;
      totJp += jp;
      totMat += mLes.length;
      var topics = mLes.map(function (l) { return l.judul_materi; }).join('; ');
      var statusStr = (dn >= mLes.length && mLes.length > 0) ? 'Tuntas' : (dn + '/' + mLes.length + ' materi');
      return '<tr>' +
        '<td style="text-align:center;font-weight:700">' + (idx + 1) + '</td>' +
        '<td class="mono" style="white-space:nowrap">' + esc(m.module_id) + '</td>' +
        '<td><strong>' + esc(m.judul_modul) + '</strong><div style="font-size:9px;color:#4B5563;margin-top:2px;line-height:1.35">' + esc(topics) + '</div></td>' +
        '<td style="white-space:nowrap">' + esc(m.kategori_kti) + '</td>' +
        '<td style="text-align:center" class="mono">' + mLes.length + '</td>' +
        '<td style="text-align:center;font-weight:800" class="mono">' + jp + ' JP</td>' +
        '<td style="text-align:center;font-weight:700;color:#065F46">' + esc(statusStr) + '</td>' +
      '</tr>';
    }).join('');
    var dispJp = Number(cfg.cert_total_jp) || totJp || 32;

    return '<div class="cert-a4-sheet cert-page-2">' +
      '<div class="cert-a4-border-outer"></div>' +
      '<div class="cert-a4-border-inner"></div>' +
      '<div class="cert-a4-content" style="text-align:left;justify-content:space-between">' +
        '<div>' +
          '<div style="text-align:center;margin-bottom:8px">' +
            '<div style="font-size:11px;font-weight:800;letter-spacing:.08em;color:#4B5563;text-transform:uppercase">LAMPIRAN E-SERTIFIKAT &mdash; ' + esc(cfg.cert_kop_2 || 'PROGRAM STUDI ILMU PERPUSTAKAAN DAN INFORMASI ISLAM') + '</div>' +
            '<div style="font-family:Georgia,serif;font-size:18px;font-weight:800;color:var(--primary);margin:2px 0">DAFTAR MATERI PEMBELAJARAN &amp; JAM PELAJARAN (JP)</div>' +
            '<div class="mono" style="font-size:10.5px;color:#4B5563">Nomor: ' + esc(cert.nomor_surat || formatCustomCertNoPreview(cfg, 1)) + ' &bull; Peserta: <strong>' + esc(nama) + '</strong> (NIM. ' + esc(nim) + ')</div>' +
          '</div>' +

          '<table class="cert-transcript-table">' +
            '<thead><tr><th style="width:28px;text-align:center">No</th><th style="width:62px">Kode</th><th>Modul &amp; Rincian Materi yang Dipelajari pada EduKTI</th><th style="width:88px">Kategori</th><th style="width:48px;text-align:center">Materi</th><th style="width:52px;text-align:center">JP</th><th style="width:72px;text-align:center">Status</th></tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
            '<tfoot><tr><td colspan="4" style="text-align:right">TOTAL BEBAN PEMBELAJARAN KURIKULUM EDUKTI</td><td style="text-align:center" class="mono">' + totMat + '</td><td style="text-align:center" class="mono">' + dispJp + ' JP</td><td style="text-align:center">TUNTAS</td></tr></tfoot>' +
          '</table>' +
        '</div>' +

        '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:8px">' +
          '<div style="font-size:9.5px;color:#4B5563;line-height:1.45">' +
            '<strong>Acuan Kurikulum Resmi:</strong><br>' +
            '1. Pedoman Karya Ilmiah UIN Antasari 2021 (SK Rektor No. 722 A/2021)<br>' +
            '2. Buku Pedoman KTI FTK UIN Antasari 2022 (SK Dekan No. 127/2022)<br>' +
            '3. Kode Etik Penelitian &amp; Publikasi (SK Rektor No. 699/2025)<br>' +
            'Kode Verifikasi: <span class="mono">' + esc(cert.kode_verifikasi || '-') + '</span>' +
          '</div>' +
          '<div class="cert-sign-box" style="min-width:200px">' +
            '<div style="font-size:10.5px;color:#374151">' + esc(cfg.report_kota || 'Banjarmasin') + ', ' + esc(tgl) + '</div>' +
            '<div style="font-size:10.5px;font-weight:700;color:#374151">' + esc(cfg.cert_pejabat_jabatan || 'Koordinator Program Studi IPII') + '</div>' +
            (cfg.cert_ttd_url ? '<img class="cert-ttd-img" style="max-height:38px" src="' + esc(cfg.cert_ttd_url) + '" alt="TTD">' : '<div style="height:30px"></div>') +
            '<div style="font-size:11.5px;font-weight:800;color:#111827;text-decoration:underline">' + esc(cfg.cert_pejabat_nama || cert.pejabat_nama || 'Ketua Prodi IPII') + '</div>' +
            '<div class="mono" style="font-size:9.5px;color:#6B7280">NIP. ' + esc(cfg.cert_pejabat_nip || '-') + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderDokumenView() {
    var tab = S.dokTab || 'sertifikat-a4';
    var isAdmin = S.me && S.me.role === 'admin';
    var cfg = S.settings || {};
    var minCert = Math.max(1, Math.min(100, Number(cfg.min_progres_sertifikat) || 100));
    var eligible = S.summary.persentase >= minCert;
    var sisaMat = Math.max(0, (S.summary.totalMateri || 0) - (S.summary.materiSelesai || 0));

    // Filter surat/formulir (keluarkan form sertifikat lama agar tidak membingungkan mahasiswa!)
    var docTpls = (S.docTemplates || []).filter(function (t) { return t.kode !== 'SERTIFIKAT_KTI'; });
    if ((!S.selectedDocTplId || !docTpls.some(function (t) { return t.template_id === S.selectedDocTplId; })) && docTpls[0]) {
      S.selectedDocTplId = docTpls[0].template_id;
    }
    var activeTpl = docTpls.find(function (t) { return t.template_id === S.selectedDocTplId; }) || docTpls[0];

    var stList = S.strukTemplates || [];
    var curSt = stList.find(function (s) { return s.jenis === S.selectedStrukJenis; }) || stList[0];
    var kodeBukti = (S.strukQrInfo && S.strukQrInfo.kode_bukti) || ('EDK-' + (S.me ? S.me.user_id.slice(-6) : 'IPII01') + '26');
    var urlVerif = (S.strukQrInfo && S.strukQrInfo.url_verifikasi) || ('#verifikasi/' + kodeBukti);
    var latestDoc = S.myCert || (S.docList || []).find(function (d) { return d.status === 'TERBIT'; });

    var strukData = {
      NAMA_MAHASISWA: S.me ? S.me.nama_lengkap : '-',
      NIM: (S.me && S.me.nim) || '-',
      ANGKATAN: (S.me && S.me.angkatan) || '-',
      TANGGAL: new Date().toLocaleDateString('id-ID'),
      TOTAL_MODUL: String(S.summary.totalModul),
      MATERI_SELESAI: String(S.summary.materiSelesai),
      TOTAL_MATERI: String(S.summary.totalMateri),
      PERSENTASE: String(S.summary.persentase),
      JUMLAH_OUTLINE: String(S.outlines.length),
      STATUS_KELAYAKAN: eligible ? 'TUNTAS — SERTIFIKAT A4 SIAP' : 'DALAM PROGRES',
      SESI_KE: S.strukExtra.sesi_ke || '1',
      PEMBIMBING: S.strukExtra.pembimbing || '-',
      TOPIK_BIMBINGAN: S.strukExtra.topik || '-',
      NOMOR_SURAT: latestDoc ? latestDoc.nomor_surat : '001/SERT/IPII-FTK/IV/2026',
      NAMA_PEJABAT: latestDoc ? latestDoc.pejabat_nama : (cfg.cert_pejabat_nama || 'Kaprodi IPII FTK'),
      KODE_BUKTI: latestDoc && S.selectedStrukJenis === 'slip_sertifikat' ? latestDoc.kode_verifikasi : kodeBukti,
      URL_VERIFIKASI: latestDoc && S.selectedStrukJenis === 'slip_sertifikat' ? ('#verifikasi/' + latestDoc.kode_verifikasi) : urlVerif,
      HMAC_SINGKAT: latestDoc && latestDoc.hmac_sig ? latestDoc.hmac_sig.substring(0, 12) : 'HMAC-VERIFIED'
    };

    var content = '';
    if (tab === 'sertifikat-a4') {
      if (!eligible && !isAdmin) {
        content = '<div class="card" style="max-width:740px">' +
          '<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">' +
            '<div class="kpi-ico" style="background:var(--warning-bg);color:var(--warning)">' + Ikon('lock', 22) + '</div>' +
            '<div><h3 style="margin:0;font-size:17px;color:var(--ink-primary)">E-Sertifikat A4 Terbuka Otomatis Saat Silabus Tuntas</h3>' +
            '<div style="font-size:12.5px;color:var(--ink-muted)">Anda <strong>tidak perlu mengisi formulir apa pun</strong> — sertifikat otomatis diterbitkan menggunakan data profil akun Anda.</div></div>' +
          '</div>' +
          '<div style="padding:16px;border-radius:16px;background:var(--surface-alt);border:1px solid var(--border-soft);margin-bottom:16px">' +
            '<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800;margin-bottom:8px"><span>Progres Silabus Anda Saat Ini</span><span class="mono" style="color:var(--primary)">' + S.summary.persentase + '% / ' + minCert + '%</span></div>' +
            '<div class="prog-track" style="height:10px"><div class="prog-fill" style="width:' + S.summary.persentase + '%"></div></div>' +
            '<div style="font-size:12.5px;color:var(--ink-muted);margin-top:10px">Selesai <strong>' + S.summary.materiSelesai + '</strong> dari <strong>' + S.summary.totalMateri + '</strong> materi (tersisa <strong>' + sisaMat + ' materi lagi</strong> untuk membuka unduhan E-Sertifikat A4 Landscape).</div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
            '<button class="btn btn-primary" data-act="nav" data-view="belajar">' + Ikon('book-open', 15) + ' Lanjutkan Belajar Silabus</button>' +
            '<button class="btn btn-ghost" data-act="nav" data-view="profil">' + Ikon('edit', 15) + ' Periksa Nama &amp; NIM di Edit Profil</button>' +
          '</div>' +
        '</div>';
      } else {
        var certObj = S.myCert || {
          dok_id: 'DOC-PENDING',
          kode_verifikasi: 'EDUKTI-AUTO-A4001',
          nomor_surat: formatCustomCertNoPreview(cfg, 1),
          pemohon_nama: S.me ? S.me.nama_lengkap : 'Mahasiswa',
          pejabat_nama: cfg.cert_pejabat_nama || 'Ketua Prodi IPII FTK UIN Antasari',
          terbit_at: new Date().toISOString(),
          data_json: JSON.stringify({
            NAMA_MAHASISWA: S.me ? S.me.nama_lengkap : 'Mahasiswa',
            NIM: (S.me && S.me.nim) || '-',
            PRODI: (S.me && S.me.prodi) || cfg.prodi || 'Ilmu Perpustakaan & Informasi Islam (FTK)',
            AVATAR_URL: (S.me && S.me.avatar_url) || '',
            TOTAL_JP: String(totalJpKurikulum(cfg)),
            PERSENTASE_PROGRES: S.summary.persentase + '%'
          })
        };
        var cpMode = S.certPreviewPage || 'both';
        content = '<div class="card">' +
          '<div class="card-title">' +
            '<div><span>E-Sertifikat A4 Landscape Otomatis (2 Halaman + JP)</span> ' +
              (isAdmin && !eligible ? '<span class="badge badge-warning">Pratinjau Admin (Syarat: ' + minCert + '%)</span>' : '<span class="badge badge-success">TERBIT OTOMATIS &bull; SIAP UNDUH</span>') +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<button class="btn btn-primary btn-sm" data-act="dl-cert-a4-pdf">' + Ikon('printer', 15) + ' Unduh / Cetak PDF 2-Halaman (A4)</button>' +
              '<button class="btn btn-soft btn-sm" data-act="dl-cert-a4-png">' + Ikon('download', 15) + ' Unduh PNG Muka (A4)</button>' +
              (S.myCert ? '<button class="btn btn-ghost btn-sm" data-act="verify-code-now" data-kode="' + esc(S.myCert.kode_verifikasi) + '">' + Ikon('qr', 14) + ' Cek QR</button>' : '') +
              (isAdmin ? '<button class="btn btn-ghost btn-sm" data-act="jump-admin-tab" data-tab="doc">' + Ikon('settings', 14) + ' Ubah Kop, Nomor &amp; Template A4</button>' : '') +
            '</div>' +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">' +
            '<p style="font-size:12.5px;color:var(--ink-muted);margin:0">Format <strong>A4 Landscape (297 &times; 210 mm)</strong> — Kop 4 baris resmi, Foto 3&times;4 mahasiswa, <strong>' + totalJpKurikulum(cfg) + ' JP</strong>, QR ISO-18004 siap scan, serta Halaman 2 Tabel Materi &amp; JP.</p>' +
            '<div class="subnav-pills" style="margin:0">' +
              '<button class="subnav-btn' + (cpMode === 'both' ? ' active' : '') + '" data-act="cert-page-tab" data-page="both">2 Halaman</button>' +
              '<button class="subnav-btn' + (cpMode === 'hal1' ? ' active' : '') + '" data-act="cert-page-tab" data-page="hal1">Hal 1 (Sertifikat)</button>' +
              '<button class="subnav-btn' + (cpMode === 'hal2' ? ' active' : '') + '" data-act="cert-page-tab" data-page="hal2">Hal 2 (Tabel Materi &amp; JP)</button>' +
            '</div>' +
          '</div>' +
          '<div class="cert-a4-stage" style="flex-direction:column;align-items:center;gap:18px">' +
            (cpMode !== 'hal2' ? buildCertA4SheetHtml(cfg, certObj, false) : '') +
            (cpMode !== 'hal1' ? buildCertTranscriptHtml(cfg, certObj) : '') +
          '</div>' +
        '</div>';
      }
    } else if (tab === 'doc-engine') {
      content = '<div class="grid-2">' +
        '<div class="card">' +
          '<h3 class="card-title"><span>Ajukan Surat Pernyataan &amp; Formulir KTI</span></h3>' +
          '<div class="field"><label>Pilih Jenis Dokumen Pendukung</label><select class="select" data-change="select-doc-tpl">' +
            docTpls.map(function (t) { return '<option value="' + esc(t.template_id) + '"' + (activeTpl && t.template_id === activeTpl.template_id ? ' selected' : '') + '>' + esc(t.nama) + '</option>'; }).join('') +
          '</select></div>' +
          (activeTpl ? '<form data-submit="ajukan-dokumen">' +
            '<input type="hidden" name="template_id" value="' + esc(activeTpl.template_id) + '">' +
            '<div style="margin-bottom:12px"><span class="badge ' + (activeTpl.butuh_ttd ? 'badge-warning' : 'badge-success') + '">' +
              (activeTpl.butuh_ttd ? 'Memerlukan Persetujuan & PIN Pejabat' : 'Terbit Otomatis + QR HMAC') +
            '</span></div>' +
            (activeTpl.skema || []).map(function (fld) {
              var defVal = '';
              if (fld.kunci === 'NAMA_MAHASISWA') defVal = S.me ? S.me.nama_lengkap : '';
              else if (fld.kunci === 'NIM') defVal = (S.me && S.me.nim) || '';
              else if (fld.kunci === 'ANGKATAN') defVal = (S.me && S.me.angkatan) || '';
              else if (fld.kunci === 'JUDUL_SKRIPSI' && S.outlines[0]) defVal = S.outlines[0].judul_rencana;
              else if (fld.kunci === 'JUDUL_KTI' && S.outlines[0]) defVal = S.outlines[0].judul_rencana;
              return '<div class="field"><label>' + esc(fld.label) + '</label>' +
                (fld.tipe === 'textarea'
                  ? '<textarea class="textarea" style="min-height:68px" name="f_' + esc(fld.kunci) + '"' + (fld.wajib ? ' required' : '') + '>' + esc(defVal) + '</textarea>'
                  : '<input class="input" type="' + esc(fld.tipe || 'text') + '" name="f_' + esc(fld.kunci) + '" value="' + esc(defVal) + '"' + (fld.wajib ? ' required' : '') + '>') +
              '</div>';
            }).join('') +
            '<button class="btn btn-primary" type="submit">' + Ikon('award', 15) + ' ' + (activeTpl.butuh_ttd ? 'Ajukan ke Pejabat Penanda Tangan' : 'Terbitkan Dokumen Resmi') + '</button>' +
          '</form>' : '') +
        '</div>' +

        '<div class="card">' +
          '<h3 class="card-title"><span>Arsip Dokumen &amp; Sertifikat Saya (' + S.docList.length + ')</span></h3>' +
          (S.docList.length ? S.docList.map(function (d) {
            var bCls = d.status === 'TERBIT' ? 'badge-success' : (d.status === 'DITOLAK' ? 'badge-danger' : 'badge-warning');
            return '<div style="padding:14px;border:1px solid var(--border-soft);border-radius:16px;margin-bottom:10px;background:var(--surface-alt)">' +
              '<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px"><strong>' + esc(d.template_nama) + '</strong><span class="badge ' + bCls + '">' + esc(d.status) + '</span></div>' +
              '<div class="mono" style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px">No: ' + esc(d.nomor_surat || '(Menunggu TTD)') + ' &bull; Kode: ' + esc(d.kode_verifikasi) + '</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                (d.status === 'TERBIT' ? '<button class="btn btn-primary btn-xs" data-act="print-official-doc" data-id="' + esc(d.dok_id) + '">' + Ikon('printer', 13) + ' Cetak / PDF</button>' : '') +
                (d.pdf_url ? '<a class="btn btn-soft btn-xs" href="' + esc(d.pdf_url) + '" target="_blank" rel="noopener">' + Ikon('external-link', 13) + ' PDF Drive</a>' : '') +
                '<button class="btn btn-ghost btn-xs" data-act="verify-code-now" data-kode="' + esc(d.kode_verifikasi) + '">' + Ikon('qr', 13) + ' Cek QR</button>' +
              '</div>' +
            '</div>';
          }).join('') : '<p style="font-size:13px;color:var(--ink-muted)">Belum ada surat pernyataan atau rekap konsultasi yang diterbitkan.</p>') +
        '</div>' +
      '</div>';
    } else if (tab === 'bukti-qr') {
      var lebar = Number(S.settings.printer_lebar) === 80 ? 80 : 58;
      content = '<div class="grid-2">' +
        '<div class="card">' +
          '<h3 class="card-title"><span>Cetak Bukti Progres KTI &amp; Tiket Konsultasi QR</span></h3>' +
          '<div class="field"><label>Jenis Bukti / Tiket Cetak</label><select class="select" data-change="select-struk-jenis">' +
            stList.map(function (s) { return '<option value="' + esc(s.jenis) + '"' + (s.jenis === S.selectedStrukJenis ? ' selected' : '') + '>' + esc(s.nama) + '</option>'; }).join('') +
          '</select></div>' +
          (S.selectedStrukJenis === 'tiket_konsultasi' ? (
            '<div class="grid-2">' +
              '<div class="field"><label>Konsultasi Ke-</label><input class="input" data-struk-ext="sesi_ke" value="' + esc(S.strukExtra.sesi_ke) + '"></div>' +
              '<div class="field"><label>Dosen Pembimbing</label><input class="input" data-struk-ext="pembimbing" value="' + esc(S.strukExtra.pembimbing) + '"></div>' +
            '</div>' +
            '<div class="field"><label>Topik Bimbingan</label><input class="input" data-struk-ext="topik" value="' + esc(S.strukExtra.topik) + '"></div>'
          ) : '') +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
            '<button class="btn btn-primary btn-sm" data-act="struk-print-browser">' + Ikon('printer', 15) + ' Cetak Browser / PDF</button>' +
            '<button class="btn btn-soft btn-sm" data-act="struk-print-bt">' + Ikon('bluetooth', 15) + ' Thermal Bluetooth</button>' +
            '<button class="btn btn-ghost btn-sm" data-act="struk-print-rawbt">' + Ikon('smartphone', 15) + ' RawBT Android</button>' +
            '<button class="btn btn-ghost btn-sm" data-act="struk-copy-wa">' + Ikon('copy', 15) + ' Salin Teks WA</button>' +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<h3 class="card-title"><span>Pratinjau Cetak 1:1 (' + lebar + 'mm)</span><span class="badge badge-violet">QR + Code128</span></h3>' +
          '<div class="struk-stage">' + (curSt ? Struk.renderHtml(curSt.isi, strukData, lebar) : '') + '</div>' +
        '</div>' +
      '</div>';
    } else {
      content = '<div class="card" style="max-width:660px">' +
        '<h3 class="card-title"><span>Verifikasi Keaslian Dokumen &amp; QR HMAC-SHA256</span></h3>' +
        '<form data-submit="cek-verifikasi" style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<input class="input mono" style="flex:1;min-width:200px" name="kode" value="' + esc(S.verifKode) + '" placeholder="Masukkan kode verifikasi (misal: EDK2026IPII8841A9C2F)" required>' +
          '<button class="btn btn-primary" type="submit">' + Ikon('shield-check', 15) + ' Verifikasi Sekarang</button>' +
        '</form>' +
        (S.verifResult ? renderVerifCard(S.verifResult) : '') +
      '</div>';
    }

    return '<div class="page-wrap">' +
      '<div class="page-head">' +
        '<div><h1>E-Sertifikat A4, Surat Resmi &amp; Verifikasi QR</h1><p>E-Sertifikat A4 Landscape otomatis tersedia setelah silabus selesai tanpa perlu mengisi formulir, dilengkapi Surat Pernyataan Etika AI &amp; verifikasi QR HMAC.</p></div>' +
      '</div>' +
      '<div class="subnav-pills">' +
        '<button class="subnav-btn' + (tab === 'sertifikat-a4' ? ' active' : '') + '" data-act="dok-tab" data-tab="sertifikat-a4">' + Ikon('award', 15) + ' E-Sertifikat A4 Otomatis</button>' +
        '<button class="subnav-btn' + (tab === 'doc-engine' ? ' active' : '') + '" data-act="dok-tab" data-tab="doc-engine">' + Ikon('file-text', 15) + ' Surat &amp; Formulir KTI</button>' +
        '<button class="subnav-btn' + (tab === 'bukti-qr' ? ' active' : '') + '" data-act="dok-tab" data-tab="bukti-qr">' + Ikon('printer', 15) + ' Bukti &amp; Tiket QR</button>' +
        '<button class="subnav-btn' + (tab === 'verifikasi' ? ' active' : '') + '" data-act="dok-tab" data-tab="verifikasi">' + Ikon('qr', 15) + ' Cek Verifikasi QR</button>' +
      '</div>' +
      content +
    '</div>';
  }

  function renderVerifCard(v) {
    if (!v.ditemukan) {
      return '<div style="margin-top:16px;padding:16px;border-radius:16px;background:var(--danger-bg);color:var(--danger);font-size:13px;font-weight:700">' + esc(v.pesan || 'Kode verifikasi tidak valid atau tidak terdaftar.') + '</div>';
    }
    return '<div style="margin-top:16px;padding:18px;border-radius:18px;background:var(--success-bg);border:1px solid rgba(16,185,129,.3)">' +
      '<div style="display:flex;align-items:center;gap:8px;color:var(--success);font-weight:800;font-size:15px;margin-bottom:10px">' + Ikon('shield-check', 20) + ' DOKUMEN TERVERIFIKASI ASLI (HMAC VALID)</div>' +
      '<div style="display:grid;grid-template-columns:130px 1fr;gap:6px 10px;font-size:12.5px;color:var(--ink-primary)">' +
        '<span style="color:var(--ink-muted)">Dokumen</span><strong>' + esc(v.template_nama) + '</strong>' +
        '<span style="color:var(--ink-muted)">Nomor Resmi</span><span class="mono">' + esc(v.nomor_surat) + '</span>' +
        '<span style="color:var(--ink-muted)">Penerima</span><strong>' + esc(v.pemohon_nama) + '</strong>' +
        '<span style="color:var(--ink-muted)">Penanda Tangan</span><span>' + esc(v.pejabat_nama) + '</span>' +
        '<span style="color:var(--ink-muted)">Sidik SHA-256</span><span class="mono">' + esc(v.pdf_sha256_singkat) + '</span>' +
      '</div>' +
    '</div>';
  }

  function renderMainShell() {
    var activeViewHtml = '';
    if (S.view === 'dashboard') activeViewHtml = renderDashboardView();
    else if (S.view === 'profil') activeViewHtml = renderProfileEditView();
    else if (S.view === 'belajar') activeViewHtml = renderLearningView();
    else if (S.view === 'soal') activeViewHtml = renderQuizView();
    else if (S.view === 'lab') activeViewHtml = renderLabView();
    else if (S.view === 'template') activeViewHtml = renderTemplateView();
    else if (S.view === 'dokumen') activeViewHtml = renderDokumenView();
    else if (S.view === 'admin' && S.me && S.me.role === 'admin') activeViewHtml = root.EduKTIAdminViews.render(S);
    else activeViewHtml = renderDashboardView();

    var navActive = function (id) { return S.view === id || (id === 'dashboard' && S.view === 'profil'); };

    var appName = (S.settings && S.settings.nama_app) || 'EduKTI IPII Antasari';
    var logoHtml = (S.settings && S.settings.logo_url)
      ? '<img src="' + esc(S.settings.logo_url) + '" alt="Logo">'
      : Ikon('graduation-cap', 22);
    var mobLogoHtml = (S.settings && S.settings.logo_url)
      ? '<img src="' + esc(S.settings.logo_url) + '" alt="Logo">'
      : Ikon('graduation-cap', 18);

    return '<div class="app-outer"><div class="app-shell">' +
      // Mobile Sticky Header
      '<header class="mobile-header">' +
        '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
          '<div class="rail-logo" style="width:36px;height:36px;border-radius:12px">' + mobLogoHtml + '</div>' +
          '<div style="min-width:0"><div style="font-size:13.5px;font-weight:800;color:var(--ink-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(appName) + '</div><div style="font-size:10.5px;color:var(--ink-muted)">' + esc(S.me ? S.me.nama_lengkap : '') + '</div></div>' +
        '</div>' +
        '<div style="display:flex;gap:6px;align-items:center;flex-shrink:0">' +
          (S.deferredPwa ? '<button class="btn btn-soft btn-xs" data-act="install-pwa">Instal</button>' : '') +
          '<button class="btn-icon" data-act="toggle-theme" aria-label="Tema">' + Ikon(S.theme === 'dark' ? 'sun' : 'moon', 15) + '</button>' +
          '<button class="btn-icon" data-act="logout" aria-label="Keluar">' + Ikon('log-out', 15) + '</button>' +
        '</div>' +
      '</header>' +

      // Desktop Left Icon Rail
      '<nav class="icon-rail" aria-label="Navigasi Utama">' +
        '<button class="rail-logo" data-act="nav" data-view="dashboard" title="' + esc(appName) + '">' + logoHtml + '</button>' +
        '<div class="rail-nav">' +
          S.menu.map(function (m) {
            return '<button class="rail-btn' + (navActive(m.id) ? ' active' : '') + '" data-act="nav" data-view="' + m.id + '" data-tip="' + esc(m.label) + '" aria-label="' + esc(m.label) + '">' + Ikon(m.ikon, 20) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="rail-bottom">' +
          (S.deferredPwa ? '<button class="rail-btn" data-act="install-pwa" data-tip="Instal PWA">' + Ikon('download', 18) + '</button>' : '') +
          '<button class="rail-btn" data-act="toggle-theme" data-tip="' + (S.theme === 'dark' ? 'Mode Terang' : 'Mode Gelap') + '">' + Ikon(S.theme === 'dark' ? 'sun' : 'moon', 18) + '</button>' +
          '<button class="avatar-dot" data-act="nav" data-view="dashboard" title="Profil &amp; Dashboard: ' + esc(S.me ? S.me.nama_lengkap : '') + '">' + (S.me && S.me.avatar_url ? '<img src="' + esc(S.me.avatar_url) + '" alt="Avatar">' : inisial(S.me && S.me.nama_lengkap)) + '</button>' +
          '<button class="rail-btn" style="color:var(--danger)" data-act="logout" data-tip="Keluar Akun">' + Ikon('log-out', 18) + '</button>' +
        '</div>' +
      '</nav>' +

      // Main Content + Backoffice Copyright Footer
      '<div class="main-col">' +
        '<main class="main-area">' + activeViewHtml + '</main>' +
        renderCopyrightFooter(false) +
      '</div>' +

      // Mobile Floating Bottom Pill Nav
      '<nav class="mobile-bottom-nav" aria-label="Navigasi Bawah">' +
        S.menu.map(function (m) {
          var lblMap = { dashboard: 'Beranda', belajar: 'Silabus', soal: 'Evaluasi', lab: 'Lab KTI', template: 'Template', dokumen: 'Sertifikat', admin: 'Admin' };
          var shortLbl = lblMap[m.id] || m.label;
          return '<button class="mob-nav-btn' + (navActive(m.id) ? ' active' : '') + '" data-act="nav" data-view="' + m.id + '">' + Ikon(m.ikon, 17) + '<span>' + shortLbl + '</span></button>';
        }).join('') +
      '</nav>' +
    '</div></div>';
  }

  function render() {
    var rootEl = document.getElementById('app-root');
    if (!rootEl) return;
    var scrollY = window.scrollY;
    rootEl.innerHTML = (S.me ? renderMainShell() : renderAuthView()) +
      (S.modalHtml ? '<div class="modal-backdrop" data-act="close-modal-bg"><div class="modal-box">' + S.modalHtml + '</div></div>' : '');

    if (!S.me && S.authMode === 'google') initGoogleButton();
    if (S.me && S.view === 'belajar') {
      var cb = document.getElementById('chat-scroll-box');
      if (cb) cb.scrollTop = cb.scrollHeight;
    }
    if (scrollY > 0 && S.me) window.scrollTo(0, scrollY);
  }

  // ==================== GOOGLE OAUTH 2.0 (GIS) ====================

  function initGoogleButton() {
    var slot = document.getElementById('gsi-btn-slot');
    var cfg = S.publicConfig || {};
    if (!slot || !cfg.googleClientId || !root.google || !root.google.accounts || !root.google.accounts.id) return;
    try {
      root.google.accounts.id.initialize({
        client_id: cfg.googleClientId,
        callback: function (resp) {
          if (!resp || !resp.credential) return;
          toast('Memverifikasi akun Google…');
          Api.write('auth.google', { id_token: resp.credential }, ['auth.boot'])
            .then(function (res) {
              Api.setSession(res.data.token, res.data.user);
              if (res._sesudah && res._sesudah['auth.boot']) {
                terapkanBoot(res._sesudah['auth.boot']);
              } else {
                muatBoot();
              }
              toast('Berhasil masuk sebagai ' + res.data.user.nama_lengkap, 'ok');
            })
            .catch(function (err) { toast(err.message, 'err'); });
        }
      });
      root.google.accounts.id.renderButton(slot, { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', width: 290 });
    } catch (e) {}
  }

  // ==================== DATA LOADING, PREFETCH & SYNC ====================

  function terapkanBoot(b) {
    S.booted = true;
    S.me = b.me;
    S.menu = b.menu || [];
    S.settings = b.settings || {};
    S.appPublicUrl = b.appPublicUrl || '';
    S.modules = (b.kurikulum && b.kurikulum.modules) || [];
    S.lessons = (b.kurikulum && b.kurikulum.lessons) || [];
    S.completedIds = (b.kurikulum && b.kurikulum.completedIds) || [];
    S.summary = (b.kurikulum && b.kurikulum.summary) || S.summary;
    S.resources = b.resources || [];
    S.outlines = b.outlines || [];
    S.quizQuestions = b.quizQuestions || [];
    S.quizHistory = b.quizHistory || [];
    S.myCert = b.myCert || null;
    S.strukTemplates = b.strukTemplates || [];
    S.docTemplates = b.docTemplates || [];
    applyBranding();
    ensureActiveSelection();
    render();
    muatChatModulAktif();
    jadwalPrefetchIdle();
  }

  function muatBoot(force) {
    return Api.get('auth.boot', {}, {
      force: !!force,
      onFresh: function (fresh) { terapkanBoot(fresh); }
    }).then(function (b) {
      terapkanBoot(b);
    }).catch(function (err) {
      Api.clearSession();
      S.me = null;
      render();
      toast(err.message, 'err');
    });
  }

  function muatChatModulAktif() {
    if (!S.activeModId) return;
    var modId = S.activeModId;
    Api.get('chat.list', { module_id: modId }, {
      onFresh: function (d) {
        S.chatsByMod[modId] = d.items || [];
        if (S.view === 'belajar' && S.activeModId === modId) render();
      }
    }).then(function (d) {
      S.chatsByMod[modId] = d.items || [];
      if (S.view === 'belajar' && S.activeModId === modId) render();
    }).catch(function () {});
  }

  function muatDokumenSaya() {
    Api.get('doc.list', {}).then(function (d) {
      S.docList = d.items || [];
      if (S.view === 'dokumen' || S.view === 'admin') render();
    }).catch(function () {});
  }

  function cekDanTerbitSertifikatOtomatis() {
    if (!S.me) return;
    var isAdmin = S.me.role === 'admin';
    var minCert = Math.max(1, Math.min(100, Number((S.settings || {}).min_progres_sertifikat) || 100));
    if (S.summary.persentase < minCert && !isAdmin) return;
    Api.write('cert.autoIssue', { preview: isAdmin && S.summary.persentase < minCert })
      .then(function (res) {
        if (res.data) {
          S.certStatus = res.data;
          if (res.data.cert) S.myCert = res.data.cert;
          if (S.view === 'dokumen') render();
        }
      }).catch(function () {});
  }

  function jumpToLessonById(lessonId) {
    var target = S.lessons.find(function (l) { return l.lesson_id === lessonId; });
    if (!target) {
      S.view = 'belajar';
      render();
      return;
    }
    S.activeModId = target.module_id;
    S.activeLesId = target.lesson_id;
    S.activeSlideIdx = 0;
    S.filterCat = 'Semua';
    S.searchMod = '';
    var modIdx = S.modules.findIndex(function (m) { return m.module_id === target.module_id; });
    S.modSlidePage = modIdx >= 0 ? Math.floor(modIdx / MOD_PER_SLIDE) : 0;
    var mLes = lessonsForModule(target.module_id);
    var lIdx = mLes.findIndex(function (l) { return l.lesson_id === target.lesson_id; });
    S.lesSlidePage = lIdx >= 0 ? Math.floor(lIdx / LES_PER_SLIDE) : 0;
    S.view = 'belajar';
    render();
    muatChatModulAktif();
  }

  function muatDataAdmin(tab, force) {
    if (!S.me || S.me.role !== 'admin') return;
    if (tab === 'analytics') {
      Api.get('admin.analytics', {}, { force: !!force }).then(function (d) {
        S.adminAnalytics = d;
        if (S.view === 'admin' && S.adminTab === 'analytics') render();
      }).catch(function (e) { toast(e.message, 'err'); });
    } else if (tab === 'users') {
      Api.get('admin.users.list', {}, { force: !!force }).then(function (d) {
        S.adminUsers = d.items || [];
        if (S.view === 'admin' && S.adminTab === 'users') render();
      }).catch(function (e) { toast(e.message, 'err'); });
    } else if (tab === 'doc') {
      Promise.all([
        Api.get('doc.list', {}, { force: !!force }),
        Api.get('doc.pejabat.list', {}, { force: !!force })
      ]).then(function (arr) {
        S.docList = arr[0].items || [];
        S.docPejabats = arr[1].items || [];
        if (S.view === 'admin' && S.adminTab === 'doc') render();
      }).catch(function (e) { toast(e.message, 'err'); });
    } else if (tab === 'system') {
      Api.get('admin.statusRahasia', {}, { force: !!force }).then(function (d) {
        S.adminSecrets = d;
        if (S.view === 'admin' && S.adminTab === 'system') render();
      }).catch(function (e) { toast(e.message, 'err'); });
    }
  }

  function jadwalPrefetchIdle() {
    var run = function () {
      Api.prefetch('doc.list', {});
      if (S.me && S.me.role === 'admin') {
        Api.prefetch('admin.analytics', {});
        Api.prefetch('admin.users.list', {});
      }
    };
    if (root.requestIdleCallback) root.requestIdleCallback(run, { timeout: 2500 });
    else setTimeout(run, 1200);
  }

  // ==================== OUTLINE FORMATTER & EXPORT HELPERS ====================

  function outlineToText(o) {
    return [
      'KERANGKA (OUTLINE) KARYA TULIS ILMIAH — PRODI IPII FTK UIN ANTASARI',
      '====================================================================',
      'Jenis KTI         : ' + (o.jenis_kti || 'Skripsi'),
      'Rencana Judul     : ' + (o.judul_rencana || '-'),
      'Kata Kunci        : ' + (o.kata_kunci || '-'),
      '',
      '1. LATAR BELAKANG, RESEARCH GAP & NOVELTY',
      o.latar_belakang_gap || '-',
      '',
      '2. RUMUSAN MASALAH / FOKUS PENELITIAN',
      o.rumusan_masalah || '-',
      '',
      '3. METODE PENELITIAN & UJI KEABSAHAN DATA',
      o.metode_penelitian || '-',
      '',
      '4. REFERENSI AWAL',
      o.daftar_pustaka || '-'
    ].join('\n');
  }

  function outlineToHtml(o) {
    return '<h1>' + esc(o.judul_rencana || 'Kerangka Karya Tulis Ilmiah') + '</h1>' +
      '<div class="meta"><strong>Jenis KTI:</strong> ' + esc(o.jenis_kti) +
      ' &bull; <strong>Penyusun:</strong> ' + esc(S.me ? S.me.nama_lengkap : '-') +
      ' &bull; <strong>Prodi:</strong> Ilmu Perpustakaan &amp; Informasi Islam FTK UIN Antasari<br>' +
      '<strong>Kata Kunci:</strong> ' + esc(o.kata_kunci || '-') + '</div>' +
      '<h2>A. Latar Belakang, Research Gap &amp; Kebaruan (Novelty)</h2><p>' + esc(o.latar_belakang_gap).replace(/\n/g, '<br>') + '</p>' +
      '<h2>B. Rumusan Masalah / Fokus Penelitian</h2><p>' + esc(o.rumusan_masalah).replace(/\n/g, '<br>') + '</p>' +
      '<h2>C. Metode Penelitian &amp; Keabsahan Data</h2><p>' + esc(o.metode_penelitian).replace(/\n/g, '<br>') + '</p>' +
      '<h2>D. Referensi Awal</h2><p>' + esc(o.daftar_pustaka || '-').replace(/\n/g, '<br>') + '</p>';
  }

  function buildOfficialDocPrintHtml(d) {
    var rows = '';
    var payload = d.data || {};
    for (var k in payload) {
      rows += '<tr><td style="padding:7px 10px;border:1px solid #DDD;font-weight:700;width:36%;background:#F9FAFB">' + esc(k.replace(/_/g, ' ')) + '</td><td style="padding:7px 10px;border:1px solid #DDD">' + esc(payload[k]) + '</td></tr>';
    }
    return '<div style="border-bottom:3px double #6C43CE;padding-bottom:10px;margin-bottom:18px;text-align:center">' +
      '<h1 style="margin:0;font-size:15pt">PROGRAM STUDI ILMU PERPUSTAKAAN DAN INFORMASI ISLAM</h1>' +
      '<p style="margin:4px 0 0;text-align:center;font-size:10.5pt">Fakultas Tarbiyah dan Keguruan &mdash; UIN Antasari Banjarmasin</p></div>' +
      '<h2 style="text-align:center;border:none;color:#6C43CE;font-size:14pt">' + esc(d.template_nama) + '</h2>' +
      '<p style="text-align:center;font-size:10.5pt;margin-bottom:16px">Nomor: <strong>' + esc(d.nomor_surat) + '</strong></p>' +
      '<table style="width:100%;border-collapse:collapse;margin:14px 0">' + rows + '</table>' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:28px">' +
        '<div>' + Struk.qrSvg('#verifikasi/' + d.kode_verifikasi, 96) + '<div style="font-size:8.5pt;font-family:monospace;margin-top:4px">' + esc(d.kode_verifikasi) + '</div></div>' +
        '<div style="min-width:230px;font-size:11pt">Banjarmasin, ' + esc((d.terbit_at || new Date().toISOString()).substring(0, 10)) + '<br>Penanda Tangan Elektronik,<br><br><br><strong>' + esc(d.pejabat_nama) + '</strong></div>' +
      '</div>';
  }

  // ==================== EVENT DELEGATION (ZERO INLINE ONCLICK) ====================

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-act]');
    if (!btn) return;
    var act = btn.getAttribute('data-act');

    if (act === 'close-modal-bg') {
      if (ev.target === btn) { S.modalHtml = ''; render(); }
      return;
    }
    if (act === 'close-modal') { S.modalHtml = ''; render(); return; }
    if (act === 'toggle-theme') { S.theme = S.theme === 'dark' ? 'light' : 'dark'; applyTheme(); render(); return; }
    if (act === 'switch-auth') { S.authMode = btn.getAttribute('data-mode'); render(); return; }

    if (act === 'install-pwa' && S.deferredPwa) {
      S.deferredPwa.prompt();
      S.deferredPwa = null;
      render();
      return;
    }

    if (act === 'demo-login') {
      var role = btn.getAttribute('data-role') || 'peserta';
      Api.write('auth.demo', { role: role }, ['auth.boot']).then(function (res) {
        Api.setSession(res.data.token, res.data.user);
        terapkanBoot(res._sesudah['auth.boot']);
        toast('Masuk Mode Demo sebagai ' + res.data.user.nama_lengkap, 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (act === 'logout') {
      if (S.autoPlayTimer) { clearInterval(S.autoPlayTimer); S.autoPlayTimer = null; }
      stopEvalTimer();
      S.evalPhase = 'lobby';
      Api.write('auth.logout', {}).catch(function () {});
      Api.clearSession();
      S.me = null;
      S.myCert = null;
      S.view = 'dashboard';
      render();
      toast('Anda telah keluar dari EduKTI.');
      return;
    }

    if (act === 'nav') {
      var v = btn.getAttribute('data-view');
      if (v !== 'soal' && S.evalTimer) stopEvalTimer();
      S.view = v;
      S.routeSeq++;
      render();
      if (v === 'soal' && S.evalPhase === 'running' && S.evalLeftSec > 0) startEvalTimer();
      if (v === 'dokumen') { muatDokumenSaya(); cekDanTerbitSertifikatOtomatis(); }
      if (v === 'admin') muatDataAdmin(S.adminTab);
      return;
    }

    if (act === 'jump-lesson') {
      jumpToLessonById(btn.getAttribute('data-id'));
      return;
    }

    if (act === 'jump-admin-tab') {
      S.view = 'admin';
      S.adminTab = btn.getAttribute('data-tab') || 'analytics';
      render();
      muatDataAdmin(S.adminTab);
      return;
    }

    if (act === 'go-preview-cert-a4') {
      S.view = 'dokumen';
      S.dokTab = 'sertifikat-a4';
      render();
      cekDanTerbitSertifikatOtomatis();
      return;
    }

    if (act === 'remove-user-avatar') {
      Api.write('user.profile.save', { hapus_avatar: true }).then(function (res) {
        if (res.data && res.data.me) S.me = res.data.me;
        render();
        toast('Foto profil dihapus.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    // --- Evaluasi Pembelajaran (Quiz & Try Out Berwaktu) Actions ---
    if (act === 'eval-cat') {
      S.quizCat = btn.getAttribute('data-cat') || 'Semua';
      render();
      return;
    }
    if (act === 'eval-start') {
      var poolNew = buildEvalPool();
      if (!poolNew.length) { toast('Tidak ada soal pada kombinasi topik & kesulitan ini.', 'err'); return; }
      var timNew = calcPoolTiming(poolNew);
      S.evalPool = poolNew;
      S.evalTotalSec = timNew.totalSec;
      S.evalLeftSec = timNew.totalSec;
      S.evalElapsedSec = 0;
      S.quizAnswers = {};
      S.quizIdx = 0;
      S.quizSubmitted = false;
      S.quizLastResult = null;
      S.evalPhase = 'running';
      render();
      startEvalTimer();
      toast('Evaluasi dimulai! Waktu pengerjaan: ' + formatDurasiHuman(timNew.totalSec), 'ok');
      return;
    }
    if (act === 'eval-finish') {
      finishEvaluation(false);
      return;
    }
    if (act === 'eval-back-lobby') {
      stopEvalTimer();
      S.evalPhase = 'lobby';
      S.quizSubmitted = false;
      render();
      return;
    }
    if (act === 'eval-review-filter') {
      S.evalReviewFilter = btn.getAttribute('data-filter') || 'salah';
      render();
      return;
    }
    if (act === 'quiz-jump') { S.quizIdx = Number(btn.getAttribute('data-idx')) || 0; render(); return; }
    if (act === 'quiz-prev') { S.quizIdx = Math.max(0, S.quizIdx - 1); render(); return; }
    if (act === 'quiz-next') {
      var ql = S.evalPool.length ? S.evalPool : buildEvalPool();
      S.quizIdx = Math.min(Math.max(0, ql.length - 1), S.quizIdx + 1);
      render();
      return;
    }
    if (act === 'quiz-answer') {
      var qid = btn.getAttribute('data-id');
      var oidx = Number(btn.getAttribute('data-idx'));
      S.quizAnswers[qid] = oidx;
      render();
      return;
    }

    // --- Learning Workspace Actions ---
    if (act === 'filter-cat') { S.filterCat = btn.getAttribute('data-cat'); S.modSlidePage = 0; render(); return; }
    if (act === 'mod-page-prev') { S.modSlidePage = Math.max(0, S.modSlidePage - 1); render(); return; }
    if (act === 'mod-page-next') { S.modSlidePage++; render(); return; }
    if (act === 'mod-page-go') { S.modSlidePage = Number(btn.getAttribute('data-page')) || 0; render(); return; }
    if (act === 'les-page-prev') { S.lesSlidePage = Math.max(0, S.lesSlidePage - 1); render(); return; }
    if (act === 'les-page-next') { S.lesSlidePage++; render(); return; }
    if (act === 'les-page-go') { S.lesSlidePage = Number(btn.getAttribute('data-page')) || 0; render(); return; }

    if (act === 'select-mod') {
      S.activeModId = btn.getAttribute('data-id');
      var mLes = lessonsForModule(S.activeModId);
      S.activeLesId = mLes[0] ? mLes[0].lesson_id : '';
      S.activeSlideIdx = 0;
      S.lesSlidePage = 0;
      render();
      muatChatModulAktif();
      return;
    }

    if (act === 'select-lesson') {
      S.activeLesId = btn.getAttribute('data-id');
      S.activeSlideIdx = 0;
      render();
      return;
    }

    if (act === 'next-lesson') {
      var listL = lessonsForModule(S.activeModId);
      var ix = listL.findIndex(function (l) { return l.lesson_id === S.activeLesId; });
      if (ix >= 0 && ix < listL.length - 1) {
        S.activeLesId = listL[ix + 1].lesson_id;
        S.activeSlideIdx = 0;
        S.lesSlidePage = Math.floor((ix + 1) / LES_PER_SLIDE);
        render();
      }
      return;
    }

    if (act === 'slide-prev') { S.activeSlideIdx = Math.max(0, S.activeSlideIdx - 1); render(); return; }
    if (act === 'slide-next') {
      var cl = activeLesson();
      var maxS = (cl && cl.slides && cl.slides.length) ? cl.slides.length - 1 : 0;
      S.activeSlideIdx = Math.min(maxS, S.activeSlideIdx + 1);
      render();
      return;
    }
    if (act === 'slide-autoplay') {
      if (S.autoPlayTimer) {
        clearInterval(S.autoPlayTimer);
        S.autoPlayTimer = null;
      } else {
        S.autoPlayTimer = setInterval(function () {
          var l = activeLesson();
          var tot = (l && l.slides && l.slides.length) ? l.slides.length : 1;
          S.activeSlideIdx = (S.activeSlideIdx + 1) % tot;
          render();
        }, 4500);
      }
      render();
      return;
    }

    if (act === 'toggle-complete') {
      var lid = btn.getAttribute('data-id');
      var wasDone = isCompleted(lid);
      // Optimistic UI: langsung perbarui status & persentase sebelum server merespons!
      if (wasDone) S.completedIds = S.completedIds.filter(function (x) { return x !== lid; });
      else S.completedIds.push(lid);
      var totM = S.lessons.length;
      S.summary.materiSelesai = S.completedIds.length;
      S.summary.persentase = totM ? Math.round((S.completedIds.length / totM) * 100) : 0;
      render();
      toast(wasDone ? 'Status materi dikembalikan ke belum selesai.' : 'Materi ditandai selesai! Progres tersinkron.', 'ok');
      Api.write('progress.toggle', { lesson_id: lid, selesai: !wasDone }).then(function (res) {
        if (res.data && res.data.completedIds) {
          S.completedIds = res.data.completedIds;
          S.summary = res.data.summary;
          var minC = Math.max(1, Math.min(100, Number((S.settings || {}).min_progres_sertifikat) || 100));
          if (!wasDone && S.summary.persentase >= minC && !S.myCert) {
            toast('Selamat! Silabus tuntas — E-Sertifikat A4 otomatis tersedia di menu E-Sertifikat & QR!', 'ok');
            cekDanTerbitSertifikatOtomatis();
          }
          render();
        }
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (act === 'playlist-tab') { S.playlistTab = btn.getAttribute('data-tab'); render(); return; }
    if (act === 'pick-chat-tag') {
      var tg = btn.getAttribute('data-tag');
      S.chatTag = S.chatTag === tg ? '' : tg;
      render();
      return;
    }
    if (act === 'copy-lesson-summary') {
      var lesNow = activeLesson();
      if (lesNow) Exp.copyText(lesNow.judul_materi + '\n\n' + lesNow.ringkasan_teks).then(function () { toast('Ringkasan materi disalin ke clipboard!', 'ok'); });
      return;
    }
    if (act === 'dl-lesson-doc') {
      var lObj = S.lessons.find(function (l) { return l.lesson_id === btn.getAttribute('data-id'); });
      if (lObj) {
        var slHtml = (lObj.slides || []).map(function (s, idx) {
          return '<h2>Slide ' + (idx + 1) + ': ' + esc(s.judul) + '</h2><ul>' + (s.poin || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
        }).join('');
        Exp.downloadWordDoc(lObj.lampiran_nama || lObj.judul_materi, lObj.judul_materi, '<h1>' + esc(lObj.judul_materi) + '</h1><p>' + esc(lObj.ringkasan_teks) + '</p>' + slHtml);
        toast('File catatan materi (.doc) diunduh!', 'ok');
      }
      return;
    }

    // --- Writing Lab Actions ---
    if (act === 'lab-tab') { S.labTab = btn.getAttribute('data-tab'); render(); return; }
    if (act === 'reset-outline') {
      S.outlineForm = { outline_id: '', jenis_kti: 'Skripsi', judul_rencana: '', latar_belakang_gap: '', rumusan_masalah: '', metode_penelitian: '', kata_kunci: '', daftar_pustaka: '' };
      render();
      return;
    }
    if (act === 'copy-outline-now') {
      Exp.copyText(outlineToText(S.outlineForm)).then(function () { toast('Format kerangka KTI berhasil disalin!', 'ok'); });
      return;
    }
    if (act === 'dl-outline-doc') {
      Exp.downloadWordDoc('Outline_' + (S.outlineForm.jenis_kti || 'KTI'), S.outlineForm.judul_rencana || 'Outline KTI', outlineToHtml(S.outlineForm));
      toast('Draf Word (.doc) format A4 4-4-3-3 cm diunduh!', 'ok');
      return;
    }
    if (act === 'dl-outline-pdf') {
      Exp.printHtmlClean(S.outlineForm.judul_rencana || 'Outline KTI', outlineToHtml(S.outlineForm));
      return;
    }
    if (act === 'load-outline') {
      var o1 = S.outlines.find(function (x) { return x.outline_id === btn.getAttribute('data-id'); });
      if (o1) { S.outlineForm = Object.assign({}, o1); render(); toast('Draf dimuat ke editor.'); }
      return;
    }
    if (act === 'copy-outline-id') {
      var o2 = S.outlines.find(function (x) { return x.outline_id === btn.getAttribute('data-id'); });
      if (o2) Exp.copyText(outlineToText(o2)).then(function () { toast('Draf kerangka disalin!', 'ok'); });
      return;
    }
    if (act === 'dl-outline-id') {
      var o3 = S.outlines.find(function (x) { return x.outline_id === btn.getAttribute('data-id'); });
      if (o3) { Exp.downloadWordDoc('Outline_' + o3.jenis_kti, o3.judul_rencana, outlineToHtml(o3)); toast('Draf .doc diunduh!', 'ok'); }
      return;
    }
    if (act === 'del-outline') {
      var oid = btn.getAttribute('data-id');
      S.outlines = S.outlines.filter(function (x) { return x.outline_id !== oid; });
      render();
      Api.write('outline.delete', { outline_id: oid }).then(function () { toast('Draf kerangka dihapus.', 'ok'); }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (act === 'cit-filter') { S.citStyleFilter = btn.getAttribute('data-style') || 'all'; render(); return; }
    if (act === 'copy-cit') {
      var cits = generateCitations(S.citForm);
      var stKey = btn.getAttribute('data-style');
      var entry = cits[stKey];
      Exp.copyText(entry ? entry.bib : '').then(function () { toast('Format daftar pustaka berhasil disalin!', 'ok'); });
      return;
    }
    if (act === 'copy-cit-intext') {
      var citsIn = generateCitations(S.citForm);
      var stKeyIn = btn.getAttribute('data-style');
      var entryIn = citsIn[stKeyIn];
      Exp.copyText(entryIn ? entryIn.intext : '').then(function () { toast('Format kutipan dalam teks / catatan kaki disalin!', 'ok'); });
      return;
    }
    if (act === 'add-cit-lib') {
      var objC = generateCitations(S.citForm)[btn.getAttribute('data-style')];
      var txtC = objC ? objC.bib : '';
      if (txtC && S.citLibrary.indexOf(txtC) < 0) S.citLibrary.push(txtC);
      render();
      toast('Ditambahkan ke kumpulan daftar pustaka!', 'ok');
      return;
    }
    if (act === 'clear-cit-lib') { S.citLibrary = []; render(); toast('Kumpulan daftar pustaka dikosongkan.'); return; }
    if (act === 'copy-cit-all') {
      Exp.copyText(S.citLibrary.join('\n\n')).then(function () { toast('Seluruh daftar pustaka disalin!', 'ok'); });
      return;
    }
    if (act === 'dl-cit-doc') {
      var bodyC = '<h1>DAFTAR PUSTAKA</h1>' + S.citLibrary.map(function (c) { return '<p style="margin-left:1.27cm;text-indent:-1.27cm">' + esc(c) + '</p>'; }).join('');
      Exp.downloadWordDoc('Daftar_Pustaka_EduKTI', 'Daftar Pustaka', bodyC);
      toast('Daftar Pustaka (.doc) dengan hanging indent 1,27 cm diunduh!', 'ok');
      return;
    }
    if (act === 'dl-cit-txt') {
      Exp.downloadTxt('Daftar_Pustaka_EduKTI.txt', S.citLibrary.join('\n\n'));
      return;
    }

    // --- Bank Template Actions ---
    if (act === 'tpl-filter') { S.tplFilter = btn.getAttribute('data-cat'); render(); return; }
    if (act === 'select-res') { S.activeResId = btn.getAttribute('data-id'); render(); return; }
    if (act === 'toggle-upload-tpl') { S.showUploadTplForm = !S.showUploadTplForm; render(); return; }
    if (act === 'dl-res-uploaded') {
      var rUp = S.resources.find(function (r) { return r.resource_id === btn.getAttribute('data-id'); });
      if (rUp && rUp.drive_url) {
        Exp.downloadDataUrlOrLink(rUp.drive_url, rUp.file_name || 'Template_EduKTI');
        toast('Mengunduh berkas resmi: ' + (rUp.file_name || rUp.judul_template), 'ok');
      }
      return;
    }
    if (act === 'del-res') {
      var delResId = btn.getAttribute('data-id');
      Api.write('resource.delete', { resource_id: delResId }, ['resource.list']).then(function (res) {
        if (res._sesudah && res._sesudah['resource.list']) S.resources = res._sesudah['resource.list'].items;
        else S.resources = S.resources.filter(function (r) { return r.resource_id !== delResId; });
        S.activeResId = '';
        render();
        toast('Template dihapus.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (act === 'copy-res' || act === 'dl-res-doc' || act === 'dl-res-pdf') {
      var resObj = S.resources.find(function (r) { return r.resource_id === S.activeResId; });
      if (!resObj) return;
      if (act === 'copy-res') Exp.copyText(resObj.konten_teks).then(function () { toast('Template resmi berhasil disalin!', 'ok'); });
      if (act === 'dl-res-doc') {
        Exp.downloadWordDoc(resObj.judul_template.replace(/\s+/g, '_'), resObj.judul_template, '<h1>' + esc(resObj.judul_template) + '</h1><pre>' + esc(resObj.konten_teks) + '</pre>');
        toast('Template Word (.doc) diunduh!', 'ok');
      }
      if (act === 'dl-res-pdf') Exp.printHtmlClean(resObj.judul_template, '<h1>' + esc(resObj.judul_template) + '</h1><pre style="white-space:pre-wrap;font-family:inherit">' + esc(resObj.konten_teks) + '</pre>');
      return;
    }

    // --- Dokumen, E-Sertifikat A4 & Struk QR Actions ---
    if (act === 'dok-tab') {
      S.dokTab = btn.getAttribute('data-tab');
      render();
      if (S.dokTab === 'doc-engine') muatDokumenSaya();
      if (S.dokTab === 'sertifikat-a4') cekDanTerbitSertifikatOtomatis();
      return;
    }
    if (act === 'open-changelog') {
      S.modalHtml = buildChangelogModalHtml();
      render();
      return;
    }
    if (act === 'zoom-slide-img') {
      var zSrc = btn.getAttribute('data-src') || '';
      var zCap = btn.getAttribute('data-cap') || 'Gambar Studi Kasus';
      S.modalHtml = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0;font-size:15px">' + esc(zCap) + '</h3><button class="btn-icon" data-act="close-modal">' + Ikon('x', 16) + '</button></div>' +
        '<div style="text-align:center"><img src="' + esc(zSrc) + '" alt="' + esc(zCap) + '" style="max-width:100%;max-height:72vh;object-fit:contain;border-radius:12px"></div>';
      render();
      return;
    }
    if (act === 'yt-force-embed') {
      S.forceYtEmbed[btn.getAttribute('data-id')] = true;
      render();
      return;
    }
    if (act === 'yt-toggle-host') {
      if (!S.ytNoCookie) S.ytNoCookie = {};
      var yid = btn.getAttribute('data-id');
      S.ytNoCookie[yid] = !S.ytNoCookie[yid];
      S.forceYtEmbed[yid] = true;
      render();
      return;
    }
    if (act === 'cert-page-tab') {
      S.certPreviewPage = btn.getAttribute('data-page') || 'both';
      render();
      return;
    }
    if (act === 'dl-cert-a4-pdf' || act === 'dl-cert-a4-png') {
      var certNow = S.myCert || {
        dok_id: 'DOC-A4',
        kode_verifikasi: 'EDUKTI-AUTO-A4001',
        nomor_surat: formatCustomCertNoPreview(S.settings || {}, 1),
        pemohon_nama: S.me ? S.me.nama_lengkap : 'Mahasiswa',
        pejabat_nama: (S.settings || {}).cert_pejabat_nama || 'Ketua Prodi IPII',
        terbit_at: new Date().toISOString(),
        data_json: JSON.stringify({
          NAMA_MAHASISWA: S.me ? S.me.nama_lengkap : 'Mahasiswa',
          NIM: (S.me && S.me.nim) || '-',
          PRODI: (S.me && S.me.prodi) || (S.settings || {}).prodi || 'IPII FTK UIN Antasari',
          AVATAR_URL: (S.me && S.me.avatar_url) || '',
          TOTAL_JP: String(totalJpKurikulum(S.settings || {})),
          PERSENTASE_PROGRES: S.summary.persentase + '%'
        })
      };
      if (act === 'dl-cert-a4-png') {
        var qrSvgA4 = Struk.qrSvg(buildCertQrPayload(certNow), 160);
        Exp.downloadCertA4Png(S.settings || {}, certNow, qrSvgA4, {
          avatarUrl: (S.me && S.me.avatar_url) || '',
          totalJp: totalJpKurikulum(S.settings || {})
        }).then(function () {
          toast('E-Sertifikat A4 Landscape (PNG HD) berhasil diunduh!', 'ok');
        });
      } else {
        var primaryHex = (S.settings && S.settings.warna_primer) || '#6C43CE';
        var a4Css = '@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0;width:297mm;font-family:"Plus Jakarta Sans",Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
          ':root{--primary:' + primaryHex + '}' +
          '.cert-a4-sheet{width:297mm;height:210mm;box-sizing:border-box;position:relative;padding:11mm 15mm;background:#FFF;background-size:cover;background-position:center;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;page-break-after:always;break-after:page}' +
          '.cert-a4-sheet:last-child{page-break-after:auto;break-after:auto}' +
          '.cert-a4-border-outer{position:absolute;inset:7mm;border:3px double ' + primaryHex + '}' +
          '.cert-a4-border-inner{position:absolute;inset:10mm;border:1px solid #CA8A04}' +
          '.cert-a4-content{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:space-between;text-align:center;padding:4mm 7mm}' +
          '.cert-kop-wrap{display:flex;flex-direction:column;align-items:center;gap:1mm}' +
          '.cert-kop-logo{max-height:19mm;max-width:56mm;object-fit:contain;margin-bottom:1mm}' +
          '.cert-kop-1{font-size:9.5pt;font-weight:800;letter-spacing:.1em;color:#374151;text-transform:uppercase}' +
          '.cert-kop-2{font-size:11pt;font-weight:800;color:#111827;text-transform:uppercase}' +
          '.cert-kop-3{font-size:9.5pt;font-weight:700;color:#374151;text-transform:uppercase}' +
          '.cert-kop-4{font-size:9pt;font-weight:600;color:#4B5563;text-transform:uppercase}' +
          '.cert-title-main{font-family:Georgia,serif;font-size:22pt;font-weight:800;color:' + primaryHex + ';letter-spacing:.06em;text-transform:uppercase;margin:2mm 0 1mm}' +
          '.cert-nomor{font-family:monospace;font-size:9.5pt;color:#4B5563;font-weight:700}' +
          '.cert-recipient-name{font-family:Georgia,serif;font-size:26pt;font-weight:800;color:#111827;margin:2mm 0 1.5mm;border-bottom:2px solid #CA8A04;display:inline-block;padding:0 12mm 1.5mm}' +
          '.cert-recipient-meta{font-size:10.5pt;font-weight:700;color:#374151;margin-bottom:2mm}' +
          '.cert-jp-pill{display:inline-block;padding:1.5mm 4mm;border-radius:99px;background:#F3EFFE;border:1px solid #C4B5FD;color:' + primaryHex + ';font-size:9pt;font-weight:800;margin-bottom:2mm}' +
          '.cert-body-text{font-size:10pt;line-height:1.45;color:#374151;max-width:225mm;margin:0 auto}' +
          '.cert-footer-row{display:flex;align-items:flex-end;justify-content:space-between;text-align:left;margin-top:3mm;gap:6mm}' +
          '.cert-qr-box{display:flex;align-items:center;gap:3.5mm;padding:2.5mm;border:1px solid #E5E7EB;border-radius:3mm;background:rgba(255,255,255,.94)}' +
          '.cert-photo-box{width:24mm;height:32mm;border:2px solid ' + primaryHex + ';border-radius:2mm;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#F8FAFC;flex-shrink:0}' +
          '.cert-photo-box img{width:100%;height:100%;object-fit:cover}' +
          '.cert-photo-ph{font-size:7.5pt;font-weight:700;color:#6B7280;text-align:center}' +
          '.cert-sign-box{text-align:center;min-width:70mm}' +
          '.cert-ttd-img{max-height:16mm;max-width:44mm;object-fit:contain;display:block;margin:1.5mm auto}' +
          '.cert-transcript-table{width:100%;border-collapse:collapse;font-size:8.5pt;text-align:left;margin-top:3mm}' +
          '.cert-transcript-table th{background:#F3EFFE;color:#111827;padding:2mm 2.5mm;border-top:1.5pt solid ' + primaryHex + ';border-bottom:1.5pt solid ' + primaryHex + ';font-weight:800}' +
          '.cert-transcript-table td{padding:1.8mm 2.5mm;border-bottom:0.5pt solid #D1D5DB;color:#1F2937;vertical-align:top}' +
          '.cert-transcript-table tfoot td{background:#F9FAFB;font-weight:800;border-top:1.2pt solid #111827;border-bottom:1.2pt solid #111827}' +
          '.mono{font-family:monospace}';
        var twoPageHtml = buildCertA4SheetHtml(S.settings || {}, certNow, true) + buildCertTranscriptHtml(S.settings || {}, certNow);
        Exp.printHtmlClean('E-Sertifikat A4 — ' + (certNow.pemohon_nama || 'Mahasiswa'), twoPageHtml, a4Css);
      }
      return;
    }
    if (act === 'print-official-doc') {
      var dObj = S.docList.find(function (x) { return x.dok_id === btn.getAttribute('data-id'); });
      if (dObj) Exp.printHtmlClean(dObj.template_nama, buildOfficialDocPrintHtml(dObj));
      return;
    }
    if (act === 'verify-code-now') {
      S.verifKode = btn.getAttribute('data-kode') || '';
      S.dokTab = 'verifikasi';
      Api.get('doc.verifikasi', { kode: S.verifKode }, { force: true }).then(function (r) {
        S.verifResult = r;
        render();
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (act === 'open-verif-modal') {
      S.modalHtml = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h3 style="margin:0">Verifikasi Publik Kode QR</h3><button class="btn-icon" data-act="close-modal">' + Ikon('x', 16) + '</button></div>' +
        '<form data-submit="cek-verifikasi-modal" style="display:flex;gap:8px"><input class="input mono" name="kode" placeholder="EDK2026IPII8841A9C2F" required><button class="btn btn-primary btn-sm" type="submit">Cek</button></form><div id="verif-modal-out"></div>';
      render();
      return;
    }

    if (act.indexOf('struk-print-') === 0 || act === 'struk-copy-wa') {
      var curSt = S.strukTemplates.find(function (s) { return s.jenis === S.selectedStrukJenis; }) || S.strukTemplates[0];
      if (!curSt) return;
      var kb = (S.strukQrInfo && S.strukQrInfo.kode_bukti) || ('EDK-' + (S.me ? S.me.user_id.slice(-6) : 'IPII01') + '26');
      var sd = {
        NAMA_MAHASISWA: S.me ? S.me.nama_lengkap : '-', NIM: (S.me && S.me.nim) || '-', ANGKATAN: (S.me && S.me.angkatan) || '-',
        TANGGAL: new Date().toLocaleDateString('id-ID'), TOTAL_MODUL: String(S.summary.totalModul),
        MATERI_SELESAI: String(S.summary.materiSelesai), TOTAL_MATERI: String(S.summary.totalMateri),
        PERSENTASE: String(S.summary.persentase), JUMLAH_OUTLINE: String(S.outlines.length),
        STATUS_KELAYAKAN: S.summary.persentase >= 80 ? 'LAYAK SERTIFIKAT' : 'DALAM PROGRES',
        SESI_KE: S.strukExtra.sesi_ke, PEMBIMBING: S.strukExtra.pembimbing, TOPIK_BIMBINGAN: S.strukExtra.topik,
        NOMOR_SURAT: '001/SERT/IPII-FTK/IV/2026', NAMA_PEJABAT: 'Kaprodi IPII FTK',
        KODE_BUKTI: kb, URL_VERIFIKASI: '#verifikasi/' + kb, HMAC_SINGKAT: 'HMAC-OK'
      };
      var lbr = Number(S.settings.printer_lebar) === 80 ? 80 : 58;
      if (act === 'struk-print-browser') Struk.cetakBrowser(curSt.isi, sd, lbr);
      else if (act === 'struk-print-rawbt') { Struk.cetakRawBT(curSt.isi, sd, lbr); toast('Membuka RawBT Android…'); }
      else if (act === 'struk-copy-wa') Exp.copyText(Struk.renderPlainText(curSt.isi, sd)).then(function () { toast('Teks bukti disalin untuk WhatsApp!', 'ok'); });
      else if (act === 'struk-print-bt') {
        Struk.cetakBluetooth(curSt.isi, sd, lbr).then(function () { toast('Terkirim ke printer thermal Bluetooth!', 'ok'); }).catch(function (e) { toast(e.message, 'err'); });
      }
      return;
    }

    // --- Admin Actions ---
    if (act === 'admin-tab') {
      S.adminTab = btn.getAttribute('data-tab');
      render();
      muatDataAdmin(S.adminTab);
      return;
    }
    if (act === 'refresh-admin') { muatDataAdmin(S.adminTab, true); toast('Menyegarkan data admin…'); return; }
    if (act === 'export-analytics-pdf') {
      var runPdf = function (anData) {
        Exp.printFormalReportPdf(S.settings || {}, anData, S.modules || [], S.adminFilterAngkatan || 'Semua', appVersiStr());
        toast('Menyiapkan Laporan EduKTI Formal A4 (PDF)…', 'ok');
      };
      if (S.adminAnalytics) { runPdf(S.adminAnalytics); }
      else {
        Api.get('admin.analytics', {}, { force: true }).then(function (d) { S.adminAnalytics = d; runPdf(d); }).catch(function (e) { toast(e.message, 'err'); });
      }
      return;
    }
    if (act === 'export-analytics-csv' && S.adminAnalytics) {
      Exp.downloadCsv('Rekap_Progres_KTI_IPII', ['Nama Lengkap', 'NIM', 'Email', 'Angkatan', 'Selesai', 'Total Materi', 'Persentase (%)', 'Jumlah Outline'],
        S.adminAnalytics.students.map(function (s) { return [s.nama_lengkap, s.nim, s.email, s.angkatan, s.selesai, s.totalMateri, s.persentase, s.jumlahOutline]; }));
      toast('Rekap progres mahasiswa (.csv) diunduh!', 'ok');
      return;
    }
    if (act === 'download-user-template') {
      Exp.downloadCsv('Template_Impor_Mahasiswa_EduKTI', ['nama_lengkap', 'email', 'nim', 'angkatan', 'prodi', 'role'], [
        ['Siti Aisyah', 'siti.aisyah@mhs.uin-antasari.ac.id', '240101120055', '2024', 'IPII FTK UIN Antasari', 'peserta'],
        ['Muhammad Arif', 'm.arif@mhs.uin-antasari.ac.id', '240101120056', '2024', 'IPII FTK UIN Antasari', 'peserta']
      ]);
      toast('Template CSV mahasiswa diunduh!', 'ok');
      return;
    }
    if (act === 'export-users-csv' && S.adminUsers) {
      Exp.downloadCsv('Daftar_Mahasiswa_EduKTI', ['nama_lengkap', 'email', 'nim', 'angkatan', 'prodi', 'role'],
        S.adminUsers.map(function (u) { return [u.nama_lengkap, u.email, u.nim, u.angkatan, u.prodi, u.role]; }));
      toast('Daftar mahasiswa (.csv) diunduh!', 'ok');
      return;
    }
    if (act === 'clear-import-preview') { S.importPreview = null; render(); return; }
    if (act === 'exec-import-users' && S.importPreview) {
      var modeDup = (document.getElementById('imp-dup-mode') || {}).value || 'perbarui';
      Api.write('admin.users.importBatch', { rows: S.importPreview, modeDuplikat: modeDup }, ['admin.users.list', 'admin.analytics'])
        .then(function (res) {
          var d = res.data;
          S.importPreview = null;
          if (res._sesudah && res._sesudah['admin.users.list']) S.adminUsers = res._sesudah['admin.users.list'].items;
          if (res._sesudah && res._sesudah['admin.analytics']) S.adminAnalytics = res._sesudah['admin.analytics'];
          render();
          toast('Impor selesai: +' + d.ditambah + ' baru, ' + d.diperbarui + ' diperbarui, ' + d.dilewati + ' dilewati.', 'ok');
        }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (act === 'edit-mod') {
      var m1 = S.modules.find(function (x) { return x.module_id === btn.getAttribute('data-id'); });
      if (m1) { S.editMod = Object.assign({}, m1); render(); }
      return;
    }
    if (act === 'reset-mod-form') { S.editMod = null; render(); return; }
    if (act === 'clear-mod-cover') {
      if (!S.editMod) S.editMod = { module_id: '', urutan: S.modules.length + 1, kategori_kti: 'Makalah', judul_modul: '', deskripsi_singkat: '', tema_pastel: 'lavender', pedoman_ref: 'FTK 2022', cover_url: '', jp: 4 };
      S.editMod.cover_url = '';
      render();
      return;
    }
    if (act === 'add-edit-slide') {
      if (!Array.isArray(S.editSlides)) S.editSlides = [{ judul: 'Pokok Bahasan Utama', tag: 'Materi KTI', poin: ['Poin pertama'], gambar_url: '', gambar_caption: '', gambar_width: 440, gambar_height: 240, gambar_posisi: 'bawah' }];
      S.editSlides.push({ judul: 'Slide Baru #' + (S.editSlides.length + 1), tag: 'Studi Kasus', poin: ['Tuliskan poin kunci di sini'], gambar_url: '', gambar_caption: '', gambar_width: 440, gambar_height: 240, gambar_posisi: 'bawah' });
      render();
      return;
    }
    if (act === 'del-edit-slide') {
      var dIdx = Number(btn.getAttribute('data-idx'));
      if (Array.isArray(S.editSlides) && S.editSlides.length > 1) {
        S.editSlides.splice(dIdx, 1);
        render();
      }
      return;
    }
    if (act === 'clear-slide-img') {
      var cIdx = Number(btn.getAttribute('data-idx'));
      if (Array.isArray(S.editSlides) && S.editSlides[cIdx]) {
        S.editSlides[cIdx].gambar_url = '';
        render();
      }
      return;
    }
    if (act === 'del-mod') {
      Api.write('admin.module.delete', { module_id: btn.getAttribute('data-id') }, ['kurikulum.list']).then(function (res) {
        if (res._sesudah && res._sesudah['kurikulum.list']) { S.modules = res._sesudah['kurikulum.list'].modules; S.lessons = res._sesudah['kurikulum.list'].lessons; }
        render(); toast('Modul dihapus.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (act === 'edit-les') {
      var l1 = S.lessons.find(function (x) { return x.lesson_id === btn.getAttribute('data-id'); });
      if (l1) {
        S.editLes = Object.assign({}, l1);
        S.editSlides = (l1.slides && l1.slides.length)
          ? JSON.parse(JSON.stringify(l1.slides)).map(function (sl) {
              return Object.assign({ judul: '', tag: 'Materi KTI', poin: [], gambar_url: '', gambar_caption: '', gambar_width: 440, gambar_height: 240, gambar_posisi: 'bawah' }, sl);
            })
          : [{ judul: l1.judul_materi, tag: 'Materi KTI', poin: [l1.ringkasan_teks || ''], gambar_url: '', gambar_caption: '', gambar_width: 440, gambar_height: 240, gambar_posisi: 'bawah' }];
        render();
      }
      return;
    }
    if (act === 'reset-les-form') { S.editLes = null; S.editSlides = null; render(); return; }
    if (act === 'admin-quiz-prev') { S.adminQuizPage = Math.max(0, (S.adminQuizPage || 0) - 1); render(); return; }
    if (act === 'admin-quiz-next') { S.adminQuizPage = (S.adminQuizPage || 0) + 1; render(); return; }
    if (act === 'admin-quiz-page') { S.adminQuizPage = Number(btn.getAttribute('data-page')) || 0; render(); return; }
    if (act === 'del-les') {
      Api.write('admin.lesson.delete', { lesson_id: btn.getAttribute('data-id') }, ['kurikulum.list']).then(function (res) {
        if (res._sesudah && res._sesudah['kurikulum.list']) S.lessons = res._sesudah['kurikulum.list'].lessons;
        render(); toast('Materi dihapus.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (act === 'del-user') {
      Api.write('admin.users.delete', { user_id: btn.getAttribute('data-id') }, ['admin.users.list']).then(function (res) {
        if (res._sesudah && res._sesudah['admin.users.list']) S.adminUsers = res._sesudah['admin.users.list'].items;
        render(); toast('Pengguna dihapus.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    // --- Admin Branding & Bank Soal Actions ---
    if (act === 'pick-brand-color' || act === 'reset-brand-color') {
      var col = act === 'reset-brand-color' ? '#6C43CE' : (btn.getAttribute('data-color') || '#6C43CE');
      S.settings.warna_primer = col;
      applyBrandingColor(col);
      render();
      return;
    }
    if (act === 'remove-brand-asset') {
      var jAsset = btn.getAttribute('data-jenis');
      Api.write('admin.branding.uploadAsset', { jenis: jAsset, hapus: true }).then(function (res) {
        if (res.data && res.data.settings) S.settings = res.data.settings;
        else S.settings[jAsset] = '';
        applyBranding();
        render();
        toast('Aset gambar dihapus.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (act === 'edit-quiz') {
      var q1 = S.quizQuestions.find(function (x) { return x.soal_id === btn.getAttribute('data-id'); });
      if (q1) { S.editQuiz = JSON.parse(JSON.stringify(q1)); render(); }
      return;
    }
    if (act === 'reset-quiz-form') { S.editQuiz = null; render(); return; }
    if (act === 'del-quiz') {
      Api.write('admin.quiz.delete', { soal_id: btn.getAttribute('data-id') }, ['quiz.list']).then(function (res) {
        if (res._sesudah && res._sesudah['quiz.list']) S.quizQuestions = res._sesudah['quiz.list'].items;
        else S.quizQuestions = S.quizQuestions.filter(function (x) { return x.soal_id !== btn.getAttribute('data-id'); });
        render(); toast('Soal dihapus dari Evaluasi Pembelajaran.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (act === 'open-sign-doc') {
      var did = btn.getAttribute('data-id');
      S.modalHtml = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h3 style="margin:0">Persetujuan &amp; Terbit Dokumen Resmi</h3><button class="btn-icon" data-act="close-modal">' + Ikon('x', 16) + '</button></div>' +
        '<form data-submit="sign-doc-confirm">' +
          '<input type="hidden" name="dok_id" value="' + esc(did) + '">' +
          '<div class="field"><label>PIN Pejabat Penanda Tangan (6 Digit Angka)</label><input class="input mono" type="password" name="pin" maxlength="6" placeholder="Demo: 123456 (kosongkan jika memakai Bypass)"></div>' +
          '<div class="field"><label><input type="checkbox" name="bypass" value="1"> Gunakan Mode Superadmin Bypass (tercatat di AuditLog)</label></div>' +
          '<div class="field"><label>Alasan Bypass / Catatan (min. 10 karakter jika Bypass)</label><textarea class="textarea" style="min-height:64px" name="alasan_bypass" placeholder="Misal: Pejabat sedang dinas luar, disetujui lisan via koordinasi Prodi"></textarea></div>' +
          '<button class="btn btn-success" type="submit">' + Ikon('check-circle', 15) + ' Terbitkan &amp; Kunci Permanen (SHA-256 + HMAC)</button>' +
        '</form>';
      render();
      return;
    }
    if (act === 'reject-doc') {
      Api.write('doc.setujui', { dok_id: btn.getAttribute('data-id'), keputusan: 'TOLAK', catatan: 'Perlu perbaikan data' }, ['doc.list'])
        .then(function (r) { if (r._sesudah && r._sesudah['doc.list']) S.docList = r._sesudah['doc.list'].items; render(); toast('Dokumen ditolak.'); })
        .catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (act === 'save-struk-template') {
      var j = S.adminStrukJenis;
      var cur = S.strukTemplates.find(function (t) { return t.jenis === j; });
      var isiVal = S.adminStrukDraft !== null ? S.adminStrukDraft : (cur ? cur.isi : '');
      Api.write('struk.simpan', { jenis: j, nama: cur ? cur.nama : j, lebar: S.adminStrukLebar, isi: isiVal }, ['struk.list']).then(function (r) {
        if (r._sesudah && r._sesudah['struk.list']) S.strukTemplates = r._sesudah['struk.list'].items;
        S.adminStrukDraft = null;
        render(); toast('Template bukti thermal versi baru disimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (act === 'reset-struk-template') {
      Api.write('struk.reset', { jenis: S.adminStrukJenis }, ['struk.list']).then(function (r) {
        if (r._sesudah && r._sesudah['struk.list']) S.strukTemplates = r._sesudah['struk.list'].items;
        S.adminStrukDraft = null; render(); toast('Template dikembalikan ke standar awal.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (act === 'mig-pindai' || act === 'mig-eksekusi') {
      var src = (document.getElementById('mig-source-input') || {}).value || '';
      S.migSource = src;
      if (!src.trim()) { toast('Masukkan ID atau URL Google Sheets sumber terlebih dahulu.', 'err'); return; }
      toast(act === 'mig-pindai' ? 'Memindai Spreadsheet sumber (Dry-Run)…' : 'Mengeksekusi migrasi Delta-Sync…');
      Api.write(act === 'mig-pindai' ? 'migrasi.pindai' : 'migrasi.eksekusi', { source_url: src }).then(function (r) {
        S.migrasiResult = r.data;
        render();
        toast(act === 'mig-pindai' ? 'Pindai Dry-Run selesai!' : 'Migrasi Delta-Sync berhasil dijalankan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
  });

  // --- Intent Prefetch saat hover/focus menu navigasi (gas-scale-turbo2) ---
  document.addEventListener('mouseover', function (ev) {
    var b = ev.target.closest('[data-act="nav"]');
    if (!b) return;
    var v = b.getAttribute('data-view');
    if (v === 'dokumen') Api.prefetch('doc.list', {});
    if (v === 'admin' && S.me && S.me.role === 'admin') Api.prefetch('admin.analytics', {});
  });

  // --- Input & Change Handlers ---
  document.addEventListener('input', function (ev) {
    var el = ev.target;
    var inp = el.getAttribute('data-input');
    if (inp === 'search-mod') { S.searchMod = el.value; S.modSlidePage = 0; render(); var si = document.querySelector('[data-input="search-mod"]'); if (si) { si.focus(); si.setSelectionRange(si.value.length, si.value.length); } return; }
    if (inp === 'chat-ref') { S.chatRef = el.value; return; }
    if (inp === 'admin-search') { S.adminSearch = el.value; render(); var ai = document.querySelector('[data-input="admin-search"]'); if (ai) { ai.focus(); ai.setSelectionRange(ai.value.length, ai.value.length); } return; }
    if (inp === 'admin-quiz-search') { S.adminQuizSearch = el.value; S.adminQuizPage = 0; render(); var aqi = document.querySelector('[data-input="admin-quiz-search"]'); if (aqi) { aqi.focus(); aqi.setSelectionRange(aqi.value.length, aqi.value.length); } return; }
    var slf = el.getAttribute('data-slide-f');
    if (slf) {
      var sIdx2 = Number(el.getAttribute('data-idx')) || 0;
      if (!Array.isArray(S.editSlides)) S.editSlides = [{ judul: 'Pokok Bahasan Utama', tag: 'Materi KTI', poin: ['Poin kunci pertama'], gambar_url: '', gambar_caption: '', gambar_width: 440, gambar_height: 240, gambar_posisi: 'bawah' }];
      if (S.editSlides[sIdx2]) {
        if (slf === 'poin') S.editSlides[sIdx2].poin = String(el.value || '').split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean);
        else if (slf === 'gambar_width' || slf === 'gambar_height') S.editSlides[sIdx2][slf] = Number(el.value) || (slf === 'gambar_width' ? 440 : 240);
        else S.editSlides[sIdx2][slf] = el.value;
      }
      return;
    }
    if (inp === 'preview-brand-hex') {
      var vHex = String(el.value || '').trim();
      if (/^#[0-9a-fA-F]{6}$/.test(vHex)) {
        S.settings.warna_primer = vHex;
        applyBrandingColor(vHex);
        var cp = document.getElementById('brand-color-picker');
        if (cp) cp.value = vHex;
      }
      return;
    }
    if (inp === 'admin-struk-isi') {
      S.adminStrukDraft = el.value;
      var stage = document.querySelector('.struk-stage');
      if (stage) {
        stage.innerHTML = Struk.renderHtml(el.value, { NAMA_MAHASISWA: 'Nabila Azzahra', NIM: '220101120014', ANGKATAN: '2022', TANGGAL: new Date().toLocaleDateString('id-ID'), TOTAL_MODUL: '6', MATERI_SELESAI: '15', TOTAL_MATERI: '18', PERSENTASE: '83', JUMLAH_OUTLINE: '2', STATUS_KELAYAKAN: 'LAYAK', SESI_KE: '4', PEMBIMBING: 'Dr. Ahmad', TOPIK_BIMBINGAN: 'Bab III', NOMOR_SURAT: '001/SERT/IPII', NAMA_PEJABAT: 'Kaprodi', KODE_BUKTI: 'EDK-8841A9C2F', URL_VERIFIKASI: '#verifikasi/EDK-8841A9C2F', HMAC_SINGKAT: 'A94F8C21' }, S.adminStrukLebar);
      }
      return;
    }

    var ofld = el.getAttribute('data-outline-field');
    if (ofld) { S.outlineForm[ofld] = el.value; return; }

    var cfld = el.getAttribute('data-cit');
    if (cfld) {
      S.citForm[cfld] = el.value;
      if (cfld === 'abstrak' || cfld === 'tags') return;
      render();
      var ci = document.querySelector('[data-cit="' + cfld + '"]');
      if (ci && ci.tagName === 'INPUT') { ci.focus(); ci.setSelectionRange(ci.value.length, ci.value.length); }
      return;
    }

    var sext = el.getAttribute('data-struk-ext');
    if (sext) { S.strukExtra[sext] = el.value; render(); var sei = document.querySelector('[data-struk-ext="' + sext + '"]'); if (sei) { sei.focus(); sei.setSelectionRange(sei.value.length, sei.value.length); } return; }
  });

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    var citCh = el.getAttribute('data-cit');
    if (citCh) { S.citForm[citCh] = el.value; render(); return; }
    var evOpt = el.getAttribute('data-eval-opt');
    if (evOpt) {
      if (evOpt === 'mode') S.quizMode = el.value;
      else if (evOpt === 'diff') S.quizDiff = el.value;
      else if (evOpt === 'count') S.quizCount = el.value;
      render();
      return;
    }
    var slfCh = el.getAttribute('data-slide-f');
    if (slfCh) {
      var sIdxC = Number(el.getAttribute('data-idx')) || 0;
      if (!Array.isArray(S.editSlides)) S.editSlides = [{ judul: 'Pokok Bahasan Utama', tag: 'Materi KTI', poin: ['Poin kunci pertama'], gambar_url: '', gambar_caption: '', gambar_width: 440, gambar_height: 240, gambar_posisi: 'bawah' }];
      if (S.editSlides[sIdxC]) S.editSlides[sIdxC][slfCh] = el.value;
      return;
    }
    var ch = el.getAttribute('data-change');
    if (!ch) return;
    if (ch === 'admin-filter-angk') { S.adminFilterAngkatan = el.value; render(); return; }
    if (ch === 'admin-quiz-cat') { S.adminQuizCat = el.value; S.adminQuizPage = 0; render(); return; }
    if (ch === 'admin-quiz-per-page') { S.adminQuizPerPage = el.value === 'all' ? 'all' : (Number(el.value) || 10); S.adminQuizPage = 0; render(); return; }
    if (ch === 'upload-mod-cover' && el.files && el.files[0]) {
      var fCov = el.files[0];
      toast('Mengoptimalkan cover modul…');
      Exp.compressImageFile(fCov, { maxWidth: 640, maxHeight: 400, keepPng: false, allowPng: false, quality: 0.82 })
        .then(function (img) { return Api.write('admin.media.upload', { data_url: img.dataUrl, file_name: fCov.name, mime_type: img.mime }); })
        .then(function (res) {
          if (!S.editMod) S.editMod = { module_id: '', urutan: S.modules.length + 1, kategori_kti: 'Makalah', judul_modul: '', deskripsi_singkat: '', tema_pastel: 'lavender', pedoman_ref: 'FTK 2022', cover_url: '', jp: 4 };
          S.editMod.cover_url = (res.data && res.data.url) || '';
          render();
          toast('Cover modul siap! Klik Simpan Modul untuk menerapkan.', 'ok');
        }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (ch === 'upload-slide-img' && el.files && el.files[0]) {
      var fSl = el.files[0];
      var sIdxUp = Number(el.getAttribute('data-idx')) || 0;
      toast('Mengunggah gambar studi kasus slide…');
      Exp.compressImageFile(fSl, { maxWidth: 880, maxHeight: 640, keepPng: fSl.type === 'image/png', allowPng: true, quality: 0.84 })
        .then(function (img) { return Api.write('admin.media.upload', { data_url: img.dataUrl, file_name: fSl.name, mime_type: img.mime }); })
        .then(function (res) {
          if (!Array.isArray(S.editSlides)) S.editSlides = [{ judul: 'Pokok Bahasan Utama', tag: 'Materi KTI', poin: ['Poin kunci pertama'], gambar_url: '', gambar_caption: '', gambar_width: 440, gambar_height: 240, gambar_posisi: 'bawah' }];
          if (S.editSlides[sIdxUp]) S.editSlides[sIdxUp].gambar_url = (res.data && res.data.url) || '';
          render();
          toast('Gambar slide terpasang! Sesuaikan lebar/tinggi lalu simpan materi.', 'ok');
        }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (ch === 'select-doc-tpl') { S.selectedDocTplId = el.value; render(); return; }
    if (ch === 'select-struk-jenis') { S.selectedStrukJenis = el.value; render(); return; }
    if (ch === 'admin-struk-jenis') {
      S.adminStrukJenis = el.value;
      var f = S.strukTemplates.find(function (t) { return t.jenis === el.value; });
      S.adminStrukDraft = f ? f.isi : '';
      S.adminStrukLebar = f ? f.lebar : 58;
      render();
      return;
    }
    if (ch === 'admin-struk-lebar') { S.adminStrukLebar = Number(el.value) || 58; render(); return; }
    if (ch === 'file-import-users' && el.files && el.files[0]) {
      Exp.parseStudentFile(el.files[0]).then(function (rows) {
        if (!rows.length) { toast('File kosong atau header tidak cocok.', 'err'); return; }
        S.importPreview = rows;
        render();
        toast('Berhasil membaca ' + rows.length + ' baris data untuk pratinjau validasi.', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (ch === 'upload-user-avatar' && el.files && el.files[0]) {
      toast('Memproses & menyimpan foto profil…');
      Exp.compressImageFile(el.files[0], { maxWidth: 240, square: true, keepPng: false, allowPng: false, quality: 0.84 })
        .then(function (img) {
          return Api.write('user.profile.save', { avatar_data_url: img.dataUrl });
        })
        .then(function (res) {
          if (res.data && res.data.me) S.me = res.data.me;
          render();
          toast('Foto profil berhasil diperbarui!', 'ok');
        })
        .catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (ch === 'preview-brand-color') {
      S.settings.warna_primer = el.value;
      applyBrandingColor(el.value);
      var hx = document.getElementById('brand-color-hex');
      if (hx) hx.value = el.value;
      return;
    }
    if (ch === 'upload-brand-asset' && el.files && el.files[0]) {
      var jenisAsset = el.getAttribute('data-jenis');
      var fAsset = el.files[0];
      var isBg = jenisAsset === 'cert_bg_url';
      var isFav = jenisAsset === 'favicon_url';
      toast('Mengoptimalkan & menyimpan gambar…');
      Exp.compressImageFile(fAsset, {
        maxWidth: isFav ? 128 : (isBg ? 1100 : 420),
        maxHeight: isFav ? 128 : (isBg ? 780 : 420),
        square: isFav,
        keepPng: isFav || (!isBg && fAsset.type === 'image/png'),
        allowPng: !isBg,
        forcePng: isFav,
        quality: isBg ? 0.78 : 0.88
      }).then(function (img) {
        return Api.write('admin.branding.uploadAsset', {
          jenis: jenisAsset,
          data_url: img.dataUrl,
          file_name: fAsset.name,
          mime_type: img.mime
        });
      }).then(function (res) {
        if (res.data && res.data.settings) S.settings = res.data.settings;
        else if (res.data) S.settings[jenisAsset] = res.data.url;
        if (S.publicConfig) S.publicConfig.settings = Object.assign({}, S.settings);
        applyBranding();
        render();
        toast('Aset gambar berhasil disimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
    if (ch === 'res-file-picked' && el.files && el.files[0]) {
      var rf = el.files[0];
      var lbl = document.getElementById('res-upload-label');
      if (lbl) lbl.textContent = rf.name + ' (' + Exp.formatBytes(rf.size) + ')';
      return;
    }
  });

  // --- Form Submissions ---
  document.addEventListener('submit', function (ev) {
    var form = ev.target.closest('[data-submit]');
    if (!form) return;
    ev.preventDefault();
    var kind = form.getAttribute('data-submit');
    var fd = new FormData(form);

    if (kind === 'login-darurat') {
      Api.write('auth.login', { mode: 'darurat', email: fd.get('email'), sandi: fd.get('sandi') }, ['auth.boot'])
        .then(function (res) {
          Api.setSession(res.data.token, res.data.user);
          if (res._sesudah && res._sesudah['auth.boot']) terapkanBoot(res._sesudah['auth.boot']);
          else muatBoot(true);
          toast('Login akses darurat berhasil!', 'ok');
        }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'send-chat') {
      var pesan = String(fd.get('pesan') || '').trim();
      if (!pesan || !S.activeModId) return;
      var modId = S.activeModId;
      var optMsg = {
        chat_id: 'OPT-' + Date.now(), module_id: modId, user_id: S.me.user_id,
        nama_pengirim: S.me.nama_lengkap, role_pengirim: S.me.role, pesan: pesan,
        attachment_tag: S.chatTag, attachment_ref: S.chatRef, created_at: new Date().toISOString()
      };
      if (!S.chatsByMod[modId]) S.chatsByMod[modId] = [];
      S.chatsByMod[modId].push(optMsg);
      var tagSend = S.chatTag, refSend = S.chatRef;
      S.chatTag = ''; S.chatRef = '';
      render();
      Api.write('chat.send', { module_id: modId, pesan: pesan, attachment_tag: tagSend, attachment_ref: refSend })
        .catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-outline') {
      var payload = Object.assign({}, S.outlineForm, {
        jenis_kti: fd.get('jenis_kti'), judul_rencana: fd.get('judul_rencana'),
        latar_belakang_gap: fd.get('latar_belakang_gap'), rumusan_masalah: fd.get('rumusan_masalah'),
        metode_penelitian: fd.get('metode_penelitian'), kata_kunci: fd.get('kata_kunci'),
        daftar_pustaka: fd.get('daftar_pustaka')
      });
      Api.write('outline.save', payload, ['outline.list']).then(function (res) {
        if (res._sesudah && res._sesudah['outline.list']) S.outlines = res._sesudah['outline.list'].items;
        if (res.data && res.data.item) S.outlineForm = Object.assign({}, res.data.item);
        render();
        toast('Kerangka KTI berhasil disimpan ke cloud!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'ajukan-dokumen') {
      var nilai = {};
      fd.forEach(function (v, k) { if (k.indexOf('f_') === 0) nilai[k.substring(2)] = v; });
      Api.write('doc.ajukan', { template_id: fd.get('template_id'), nilai: nilai }, ['doc.list']).then(function (res) {
        if (res._sesudah && res._sesudah['doc.list']) S.docList = res._sesudah['doc.list'].items;
        render();
        toast('Dokumen berhasil diajukan / diterbitkan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'cek-verifikasi' || kind === 'cek-verifikasi-modal') {
      var kode = String(fd.get('kode') || '').trim();
      Api.get('doc.verifikasi', { kode: kode }, { force: true }).then(function (r) {
        if (kind === 'cek-verifikasi-modal') {
          var out = document.getElementById('verif-modal-out');
          if (out) out.innerHTML = renderVerifCard(r);
        } else {
          S.verifKode = kode;
          S.verifResult = r;
          render();
        }
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-module') {
      Api.write('admin.module.save', {
        module_id: fd.get('module_id'), urutan: fd.get('urutan'), kategori_kti: fd.get('kategori_kti'),
        judul_modul: fd.get('judul_modul'), deskripsi_singkat: fd.get('deskripsi_singkat'),
        tema_pastel: fd.get('tema_pastel'), pedoman_ref: fd.get('pedoman_ref'),
        jp: fd.get('jp') || 4,
        cover_url: (S.editMod && S.editMod.cover_url !== undefined) ? S.editMod.cover_url : (fd.get('cover_url') || '')
      }, ['kurikulum.list']).then(function (res) {
        if (res._sesudah && res._sesudah['kurikulum.list']) { S.modules = res._sesudah['kurikulum.list'].modules; S.lessons = res._sesudah['kurikulum.list'].lessons; }
        S.editMod = null; render(); toast('Modul kurikulum disimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-lesson') {
      var slides = (Array.isArray(S.editSlides) && S.editSlides.length)
        ? S.editSlides.map(function (sl) {
            return {
              judul: String(sl.judul || '').trim() || 'Slide Materi',
              tag: String(sl.tag || 'Materi KTI').trim(),
              poin: Array.isArray(sl.poin) ? sl.poin.filter(Boolean) : String(sl.poin || '').split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean),
              gambar_url: String(sl.gambar_url || '').trim(),
              gambar_caption: String(sl.gambar_caption || '').trim(),
              gambar_width: Number(sl.gambar_width) || 440,
              gambar_height: Number(sl.gambar_height) || 240,
              gambar_posisi: sl.gambar_posisi || 'bawah'
            };
          })
        : [{ judul: String(fd.get('judul_materi') || 'Materi'), tag: 'Materi KTI', poin: [String(fd.get('ringkasan_teks') || fd.get('subjudul') || '')] }];
      Api.write('admin.lesson.save', {
        lesson_id: fd.get('lesson_id'), module_id: fd.get('module_id'), judul_materi: fd.get('judul_materi'),
        subjudul: fd.get('subjudul'), durasi: fd.get('durasi'), tipe_media: fd.get('tipe_media'),
        video_url: fd.get('video_url'), slides: slides, ringkasan_teks: fd.get('ringkasan_teks'),
        lampiran_nama: fd.get('lampiran_nama'), lampiran_url: fd.get('lampiran_url')
      }, ['kurikulum.list']).then(function (res) {
        if (res._sesudah && res._sesudah['kurikulum.list']) { S.lessons = res._sesudah['kurikulum.list'].lessons; S.summary = res._sesudah['kurikulum.list'].summary; }
        S.editLes = null; S.editSlides = null; render(); toast('Materi pelajaran & slide tersimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-user') {
      Api.write('admin.users.save', {
        nama_lengkap: fd.get('nama_lengkap'), email: fd.get('email'), nim: fd.get('nim'),
        angkatan: fd.get('angkatan'), role: fd.get('role')
      }, ['admin.users.list']).then(function (res) {
        if (res._sesudah && res._sesudah['admin.users.list']) S.adminUsers = res._sesudah['admin.users.list'].items;
        form.reset(); render(); toast('Akun pengguna disimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-pejabat') {
      Api.write('doc.pejabat.save', {
        pejabat_id: fd.get('pejabat_id'), nama: fd.get('nama'), nip: fd.get('nip'),
        jabatan: fd.get('jabatan'), email_google: fd.get('email_google'), pin: fd.get('pin')
      }, ['doc.pejabat.list']).then(function (res) {
        if (res._sesudah && res._sesudah['doc.pejabat.list']) S.docPejabats = res._sesudah['doc.pejabat.list'].items;
        render(); toast('Data pejabat & hash PIN disimpan aman!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'scan-doc-template') {
      Api.write('doc.template.pindai', { file_id: fd.get('file_id'), jenis_google: fd.get('jenis_google') }).then(function (res) {
        S.scannedDocSchema = res.data;
        render(); toast('Berhasil memindai placeholder dokumen!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'sign-doc-confirm') {
      Api.write('doc.setujui', {
        dok_id: fd.get('dok_id'), keputusan: 'SETUJUI', pin: fd.get('pin'),
        bypass: !!fd.get('bypass'), alasan_bypass: fd.get('alasan_bypass')
      }, ['doc.list']).then(function (res) {
        if (res._sesudah && res._sesudah['doc.list']) S.docList = res._sesudah['doc.list'].items;
        S.modalHtml = ''; render(); toast('Dokumen resmi TERBIT & dikunci dengan SHA-256 + HMAC!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-user-profile') {
      Api.write('user.profile.save', {
        nama_lengkap: fd.get('nama_lengkap'),
        nim: fd.get('nim'),
        angkatan: fd.get('angkatan'),
        prodi: fd.get('prodi')
      }).then(function (res) {
        if (res.data && res.data.me) S.me = res.data.me;
        S.view = 'dashboard';
        render();
        toast('Profil akun Anda berhasil diperbarui!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-branding') {
      var patchBrand = {
        nama_app: String(fd.get('nama_app') || '').trim(),
        subjudul_app: String(fd.get('subjudul_app') || '').trim(),
        instansi: String(fd.get('instansi') || '').trim(),
        prodi: String(fd.get('prodi') || '').trim(),
        warna_primer: String(fd.get('warna_primer') || S.settings.warna_primer || '#6C43CE').trim()
      };
      Api.write('admin.settings.save', { settings: patchBrand }).then(function (res) {
        if (res.data && res.data.settings) S.settings = res.data.settings;
        else Object.assign(S.settings, patchBrand);
        if (S.publicConfig) S.publicConfig.settings = Object.assign({}, S.settings);
        applyBranding();
        render();
        toast('Identitas & warna tema Web App berhasil disimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-report-config') {
      var patchRep = {
        report_kop_1: String(fd.get('report_kop_1') || '').trim(),
        report_kop_2: String(fd.get('report_kop_2') || '').trim(),
        report_kop_3: String(fd.get('report_kop_3') || '').trim(),
        report_kop_4: String(fd.get('report_kop_4') || '').trim(),
        report_alamat: String(fd.get('report_alamat') || '').trim(),
        report_judul: String(fd.get('report_judul') || '').trim(),
        report_nomor_format: String(fd.get('report_nomor_format') || '').trim(),
        report_kota: String(fd.get('report_kota') || '').trim(),
        report_pejabat_nama: String(fd.get('report_pejabat_nama') || '').trim(),
        report_pejabat_jabatan: String(fd.get('report_pejabat_jabatan') || '').trim(),
        report_pejabat_nip: String(fd.get('report_pejabat_nip') || '').trim()
      };
      Api.write('admin.settings.save', { settings: patchRep }).then(function (res) {
        if (res.data && res.data.settings) S.settings = res.data.settings;
        else Object.assign(S.settings, patchRep);
        render();
        toast('Pengaturan Kop Surat & Penanda Tangan Laporan PDF disimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'update-res-status') {
      Api.write('resource.updateStatus', {
        resource_id: fd.get('resource_id'),
        status_aktif: fd.get('status_aktif'),
        revisi_ke_id: fd.get('revisi_ke_id'),
        catatan_status: fd.get('catatan_status')
      }, ['resource.list']).then(function (res) {
        if (res._sesudah && res._sesudah['resource.list']) S.resources = res._sesudah['resource.list'].items;
        else if (res.data && res.data.item) {
          var idxR = S.resources.findIndex(function (x) { return x.resource_id === res.data.item.resource_id; });
          if (idxR >= 0) S.resources[idxR] = res.data.item;
        }
        render();
        toast('Status & keterangan revisi template diperbarui!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-cert-config') {
      var patchCert = {
        cert_kop_1: String(fd.get('cert_kop_1') || '').trim(),
        cert_kop_2: String(fd.get('cert_kop_2') || '').trim(),
        cert_kop_3: String(fd.get('cert_kop_3') || '').trim(),
        cert_kop_4: String(fd.get('cert_kop_4') || '').trim(),
        cert_nomor_format: String(fd.get('cert_nomor_format') || '').trim(),
        cert_nomor_klasifikasi: String(fd.get('cert_nomor_klasifikasi') || '').trim(),
        cert_nomor_mulai: String(fd.get('cert_nomor_mulai') || '1').trim(),
        cert_total_jp: String(fd.get('cert_total_jp') || '').trim(),
        cert_judul: String(fd.get('cert_judul') || '').trim(),
        cert_teks_pembuka: String(fd.get('cert_teks_pembuka') || '').trim(),
        cert_teks_penutup: String(fd.get('cert_teks_penutup') || '').trim(),
        cert_pejabat_nama: String(fd.get('cert_pejabat_nama') || '').trim(),
        cert_pejabat_jabatan: String(fd.get('cert_pejabat_jabatan') || '').trim(),
        cert_pejabat_nip: String(fd.get('cert_pejabat_nip') || '').trim(),
        min_progres_sertifikat: String(fd.get('min_progres_sertifikat') || '100').trim()
      };
      Api.write('admin.settings.save', { settings: patchCert }).then(function (res) {
        if (res.data && res.data.settings) S.settings = res.data.settings;
        else Object.assign(S.settings, patchCert);
        render();
        toast('Pengaturan template E-Sertifikat A4 (Kop 4 Baris, Nomor & JP) disimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'upload-resource-file') {
      var fileInp = form.querySelector('input[type="file"]');
      var fObj = fileInp && fileInp.files && fileInp.files[0];
      if (!fObj) { toast('Pilih file .docx atau .pdf terlebih dahulu.', 'err'); return; }
      var extCheck = fObj.name.toLowerCase().split('.').pop();
      if (extCheck !== 'docx' && extCheck !== 'doc' && extCheck !== 'pdf') {
        toast('Hanya file .docx, .doc, atau .pdf yang diperbolehkan.', 'err');
        return;
      }
      if (fObj.size > 8 * 1024 * 1024) {
        toast('Ukuran berkas maksimal 8 MB.', 'err');
        return;
      }
      toast('Mengunggah berkas template resmi…');
      Exp.readFileAsDataUrl(fObj).then(function (dataUrl) {
        return Api.write('resource.uploadFile', {
          kategori: fd.get('kategori'),
          judul_template: fd.get('judul_template'),
          pedoman_ref: fd.get('pedoman_ref'),
          deskripsi: fd.get('deskripsi'),
          konten_teks: fd.get('konten_teks'),
          file_name: fObj.name,
          file_size: fObj.size,
          file_base64: dataUrl
        }, ['resource.list']);
      }).then(function (res) {
        if (res._sesudah && res._sesudah['resource.list']) S.resources = res._sesudah['resource.list'].items;
        else if (res.data && res.data.item) S.resources.push(res.data.item);
        if (res.data && res.data.item) S.activeResId = res.data.item.resource_id;
        S.showUploadTplForm = false;
        render();
        toast('Berkas template resmi berhasil dipublikasikan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-quiz') {
      var opsiArr = [fd.get('opsi_0'), fd.get('opsi_1'), fd.get('opsi_2'), fd.get('opsi_3')].map(function (x) { return String(x || '').trim(); }).filter(Boolean);
      Api.write('admin.quiz.save', {
        soal_id: fd.get('soal_id'),
        kategori: fd.get('kategori'),
        tingkat: fd.get('tingkat') || 'sedang',
        link_materi_id: fd.get('link_materi_id'),
        kunci_idx: Number(fd.get('kunci_idx')) || 0,
        pertanyaan: fd.get('pertanyaan'),
        opsi: opsiArr,
        pembahasan: fd.get('pembahasan'),
        sumber_dokumen: fd.get('sumber_dokumen'),
        sumber_bab: fd.get('sumber_bab'),
        sumber_halaman: fd.get('sumber_halaman')
      }, ['quiz.list']).then(function (res) {
        if (res._sesudah && res._sesudah['quiz.list']) S.quizQuestions = res._sesudah['quiz.list'].items;
        S.editQuiz = null;
        render();
        toast('Soal evaluasi berhasil disimpan!', 'ok');
      }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }

    if (kind === 'save-secret-batch') {
      var pairs = [];
      ['GOOGLE_CLIENT_ID', 'ADMIN_EMAILS', 'APP_PUBLIC_URL', 'PEDOMAN_FTK_URL', 'EMERGENCY_PASS_NEW'].forEach(function (k) {
        var val = String(fd.get(k) || '').trim();
        if (k === 'EMERGENCY_PASS_NEW' && !val) return;
        pairs.push({ kunci: k, nilai: val });
      });
      Promise.all(pairs.map(function (p) { return Api.write('admin.simpanRahasia', p); }))
        .then(function () {
          muatDataAdmin('system', true);
          toast('Konfigurasi rahasia disimpan ke Script Properties!', 'ok');
        }).catch(function (e) { toast(e.message, 'err'); });
      return;
    }
  });

  // ==================== BOOTSTRAP APLIKASI ====================

  function cekHashAwal() {
    var h = String(window.location.hash || '');
    if (h === '#darurat') S.authMode = 'darurat';
    if (h.indexOf('#verifikasi/') === 0) {
      var kode = decodeURIComponent(h.substring(12)).trim();
      if (kode) {
        S.verifKode = kode;
        Api.get('doc.verifikasi', { kode: kode }, { force: true }).then(function (r) {
          S.verifResult = r;
          if (S.me) { S.view = 'dokumen'; S.dokTab = 'verifikasi'; render(); }
          else {
            S.modalHtml = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0">Hasil Verifikasi QR Resmi</h3><button class="btn-icon" data-act="close-modal">' + Ikon('x', 16) + '</button></div>' + renderVerifCard(r);
            render();
          }
        }).catch(function () {});
      }
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    S.deferredPwa = e;
    render();
  });

  // Adaptive polling chat hanya saat tab aktif (gas-scale-turbo2)
  setInterval(function () {
    if (document.visibilityState === 'visible' && S.me && S.view === 'belajar' && S.activeModId && Api.hasLiveApi()) {
      Api.get('chat.list', { module_id: S.activeModId }, { force: true }).then(function (d) {
        var cur = S.chatsByMod[S.activeModId] || [];
        if ((d.items || []).length !== cur.length) {
          S.chatsByMod[S.activeModId] = d.items || [];
          render();
        }
      }).catch(function () {});
    }
  }, 25000);

  function init() {
    applyTheme();
    Api.warmup();
    cekHashAwal();

    if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }

    if (Api.token()) {
      muatBoot();
    } else {
      Api.get('auth.config', {}).then(function (cfg) {
        S.publicConfig = cfg;
        if (cfg && cfg.settings) S.settings = cfg.settings;
        applyBranding();
        render();
      }).catch(function () {
        render();
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
