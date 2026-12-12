/**
 * ============================================================================
 * EDUKTI IPII ANTASARI — js/struk-engine.js (gas-struk-resi-printer)
 * Mesin Cetak Bukti Progres KTI, Tiket Konsultasi Skripsi & Slip QR E-Sertifikat:
 * - Parser direktif: [C], [R], [B], [BIG], [LR]kiri|kanan, [HR], [QR]isi, [BAR]isi, [CUT]
 * - Generator QR Matrix & Barcode Code128B SVG murni (0 CDN eksternal!)
 * - Preview 1:1 (58mm / 80mm), Browser Print Dialog, Web Bluetooth ESC/POS,
 *   RawBT Android intent, Unduh PNG, dan Salin Teks WhatsApp.
 * ============================================================================
 */
(function (root) {
  'use strict';

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function isiPlaceholder(teks, data) {
    return String(teks || '').replace(/\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g, function (_, k) {
      return (data && data[k] !== undefined && data[k] !== null) ? String(data[k]) : '-';
    });
  }

  // --- Generator QR Code Model 2 Asli Standar ISO/IEC 18004 (Level M, V1-V10, GF(256) Reed-Solomon) ---
  // 100% dapat dipindai kamera HP (Google Lens, iOS Camera, ZXing) tanpa CDN eksternal!
  var QR_EXP = new Array(512);
  var QR_LOG = new Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      QR_EXP[i] = x;
      QR_LOG[x] = i;
      x = x << 1;
      if (x & 256) x ^= 0x11D;
    }
    for (var j = 255; j < 512; j++) QR_EXP[j] = QR_EXP[j - 255];
  })();

  function qrGfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : QR_EXP[QR_LOG[a] + QR_LOG[b]];
  }

  function qrRsGenPoly(deg) {
    var poly = [1];
    for (var i = 0; i < deg; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var f = QR_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= qrGfMul(poly[j], f);
      }
      poly = next;
    }
    return poly;
  }

  function qrRsEncode(data, ecCount) {
    var gen = qrRsGenPoly(ecCount);
    var res = new Array(ecCount).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[0];
      res.shift();
      res.push(0);
      if (factor !== 0) {
        for (var j = 0; j < ecCount; j++) {
          res[j] ^= qrGfMul(gen[j + 1], factor);
        }
      }
    }
    return res;
  }

  function qrUtf8Bytes(str) {
    var s = String(str || 'EDUKTI');
    if (typeof TextEncoder !== 'undefined') {
      return Array.prototype.slice.call(new TextEncoder().encode(s));
    }
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push(0xC0 | (c >> 6), 0x80 | (c & 63));
      else out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return out;
  }

  // Tabel ISO/IEC 18004 EC Level M (Versions 1..10): [ver, totalData, ecPerBlk, g1Cnt, g1Data, g2Cnt, g2Data, alignCoords]
  var QR_VER_M = [
    null,
    [1,  16, 10, 1, 16, 0,  0, []],
    [2,  28, 16, 1, 28, 0,  0, [6, 18]],
    [3,  44, 26, 1, 44, 0,  0, [6, 22]],
    [4,  64, 18, 2, 32, 0,  0, [6, 26]],
    [5,  86, 24, 2, 43, 0,  0, [6, 30]],
    [6, 108, 16, 4, 27, 0,  0, [6, 34]],
    [7, 124, 18, 4, 31, 0,  0, [6, 22, 38]],
    [8, 154, 22, 2, 38, 2, 39, [6, 24, 42]],
    [9, 182, 22, 3, 36, 2, 37, [6, 26, 46]],
    [10,216, 26, 4, 43, 1, 44, [6, 28, 50]]
  ];

  function qrBchFormat(mask) {
    // EC Level M = 00 (0); 5-bit data = (0 << 3) | mask
    var data = mask & 7;
    var rem = data << 10;
    for (var i = 4; i >= 0; i--) {
      if ((rem >> (i + 10)) & 1) rem ^= (0x537 << i);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function qrBchVersion(ver) {
    var rem = ver << 12;
    for (var i = 5; i >= 0; i--) {
      if ((rem >> (i + 12)) & 1) rem ^= (0x1F25 << i);
    }
    return (ver << 12) | rem;
  }

  function qrMaskCond(mask, r, c) {
    if (mask === 0) return ((r + c) % 2) === 0;
    if (mask === 1) return (r % 2) === 0;
    if (mask === 2) return (c % 3) === 0;
    if (mask === 3) return ((r + c) % 3) === 0;
    if (mask === 4) return ((Math.floor(r / 2) + Math.floor(c / 3)) % 2) === 0;
    if (mask === 5) return (((r * c) % 2) + ((r * c) % 3)) === 0;
    if (mask === 6) return ((((r * c) % 2) + ((r * c) % 3)) % 2) === 0;
    return ((((r + c) % 2) + ((r * c) % 3)) % 2) === 0;
  }

  function qrPenalty(mat) {
    var N = mat.length, pen = 0, r, c;
    // Rule 1: runs of 5+ same color in rows/cols
    for (r = 0; r < N; r++) {
      var runR = 1, runC = 1;
      for (c = 1; c < N; c++) {
        if (mat[r][c] === mat[r][c - 1]) { runR++; if (runR === 5) pen += 3; else if (runR > 5) pen += 1; } else runR = 1;
        if (mat[c][r] === mat[c - 1][r]) { runC++; if (runC === 5) pen += 3; else if (runC > 5) pen += 1; } else runC = 1;
      }
    }
    // Rule 2: 2x2 blocks
    for (r = 0; r < N - 1; r++) {
      for (c = 0; c < N - 1; c++) {
        var v = mat[r][c];
        if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) pen += 3;
      }
    }
    // Rule 3: finder-like 1:1:3:1:1 with 4 white
    for (r = 0; r < N; r++) {
      for (c = 0; c <= N - 11; c++) {
        if ((mat[r][c] && !mat[r][c+1] && mat[r][c+2] && mat[r][c+3] && mat[r][c+4] && !mat[r][c+5] && mat[r][c+6] && !mat[r][c+7] && !mat[r][c+8] && !mat[r][c+9] && !mat[r][c+10]) ||
            (!mat[r][c] && !mat[r][c+1] && !mat[r][c+2] && !mat[r][c+3] && mat[r][c+4] && !mat[r][c+5] && mat[r][c+6] && mat[r][c+7] && mat[r][c+8] && !mat[r][c+9] && mat[r][c+10])) pen += 40;
        if ((mat[c][r] && !mat[c+1][r] && mat[c+2][r] && mat[c+3][r] && mat[c+4][r] && !mat[c+5][r] && mat[c+6][r] && !mat[c+7][r] && !mat[c+8][r] && !mat[c+9][r] && !mat[c+10][r]) ||
            (!mat[c][r] && !mat[c+1][r] && !mat[c+2][r] && !mat[c+3][r] && mat[c+4][r] && !mat[c+5][r] && mat[c+6][r] && mat[c+7][r] && mat[c+8][r] && !mat[c+9][r] && mat[c+10][r])) pen += 40;
      }
    }
    // Rule 4: dark ratio balance
    var dark = 0;
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) if (mat[r][c]) dark++;
    var k = Math.floor(Math.abs(dark * 100 / (N * N) - 50) / 5);
    return pen + k * 10;
  }

  function qrWriteFormat(mat, fmt) {
    var N = mat.length;
    var bits = [];
    for (var i = 14; i >= 0; i--) bits.push((fmt >> i) & 1);
    // Copy 1 (top-left)
    var pos1 = [
      [8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],
      [7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]
    ];
    // Copy 2 (bottom-left + top-right)
    var pos2 = [
      [N-1,8],[N-2,8],[N-3,8],[N-4,8],[N-5,8],[N-6,8],[N-7,8],
      [8,N-8],[8,N-7],[8,N-6],[8,N-5],[8,N-4],[8,N-3],[8,N-2],[8,N-1]
    ];
    for (var j = 0; j < 15; j++) {
      mat[pos1[j][0]][pos1[j][1]] = bits[j];
      mat[pos2[j][0]][pos2[j][1]] = bits[j];
    }
  }

  function buatQrMatrix(text) {
    var bytes = qrUtf8Bytes(text);
    if (bytes.length > 213) bytes = bytes.slice(0, 213);

    var spec = null;
    for (var v = 1; v <= 10; v++) {
      var sp = QR_VER_M[v];
      var hdrBits = 4 + (v >= 10 ? 16 : 8);
      if (hdrBits + bytes.length * 8 <= sp[1] * 8) { spec = sp; break; }
    }
    if (!spec) spec = QR_VER_M[10];

    var ver = spec[0];
    var totalData = spec[1];
    var ecPerBlk = spec[2];
    var g1Cnt = spec[3], g1Data = spec[4], g2Cnt = spec[5], g2Data = spec[6];
    var alignCoords = spec[7];
    var N = ver * 4 + 17;

    // 1. Encode data bitstream (Mode Byte 0100 + Count + UTF-8 bytes + Terminator + Pad 0xEC/0x11)
    var bits = [];
    function pushBits(val, len) {
      for (var b = len - 1; b >= 0; b--) bits.push((val >> b) & 1);
    }
    pushBits(4, 4); // Byte mode
    pushBits(bytes.length, ver >= 10 ? 16 : 8);
    for (var i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    var capBits = totalData * 8;
    var term = Math.min(4, capBits - bits.length);
    for (var t = 0; t < term; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    var codewords = [];
    for (var p = 0; p < bits.length; p += 8) {
      var cw = 0;
      for (var b2 = 0; b2 < 8; b2++) cw = (cw << 1) | bits[p + b2];
      codewords.push(cw);
    }
    var padIdx = 0;
    while (codewords.length < totalData) {
      codewords.push((padIdx++ % 2 === 0) ? 0xEC : 0x11);
    }

    // 2. Split blocks + Reed-Solomon ECC + Interleave
    var blocks = [];
    var off = 0;
    for (var b1 = 0; b1 < g1Cnt; b1++) {
      var d1 = codewords.slice(off, off + g1Data); off += g1Data;
      blocks.push({ data: d1, ec: qrRsEncode(d1, ecPerBlk) });
    }
    for (var b2i = 0; b2i < g2Cnt; b2i++) {
      var d2 = codewords.slice(off, off + g2Data); off += g2Data;
      blocks.push({ data: d2, ec: qrRsEncode(d2, ecPerBlk) });
    }
    var finalBytes = [];
    var maxD = Math.max(g1Data, g2Data);
    for (var di = 0; di < maxD; di++) {
      for (var bi = 0; bi < blocks.length; bi++) {
        if (di < blocks[bi].data.length) finalBytes.push(blocks[bi].data[di]);
      }
    }
    for (var ei = 0; ei < ecPerBlk; ei++) {
      for (var bi2 = 0; bi2 < blocks.length; bi2++) finalBytes.push(blocks[bi2].ec[ei]);
    }
    var stream = [];
    for (var fi = 0; fi < finalBytes.length; fi++) {
      for (var fb = 7; fb >= 0; fb--) stream.push((finalBytes[fi] >> fb) & 1);
    }

    // 3. Build base matrix & mark function modules
    var base = [];
    var isFunc = [];
    for (var r = 0; r < N; r++) {
      base.push(new Array(N).fill(0));
      isFunc.push(new Array(N).fill(false));
    }
    function setFunc(rr, cc, val) {
      if (rr < 0 || rr >= N || cc < 0 || cc >= N) return;
      base[rr][cc] = val ? 1 : 0;
      isFunc[rr][cc] = true;
    }
    function placeFinder(sr, sc) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var in7 = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          var dark = in7 && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(sr + dr, sc + dc, dark ? 1 : 0);
        }
      }
    }
    placeFinder(0, 0);
    placeFinder(0, N - 7);
    placeFinder(N - 7, 0);

    // Alignment patterns
    for (var ai = 0; ai < alignCoords.length; ai++) {
      for (var aj = 0; aj < alignCoords.length; aj++) {
        var ar = alignCoords[ai], ac = alignCoords[aj];
        if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= N - 8) || (ar >= N - 8 && ac <= 8)) continue;
        for (var dr2 = -2; dr2 <= 2; dr2++) {
          for (var dc2 = -2; dc2 <= 2; dc2++) {
            var dA = Math.abs(dr2) === 2 || Math.abs(dc2) === 2 || (dr2 === 0 && dc2 === 0);
            setFunc(ar + dr2, ac + dc2, dA ? 1 : 0);
          }
        }
      }
    }
    // Timing patterns
    for (var ti = 8; ti < N - 8; ti++) {
      setFunc(6, ti, ti % 2 === 0 ? 1 : 0);
      setFunc(ti, 6, ti % 2 === 0 ? 1 : 0);
    }
    // Dark module + Format info reservations
    setFunc(4 * ver + 9, 8, 1);
    for (var f1 = 0; f1 <= 8; f1++) {
      if (!isFunc[8][f1]) setFunc(8, f1, 0);
      if (!isFunc[f1][8]) setFunc(f1, 8, 0);
    }
    for (var f2 = 0; f2 < 8; f2++) {
      setFunc(8, N - 1 - f2, 0);
      if (f2 < 7) setFunc(N - 1 - f2, 8, 0);
    }
    // Version info (for V7..V10)
    if (ver >= 7) {
      var vBits = qrBchVersion(ver);
      for (var vi = 0; vi < 18; vi++) {
        var vb = (vBits >> vi) & 1;
        var vr = Math.floor(vi / 3);
        var vc = N - 11 + (vi % 3);
        setFunc(vr, vc, vb);
        setFunc(vc, vr, vb);
      }
    }

    // 4. Zig-zag data bit placement
    var sIdx = 0;
    var up = true;
    for (var col = N - 1; col >= 1; col -= 2) {
      if (col === 6) col = 5;
      for (var step = 0; step < N; step++) {
        var row = up ? (N - 1 - step) : step;
        for (var dx = 0; dx < 2; dx++) {
          var cc2 = col - dx;
          if (!isFunc[row][cc2]) {
            base[row][cc2] = sIdx < stream.length ? stream[sIdx++] : 0;
          }
        }
      }
      up = !up;
    }

    // 5. Try all 8 masks & pick lowest ISO penalty
    var bestMat = null;
    var bestPen = Infinity;
    for (var mk = 0; mk < 8; mk++) {
      var cand = [];
      for (var rr = 0; rr < N; rr++) {
        var rArr = new Array(N);
        for (var cc3 = 0; cc3 < N; cc3++) {
          rArr[cc3] = isFunc[rr][cc3] ? base[rr][cc3] : (base[rr][cc3] ^ (qrMaskCond(mk, rr, cc3) ? 1 : 0));
        }
        cand.push(rArr);
      }
      qrWriteFormat(cand, qrBchFormat(mk));
      var pen = qrPenalty(cand);
      if (pen < bestPen) { bestPen = pen; bestMat = cand; }
    }
    return bestMat;
  }

  function qrSvg(text, size) {
    var m = buatQrMatrix(text);
    var N = m.length;
    var quiet = 4; // Standar wajib ISO/IEC 18004: 4 modul quiet zone agar mudah discan kamera HP
    var totalUnits = N + quiet * 2;
    var px = size || 132;
    var rects = '';
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        if (m[r][c]) {
          rects += '<rect x="' + (c + quiet) + '" y="' + (r + quiet) + '" width="1" height="1" fill="#000000"/>';
        }
      }
    }
    return '<svg width="' + px + '" height="' + px + '" viewBox="0 0 ' + totalUnits + ' ' + totalUnits + '" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Verifikasi">' +
      '<rect width="' + totalUnits + '" height="' + totalUnits + '" fill="#FFFFFF"/>' + rects + '</svg>';
  }

  // --- Generator Barcode Code128B Murni (SVG) ---
  var C128_PAT = [
    '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213',
    '221312','231212','112232','122132','122231','113222','123122','123221','223211','221132',
    '221231','213212','223112','312131','311222','321122','321221','312212','322112','322211',
    '212123','212321','232121','111323','131123','131321','112313','132113','132311','211313',
    '231113','231311','112133','112331','132131','113123','113321','133121','313121','211331',
    '231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
    '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214',
    '112412','122114','122411','142112','142211','241211','221114','413111','241112','134111',
    '111242','121142','121241','114212','124112','124211','411212','421112','421211','212141',
    '214121','412121','111143','111341','131141','114113','114311','411113','411311','113141',
    '114131','311141','411131','211412','211214','211232','2331112'
  ];

  function barcodeSvg(text, widthPx, heightPx) {
    var clean = String(text || 'EDUKTI').replace(/[^\x20-\x7E]/g, '').substring(0, 24);
    var codes = [104]; // Start Code B
    var sum = 104;
    for (var i = 0; i < clean.length; i++) {
      var v = clean.charCodeAt(i) - 32;
      codes.push(v);
      sum += v * (i + 1);
    }
    codes.push(sum % 103);
    codes.push(106); // Stop

    var pattern = codes.map(function (c) { return C128_PAT[c] || C128_PAT[0]; }).join('');
    var totalUnits = 0;
    for (var k = 0; k < pattern.length; k++) totalUnits += Number(pattern[k]);

    var w = widthPx || 196;
    var h = heightPx || 38;
    var unit = w / (totalUnits + 12);
    var x = 6 * unit;
    var rects = '';
    for (var p = 0; p < pattern.length; p++) {
      var bw = Number(pattern[p]) * unit;
      if (p % 2 === 0) {
        rects += '<rect x="' + x.toFixed(2) + '" y="2" width="' + bw.toFixed(2) + '" height="' + (h - 4) + '" fill="#111827"/>';
      }
      x += bw;
    }
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barcode Code128">' +
      '<rect width="' + w + '" height="' + h + '" fill="#FFFFFF"/>' + rects + '</svg>';
  }

  // --- Render HTML 1:1 Thermal Preview ---
  function renderHtml(templateIsi, data, lebarMm) {
    var filled = isiPlaceholder(templateIsi, data);
    var lines = filled.split(/\r?\n/);
    var wCls = Number(lebarMm) === 80 ? 'w80' : 'w58';
    var out = '<div class="struk-paper ' + wCls + '">';

    lines.forEach(function (raw) {
      var line = raw.trim();
      if (!line || line === '[CUT]') return;
      if (line === '[HR]') { out += '<div class="st-hr"></div>'; return; }
      if (line.indexOf('[QR]') === 0) {
        out += '<div class="st-qr">' + qrSvg(line.substring(4).trim(), Number(lebarMm) === 80 ? 140 : 122) + '</div>';
        return;
      }
      if (line.indexOf('[BAR]') === 0) {
        out += '<div class="st-bar">' + barcodeSvg(line.substring(5).trim(), Number(lebarMm) === 80 ? 240 : 196, 36) + '</div>';
        return;
      }
      if (line.indexOf('[LR]') === 0) {
        var parts = line.substring(4).split('|');
        var kiri = parts[0] || '';
        var kanan = (parts[1] || '').replace(/\[B\]/g, '');
        var boldKanan = (parts[1] || '').indexOf('[B]') >= 0;
        out += '<div class="st-line st-lr"><span>' + esc(kiri) + '</span><span' + (boldKanan ? ' class="st-b"' : '') + '>' + esc(kanan) + '</span></div>';
        return;
      }

      var cls = ['st-line'];
      if (line.indexOf('[C]') >= 0) { cls.push('st-c'); line = line.replace(/\[C\]/g, ''); }
      if (line.indexOf('[R]') >= 0) { cls.push('st-r'); line = line.replace(/\[R\]/g, ''); }
      if (line.indexOf('[BIG]') >= 0) { cls.push('st-big'); line = line.replace(/\[BIG\]/g, ''); }
      if (line.indexOf('[B]') >= 0) { cls.push('st-b'); line = line.replace(/\[B\]/g, ''); }
      out += '<div class="' + cls.join(' ') + '">' + esc(line.trim()) + '</div>';
    });

    out += '</div>';
    return out;
  }

  // --- Render Teks Polos (WhatsApp / Clipboard) ---
  function renderPlainText(templateIsi, data) {
    var filled = isiPlaceholder(templateIsi, data);
    return filled.split(/\r?\n/).map(function (l) {
      var t = l.trim();
      if (!t || t === '[CUT]') return '';
      if (t === '[HR]') return '--------------------------------';
      if (t.indexOf('[LR]') === 0) {
        var p = t.substring(4).split('|');
        return (p[0] || '') + ': ' + (p[1] || '').replace(/\[B\]/g, '');
      }
      if (t.indexOf('[QR]') === 0) return 'Link Verifikasi: ' + t.substring(4).trim();
      if (t.indexOf('[BAR]') === 0) return 'Kode: ' + t.substring(5).trim();
      return t.replace(/\[(C|R|B|BIG)\]/g, '');
    }).filter(Boolean).join('\n');
  }

  // --- ESC/POS Byte Builder untuk Printer Thermal 58mm/80mm (Web Bluetooth & RawBT) ---
  function buildEscPosBytes(templateIsi, data, lebarMm) {
    var cols = Number(lebarMm) === 80 ? 48 : 32;
    var filled = isiPlaceholder(templateIsi, data);
    var out = [0x1B, 0x40]; // ESC @ Init
    var enc = new TextEncoder();
    function pushStr(s) {
      var b = enc.encode(s);
      for (var i = 0; i < b.length; i++) out.push(b[i]);
    }
    filled.split(/\r?\n/).forEach(function (raw) {
      var l = raw.trim();
      if (!l) return;
      if (l === '[CUT]') { out.push(0x0A, 0x0A, 0x0A, 0x1D, 0x56, 0x41, 0x03); return; }
      if (l === '[HR]') { out.push(0x1B, 0x61, 0x00); pushStr(new Array(cols + 1).join('-') + '\n'); return; }
      if (l.indexOf('[QR]') === 0) {
        var q = l.substring(4).trim();
        var qb = enc.encode(q);
        var pL = (qb.length + 3) & 0xFF;
        var pH = ((qb.length + 3) >> 8) & 0xFF;
        out.push(0x1B, 0x61, 0x01); // center
        out.push(0x1D, 0x28, 0x6B, 0x04, 0x00, 0x31, 0x41, 0x32, 0x00); // model 2
        out.push(0x1D, 0x28, 0x6B, 0x03, 0x00, 0x31, 0x43, 0x05); // module size
        out.push(0x1D, 0x28, 0x6B, pL, pH, 0x31, 0x50, 0x30);
        for (var i = 0; i < qb.length; i++) out.push(qb[i]);
        out.push(0x1D, 0x28, 0x6B, 0x03, 0x00, 0x31, 0x51, 0x30, 0x0A);
        return;
      }
      if (l.indexOf('[BAR]') === 0) {
        out.push(0x1B, 0x61, 0x01);
        pushStr('[' + l.substring(5).trim() + ']\n');
        return;
      }
      if (l.indexOf('[LR]') === 0) {
        var p = l.substring(4).split('|');
        var k = (p[0] || '').trim();
        var v = (p[1] || '').replace(/\[B\]/g, '').trim();
        var sp = Math.max(1, cols - k.length - v.length);
        out.push(0x1B, 0x61, 0x00, 0x1B, 0x45, 0x00);
        pushStr(k + new Array(sp + 1).join(' ') + v + '\n');
        return;
      }
      var align = l.indexOf('[C]') >= 0 ? 1 : (l.indexOf('[R]') >= 0 ? 2 : 0);
      var bold = l.indexOf('[B]') >= 0 || l.indexOf('[BIG]') >= 0 ? 1 : 0;
      var big = l.indexOf('[BIG]') >= 0 ? 0x11 : 0x00;
      out.push(0x1B, 0x61, align, 0x1B, 0x45, bold, 0x1D, 0x21, big);
      pushStr(l.replace(/\[(C|R|B|BIG)\]/g, '').trim() + '\n');
      out.push(0x1B, 0x45, 0x00, 0x1D, 0x21, 0x00);
    });
    return new Uint8Array(out);
  }

  async function cetakBluetooth(templateIsi, data, lebarMm) {
    if (!navigator.bluetooth) {
      throw new Error('Browser ini belum mendukung Web Bluetooth. Gunakan Chrome/Edge di Android/Desktop atau tombol Cetak Browser.');
    }
    var bytes = buildEscPosBytes(templateIsi, data, lebarMm);
    var device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb', 'e7810a71-73ae-499d-8c15-faa9aef0c3f2']
    });
    var server = await device.gatt.connect();
    var services = await server.getPrimaryServices();
    var charWrite = null;
    for (var i = 0; i < services.length && !charWrite; i++) {
      var chars = await services[i].getCharacteristics();
      for (var j = 0; j < chars.length; j++) {
        if (chars[j].properties.write || chars[j].properties.writeWithoutResponse) {
          charWrite = chars[j];
          break;
        }
      }
    }
    if (!charWrite) throw new Error('Karakteristik tulis printer thermal tidak ditemukan.');
    var chunk = 128;
    for (var offset = 0; offset < bytes.length; offset += chunk) {
      await charWrite.writeValue(bytes.slice(offset, offset + chunk));
    }
    return true;
  }

  function cetakRawBT(templateIsi, data, lebarMm) {
    var bytes = buildEscPosBytes(templateIsi, data, lebarMm);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    var b64 = btoa(bin);
    var a = document.createElement('a');
    a.href = 'rawbt:base64,' + b64;
    a.click();
  }

  function cetakBrowser(templateIsi, data, lebarMm) {
    var html = renderHtml(templateIsi, data, lebarMm);
    var css = '@page{size:' + (Number(lebarMm) === 80 ? '80mm' : '58mm') + ' auto;margin:0}' +
      'body{margin:0;padding:4mm;font-family:"Courier New",monospace;font-size:10px;color:#000}' +
      '.struk-paper{width:100%!important;border:none!important;box-shadow:none!important;padding:0!important}' +
      '.st-c{text-align:center}.st-r{text-align:right}.st-b{font-weight:700}.st-big{font-size:13px;font-weight:700}' +
      '.st-lr{display:flex;justify-content:space-between;gap:6px}.st-hr{border-top:1px dashed #333;margin:5px 0}' +
      '.st-qr,.st-bar{display:flex;justify-content:center;margin:6px 0}';
    root.EduKTIExport.printHtmlClean('Bukti EduKTI', html, css);
  }

  root.EduKTIStruk = {
    buatQrMatrix: buatQrMatrix,
    qrSvg: qrSvg,
    barcodeSvg: barcodeSvg,
    renderHtml: renderHtml,
    renderPlainText: renderPlainText,
    cetakBluetooth: cetakBluetooth,
    cetakRawBT: cetakRawBT,
    cetakBrowser: cetakBrowser
  };
})(window);
