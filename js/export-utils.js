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

  async function downloadCertA4Png(cfg, cert, qrSvgStr, extra) {
    extra = extra || {};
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
    var topY = 90;
    if (cfg && (cfg.cert_logo_url || cfg.logo_url)) {
      var logoImg = await loadImgSafe(cfg.cert_logo_url || cfg.logo_url);
      if (logoImg) {
        var lh = 96;
        var lw = Math.min(300, (logoImg.width / logoImg.height) * lh);
        ctx.drawImage(logoImg, (W - lw) / 2, topY, lw, lh);
        topY += lh + 24;
      }
    }

    // Kop Sertifikat 4 Baris Baku
    ctx.textAlign = 'center';
    var k1 = String((cfg && cfg.cert_kop_1) || 'KEMENTERIAN AGAMA REPUBLIK INDONESIA').trim();
    var k2 = String((cfg && cfg.cert_kop_2) || 'PROGRAM STUDI ILMU PERPUSTAKAAN DAN INFORMASI ISLAM').trim();
    var k3 = String((cfg && cfg.cert_kop_3) || 'FAKULTAS TARBIYAH DAN KEGURUAN').trim();
    var k4 = String((cfg && cfg.cert_kop_4) || 'UNIVERSITAS ISLAM NEGERI ANTASARI BANJARMASIN').trim();

    if (k1) { ctx.fillStyle = '#374151'; ctx.font = 'bold 20px "Plus Jakarta Sans", Arial, sans-serif'; ctx.fillText(k1.toUpperCase(), W / 2, topY); topY += 27; }
    if (k2) { ctx.fillStyle = '#111827'; ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif'; ctx.fillText(k2.toUpperCase(), W / 2, topY); topY += 27; }
    if (k3) { ctx.fillStyle = '#374151'; ctx.font = '700 20px "Plus Jakarta Sans", Arial, sans-serif'; ctx.fillText(k3.toUpperCase(), W / 2, topY); topY += 26; }
    if (k4) { ctx.fillStyle = '#4B5563'; ctx.font = '600 19px "Plus Jakarta Sans", Arial, sans-serif'; ctx.fillText(k4.toUpperCase(), W / 2, topY); topY += 24; }
    topY += 32;

    // Judul Sertifikat & Nomor Custom
    ctx.fillStyle = primary;
    ctx.font = 'bold 46px Georgia, "Times New Roman", serif';
    ctx.fillText(String((cfg && cfg.cert_judul) || 'SERTIFIKAT PENYELESAIAN KURIKULUM KTI').toUpperCase(), W / 2, topY);
    topY += 36;
    ctx.fillStyle = '#4B5563';
    ctx.font = '700 22px monospace';
    ctx.fillText('Nomor: ' + (cert.nomor_surat || '-'), W / 2, topY);
    topY += 48;

    // Teks pembuka
    ctx.fillStyle = '#374151';
    ctx.font = '21px "Plus Jakarta Sans", Arial, sans-serif';
    topY = wrapCanvasText(ctx, (cfg && cfg.cert_teks_pembuka) || 'Diberikan atas ketuntasan mempelajari seluruh kurikulum penulisan Karya Tulis Ilmiah kepada:', W / 2, topY, 1340, 31);
    topY += 30;

    // Nama Penerima
    var dObj = {};
    try { dObj = typeof cert.data_json === 'string' ? JSON.parse(cert.data_json || '{}') : (cert.data || {}); } catch (e) {}
    var nama = dObj.NAMA_MAHASISWA || cert.pemohon_nama || 'Mahasiswa';
    var totalJp = extra.totalJp || dObj.TOTAL_JP || '32';
    var avatarSrc = extra.avatarUrl || dObj.AVATAR_URL || '';

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 58px Georgia, "Times New Roman", serif';
    ctx.fillText(nama, W / 2, topY);
    ctx.strokeStyle = '#CA8A04';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 360, topY + 16);
    ctx.lineTo(W / 2 + 360, topY + 16);
    ctx.stroke();
    topY += 50;

    // Meta NIM, Prodi & Total JP
    ctx.fillStyle = '#374151';
    ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif';
    var metaLine = 'NIM: ' + (dObj.NIM || '-') + '  |  ' + (dObj.PRODI || (cfg && cfg.prodi) || 'Prodi IPII FTK UIN Antasari') + '  |  Beban: ' + totalJp + ' Jam Pelajaran (JP)';
    ctx.fillText(metaLine, W / 2, topY);
    topY += 42;

    // Teks penutup
    ctx.fillStyle = '#4B5563';
    ctx.font = '20px "Plus Jakarta Sans", Arial, sans-serif';
    wrapCanvasText(ctx, (cfg && cfg.cert_teks_penutup) || 'Dinyatakan tuntas memenuhi standar kompetensi pedoman penulisan Karya Tulis Ilmiah UIN Antasari 2021, FTK 2022, dan Kode Etik Penelitian & Publikasi 2025.', W / 2, topY, 1320, 30);

    // Bagian bawah kiri: QR Verifikasi HMAC (crisp pixel rendering!)
    var footY = H - 275;
    if (qrSvgStr) {
      var qrBlobUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(qrSvgStr);
      var qrImg = await loadImgSafe(qrBlobUrl);
      if (qrImg) {
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(114, footY - 6, 172, 172);
        ctx.drawImage(qrImg, 120, footY, 160, 160);
        ctx.restore();
      }
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 19px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('Verifikasi QR HMAC-SHA256', 304, footY + 34);
    ctx.fillStyle = '#4B5563';
    ctx.font = '18px monospace';
    ctx.fillText('Kode: ' + (cert.kode_verifikasi || '-'), 304, footY + 66);
    ctx.fillText('Terbit: ' + new Date(cert.terbit_at || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), 304, footY + 96);
    ctx.fillText('Capaian: ' + (dObj.PERSENTASE_PROGRES || '100%') + ' (' + totalJp + ' JP)', 304, footY + 126);

    // Bagian bawah tengah: Foto Mahasiswa 3x4 Formal
    var phW = 135, phH = 175;
    var phX = Math.round(W / 2 - phW / 2);
    var phY = footY - 8;
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(phX, phY, phW, phH);
    if (avatarSrc) {
      var avImg = await loadImgSafe(avatarSrc);
      if (avImg) {
        var ar = avImg.width / avImg.height;
        var br = phW / phH;
        var sx2 = 0, sy2 = 0, sw2 = avImg.width, sh2 = avImg.height;
        if (ar > br) { sw2 = avImg.height * br; sx2 = (avImg.width - sw2) / 2; }
        else { sh2 = avImg.width / br; sy2 = (avImg.height - sh2) / 2; }
        ctx.drawImage(avImg, sx2, sy2, sw2, sh2, phX, phY, phW, phH);
      }
    } else {
      ctx.fillStyle = '#6B7280';
      ctx.textAlign = 'center';
      ctx.font = 'bold 16px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText('FOTO 3x4', phX + phW / 2, phY + phH / 2 + 6);
    }
    ctx.strokeStyle = primary;
    ctx.lineWidth = 3;
    ctx.strokeRect(phX, phY, phW, phH);

    // Bagian bawah kanan: Pejabat & TTD
    var signX = W - 340;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#374151';
    ctx.font = '20px "Plus Jakarta Sans", Arial, sans-serif';
    var tgl = new Date(cert.terbit_at || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    ctx.fillText(((cfg && cfg.report_kota) || 'Banjarmasin') + ', ' + tgl, signX, footY + 16);
    ctx.fillText((cfg && cfg.cert_pejabat_jabatan) || 'Koordinator Program Studi IPII', signX, footY + 46);
    if (cfg && cfg.cert_ttd_url) {
      var ttdImg = await loadImgSafe(cfg.cert_ttd_url);
      if (ttdImg) {
        var th2 = 76;
        var tw2 = Math.min(210, (ttdImg.width / ttdImg.height) * th2);
        ctx.drawImage(ttdImg, signX - tw2 / 2, footY + 54, tw2, th2);
      }
    }
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText((cfg && cfg.cert_pejabat_nama) || cert.pejabat_nama || 'Ketua Prodi IPII', signX, footY + 158);
    ctx.fillStyle = '#6B7280';
    ctx.font = '18px monospace';
    ctx.fillText('NIP. ' + ((cfg && cfg.cert_pejabat_nip) || '-'), signX, footY + 186);

    var safeSlug = String(nama).replace(/[^a-zA-Z0-9]+/g, '_');
    return new Promise(function (resolve) {
      canvas.toBlob(function (blob) {
        if (blob) triggerDownload(blob, 'E-Sertifikat_A4_' + safeSlug + '.png');
        resolve(true);
      }, 'image/png');
    });
  }

  /**
   * Ekspor Laporan EduKTI Format PDF A4 Formal (Kop Surat Kustom + Format Dokumen Resmi, Bukan Grid Excel).
   */
  function buildFormalReportHtml(cfg, analytics, modules, filterAngk, appVersi) {
    cfg = cfg || {};
    var kpi = (analytics && analytics.kpi) || {};
    var students = (analytics && analytics.students) || [];
    var modSeries = (analytics && analytics.moduleSeries) || [];
    var listMhs = (!filterAngk || filterAngk === 'Semua')
      ? students
      : students.filter(function (s) { return String(s.angkatan) === String(filterAngk); });

    var d = new Date();
    var tglIndo = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    var bln = (d.getMonth() + 1 < 10 ? '0' : '') + (d.getMonth() + 1);
    var rom = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][d.getMonth()] || 'I';
    var noFmt = String(cfg.report_nomor_format || 'B-{NO}/Un.14/III.1/PP.00.9/{BLN}/{THN}');
    var nomorLap = noFmt
      .replace(/\{NO4\}/g, '0001')
      .replace(/\{NO\}/g, '001')
      .replace(/\{BLN\}/g, bln)
      .replace(/\{ROMAWI\}/g, rom)
      .replace(/\{THN\}/g, String(d.getFullYear()));

    var logoSrc = cfg.report_logo_url || cfg.cert_logo_url || cfg.logo_url || '';
    var ttdSrc = cfg.report_ttd_url || cfg.cert_ttd_url || '';
    var totalJp = 0;
    modSeries.forEach(function (ms) { totalJp += (Number(ms.jp) || 4); });

    var k1 = cfg.report_kop_1 || 'KEMENTERIAN AGAMA REPUBLIK INDONESIA';
    var k2 = cfg.report_kop_2 || 'UNIVERSITAS ISLAM NEGERI ANTASARI BANJARMASIN';
    var k3 = cfg.report_kop_3 || 'FAKULTAS TARBIYAH DAN KEGURUAN';
    var k4 = cfg.report_kop_4 || 'PROGRAM STUDI ILMU PERPUSTAKAAN DAN INFORMASI ISLAM';
    var alamat = cfg.report_alamat || 'Jl. A. Yani Km. 4,5 Banjarmasin 70235 • Telp. (0511) 3253939 • Website: ftk.uin-antasari.ac.id';
    var judul = cfg.report_judul || 'LAPORAN REKAPITULASI PROGRES & EVALUASI PEMBELAJARAN EDUKTI';
    var kota = cfg.report_kota || 'Banjarmasin';
    var pjJab = cfg.report_pejabat_jabatan || cfg.cert_pejabat_jabatan || 'Koordinator Program Studi Ilmu Perpustakaan & Informasi Islam';
    var pjNama = cfg.report_pejabat_nama || cfg.cert_pejabat_nama || 'Ketua Prodi IPII FTK UIN Antasari';
    var pjNip = cfg.report_pejabat_nip || cfg.cert_pejabat_nip || '-';

    var modRows = modSeries.map(function (ms, idx) {
      return '<tr>' +
        '<td class="tc">' + (idx + 1) + '</td>' +
        '<td><strong>' + escHtml(ms.judul_modul) + '</strong><br><span class="sub">' + escHtml(ms.kategori_kti || '-') + '</span></td>' +
        '<td class="tc">' + escHtml(ms.jumlahMateri) + ' materi</td>' +
        '<td class="tc">' + escHtml(ms.jp || 4) + ' JP</td>' +
        '<td class="tr"><strong>' + escHtml(ms.rataPersen) + '%</strong></td>' +
      '</tr>';
    }).join('');

    var mhsRows = listMhs.length ? listMhs.map(function (st, idx) {
      var minC = Number(kpi.minProgresSertifikat) || 100;
      var stLbl = st.persentase >= minC ? 'Tuntas (Layak Sertifikat)' : (st.persentase >= 50 ? 'Dalam Progres' : 'Tahap Awal');
      var evalTxt = (st.skorEvaluasi !== null && st.skorEvaluasi !== undefined) ? (st.skorEvaluasi + '/100 (' + (st.jumlahUjian || 1) + 'x)') : 'Belum Uji';
      return '<tr>' +
        '<td class="tc">' + (idx + 1) + '</td>' +
        '<td><strong>' + escHtml(st.nama_lengkap) + '</strong><br><span class="sub">NIM. ' + escHtml(st.nim || '-') + ' &bull; Angkatan ' + escHtml(st.angkatan || '-') + '</span></td>' +
        '<td class="tc">' + escHtml(st.selesai + ' / ' + st.totalMateri) + '</td>' +
        '<td class="tr"><strong>' + escHtml(st.persentase) + '%</strong></td>' +
        '<td class="tc">' + escHtml(evalTxt) + '</td>' +
        '<td class="tc">' + escHtml(st.jumlahOutline || 0) + ' draf</td>' +
        '<td>' + escHtml(stLbl) + '</td>' +
      '</tr>';
    }).join('') : '<tr><td colspan="7" class="tc">Belum terdapat data mahasiswa pada filter terpilih.</td></tr>';

    return '<div class="doc-kop">' +
      (logoSrc ? '<div class="doc-kop-logo"><img src="' + escHtml(logoSrc) + '" alt="Logo"></div>' : '') +
      '<div class="doc-kop-text">' +
        (k1 ? '<div class="k1">' + escHtml(k1) + '</div>' : '') +
        (k2 ? '<div class="k2">' + escHtml(k2) + '</div>' : '') +
        (k3 ? '<div class="k3">' + escHtml(k3) + '</div>' : '') +
        (k4 ? '<div class="k4">' + escHtml(k4) + '</div>' : '') +
        (alamat ? '<div class="ka">' + escHtml(alamat) + '</div>' : '') +
      '</div>' +
    '</div>' +

    '<div class="doc-title-block">' +
      '<h1>' + escHtml(judul) + '</h1>' +
      '<div class="doc-no">Nomor: ' + escHtml(nomorLap) + '</div>' +
    '</div>' +

    '<table class="meta-table"><tbody>' +
      '<tr><td class="ml">Platform</td><td class="mc">:</td><td>' + escHtml(cfg.nama_app || 'EduKTI IPII Antasari') + ' (Versi ' + escHtml(appVersi || '1.1.0') + ')</td><td class="ml">Tanggal Cetak</td><td class="mc">:</td><td>' + escHtml(tglIndo) + '</td></tr>' +
      '<tr><td class="ml">Unit Pengelola</td><td class="mc">:</td><td>' + escHtml(cfg.prodi || 'Prodi IPII FTK UIN Antasari') + '</td><td class="ml">Cakupan Data</td><td class="mc">:</td><td>' + escHtml(!filterAngk || filterAngk === 'Semua' ? 'Seluruh Angkatan' : ('Angkatan ' + filterAngk)) + ' (' + listMhs.length + ' Mahasiswa)</td></tr>' +
    '</tbody></table>' +

    '<h2>I. Ringkasan Eksekutif Pembelajaran</h2>' +
    '<p class="narasi">Laporan ini memuat rekapitulasi resmi pelaksanaan pembelajaran penulisan Karya Tulis Ilmiah (KTI) pada sistem <strong>' + escHtml(cfg.nama_app || 'EduKTI IPII Antasari') + '</strong> mencakup <strong>' + escHtml(kpi.totalModul || modSeries.length) + ' modul kurikulum (' + escHtml(kpi.totalMateri || 0) + ' materi, total ' + totalJp + ' Jam Pelajaran)</strong>. Dari total <strong>' + escHtml(kpi.totalMahasiswa || 0) + ' mahasiswa</strong> terdaftar, rata-rata capaian progres belajar mencapai <strong>' + escHtml(kpi.rataProgres || 0) + '%</strong>, dengan <strong>' + escHtml(kpi.siapSertifikat || 0) + ' mahasiswa</strong> telah memenuhi ambang ketuntasan E-Sertifikat A4 (&ge;' + escHtml(kpi.minProgresSertifikat || 100) + '%). Pada modul Evaluasi Pembelajaran tercatat <strong>' + escHtml(kpi.totalPercobaanKuis || 0) + ' sesi ujian</strong> dengan rata-rata skor <strong>' + escHtml(kpi.rataSkorKuis || 0) + '/100</strong>, serta <strong>' + escHtml(kpi.totalOutline || 0) + ' draf kerangka KTI</strong> tersimpan.</p>' +

    '<div class="summary-strip">' +
      '<div class="ss-item"><span>Total Mahasiswa</span><strong>' + escHtml(kpi.totalMahasiswa || 0) + ' Orang</strong></div>' +
      '<div class="ss-item"><span>Rata-Rata Progres</span><strong>' + escHtml(kpi.rataProgres || 0) + '%</strong></div>' +
      '<div class="ss-item"><span>Layak E-Sertifikat</span><strong>' + escHtml(kpi.siapSertifikat || 0) + ' Orang</strong></div>' +
      '<div class="ss-item"><span>Rata-Rata Evaluasi</span><strong>' + escHtml(kpi.rataSkorKuis || 0) + ' / 100</strong></div>' +
    '</div>' +

    '<h2>II. Rekapitulasi Capaian Kurikulum &amp; Beban Jam Pelajaran (JP)</h2>' +
    '<table class="doc-table">' +
      '<thead><tr><th class="tc" style="width:36px">No</th><th>Modul Kurikulum &amp; Rumpun KTI</th><th class="tc" style="width:92px">Jumlah Materi</th><th class="tc" style="width:68px">Beban JP</th><th class="tr" style="width:96px">Rata Capaian</th></tr></thead>' +
      '<tbody>' + modRows + '</tbody>' +
      '<tfoot><tr><td colspan="2"><strong>Total Beban Kurikulum EduKTI</strong></td><td class="tc"><strong>' + escHtml(kpi.totalMateri || 0) + ' materi</strong></td><td class="tc"><strong>' + totalJp + ' JP</strong></td><td class="tr"><strong>' + escHtml(kpi.rataProgres || 0) + '%</strong></td></tr></tfoot>' +
    '</table>' +

    '<h2>III. Daftar Capaian Belajar &amp; Evaluasi Mahasiswa</h2>' +
    '<table class="doc-table">' +
      '<thead><tr><th class="tc" style="width:34px">No</th><th>Identitas Mahasiswa (Nama, NIM &amp; Angkatan)</th><th class="tc" style="width:76px">Materi</th><th class="tr" style="width:62px">Progres</th><th class="tc" style="width:92px">Skor Evaluasi</th><th class="tc" style="width:58px">Outline</th><th style="width:120px">Keterangan</th></tr></thead>' +
      '<tbody>' + mhsRows + '</tbody>' +
    '</table>' +

    '<div class="doc-closing">' +
      '<p class="narasi">Demikian laporan rekapitulasi capaian pembelajaran EduKTI ini disusun secara resmi sebagai bahan dokumentasi, evaluasi mutu akademik, dan monitoring pembimbingan Karya Tulis Ilmiah di lingkungan Program Studi.</p>' +
      '<div class="sign-row">' +
        '<div class="sign-left">' +
          '<div class="sub">Dokumen dihasilkan otomatis oleh sistem<br><strong>' + escHtml(cfg.nama_app || 'EduKTI IPII Antasari') + ' v' + escHtml(appVersi || '1.1.0') + '</strong><br>Dicetak: ' + escHtml(tglIndo) + '</div>' +
        '</div>' +
        '<div class="sign-box">' +
          '<div>' + escHtml(kota) + ', ' + escHtml(tglIndo) + '</div>' +
          '<div style="font-weight:700;margin-top:2px">' + escHtml(pjJab) + ',</div>' +
          (ttdSrc ? '<img class="sign-img" src="' + escHtml(ttdSrc) + '" alt="TTD">' : '<div style="height:56px"></div>') +
          '<div class="sign-name">' + escHtml(pjNama) + '</div>' +
          '<div class="sign-nip">NIP. ' + escHtml(pjNip) + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function printFormalReportPdf(cfg, analytics, modules, filterAngk, appVersi) {
    var html = buildFormalReportHtml(cfg, analytics, modules, filterAngk, appVersi);
    var css = '@page{size:A4 portrait;margin:18mm 18mm 20mm 22mm}' +
      'body{font-family:"Times New Roman",Georgia,serif;font-size:11pt;line-height:1.45;color:#111;margin:0}' +
      '.doc-kop{display:flex;align-items:center;gap:14px;border-bottom:3.5px double #111;padding-bottom:10px;margin-bottom:16px}' +
      '.doc-kop-logo{width:76px;flex-shrink:0;text-align:center}.doc-kop-logo img{max-width:74px;max-height:78px;object-fit:contain}' +
      '.doc-kop-text{flex:1;text-align:center}' +
      '.doc-kop-text .k1{font-size:11pt;font-weight:700;letter-spacing:.04em}' +
      '.doc-kop-text .k2{font-size:12.5pt;font-weight:700}' +
      '.doc-kop-text .k3{font-size:11.5pt;font-weight:700}' +
      '.doc-kop-text .k4{font-size:11pt;font-weight:700}' +
      '.doc-kop-text .ka{font-size:8.8pt;font-style:italic;color:#333;margin-top:3px}' +
      '.doc-title-block{text-align:center;margin:8px 0 14px}' +
      '.doc-title-block h1{font-size:12.5pt;margin:0 0 3px;text-transform:uppercase;letter-spacing:.03em;text-decoration:underline}' +
      '.doc-no{font-size:10.5pt;color:#222}' +
      '.meta-table{width:100%;border-collapse:collapse;margin-bottom:14px;font-size:10pt}' +
      '.meta-table td{padding:2.5px 4px;vertical-align:top}.meta-table .ml{width:92px;font-weight:700}.meta-table .mc{width:10px}' +
      'h2{font-size:11.2pt;margin:14px 0 6px;text-transform:uppercase;letter-spacing:.02em;border-bottom:1px solid #444;padding-bottom:2px}' +
      '.narasi{text-align:justify;margin:0 0 10px;text-indent:24px}' +
      '.summary-strip{display:flex;justify-content:space-between;gap:10px;border-top:1.5px solid #222;border-bottom:1.5px solid #222;padding:8px 6px;margin:10px 0 14px;background:#FAFAFA}' +
      '.ss-item{flex:1;text-align:center}.ss-item span{display:block;font-size:8.8pt;color:#444;text-transform:uppercase}.ss-item strong{font-size:11.5pt;color:#111}' +
      '.doc-table{width:100%;border-collapse:collapse;margin:6px 0 14px;font-size:9.8pt}' +
      '.doc-table thead{display:table-header-group}' +
      '.doc-table th{border-top:1.8px solid #111;border-bottom:1.2px solid #111;padding:6px 7px;text-align:left;background:#F4F4F6;font-weight:700}' +
      '.doc-table td{border-bottom:0.6px solid #D1D5DB;padding:5.5px 7px;vertical-align:top}' +
      '.doc-table tr{break-inside:avoid}' +
      '.doc-table tfoot td{border-top:1.2px solid #111;border-bottom:1.8px solid #111;background:#F9FAFB;padding:6px 7px}' +
      '.sub{font-size:8.5pt;color:#4B5563}.tc{text-align:center !important}.tr{text-align:right !important}' +
      '.doc-closing{margin-top:12px;break-inside:avoid}' +
      '.sign-row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:18px;gap:20px}' +
      '.sign-left{max-width:45%}.sign-box{width:255px;text-align:left;font-size:10.5pt}' +
      '.sign-img{max-height:62px;max-width:170px;object-fit:contain;display:block;margin:6px 0}' +
      '.sign-name{font-weight:700;text-decoration:underline;margin-top:2px}.sign-nip{font-size:9.5pt;color:#333}';
    printHtmlClean((cfg && cfg.report_judul) || 'Laporan Resmi EduKTI A4', html, css);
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
    downloadCertA4Png: downloadCertA4Png,
    buildFormalReportHtml: buildFormalReportHtml,
    printFormalReportPdf: printFormalReportPdf
  };
})(window);
