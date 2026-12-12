/**
 * ============================================================================
 * EDUKTI IPII ANTASARI — js/export-utils.js
 * Utilitas Ekspor & Impor Tanpa CDN Eksternal:
 * - Salin teks 1-klik (aman di dalam iframe Google Sites)
 * - Unduh Draf Word (.doc) sesuai margin A4 4-4-3-3 cm & TNR 12pt UIN Antasari
 * - Cetak / Simpan PDF bersih melalui iframe tersembunyi (anti popup-blocker)
 * - Ekspor & Impor CSV / Excel (.csv & .xlsx parser murni Web API)
 * ============================================================================
 */
(function (root) {
  'use strict';

  function escHtml(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function copyText(text) {
    var val = String(text || '');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(val).catch(function () {
        return fallbackCopy(val);
      });
    }
    return Promise.resolve(fallbackCopy(val));
  }

  function fallbackCopy(val) {
    var ta = document.createElement('textarea');
    ta.value = val;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return true;
  }

  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 300);
  }

  /**
   * Unduh file .doc berformat baku UIN Antasari / FTK 2022 (A4, 4-4-3-3 cm, TNR 12pt).
   */
  function downloadWordDoc(filename, title, bodyHtml) {
    var docHtml = '<html xmlns:o="urn:schemas-microsoft-com:office:office" ' +
      'xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
      '<head><meta charset="utf-8"><title>' + escHtml(title) + '</title>' +
      '<style>' +
      '@page WordSection1 { size: 21cm 29.7cm; margin: 4cm 3cm 3cm 4cm; }' +
      'div.WordSection1 { page: WordSection1; }' +
      'body { font-family: "Times New Roman", Times, serif; font-size: 12pt; line-height: 1.5; color: #000; }' +
      'h1 { font-size: 14pt; text-align: center; text-transform: uppercase; margin-bottom: 14pt; }' +
      'h2 { font-size: 12pt; text-transform: uppercase; margin-top: 14pt; margin-bottom: 6pt; }' +
      'p { text-align: justify; margin: 0 0 8pt; }' +
      'pre { font-family: "Times New Roman", serif; white-space: pre-wrap; font-size: 12pt; }' +
      '.meta { font-size: 10.5pt; color: #333; border-bottom: 1px solid #999; padding-bottom: 8pt; margin-bottom: 14pt; }' +
      '</style></head><body><div class="WordSection1">' + bodyHtml + '</div></body></html>';
    var blob = new Blob(['\ufeff', docHtml], { type: 'application/msword;charset=utf-8' });
    triggerDownload(blob, filename.replace(/\.docx?$/i, '') + '.doc');
  }

  function downloadTxt(filename, text) {
    var blob = new Blob(['\ufeff', String(text || '')], { type: 'text/plain;charset=utf-8' });
    triggerDownload(blob, filename);
  }

  /**
   * Cetak / Simpan PDF bersih via iframe tersembunyi (100% aman di Google Sites).
   */
  function printHtmlClean(title, bodyHtml, pageCss) {
    var iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    var doc = iframe.contentWindow.document;
    doc.open();
    doc.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + escHtml(title) + '</title>' +
      '<style>' + (pageCss || '@page{size:A4;margin:25mm 25mm 25mm 30mm}body{font-family:"Times New Roman",Georgia,serif;font-size:12pt;line-height:1.55;color:#111}h1{font-size:15pt;text-align:center}h2{font-size:12.5pt;margin-top:14pt;border-bottom:1px solid #DDD;padding-bottom:3pt}p{text-align:justify}') +
      '</style></head><body>' + bodyHtml + '</body></html>');
    doc.close();
    setTimeout(function () {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(function () { document.body.removeChild(iframe); }, 1500);
    }, 250);
  }

  // ==================== CSV & EXCEL EKSPOR / IMPOR ====================

  function csvEscape(v) {
    var s = String(v === undefined || v === null ? '' : v);
    if (/[",\r\n;]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function downloadCsv(filename, headers, rows) {
    var lines = [headers.map(csvEscape).join(',')];
    rows.forEach(function (r) {
      lines.push(r.map(csvEscape).join(','));
    });
    var blob = new Blob(['\ufeff', lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, filename.replace(/\.csv$/i, '') + '.csv');
  }

  function parseCsvText(text) {
    var clean = String(text || '').replace(/^\uFEFF/, '');
    var firstLine = clean.split(/\r?\n/)[0] || '';
    var delim = (firstLine.split(';').length > firstLine.split(',').length) ? ';' : ',';
    var rows = [];
    var row = [];
    var cell = '';
    var inQuote = false;
    for (var i = 0; i < clean.length; i++) {
      var ch = clean[i];
      if (inQuote) {
        if (ch === '"' && clean[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') inQuote = false;
        else cell += ch;
      } else {
        if (ch === '"') inQuote = true;
        else if (ch === delim) { row.push(cell.trim()); cell = ''; }
        else if (ch === '\n') { row.push(cell.trim()); if (row.some(Boolean)) rows.push(row); row = []; cell = ''; }
        else if (ch !== '\r') cell += ch;
      }
    }
    row.push(cell.trim());
    if (row.some(Boolean)) rows.push(row);
    return rows;
  }

  // Pure-JS Minimal XLSX (ZIP + XML) Parser memakai DecompressionStream browser modern
  async function inflateRawBytes(bytes) {
    var ds = new DecompressionStream('deflate-raw');
    var writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    var resp = new Response(ds.readable);
    return new Uint8Array(await resp.arrayBuffer());
  }

  async function unzipEntries(buf) {
    var view = new DataView(buf);
    var u8 = new Uint8Array(buf);
    var files = {};
    var offset = 0;
    while (offset + 30 < u8.length) {
      if (view.getUint32(offset, true) !== 0x04034b50) break;
      var compMethod = view.getUint16(offset + 8, true);
      var compSize = view.getUint32(offset + 18, true);
      var nameLen = view.getUint16(offset + 26, true);
      var extraLen = view.getUint16(offset + 28, true);
      var name = new TextDecoder('utf-8').decode(u8.subarray(offset + 30, offset + 30 + nameLen));
      var dataStart = offset + 30 + nameLen + extraLen;
      if (compSize === 0 && compMethod === 8) {
        // Cari signature local/central header berikutnya jika data descriptor dipakai
        var nextSig = dataStart;
        while (nextSig + 4 < u8.length) {
          var sig = view.getUint32(nextSig, true);
          if (sig === 0x04034b50 || sig === 0x02014b50 || sig === 0x08074b50) break;
          nextSig++;
        }
        compSize = nextSig - dataStart;
      }
      var raw = u8.subarray(dataStart, dataStart + compSize);
      if (name.indexOf('xl/sharedStrings.xml') === 0 || name.indexOf('xl/worksheets/sheet1.xml') === 0) {
        var plain = compMethod === 8 ? await inflateRawBytes(raw) : raw;
        files[name] = new TextDecoder('utf-8').decode(plain);
      }
      offset = dataStart + compSize;
      if (offset + 4 <= u8.length && view.getUint32(offset, true) === 0x08074b50) offset += 16;
    }
    return files;
  }

  function parseXlsxXml(sharedXml, sheetXml) {
    var parser = new DOMParser();
    var shared = [];
    if (sharedXml) {
      var sDoc = parser.parseFromString(sharedXml, 'application/xml');
      var sis = sDoc.getElementsByTagName('si');
      for (var i = 0; i < sis.length; i++) shared.push(sis[i].textContent || '');
    }
    var wDoc = parser.parseFromString(sheetXml, 'application/xml');
    var rowEls = wDoc.getElementsByTagName('row');
    var matrix = [];
    for (var r = 0; r < rowEls.length; r++) {
      var cells = rowEls[r].getElementsByTagName('c');
      var arr = [];
      for (var c = 0; c < cells.length; c++) {
        var ref = cells[c].getAttribute('r') || '';
        var colLetters = ref.replace(/[0-9]/g, '');
        var colIdx = 0;
        for (var k = 0; k < colLetters.length; k++) colIdx = colIdx * 26 + (colLetters.charCodeAt(k) - 64);
        var idx = colIdx > 0 ? colIdx - 1 : c;
        var t = cells[c].getAttribute('t');
        var vEl = cells[c].getElementsByTagName('v')[0];
        var val = vEl ? vEl.textContent : (cells[c].textContent || '');
        if (t === 's') val = shared[Number(val)] || '';
        arr[idx] = String(val || '').trim();
      }
      if (arr.some(Boolean)) matrix.push(arr);
    }
    return matrix;
  }

  function mapHeaderRowsToStudents(matrix) {
    if (!matrix || matrix.length < 2) return [];
    var hdr = matrix[0].map(function (h) { return String(h || '').trim().toLowerCase().replace(/\s+/g, '_'); });
    function idxOf(cands) {
      for (var i = 0; i < cands.length; i++) {
        var p = hdr.indexOf(cands[i]);
        if (p >= 0) return p;
      }
      return -1;
    }
    var iNama = idxOf(['nama_lengkap', 'nama', 'nama_mahasiswa', 'full_name']);
    var iEmail = idxOf(['email', 'email_google', 'surel']);
    var iNim = idxOf(['nim', 'npm', 'nomor_induk']);
    var iAngk = idxOf(['angkatan', 'tahun']);
    var iProdi = idxOf(['prodi', 'program_studi', 'jurusan']);
    var iRole = idxOf(['role', 'peran']);

    var out = [];
    for (var r = 1; r < matrix.length; r++) {
      var row = matrix[r] || [];
      out.push({
        nama_lengkap: iNama >= 0 ? (row[iNama] || '') : (row[0] || ''),
        email: iEmail >= 0 ? (row[iEmail] || '') : (row[1] || ''),
        nim: iNim >= 0 ? (row[iNim] || '') : (row[2] || ''),
        angkatan: iAngk >= 0 ? (row[iAngk] || '') : (row[3] || ''),
        prodi: iProdi >= 0 ? (row[iProdi] || 'IPII FTK UIN Antasari') : 'IPII FTK UIN Antasari',
        role: iRole >= 0 ? (row[iRole] || 'peserta') : 'peserta'
      });
    }
    return out;
  }

  async function parseStudentFile(file) {
    var name = (file && file.name ? file.name : '').toLowerCase();
    if (name.endsWith('.xlsx')) {
      if (typeof DecompressionStream === 'undefined') {
        throw new Error('Browser ini tidak mendukung ekstraksi .xlsx langsung. Simpan file Excel sebagai .CSV (UTF-8) lalu unggah kembali.');
      }
      var buf = await file.arrayBuffer();
      var entries = await unzipEntries(buf);
      var sheetXml = entries['xl/worksheets/sheet1.xml'];
      if (!sheetXml) throw new Error('Lembar kerja sheet1.xml tidak ditemukan di dalam file .xlsx.');
      var matrix = parseXlsxXml(entries['xl/sharedStrings.xml'] || '', sheetXml);
      return mapHeaderRowsToStudents(matrix);
    }
    var text = await file.text();
    var rows = parseCsvText(text);
    return mapHeaderRowsToStudents(rows);
  }

  /**
   * Resize & kompres file gambar di browser agar ringan & bebas batas sel Sheets.
   */
  function compressImageFile(file, opts) {
    opts = opts || {};
    var maxW = opts.maxWidth || 420;
    var maxH = opts.maxHeight || maxW;
    var squareCrop = !!opts.square;
    var keepPng = !!opts.keepPng || (file && file.type === 'image/png' && opts.allowPng !== false);
    var quality = opts.quality || 0.84;

    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type || '')) {
        return reject(new Error('Pilih file gambar (JPG, PNG, atau WebP).'));
      }
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Gagal membaca file gambar.')); };
      reader.onload = function (ev) {
        var img = new Image();
        img.onerror = function () { reject(new Error('Format gambar tidak dapat diproses.')); };
        img.onload = function () {
          var sx = 0, sy = 0, sw = img.width, sh = img.height;
          var tw, th;
          if (squareCrop) {
            var side = Math.min(sw, sh);
            sx = Math.floor((sw - side) / 2);
            sy = Math.floor((sh - side) / 2);
            sw = side; sh = side;
            tw = Math.min(maxW, side);
            th = tw;
          } else {
            var ratio = Math.min(maxW / sw, maxH / sh, 1);
            tw = Math.max(1, Math.round(sw * ratio));
            th = Math.max(1, Math.round(sh * ratio));
          }
          var canvas = document.createElement('canvas');
          canvas.width = tw;
          canvas.height = th;
          var ctx = canvas.getContext('2d');
          if (!keepPng) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, tw, th);
          }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, tw, th);
          var outMime = keepPng ? 'image/png' : 'image/jpeg';
          var dataUrl = canvas.toDataURL(outMime, quality);
          if (keepPng && dataUrl.length > 44000 && !opts.forcePng) {
            dataUrl = canvas.toDataURL('image/jpeg', 0.82);
            outMime = 'image/jpeg';
          }
          resolve({ dataUrl: dataUrl, mime: outMime, width: tw, height: th });
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function readFileAsDataUrl(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Gagal membaca berkas.')); };
      reader.onload = function (e) { resolve(e.target.result); };
      reader.readAsDataURL(file);
    });
  }

  function downloadDataUrlOrLink(url, filename) {
    var u = String(url || '').trim();
    if (!u) return false;
    if (u.indexOf('data:') === 0) {
      var a = document.createElement('a');
      a.href = u;
      a.download = filename || 'template';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { document.body.removeChild(a); }, 250);
      return true;
    }
    window.open(u, '_blank', 'noopener');
    return true;
  }

  function formatBytes(bytes) {
    var n = Number(bytes) || 0;
    if (!n) return '';
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / (1024 * 1024)).toFixed(2) + ' MB';
  }

  /**
   * Render E-Sertifikat A4 Landscape (297x210mm, 1754x1240px @150dpi) ke Canvas & unduh PNG.
   */
  function loadImgSafe(src) {
    return new Promise(function (resolve) {
      if (!src) return resolve(null);
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function wrapCanvasText(ctx, text, cx, y, maxW, lineH) {
    var words = String(text || '').split(/\s+/);
    var line = '';
    var curY = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? (line + ' ' + words[i]) : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, cx, curY);
        line = words[i];
        curY += lineH;
      } else {
        line = test;
      }
    }
    if (line) { ctx.fillText(line, cx, curY); curY += lineH; }
    return curY;
  }

  async function downloadCertA4Png(cfg, cert, qrSvgStr) {
    var W = 1754, H = 1240;
    var canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    var primary = (cfg && cfg.warna_primer) || '#6C43CE';

    // Latar belakang putih atau gambar template A4
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    if (cfg && cfg.cert_bg_url) {
      var bgImg = await loadImgSafe(cfg.cert_bg_url);
      if (bgImg) ctx.drawImage(bgImg, 0, 0, W, H);
    }

    // Bingkai ganda A4 elegan
    ctx.strokeStyle = primary;
    ctx.lineWidth = 10;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.strokeStyle = '#CA8A04';
    ctx.lineWidth = 3;
    ctx.strokeRect(62, 62, W - 124, H - 124);

    // Logo Kop
    var topY = 105;
    if (cfg && (cfg.cert_logo_url || cfg.logo_url)) {
      var logoImg = await loadImgSafe(cfg.cert_logo_url || cfg.logo_url);
      if (logoImg) {
        var lh = 110;
        var lw = Math.min(340, (logoImg.width / logoImg.height) * lh);
        ctx.drawImage(logoImg, (W - lw) / 2, topY, lw, lh);
        topY += lh + 22;
      }
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#374151';
    ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(String((cfg && cfg.cert_kop_1) || 'KEMENTERIAN AGAMA REPUBLIK INDONESIA').toUpperCase(), W / 2, topY);
    topY += 32;
    ctx.fillStyle = '#4B5563';
    ctx.font = '600 21px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(String((cfg && cfg.cert_kop_2) || 'UIN ANTASARI BANJARMASIN — FAKULTAS TARBIYAH DAN KEGURUAN'), W / 2, topY);
    topY += 72;

    // Judul Sertifikat
    ctx.fillStyle = primary;
    ctx.font = 'bold 48px Georgia, "Times New Roman", serif';
    ctx.fillText(String((cfg && cfg.cert_judul) || 'SERTIFIKAT PENYELESAIAN KURIKULUM KTI').toUpperCase(), W / 2, topY);
    topY += 38;
    ctx.fillStyle = '#6B7280';
    ctx.font = '600 22px monospace';
    ctx.fillText('Nomor: ' + (cert.nomor_surat || '-'), W / 2, topY);
    topY += 56;

    // Teks pembuka
    ctx.fillStyle = '#374151';
    ctx.font = '23px "Plus Jakarta Sans", Arial, sans-serif';
    topY = wrapCanvasText(ctx, (cfg && cfg.cert_teks_pembuka) || 'Diberikan atas ketuntasan mempelajari seluruh kurikulum penulisan Karya Tulis Ilmiah kepada:', W / 2, topY, 1340, 34);
    topY += 36;

    // Nama Penerima
    var dObj = {};
    try { dObj = typeof cert.data_json === 'string' ? JSON.parse(cert.data_json || '{}') : (cert.data || {}); } catch (e) {}
    var nama = dObj.NAMA_MAHASISWA || cert.pemohon_nama || 'Mahasiswa';
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 62px Georgia, "Times New Roman", serif';
    ctx.fillText(nama, W / 2, topY);
    ctx.strokeStyle = '#CA8A04';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 360, topY + 18);
    ctx.lineTo(W / 2 + 360, topY + 18);
    ctx.stroke();
    topY += 54;

    // Meta NIM & Prodi
    ctx.fillStyle = '#374151';
    ctx.font = 'bold 24px "Plus Jakarta Sans", Arial, sans-serif';
    var metaLine = 'NIM: ' + (dObj.NIM || '-') + '  |  ' + (dObj.PRODI || (cfg && cfg.prodi) || 'Prodi IPII FTK UIN Antasari');
    ctx.fillText(metaLine, W / 2, topY);
    topY += 46;

    // Teks penutup
    ctx.fillStyle = '#4B5563';
    ctx.font = '22px "Plus Jakarta Sans", Arial, sans-serif';
    wrapCanvasText(ctx, (cfg && cfg.cert_teks_penutup) || 'Dinyatakan tuntas memenuhi standar kompetensi pedoman penulisan Karya Tulis Ilmiah UIN Antasari 2021, FTK 2022, dan Kode Etik Penelitian & Publikasi 2025.', W / 2, topY, 1320, 32);

    // Bagian bawah kiri: QR Verifikasi HMAC
    var footY = H - 270;
    if (qrSvgStr) {
      var qrBlobUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(qrSvgStr);
      var qrImg = await loadImgSafe(qrBlobUrl);
      if (qrImg) ctx.drawImage(qrImg, 130, footY, 150, 150);
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 20px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('Verifikasi Keaslian HMAC-SHA256', 300, footY + 38);
    ctx.fillStyle = '#4B5563';
    ctx.font = '19px monospace';
    ctx.fillText('Kode: ' + (cert.kode_verifikasi || '-'), 300, footY + 72);
    ctx.fillText('Terbit: ' + new Date(cert.terbit_at || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), 300, footY + 104);
    ctx.fillText('Capaian: ' + (dObj.PERSENTASE_PROGRES || '100%'), 300, footY + 136);

    // Bagian bawah kanan: Pejabat & TTD
    var signX = W - 360;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#374151';
    ctx.font = '21px "Plus Jakarta Sans", Arial, sans-serif';
    var tgl = new Date(cert.terbit_at || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    ctx.fillText('Banjarmasin, ' + tgl, signX, footY + 18);
    ctx.fillText((cfg && cfg.cert_pejabat_jabatan) || 'Koordinator Program Studi IPII', signX, footY + 48);
    if (cfg && cfg.cert_ttd_url) {
      var ttdImg = await loadImgSafe(cfg.cert_ttd_url);
      if (ttdImg) {
        var th2 = 80;
        var tw2 = Math.min(220, (ttdImg.width / ttdImg.height) * th2);
        ctx.drawImage(ttdImg, signX - tw2 / 2, footY + 56, tw2, th2);
      }
    }
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 23px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText((cfg && cfg.cert_pejabat_nama) || cert.pejabat_nama || 'Ketua Prodi IPII', signX, footY + 162);
    ctx.fillStyle = '#6B7280';
    ctx.font = '19px monospace';
    ctx.fillText('NIP. ' + ((cfg && cfg.cert_pejabat_nip) || '-'), signX, footY + 190);

    var safeSlug = String(nama).replace(/[^a-zA-Z0-9]+/g, '_');
    return new Promise(function (resolve) {
      canvas.toBlob(function (blob) {
        if (blob) triggerDownload(blob, 'E-Sertifikat_A4_' + safeSlug + '.png');
        resolve(true);
      }, 'image/png');
    });
  }

  root.EduKTIExport = {
    escHtml: escHtml,
    copyText: copyText,
    downloadWordDoc: downloadWordDoc,
    downloadTxt: downloadTxt,
    printHtmlClean: printHtmlClean,
    downloadCsv: downloadCsv,
    parseStudentFile: parseStudentFile,
    compressImageFile: compressImageFile,
    readFileAsDataUrl: readFileAsDataUrl,
    downloadDataUrlOrLink: downloadDataUrlOrLink,
    formatBytes: formatBytes,
    downloadCertA4Png: downloadCertA4Png
  };
})(window);
