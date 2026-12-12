/**
 * ============================================================================
 * EDUKTI IPII ANTASARI — js/admin-views.js
 * Seluruh Sub-Halaman Panel Administrator:
 *  1) Statistik Progres (Pure SVG Donut & Bar Charts + Tabel Mahasiswa + Ekspor CSV)
 *  2) Kelola Kurikulum (CRUD Modul Pastel & Materi Slide/YouTube)
 *  3) Impor & Ekspor Mahasiswa Massal (Template CSV, Dropzone .csv/.xlsx, Validasi Live)
 *  4) Doc Engine & Persetujuan Pejabat (PIN 6-digit / Superadmin Bypass / Pemindai Template)
 *  5) Editor Template Bukti/QR Thermal 58mm/80mm
 *  6) Migrasi Database (Dry-Run Pindai + Delta-Sync) & Keamanan Script Properties
 * ============================================================================
 */
(function (root) {
  'use strict';

  function esc(s) { return root.EduKTIExport.escHtml(s); }

  function renderDonutSvg(buckets, total) {
    var r = 64, cx = 84, cy = 84, circ = 2 * Math.PI * r;
    var offset = 0;
    var segs = '';
    if (!total) {
      segs = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--border-soft)" stroke-width="22"/>';
    } else {
      buckets.forEach(function (b) {
        if (!b.count) return;
        var frac = b.count / total;
        var dash = frac * circ;
        segs += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + b.color + '" stroke-width="22" ' +
          'stroke-dasharray="' + dash.toFixed(2) + ' ' + circ.toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" ' +
          'transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
        offset += dash;
      });
    }
    return '<svg width="168" height="168" viewBox="0 0 168 168" aria-label="Grafik distribusi progres">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--surface-muted)" stroke-width="22"/>' +
      segs +
      '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="24" font-weight="800" fill="var(--ink-primary)">' + total + '</text>' +
      '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink-muted)">Mahasiswa</text>' +
      '</svg>';
  }

  function themeColor(t) {
    var m = { lavender: '#6C43CE', sky: '#2E86C1', mint: '#10B981', peach: '#D97706', teal: '#0D9488' };
    return m[t] || '#6C43CE';
  }

  function renderAdminAnalytics(S) {
    var an = S.adminAnalytics;
    if (!an) {
      return '<div class="grid-4"><div class="skel" style="height:88px"></div><div class="skel" style="height:88px"></div><div class="skel" style="height:88px"></div><div class="skel" style="height:88px"></div></div>' +
        '<div class="skel" style="height:260px"></div>';
    }
    var k = an.kpi;
    var q = (S.adminSearch || '').toLowerCase();
    var fAngk = S.adminFilterAngkatan || 'Semua';
    var angkatans = ['Semua'];
    an.students.forEach(function (st) {
      if (st.angkatan && st.angkatan !== '-' && angkatans.indexOf(st.angkatan) < 0) angkatans.push(st.angkatan);
    });
    var filtered = an.students.filter(function (st) {
      var okQ = !q || (st.nama_lengkap + ' ' + st.nim + ' ' + st.email).toLowerCase().indexOf(q) >= 0;
      var okA = fAngk === 'Semua' || st.angkatan === fAngk;
      return okQ && okA;
    });

    return '<div class="grid-4">' +
      '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-lavender-bg);color:var(--pastel-lavender-ico)">' + Ikon('users', 22) + '</div><div><div class="kpi-num">' + k.totalMahasiswa + '</div><div class="kpi-lbl">Total Mahasiswa Terdaftar</div></div></div>' +
      '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-sky-bg);color:var(--pastel-sky-ico)">' + Ikon('bar-chart', 22) + '</div><div><div class="kpi-num">' + k.rataProgres + '%</div><div class="kpi-lbl">Rata-Rata Progres Belajar</div></div></div>' +
      '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-mint-bg);color:var(--pastel-mint-ico)">' + Ikon('award', 22) + '</div><div><div class="kpi-num">' + k.siapSertifikat + '</div><div class="kpi-lbl">Tuntas E-Sertifikat (&ge;' + (k.minProgresSertifikat || 100) + '%)</div></div></div>' +
      '<div class="kpi-card"><div class="kpi-ico" style="background:var(--pastel-peach-bg);color:var(--pastel-peach-ico)">' + Ikon('help-circle', 22) + '</div><div><div class="kpi-num">' + (k.rataSkorKuis || 0) + '</div><div class="kpi-lbl">Rata Evaluasi (' + (k.totalPercobaanKuis || 0) + 'x uji)</div></div></div>' +
    '</div>' +

    '<div class="grid-2">' +
      '<div class="card">' +
        '<h3 class="card-title"><span>Distribusi Progres Belajar Mahasiswa</span><span class="badge badge-violet">Donut Live</span></h3>' +
        '<div class="chart-donut-wrap">' +
          renderDonutSvg(an.donut, k.totalMahasiswa) +
          '<div class="donut-legend">' +
            an.donut.map(function (b) {
              var pct = k.totalMahasiswa ? Math.round((b.count / k.totalMahasiswa) * 100) : 0;
              return '<div class="legend-row"><span style="display:flex;align-items:center;gap:8px"><span class="legend-dot" style="background:' + b.color + '"></span>' + esc(b.label) + '</span><strong>' + b.count + ' mhs (' + pct + '%)</strong></div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-soft)">' +
          '<div style="font-size:12px;font-weight:800;color:var(--ink-primary);margin-bottom:10px">Rata-Rata Capaian per Kategori KTI</div>' +
          an.categorySeries.map(function (cs) {
            return '<div class="bar-row"><div class="bar-head"><span>' + esc(cs.kategori) + '</span><span class="mono">' + cs.rataPersen + '%</span></div><div class="bar-track"><div class="bar-fill" style="width:' + cs.rataPersen + '%;background:var(--primary)"></div></div></div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<h3 class="card-title"><span>Tingkat Penyelesaian per Modul Kurikulum</span><span class="badge badge-muted">' + k.totalModul + ' Modul</span></h3>' +
        an.moduleSeries.map(function (ms) {
          return '<div class="bar-row">' +
            '<div class="bar-head"><span>' + esc(ms.judul_modul) + ' <span style="color:var(--ink-muted);font-weight:600">(' + ms.jumlahMateri + ' materi)</span></span><span class="mono">' + ms.rataPersen + '%</span></div>' +
            '<div class="bar-track"><div class="bar-fill" style="width:' + ms.rataPersen + '%;background:' + themeColor(ms.tema_pastel) + '"></div></div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>' +

    '<div class="card">' +
      '<div class="card-title" style="flex-wrap:wrap">' +
        '<span>Detail Progres Seluruh Mahasiswa (' + filtered.length + ')</span>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
          '<input class="input" style="width:210px;padding:7px 12px" placeholder="Cari nama / NIM / email…" value="' + esc(S.adminSearch || '') + '" data-input="admin-search">' +
          '<select class="select" style="width:130px;padding:7px 10px" data-change="admin-filter-angk">' +
            angkatans.map(function (a) { return '<option value="' + esc(a) + '"' + (a === fAngk ? ' selected' : '') + '>' + (a === 'Semua' ? 'Semua Angk.' : 'Angk. ' + esc(a)) + '</option>'; }).join('') +
          '</select>' +
          '<button class="btn btn-soft btn-sm" data-act="export-analytics-csv">' + Ikon('download', 15) + ' Ekspor CSV</button>' +
        '</div>' +
      '</div>' +
      '<div class="table-wrap"><table class="data-table">' +
        '<thead><tr><th>Mahasiswa</th><th>NIM</th><th>Angk.</th><th>Materi Selesai</th><th>Progres</th><th>Outline</th></tr></thead>' +
        '<tbody>' + (filtered.length ? filtered.map(function (st) {
          var badgeCls = st.persentase >= 80 ? 'badge-success' : (st.persentase >= 40 ? 'badge-violet' : 'badge-warning');
          return '<tr><td><strong>' + esc(st.nama_lengkap) + '</strong><div style="font-size:11px;color:var(--ink-muted)">' + esc(st.email) + '</div></td>' +
            '<td class="mono">' + esc(st.nim) + '</td><td>' + esc(st.angkatan) + '</td>' +
            '<td class="mono">' + st.selesai + '/' + st.totalMateri + '</td>' +
            '<td><span class="badge ' + badgeCls + '">' + st.persentase + '%</span></td>' +
            '<td class="mono">' + st.jumlahOutline + '</td></tr>';
        }).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--ink-muted);padding:20px">Belum ada data mahasiswa yang cocok.</td></tr>') + '</tbody>' +
      '</table></div>' +
    '</div>';
  }

  function renderAdminCurriculum(S) {
    var mods = S.modules || [];
    var les = S.lessons || [];
    var em = S.editMod || { module_id: '', urutan: mods.length + 1, kategori_kti: 'Makalah', judul_modul: '', deskripsi_singkat: '', tema_pastel: 'lavender', pedoman_ref: 'FTK 2022' };
    var el = S.editLes || { lesson_id: '', module_id: (mods[0] ? mods[0].module_id : ''), urutan: 1, judul_materi: '', subjudul: '', durasi: '12:00', tipe_media: 'slides', video_url: '', ringkasan_teks: '', lampiran_nama: '', lampiran_url: '', slides_raw: 'Judul Slide 1 | Poin pertama; Poin kedua' };

    return '<div class="grid-2">' +
      '<div class="card">' +
        '<h3 class="card-title"><span>' + (em.module_id ? 'Sunting Modul Kurikulum' : 'Tambah Modul Kurikulum Baru') + '</span>' +
          (em.module_id ? '<button class="btn btn-ghost btn-xs" data-act="reset-mod-form">Batal Edit</button>' : '') + '</h3>' +
        '<form data-submit="save-module">' +
          '<input type="hidden" name="module_id" value="' + esc(em.module_id) + '">' +
          '<div class="grid-2">' +
            '<div class="field"><label>Kategori KTI</label><select class="select" name="kategori_kti">' +
              ['Makalah', 'Skripsi', 'Artikel Jurnal'].map(function (c) { return '<option' + (em.kategori_kti === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
            '</select></div>' +
            '<div class="field"><label>Tema Pastel</label><select class="select" name="tema_pastel">' +
              [['lavender', 'Lavender'], ['sky', 'Sky Blue'], ['mint', 'Mint Green'], ['peach', 'Warm Peach'], ['teal', 'Soft Teal']].map(function (t) {
                return '<option value="' + t[0] + '"' + (em.tema_pastel === t[0] ? ' selected' : '') + '>' + t[1] + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          '<div class="field"><label>Judul Modul</label><input class="input" name="judul_modul" required value="' + esc(em.judul_modul) + '" placeholder="Misal: Teknik Parafrase & Kode Etik AI"></div>' +
          '<div class="field"><label>Deskripsi Singkat</label><textarea class="textarea" style="min-height:64px" name="deskripsi_singkat">' + esc(em.deskripsi_singkat) + '</textarea></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label>Acuan Pedoman</label><input class="input" name="pedoman_ref" value="' + esc(em.pedoman_ref) + '" placeholder="FTK 2022 / UIN 2021"></div>' +
            '<div class="field"><label>Urutan Tampil</label><input class="input" type="number" name="urutan" value="' + esc(em.urutan) + '"></div>' +
          '</div>' +
          '<button class="btn btn-primary" type="submit">' + Ikon('plus', 15) + ' ' + (em.module_id ? 'Simpan Perubahan Modul' : 'Simpan Modul Baru') + '</button>' +
        '</form>' +
      '</div>' +

      '<div class="card">' +
        '<h3 class="card-title"><span>' + (el.lesson_id ? 'Sunting Materi Pelajaran' : 'Tambah Materi Baru ke Modul') + '</span>' +
          (el.lesson_id ? '<button class="btn btn-ghost btn-xs" data-act="reset-les-form">Batal Edit</button>' : '') + '</h3>' +
        '<form data-submit="save-lesson">' +
          '<input type="hidden" name="lesson_id" value="' + esc(el.lesson_id) + '">' +
          '<div class="grid-2">' +
            '<div class="field"><label>Pilih Modul</label><select class="select" name="module_id">' +
              mods.map(function (m) { return '<option value="' + esc(m.module_id) + '"' + (el.module_id === m.module_id ? ' selected' : '') + '>' + esc(m.judul_modul) + '</option>'; }).join('') +
            '</select></div>' +
            '<div class="field"><label>Tipe Media Stage</label><select class="select" name="tipe_media">' +
              '<option value="slides"' + (el.tipe_media !== 'youtube' ? ' selected' : '') + '>Papan Slide Interaktif</option>' +
              '<option value="youtube"' + (el.tipe_media === 'youtube' ? ' selected' : '') + '>Video YouTube Embed</option>' +
            '</select></div>' +
          '</div>' +
          '<div class="field"><label>Judul Materi</label><input class="input" name="judul_materi" required value="' + esc(el.judul_materi) + '" placeholder="Judul pokok bahasan"></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label>Subjudul</label><input class="input" name="subjudul" value="' + esc(el.subjudul) + '" placeholder="Penjelasan singkat"></div>' +
            '<div class="field"><label>Durasi (mm:ss)</label><input class="input" name="durasi" value="' + esc(el.durasi) + '"></div>' +
          '</div>' +
          '<div class="field"><label>URL YouTube (Opsional jika tipe Video)</label><input class="input" name="video_url" value="' + esc(el.video_url) + '" placeholder="https://youtu.be/..."></div>' +
          '<div class="field"><label>Slide Interaktif (1 baris = 1 slide, format: Judul Slide | Poin 1; Poin 2; Poin 3)</label><textarea class="textarea" style="min-height:76px" name="slides_raw">' + esc(el.slides_raw || '') + '</textarea></div>' +
          '<div class="field"><label>Ringkasan Intisari Materi</label><textarea class="textarea" style="min-height:60px" name="ringkasan_teks">' + esc(el.ringkasan_teks) + '</textarea></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label>Nama File Lampiran</label><input class="input" name="lampiran_nama" value="' + esc(el.lampiran_nama) + '" placeholder="Template_Bab1.docx"></div>' +
            '<div class="field"><label>URL Google Drive Lampiran</label><input class="input" name="lampiran_url" value="' + esc(el.lampiran_url) + '" placeholder="https://drive.google.com/..."></div>' +
          '</div>' +
          '<button class="btn btn-primary" type="submit">' + Ikon('plus', 15) + ' ' + (el.lesson_id ? 'Simpan Perubahan Materi' : 'Tambahkan Materi') + '</button>' +
        '</form>' +
      '</div>' +
    '</div>' +

    '<div class="card">' +
      '<h3 class="card-title"><span>Daftar Modul &amp; Materi Aktif (' + mods.length + ' Modul, ' + les.length + ' Materi)</span></h3>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Modul / Materi</th><th>Kategori</th><th>Tema / Media</th><th>Aksi</th></tr></thead><tbody>' +
        mods.map(function (m) {
          var sub = les.filter(function (l) { return l.module_id === m.module_id; });
          return '<tr style="background:var(--surface-alt)"><td><strong>' + esc(m.urutan + '. ' + m.judul_modul) + '</strong><div style="font-size:11px;color:var(--ink-muted)">' + esc(m.pedoman_ref) + ' &bull; ' + sub.length + ' materi</div></td>' +
            '<td><span class="badge badge-violet">' + esc(m.kategori_kti) + '</span></td>' +
            '<td><span class="badge badge-muted">' + esc(m.tema_pastel) + '</span></td>' +
            '<td style="white-space:nowrap"><button class="btn btn-ghost btn-xs" data-act="edit-mod" data-id="' + esc(m.module_id) + '">' + Ikon('edit', 13) + '</button> ' +
            '<button class="btn btn-danger btn-xs" data-act="del-mod" data-id="' + esc(m.module_id) + '">' + Ikon('trash', 13) + '</button></td></tr>' +
            sub.map(function (l) {
              return '<tr><td style="padding-left:28px">&bull; ' + esc(l.judul_materi) + ' <span class="mono" style="color:var(--ink-muted);font-size:11px">(' + esc(l.durasi) + ')</span></td>' +
                '<td style="color:var(--ink-muted);font-size:11.5px">Materi #' + l.urutan + '</td>' +
                '<td><span class="badge badge-muted">' + (l.video_url ? 'YouTube' : ((l.slides || []).length + ' Slide')) + '</span></td>' +
                '<td style="white-space:nowrap"><button class="btn btn-ghost btn-xs" data-act="edit-les" data-id="' + esc(l.lesson_id) + '">' + Ikon('edit', 13) + '</button> ' +
                '<button class="btn btn-danger btn-xs" data-act="del-les" data-id="' + esc(l.lesson_id) + '">' + Ikon('trash', 13) + '</button></td></tr>';
            }).join('');
        }).join('') +
      '</tbody></table></div>' +
    '</div>';
  }

  function renderAdminUsersImport(S) {
    var users = S.adminUsers || [];
    var preview = S.importPreview || null;
    var existingEmails = {};
    users.forEach(function (u) { existingEmails[String(u.email || '').toLowerCase()] = true; });
    var emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var previewHtml = '';
    if (preview && preview.length) {
      var cValid = 0, cDup = 0, cInv = 0;
      var rowsHtml = preview.slice(0, 60).map(function (r, idx) {
        var em = String(r.email || '').trim().toLowerCase();
        var okEm = emailRx.test(em) && String(r.nama_lengkap || '').trim().length > 0;
        var isDup = okEm && !!existingEmails[em];
        var st = !okEm ? 'Invalid' : (isDup ? 'Duplikat' : 'Valid');
        if (!okEm) cInv++; else if (isDup) cDup++; else cValid++;
        var bCls = st === 'Valid' ? 'badge-success' : (st === 'Duplikat' ? 'badge-warning' : 'badge-danger');
        return '<tr><td>' + (idx + 1) + '</td><td>' + esc(r.nama_lengkap) + '</td><td class="mono">' + esc(r.email) + '</td><td class="mono">' + esc(r.nim) + '</td><td>' + esc(r.angkatan) + '</td><td><span class="badge ' + bCls + '">' + st + '</span></td></tr>';
      }).join('');

      previewHtml = '<div style="margin-top:16px;padding:16px;background:var(--surface-alt);border:1px solid var(--border-soft);border-radius:16px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<span class="badge badge-success">Baru Valid: ' + cValid + '</span>' +
            '<span class="badge badge-warning">Email Duplikat: ' + cDup + '</span>' +
            '<span class="badge badge-danger">Invalid: ' + cInv + '</span>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
            '<select class="select" style="width:190px;padding:7px 10px" id="imp-dup-mode"><option value="perbarui">Duplikat: Perbarui Data</option><option value="lewati">Duplikat: Lewati</option></select>' +
            '<button class="btn btn-primary btn-sm" data-act="exec-import-users">' + Ikon('upload', 15) + ' Impor ' + (cValid + cDup) + ' Baris</button>' +
            '<button class="btn btn-ghost btn-sm" data-act="clear-import-preview">Batal</button>' +
          '</div>' +
        '</div>' +
        '<div class="table-wrap"><table class="data-table" style="min-width:640px"><thead><tr><th>#</th><th>Nama Lengkap</th><th>Email Google</th><th>NIM</th><th>Angkatan</th><th>Status</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' +
      '</div>';
    }

    return '<div class="card">' +
      '<div class="card-title">' +
        '<span>Impor &amp; Ekspor Massal Mahasiswa (CSV / Excel .xlsx)</span>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button class="btn btn-soft btn-sm" data-act="download-user-template">' + Ikon('download', 15) + ' Unduh Template CSV Baku</button>' +
          '<button class="btn btn-ghost btn-sm" data-act="export-users-csv">' + Ikon('download', 15) + ' Ekspor Semua (.CSV)</button>' +
        '</div>' +
      '</div>' +
      '<p style="font-size:12.5px;color:var(--ink-muted);margin:0 0 14px;line-height:1.55">Unggah daftar mahasiswa Prodi IPII sekaligus tanpa input satu per satu. Mendukung file <strong>.csv</strong> (UTF-8) dan <strong>.xlsx</strong> (Excel) dengan validasi otomatis sebelum disimpan.</p>' +
      '<label class="dropzone" for="file-import-mhs" id="dropzone-mhs">' +
        '<div style="color:var(--primary)">' + Ikon('upload', 30) + '</div>' +
        '<div style="font-size:14px;font-weight:800;color:var(--ink-primary)">Klik area ini atau seret file .CSV / .XLSX ke sini</div>' +
        '<div style="font-size:12px;color:var(--ink-muted)">Header kolom baku: <span class="mono">nama_lengkap, email, nim, angkatan, prodi, role</span></div>' +
        '<input type="file" id="file-import-mhs" accept=".csv,.xlsx,.txt" style="display:none" data-change="file-import-users">' +
      '</label>' +
      previewHtml +
    '</div>' +

    '<div class="card">' +
      '<h3 class="card-title"><span>Tambah / Perbarui Pengguna Satuan</span><span class="badge badge-muted">Input Cepat</span></h3>' +
      '<form data-submit="save-user">' +
        '<div class="grid-2">' +
          '<div class="field"><label>Nama Lengkap</label><input class="input" name="nama_lengkap" required placeholder="Nama lengkap mahasiswa / dosen"></div>' +
          '<div class="field"><label>Email Google</label><input class="input" type="email" name="email" required placeholder="nama@mhs.uin-antasari.ac.id"></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="field"><label>NIM (Opsional bagi Dosen)</label><input class="input mono" name="nim" placeholder="220101120001"></div>' +
          '<div class="field"><label>Angkatan</label><input class="input mono" name="angkatan" placeholder="2024"></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="field"><label>Program Studi</label><input class="input" name="prodi" value="IPII FTK UIN Antasari"></div>' +
          '<div class="field"><label>Peran Akses</label><select class="select" name="role"><option value="peserta">Peserta (Mahasiswa)</option><option value="admin">Administrator / Dosen Pengampu</option></select></div>' +
        '</div>' +
        '<button class="btn btn-primary btn-sm" type="submit">' + Ikon('plus', 15) + ' Simpan Akun Pengguna</button>' +
      '</form>' +
    '</div>' +

    '<div class="card">' +
      '<h3 class="card-title"><span>Direktori Pengguna Terdaftar (' + users.length + ')</span></h3>' +
      '<div class="table-wrap"><table class="data-table" style="min-width:640px"><thead><tr><th>Nama &amp; Email</th><th>NIM</th><th>Angk.</th><th>Peran</th><th>Aksi</th></tr></thead><tbody>' +
        users.map(function (u) {
          var init = (u.nama_lengkap || 'U').substring(0, 1).toUpperCase();
          var av = u.avatar_url ? '<img src="' + esc(u.avatar_url) + '" alt="">' : esc(init);
          return '<tr><td><div style="display:flex;align-items:center;gap:10px"><div class="avatar-dot" style="width:32px;height:32px;font-size:12px">' + av + '</div><div><strong>' + esc(u.nama_lengkap) + '</strong><div style="font-size:11px;color:var(--ink-muted)">' + esc(u.email) + '</div></div></div></td>' +
            '<td class="mono">' + esc(u.nim || '-') + '</td><td>' + esc(u.angkatan || '-') + '</td>' +
            '<td><span class="badge ' + (u.role === 'admin' ? 'badge-violet' : 'badge-muted') + '">' + esc(u.role) + '</span></td>' +
            '<td><button class="btn btn-danger btn-xs" data-act="del-user" data-id="' + esc(u.user_id) + '">' + Ikon('trash', 13) + '</button></td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>';
  }

  function renderAdminBranding(S) {
    var cfg = S.settings || {};
    var curColor = cfg.warna_primer || '#6C43CE';
    var presets = [
      ['#6C43CE', 'Royal Violet (Bawaan)'],
      ['#059669', 'Emerald FTK UIN'],
      ['#1D4ED8', 'Academic Royal Blue'],
      ['#0D9488', 'Islamic Teal'],
      ['#B45309', 'Warm Amber Gold'],
      ['#BE123C', 'Crimson Scholar']
    ];

    return '<div class="grid-2">' +
      '<div class="card">' +
        '<h3 class="card-title"><span>Identitas &amp; Warna Tema Web App</span><span class="badge badge-violet">Live Theme</span></h3>' +
        '<form data-submit="save-branding">' +
          '<div class="field"><label>Nama Web App</label><input class="input" name="nama_app" required value="' + esc(cfg.nama_app || 'EduKTI IPII Antasari') + '" placeholder="EduKTI IPII Antasari"></div>' +
          '<div class="field"><label>Deskripsi / Subjudul Web App</label><textarea class="textarea" style="min-height:70px" name="subjudul_app" placeholder="Deskripsi singkat aplikasi...">' + esc(cfg.subjudul_app || '') + '</textarea></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label>Nama Instansi</label><input class="input" name="instansi" value="' + esc(cfg.instansi || 'UIN Antasari Banjarmasin') + '"></div>' +
            '<div class="field"><label>Program Studi / Fakultas</label><input class="input" name="prodi" value="' + esc(cfg.prodi || 'Ilmu Perpustakaan & Informasi Islam (FTK)') + '"></div>' +
          '</div>' +
          '<div class="field">' +
            '<label>Warna Primer Web App</label>' +
            '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
              '<input type="color" id="brand-color-picker" name="warna_primer" value="' + esc(curColor) + '" style="width:48px;height:40px;padding:3px;border-radius:10px;border:1px solid var(--border-soft);background:var(--surface);cursor:pointer" data-change="preview-brand-color">' +
              '<input class="input mono" id="brand-color-hex" style="width:130px" value="' + esc(curColor) + '" data-input="preview-brand-hex">' +
              '<button type="button" class="btn btn-ghost btn-xs" data-act="reset-brand-color">Reset #6C43CE</button>' +
            '</div>' +
            '<div class="swatch-row">' +
              presets.map(function (p) {
                return '<button type="button" class="swatch-btn' + (curColor.toLowerCase() === p[0].toLowerCase() ? ' active' : '') + '" style="background:' + p[0] + '" title="' + esc(p[1]) + '" data-act="pick-brand-color" data-color="' + p[0] + '"></button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
            '<button class="btn btn-primary" type="submit">' + Ikon('check-circle', 15) + ' Simpan Identitas &amp; Warna</button>' +
          '</div>' +
        '</form>' +
      '</div>' +

      '<div class="card">' +
        '<h3 class="card-title"><span>Logo Web App (Rail, Header &amp; Halaman Masuk)</span></h3>' +
        '<p style="font-size:12.5px;color:var(--ink-muted);margin:0 0 12px;line-height:1.5">Unggah logo Prodi IPII / UIN Antasari (format PNG transparan, JPG, atau WebP). Logo akan otomatis dioptimalkan dan tampil di navigasi utama serta layar masuk.</p>' +
        (cfg.logo_url
          ? '<div style="margin-bottom:12px;text-align:center"><img class="asset-thumb" src="' + esc(cfg.logo_url) + '" alt="Logo Web App"></div>'
          : '<div style="margin-bottom:12px;padding:18px;border-radius:14px;background:var(--surface-muted);text-align:center;color:var(--ink-muted);font-size:12px">Belum ada logo khusus (memakai ikon topi toga bawaan).</div>') +
        '<label class="dropzone dropzone-compact" for="file-brand-logo">' +
          '<div style="color:var(--primary)">' + Ikon('image', 24) + '</div>' +
          '<div style="font-size:13px;font-weight:800;color:var(--ink-primary)">Klik untuk unggah Logo Web App</div>' +
          '<div style="font-size:11px;color:var(--ink-muted)">PNG / JPG / WebP (disarankan rasio 1:1)</div>' +
          '<input type="file" id="file-brand-logo" accept="image/png,image/jpeg,image/webp" style="display:none" data-change="upload-brand-asset" data-jenis="logo_url">' +
        '</label>' +
        (cfg.logo_url ? '<div style="margin-top:10px"><button class="btn btn-danger btn-xs" data-act="remove-brand-asset" data-jenis="logo_url">' + Ikon('trash', 13) + ' Hapus Logo Kustom</button></div>' : '') +

        '<div style="margin-top:18px;padding:14px;border-radius:16px;background:var(--primary-tint);border:1px solid var(--primary-border)">' +
          '<div style="font-size:11px;font-weight:800;color:var(--primary);text-transform:uppercase;margin-bottom:6px">Pratinjau Kartu Identitas</div>' +
          '<div style="display:flex;align-items:center;gap:12px">' +
            '<div class="rail-logo">' + (cfg.logo_url ? '<img src="' + esc(cfg.logo_url) + '" alt="Logo">' : Ikon('graduation-cap', 22)) + '</div>' +
            '<div style="min-width:0"><div style="font-size:14px;font-weight:800;color:var(--ink-primary)">' + esc(cfg.nama_app || 'EduKTI IPII Antasari') + '</div>' +
            '<div style="font-size:11.5px;color:var(--ink-muted)">' + esc(cfg.subjudul_app || '') + '</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderAdminQuiz(S) {
    var qs = S.quizQuestions || [];
    var mods = S.modules || [];
    var les = S.lessons || [];
    var eq = S.editQuiz || {
      soal_id: '', kategori: 'Etika & AI', modul_id: (mods[0] ? mods[0].module_id : 'MOD-01'),
      link_materi_id: (les[0] ? les[0].lesson_id : 'LES-01'), tingkat: 'sedang', pertanyaan: '',
      opsi: ['', '', '', ''], kunci_idx: 0, pembahasan: '',
      sumber_dokumen: 'Buku Pedoman KTI FTK UIN Antasari 2022', sumber_bab: '', sumber_halaman: '', urutan: qs.length + 1
    };
    var opsiArr = Array.isArray(eq.opsi) ? eq.opsi : ['', '', '', ''];
    while (opsiArr.length < 4) opsiArr.push('');

    return '<div class="card">' +
      '<h3 class="card-title"><span>' + (eq.soal_id ? 'Sunting Soal Evaluasi Pembelajaran' : 'Tambah Soal Baru ke Evaluasi Pembelajaran') + '</span>' +
        (eq.soal_id ? '<button class="btn btn-ghost btn-xs" data-act="reset-quiz-form">Batal Edit</button>' : '<span class="badge badge-violet">' + qs.length + ' Soal Aktif</span>') + '</h3>' +
      '<form data-submit="save-quiz">' +
        '<input type="hidden" name="soal_id" value="' + esc(eq.soal_id) + '">' +
        '<div class="grid-4">' +
          '<div class="field"><label>Kategori Topik</label><select class="select" name="kategori">' +
            ['Etika & AI', 'Makalah (IMReDCo)', 'Proposal & Skripsi', 'Tata Tulis & Transliterasi', 'Artikel Jurnal & Sitasi'].map(function (c) {
              return '<option' + (eq.kategori === c ? ' selected' : '') + '>' + c + '</option>';
            }).join('') +
          '</select></div>' +
          '<div class="field"><label>Tingkat Kesulitan &amp; Waktu</label><select class="select" name="tingkat">' +
            [['mudah', 'Mudah (45 detik)'], ['sedang', 'Sedang (60 detik)'], ['sulit', 'Sulit (90 detik)']].map(function (tk) {
              return '<option value="' + tk[0] + '"' + ((eq.tingkat || 'sedang') === tk[0] ? ' selected' : '') + '>' + tk[1] + '</option>';
            }).join('') +
          '</select></div>' +
          '<div class="field"><label>Materi Rujukan di Silabus</label><select class="select" name="link_materi_id">' +
            les.map(function (l) {
              return '<option value="' + esc(l.lesson_id) + '"' + (eq.link_materi_id === l.lesson_id ? ' selected' : '') + '>' + esc(l.lesson_id + ' — ' + l.judul_materi) + '</option>';
            }).join('') +
          '</select></div>' +
          '<div class="field"><label>Kunci Jawaban Benar</label><select class="select" name="kunci_idx">' +
            ['A (Opsi 1)', 'B (Opsi 2)', 'C (Opsi 3)', 'D (Opsi 4)'].map(function (lb, idx) {
              return '<option value="' + idx + '"' + (Number(eq.kunci_idx) === idx ? ' selected' : '') + '>' + lb + '</option>';
            }).join('') +
          '</select></div>' +
        '</div>' +
        '<div class="field"><label>Pertanyaan</label><textarea class="textarea" style="min-height:66px" name="pertanyaan" required placeholder="Tulis pertanyaan uji pemahaman pedoman KTI...">' + esc(eq.pertanyaan) + '</textarea></div>' +
        '<div class="grid-2">' +
          '<div class="field"><label>Opsi A</label><input class="input" name="opsi_0" required value="' + esc(opsiArr[0]) + '"></div>' +
          '<div class="field"><label>Opsi B</label><input class="input" name="opsi_1" required value="' + esc(opsiArr[1]) + '"></div>' +
          '<div class="field"><label>Opsi C</label><input class="input" name="opsi_2" required value="' + esc(opsiArr[2]) + '"></div>' +
          '<div class="field"><label>Opsi D</label><input class="input" name="opsi_3" required value="' + esc(opsiArr[3]) + '"></div>' +
        '</div>' +
        '<div class="field"><label>Pembahasan / Umpan Balik Jika Salah</label><textarea class="textarea" style="min-height:64px" name="pembahasan" required placeholder="Jelaskan alasan jawaban benar sesuai pedoman resmi...">' + esc(eq.pembahasan) + '</textarea></div>' +
        '<div class="grid-3">' +
          '<div class="field"><label>Dokumen Pedoman Sumber</label><input class="input" name="sumber_dokumen" required value="' + esc(eq.sumber_dokumen) + '" placeholder="Buku Pedoman KTI FTK UIN Antasari 2022"></div>' +
          '<div class="field"><label>Bab / Pasal Sumber</label><input class="input" name="sumber_bab" required value="' + esc(eq.sumber_bab) + '" placeholder="BAB II — Etika Penulisan Ilmiah"></div>' +
          '<div class="field"><label>Nomor Halaman Sumber</label><input class="input mono" name="sumber_halaman" required value="' + esc(eq.sumber_halaman) + '" placeholder="hal. 14"></div>' +
        '</div>' +
        '<button class="btn btn-primary btn-sm" type="submit">' + Ikon('plus', 15) + ' ' + (eq.soal_id ? 'Simpan Perubahan Soal' : 'Tambah Soal Evaluasi') + '</button>' +
      '</form>' +
    '</div>' +

    '<div class="card">' +
      '<h3 class="card-title"><span>Daftar Soal Evaluasi Pembelajaran (' + qs.length + ' Soal)</span></h3>' +
      '<div class="table-wrap"><table class="data-table" style="min-width:720px"><thead><tr><th>#</th><th>Kategori &amp; Tingkat</th><th>Pertanyaan &amp; Sumber Bacaan</th><th>Halaman</th><th>Aksi</th></tr></thead><tbody>' +
        qs.map(function (q, i) {
          var tgk = q.tingkat || 'sedang';
          var dur = q.durasi_detik || (tgk === 'mudah' ? 45 : (tgk === 'sulit' ? 90 : 60));
          return '<tr><td class="mono">' + (i + 1) + '</td><td><span class="badge badge-violet">' + esc(q.kategori) + '</span><div style="margin-top:4px"><span class="badge diff-' + esc(tgk) + '">' + esc(tgk.toUpperCase()) + ' &bull; ' + dur + 'd</span></div></td>' +
            '<td><div style="font-weight:700">' + esc(q.pertanyaan) + '</div><div style="font-size:11px;color:var(--ink-muted);margin-top:2px">' + esc(q.sumber_dokumen + ' — ' + q.sumber_bab) + '</div></td>' +
            '<td class="mono" style="white-space:nowrap">' + esc(q.sumber_halaman || '-') + '</td>' +
            '<td style="white-space:nowrap"><button class="btn btn-ghost btn-xs" data-act="edit-quiz" data-id="' + esc(q.soal_id) + '">' + Ikon('edit', 13) + '</button> ' +
            '<button class="btn btn-danger btn-xs" data-act="del-quiz" data-id="' + esc(q.soal_id) + '">' + Ikon('trash', 13) + '</button></td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>';
  }

  function renderAdminDocEngine(S) {
    var docs = S.docList || [];
    var pejabats = S.docPejabats || [];
    var cfg = S.settings || {};
    var p0 = pejabats[0] || { pejabat_id: '', nama: '', nip: '', jabatan: '', email_google: '' };
    var antrean = docs.filter(function (d) { return d.status === 'MENUNGGU_TTD'; });

    return '<div class="card">' +
      '<div class="card-title">' +
        '<span>Kustomisasi Template E-Sertifikat A4 Otomatis (Tanpa Form Mahasiswa)</span>' +
        '<button class="btn btn-soft btn-sm" data-act="go-preview-cert-a4">' + Ikon('eye', 15) + ' Lihat Pratinjau A4 Penuh</button>' +
      '</div>' +
      '<p style="font-size:12.5px;color:var(--ink-muted);margin:0 0 14px;line-height:1.55">Begitu mahasiswa menuntaskan silabus sesuai ambang progres di bawah, E-Sertifikat A4 Landscape otomatis tersedia dan siap diunduh (PDF A4 / PNG A4) dengan nomor seri dan QR HMAC-SHA256.</p>' +

      '<div class="grid-3" style="margin-bottom:16px">' +
        '<div style="padding:14px;border-radius:16px;border:1px solid var(--border-soft);background:var(--surface-alt)">' +
          '<div style="font-size:12px;font-weight:800;color:var(--ink-primary);margin-bottom:8px">1. Logo Kop Sertifikat</div>' +
          (cfg.cert_logo_url ? '<img class="asset-thumb" style="margin-bottom:8px" src="' + esc(cfg.cert_logo_url) + '" alt="Logo Kop">' : '<div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px">Belum diunggah (pakai logo app jika ada).</div>') +
          '<label class="dropzone dropzone-compact" for="file-cert-logo">' +
            '<span style="font-size:12px;font-weight:700;color:var(--primary)">' + Ikon('upload', 15) + ' Unggah Logo Kop</span>' +
            '<input type="file" id="file-cert-logo" accept="image/png,image/jpeg,image/webp" style="display:none" data-change="upload-brand-asset" data-jenis="cert_logo_url">' +
          '</label>' +
          (cfg.cert_logo_url ? '<button class="btn btn-danger btn-xs" style="margin-top:6px" data-act="remove-brand-asset" data-jenis="cert_logo_url">Hapus</button>' : '') +
        '</div>' +

        '<div style="padding:14px;border-radius:16px;border:1px solid var(--border-soft);background:var(--surface-alt)">' +
          '<div style="font-size:12px;font-weight:800;color:var(--ink-primary);margin-bottom:8px">2. Bingkai / Latar A4 (Opsional)</div>' +
          (cfg.cert_bg_url ? '<img class="asset-thumb" style="margin-bottom:8px" src="' + esc(cfg.cert_bg_url) + '" alt="Template A4">' : '<div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px">Bawaan: Bingkai ganda emas elegan.</div>') +
          '<label class="dropzone dropzone-compact" for="file-cert-bg">' +
            '<span style="font-size:12px;font-weight:700;color:var(--primary)">' + Ikon('upload', 15) + ' Unggah Template A4</span>' +
            '<input type="file" id="file-cert-bg" accept="image/png,image/jpeg,image/webp" style="display:none" data-change="upload-brand-asset" data-jenis="cert_bg_url">' +
          '</label>' +
          (cfg.cert_bg_url ? '<button class="btn btn-danger btn-xs" style="margin-top:6px" data-act="remove-brand-asset" data-jenis="cert_bg_url">Hapus</button>' : '') +
        '</div>' +

        '<div style="padding:14px;border-radius:16px;border:1px solid var(--border-soft);background:var(--surface-alt)">' +
          '<div style="font-size:12px;font-weight:800;color:var(--ink-primary);margin-bottom:8px">3. TTD / Stempel Pejabat (Opsional)</div>' +
          (cfg.cert_ttd_url ? '<img class="asset-thumb" style="margin-bottom:8px" src="' + esc(cfg.cert_ttd_url) + '" alt="TTD">' : '<div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px">Unggah gambar PNG transparan.</div>') +
          '<label class="dropzone dropzone-compact" for="file-cert-ttd">' +
            '<span style="font-size:12px;font-weight:700;color:var(--primary)">' + Ikon('upload', 15) + ' Unggah TTD/Stempel</span>' +
            '<input type="file" id="file-cert-ttd" accept="image/png,image/jpeg,image/webp" style="display:none" data-change="upload-brand-asset" data-jenis="cert_ttd_url">' +
          '</label>' +
          (cfg.cert_ttd_url ? '<button class="btn btn-danger btn-xs" style="margin-top:6px" data-act="remove-brand-asset" data-jenis="cert_ttd_url">Hapus</button>' : '') +
        '</div>' +
      '</div>' +

      '<form data-submit="save-cert-config">' +
        '<div class="grid-2">' +
          '<div class="field"><label>Kop Sertifikat Baris 1</label><input class="input" name="cert_kop_1" value="' + esc(cfg.cert_kop_1 || 'KEMENTERIAN AGAMA REPUBLIK INDONESIA') + '"></div>' +
          '<div class="field"><label>Kop Sertifikat Baris 2</label><input class="input" name="cert_kop_2" value="' + esc(cfg.cert_kop_2 || 'UNIVERSITAS ISLAM NEGERI ANTASARI BANJARMASIN — FAKULTAS TARBIYAH DAN KEGURUAN') + '"></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="field"><label>Judul Utama E-Sertifikat</label><input class="input" name="cert_judul" value="' + esc(cfg.cert_judul || 'SERTIFIKAT PENYELESAIAN KURIKULUM KTI') + '"></div>' +
          '<div class="field"><label>Syarat Minimal Progres Silabus Terbuka Otomatis (%)</label><input class="input mono" type="number" min="10" max="100" name="min_progres_sertifikat" value="' + esc(cfg.min_progres_sertifikat || '100') + '"></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="field"><label>Teks Pembuka (di atas Nama Mahasiswa)</label><textarea class="textarea" style="min-height:64px" name="cert_teks_pembuka">' + esc(cfg.cert_teks_pembuka || '') + '</textarea></div>' +
          '<div class="field"><label>Teks Penutup (di bawah NIM/Prodi)</label><textarea class="textarea" style="min-height:64px" name="cert_teks_penutup">' + esc(cfg.cert_teks_penutup || '') + '</textarea></div>' +
        '</div>' +
        '<div class="grid-3">' +
          '<div class="field"><label>Nama Pejabat Penanda Tangan</label><input class="input" name="cert_pejabat_nama" value="' + esc(cfg.cert_pejabat_nama || p0.nama || '') + '"></div>' +
          '<div class="field"><label>Jabatan Pejabat</label><input class="input" name="cert_pejabat_jabatan" value="' + esc(cfg.cert_pejabat_jabatan || p0.jabatan || '') + '"></div>' +
          '<div class="field"><label>NIP Pejabat</label><input class="input mono" name="cert_pejabat_nip" value="' + esc(cfg.cert_pejabat_nip || p0.nip || '') + '"></div>' +
        '</div>' +
        '<button class="btn btn-primary btn-sm" type="submit">' + Ikon('check-circle', 15) + ' Simpan Pengaturan E-Sertifikat A4</button>' +
      '</form>' +
    '</div>' +

    '<div class="grid-2">' +
      '<div class="card">' +
        '<h3 class="card-title"><span>Antrean Persetujuan Surat &amp; Formulir (' + antrean.length + ')</span></h3>' +
        (antrean.length ? antrean.map(function (d) {
          return '<div style="padding:12px;border:1px solid var(--border-soft);border-radius:14px;margin-bottom:10px;background:var(--surface-alt)">' +
            '<div style="display:flex;justify-content:space-between;gap:8px"><strong>' + esc(d.template_nama) + '</strong><span class="badge badge-warning">MENUNGGU TTD</span></div>' +
            '<div style="font-size:12px;color:var(--ink-muted);margin:4px 0 10px">Pemohon: ' + esc(d.pemohon_nama) + ' (' + esc(d.pemohon_email) + ')</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<button class="btn btn-success btn-xs" data-act="open-sign-doc" data-id="' + esc(d.dok_id) + '">' + Ikon('check-circle', 14) + ' Setujui &amp; Terbitkan (PIN / Bypass)</button>' +
              '<button class="btn btn-danger btn-xs" data-act="reject-doc" data-id="' + esc(d.dok_id) + '">Tolak</button>' +
            '</div>' +
          '</div>';
        }).join('') : '<p style="font-size:12.5px;color:var(--ink-muted);margin:0">Tidak ada dokumen surat/formulir yang menunggu tanda tangan pejabat saat ini.</p>') +
      '</div>' +

      '<div class="card">' +
        '<h3 class="card-title"><span>Pejabat Penanda Tangan &amp; PIN 6 Digit</span></h3>' +
        '<form data-submit="save-pejabat">' +
          '<input type="hidden" name="pejabat_id" value="' + esc(p0.pejabat_id) + '">' +
          '<div class="field"><label>Nama Pejabat</label><input class="input" name="nama" required value="' + esc(p0.nama) + '" placeholder="Dr. Nama Pejabat, M.Hum."></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label>NIP</label><input class="input" name="nip" value="' + esc(p0.nip) + '"></div>' +
            '<div class="field"><label>Jabatan</label><input class="input" name="jabatan" value="' + esc(p0.jabatan) + '"></div>' +
          '</div>' +
          '<div class="grid-2">' +
            '<div class="field"><label>Email Google Pejabat</label><input class="input" type="email" name="email_google" required value="' + esc(p0.email_google) + '"></div>' +
            '<div class="field"><label>Atur PIN Baru (6 Digit Angka)</label><input class="input mono" type="password" name="pin" maxlength="6" pattern="\\d{6}" placeholder="' + (p0.pin_terpasang ? 'PIN terpasang (kosongkan jika tetap)' : '6 digit angka') + '"></div>' +
          '</div>' +
          '<button class="btn btn-primary btn-sm" type="submit">Simpan Pejabat &amp; Hash PIN</button>' +
        '</form>' +
      '</div>' +
    '</div>' +

    '<div class="card">' +
      '<h3 class="card-title"><span>Pindai &amp; Daftarkan Template Google Docs / Slides / Sheets ({{...}})</span></h3>' +
      '<form data-submit="scan-doc-template" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end">' +
        '<div class="field" style="flex:1;min-width:220px;margin:0"><label>URL / File ID Google Docs, Slides, atau Sheets</label><input class="input" name="file_id" required placeholder="https://docs.google.com/document/d/..."></div>' +
        '<div class="field" style="width:140px;margin:0"><label>Jenis File</label><select class="select" name="jenis_google"><option value="DOCS">Google Docs</option><option value="SLIDES">Google Slides</option><option value="SHEETS">Google Sheets</option></select></div>' +
        '<button class="btn btn-soft" type="submit">' + Ikon('search', 15) + ' Pindai Placeholder</button>' +
      '</form>' +
      (S.scannedDocSchema ? '<div style="margin-top:12px;padding:12px;background:var(--primary-tint);border-radius:14px;font-size:12.5px">Ditemukan <strong>' + S.scannedDocSchema.skema.length + '</strong> field dinamis: ' +
        S.scannedDocSchema.skema.map(function (f) { return '<span class="badge badge-violet" style="margin:2px">{{' + esc(f.kunci) + '}}</span>'; }).join('') +
      '</div>' : '') +
    '</div>';
  }

  function renderAdminStrukEditor(S) {
    var list = S.strukTemplates || [];
    var jenis = S.adminStrukJenis || (list[0] ? list[0].jenis : 'bukti_progres');
    var cur = list.find(function (t) { return t.jenis === jenis; }) || list[0];
    var isi = S.adminStrukDraft !== null && S.adminStrukDraft !== undefined ? S.adminStrukDraft : (cur ? cur.isi : '');
    var lebar = S.adminStrukLebar || (cur ? cur.lebar : 58);

    var sampleData = {
      NAMA_MAHASISWA: 'Nabila Azzahra', NIM: '220101120014', ANGKATAN: '2022',
      TANGGAL: new Date().toLocaleDateString('id-ID'), TOTAL_MODUL: '6',
      MATERI_SELESAI: '15', TOTAL_MATERI: '18', PERSENTASE: '83',
      JUMLAH_OUTLINE: '2', STATUS_KELAYAKAN: 'LAYAK SERTIFIKAT',
      SESI_KE: '4', PEMBIMBING: 'Dr. Ahmad Syadzali', TOPIK_BIMBINGAN: 'Revisi Bab III Metode',
      NOMOR_SURAT: '001/SERT/IPII-FTK/IV/2026', NAMA_PEJABAT: 'Kaprodi IPII FTK',
      KODE_BUKTI: 'EDK-8841A9C2F', URL_VERIFIKASI: '#verifikasi/EDK-8841A9C2F', HMAC_SINGKAT: 'A94F8C21E07B'
    };

    return '<div class="grid-2">' +
      '<div class="card">' +
        '<h3 class="card-title"><span>Editor Direktif Bukti Thermal &amp; QR</span><span class="badge badge-violet">v' + (cur ? cur.versi : 1) + '</span></h3>' +
        '<div class="grid-2">' +
          '<div class="field"><label>Jenis Template</label><select class="select" data-change="admin-struk-jenis">' +
            list.map(function (t) { return '<option value="' + esc(t.jenis) + '"' + (t.jenis === jenis ? ' selected' : '') + '>' + esc(t.nama) + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="field"><label>Lebar Kertas Thermal</label><select class="select" data-change="admin-struk-lebar">' +
            '<option value="58"' + (Number(lebar) === 58 ? ' selected' : '') + '>58 mm (32 karakter)</option>' +
            '<option value="80"' + (Number(lebar) === 80 ? ' selected' : '') + '>80 mm (48 karakter)</option>' +
          '</select></div>' +
        '</div>' +
        '<div class="field"><label>Isi Direktif (<span class="mono">[C] [B] [BIG] [LR]kiri|kanan [HR] [QR] [BAR] [CUT]</span>)</label>' +
          '<textarea class="textarea mono" style="min-height:260px;font-size:12px" data-input="admin-struk-isi">' + esc(isi) + '</textarea>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button class="btn btn-primary btn-sm" data-act="save-struk-template">Simpan Versi Baru</button>' +
          '<button class="btn btn-ghost btn-sm" data-act="reset-struk-template">Reset Bawaan</button>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<h3 class="card-title"><span>Pratinjau Langsung 1:1 (' + lebar + 'mm)</span></h3>' +
        '<div class="struk-stage">' + root.EduKTIStruk.renderHtml(isi, sampleData, lebar) + '</div>' +
      '</div>' +
    '</div>';
  }

  function renderAdminMigrasiKeamanan(S) {
    var sec = S.adminSecrets || {};
    var mig = S.migrasiResult || null;

    return '<div class="grid-2">' +
      '<div class="card">' +
        '<h3 class="card-title"><span>Konfigurasi OAuth &amp; Rahasia (Script Properties)</span><span class="badge badge-success">Nol Rahasia Literal</span></h3>' +
        '<p style="font-size:12px;color:var(--ink-muted);margin:0 0 12px">Seluruh kredensial disimpan aman di <span class="mono">ScriptProperties</span> sisi server. Nilai rahasia tidak pernah tampil utuh di browser.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
          '<span class="badge ' + (sec.GOOGLE_CLIENT_ID_SET ? 'badge-success' : 'badge-warning') + '">Google OAuth: ' + (sec.GOOGLE_CLIENT_ID_SET ? 'Aktif' : 'Belum Diisi') + '</span>' +
          '<span class="badge badge-violet">SESSION_SECRET: ' + esc(sec.SESSION_SECRET_MASK || '••••••') + '</span>' +
          '<span class="badge badge-muted">DOC_HMAC: ' + esc(sec.DOC_HMAC_SECRET_MASK || '••••••') + '</span>' +
        '</div>' +
        '<form data-submit="save-secret-batch">' +
          '<div class="field"><label>Google OAuth 2.0 Client ID (Publik)</label><input class="input mono" name="GOOGLE_CLIENT_ID" value="' + esc(sec.GOOGLE_CLIENT_ID || '') + '" placeholder="123456789-xxxx.apps.googleusercontent.com"></div>' +
          '<div class="field"><label>Daftar Email Admin (pisahkan koma)</label><input class="input" name="ADMIN_EMAILS" value="' + esc(sec.ADMIN_EMAILS || '') + '" placeholder="dosen1@uin-antasari.ac.id, kaprodi@uin-antasari.ac.id"></div>' +
          '<div class="field"><label>URL Publik Aplikasi (untuk tautan QR Verifikasi)</label><input class="input" name="APP_PUBLIC_URL" value="' + esc(sec.APP_PUBLIC_URL || '') + '" placeholder="https://sites.google.com/view/edukti-ipii atau https://username.github.io/edukti"></div>' +
          '<div class="field"><label>URL PDF Pedoman FTK 2022 di Google Drive (Opsional)</label><input class="input" name="PEDOMAN_FTK_URL" value="' + esc(sec.PEDOMAN_FTK_URL || '') + '" placeholder="https://drive.google.com/file/d/..."></div>' +
          '<div class="field"><label>Ganti Sandi Akses Darurat Admin (Opsional, min. 8 karakter)</label><input class="input" type="password" name="EMERGENCY_PASS_NEW" placeholder="Kosongkan jika tidak ingin mengganti sandi darurat"></div>' +
          '<button class="btn btn-primary btn-sm" type="submit">' + Ikon('lock', 15) + ' Simpan ke Script Properties</button>' +
        '</form>' +
      '</div>' +

      '<div class="card">' +
        '<h3 class="card-title"><span>Migrasi &amp; Delta-Sync Spreadsheet (gas-migrasi-database)</span></h3>' +
        '<p style="font-size:12.5px;color:var(--ink-muted);margin:0 0 12px">Tarik data dari Spreadsheet EduKTI versi lama (v1/v2) secara <strong>read-only</strong> tanpa mengubah file lama. Wajib jalankan <strong>Pindai (Dry-Run)</strong> terlebih dahulu.</p>' +
        '<div class="field"><label>ID atau URL Google Sheets Sumber</label><input class="input mono" id="mig-source-input" value="' + esc(S.migSource || '') + '" placeholder="https://docs.google.com/spreadsheets/d/..."></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
          '<button class="btn btn-soft btn-sm" data-act="mig-pindai">' + Ikon('search', 15) + ' 1. Pindai (Dry-Run Aman)</button>' +
          '<button class="btn btn-primary btn-sm" data-act="mig-eksekusi"' + (mig && mig.dryRun ? '' : ' disabled') + '>' + Ikon('database', 15) + ' 2. Eksekusi Delta-Sync</button>' +
        '</div>' +
        (mig ? '<div style="padding:12px;border-radius:14px;background:var(--surface-alt);border:1px solid var(--border-soft)">' +
          '<div style="font-size:12.5px;font-weight:800;margin-bottom:8px">' + (mig.dryRun ? 'Hasil Pindai Dry-Run' : 'Migrasi Selesai Dieksekusi') + ': ' + esc(mig.sumberNama) + '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' +
            '<span class="badge badge-success">Baru: ' + mig.ringkasan.baru + '</span>' +
            '<span class="badge badge-violet">Diperbarui: ' + mig.ringkasan.diperbarui + '</span>' +
            '<span class="badge badge-muted">Dilewati: ' + mig.ringkasan.dilewati + '</span>' +
            '<span class="badge badge-danger">Anomali: ' + mig.ringkasan.anomali + '</span>' +
          '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tabel Target</th><th>Sheet Sumber</th><th>Baru</th><th>Update</th><th>Lewat</th></tr></thead><tbody>' +
            mig.laporan.map(function (l) {
              return '<tr><td><strong>' + esc(l.tabel) + '</strong></td><td class="mono">' + esc(l.sheetSumber) + '</td><td>' + l.baru + '</td><td>' + l.diperbarui + '</td><td>' + l.dilewati + '</td></tr>';
            }).join('') +
          '</tbody></table></div>' +
        '</div>' : '') +
      '</div>' +
    '</div>';
  }

  root.EduKTIAdminViews = {
    render: function (S) {
      var tab = S.adminTab || 'analytics';
      var tabs = [
        ['analytics', 'bar-chart', 'Statistik'],
        ['branding', 'palette', 'Branding & Tampilan'],
        ['curriculum', 'book-open', 'Kurikulum'],
        ['quiz', 'help-circle', 'Evaluasi & Soal'],
        ['users', 'users', 'Impor Mahasiswa'],
        ['doc', 'award', 'Sertifikat A4 & Doc'],
        ['struk', 'printer', 'Bukti Thermal'],
        ['system', 'settings', 'Migrasi & Rahasia']
      ];
      var body = '';
      if (tab === 'analytics') body = renderAdminAnalytics(S);
      else if (tab === 'branding') body = renderAdminBranding(S);
      else if (tab === 'curriculum') body = renderAdminCurriculum(S);
      else if (tab === 'quiz') body = renderAdminQuiz(S);
      else if (tab === 'users') body = renderAdminUsersImport(S);
      else if (tab === 'doc') body = renderAdminDocEngine(S);
      else if (tab === 'struk') body = renderAdminStrukEditor(S);
      else body = renderAdminMigrasiKeamanan(S);

      return '<div class="page-wrap">' +
        '<div class="page-head">' +
          '<div><h1>Panel Pengelola Kurikulum &amp; Kustomisasi</h1><p>Kelola identitas web app, pantau capaian mahasiswa, kurikulum, soal evaluasi pembelajaran, impor massal CSV/Excel, template E-Sertifikat A4, dan keamanan sistem.</p></div>' +
          '<button class="btn btn-ghost btn-sm" data-act="refresh-admin">' + Ikon('refresh', 15) + ' Segarkan Data</button>' +
        '</div>' +
        '<div class="subnav-pills">' +
          tabs.map(function (t) {
            return '<button class="subnav-btn' + (tab === t[0] ? ' active' : '') + '" data-act="admin-tab" data-tab="' + t[0] + '">' + Ikon(t[1], 15) + ' ' + t[2] + '</button>';
          }).join('') +
        '</div>' +
        body +
      '</div>';
    }
  };
})(window);
