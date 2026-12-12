/**
 * ============================================================================
 * EDUKTI IPII ANTASARI — js/api.js
 * Klien Performa Tinggi (gas-scale-turbo2 + gas-instant-ux + gas-spa-iframe):
 * - SafeStore (fallback in-memory otomatis agar 100% aman dalam iframe Google Sites)
 * - Dual Transport: POST text/plain anti-CORS | google.script.run | DemoBackend
 * - SWR 30 detik + Dedupe in-flight + Write Epoch + Auto-Batcher same-tick
 * - SessionStorage F5 Zero-Wait Boot & Prefetch idle/intent
 * ============================================================================
 */
(function (root) {
  'use strict';

  // --- SafeStore: anti SecurityError pada iframe sandboxed Google Sites ---
  var _memSess = {};
  var _memLocal = {};

  function safeGet(kind, k) {
    try {
      var st = kind === 'local' ? window.localStorage : window.sessionStorage;
      return st.getItem(k);
    } catch (e) {
      return (kind === 'local' ? _memLocal : _memSess)[k] || null;
    }
  }
  function safeSet(kind, k, v) {
    try {
      var st = kind === 'local' ? window.localStorage : window.sessionStorage;
      st.setItem(k, String(v));
    } catch (e) {
      (kind === 'local' ? _memLocal : _memSess)[k] = String(v);
    }
  }
  function safeDel(kind, k) {
    try {
      var st = kind === 'local' ? window.localStorage : window.sessionStorage;
      st.removeItem(k);
    } catch (e) {
      delete (kind === 'local' ? _memLocal : _memSess)[k];
    }
  }

  root.SafeStore = {
    getSess: function (k) { return safeGet('sess', k); },
    setSess: function (k, v) { safeSet('sess', k, v); },
    delSess: function (k) { safeDel('sess', k); },
    getLocal: function (k) { return safeGet('local', k); },
    setLocal: function (k, v) { safeSet('local', k, v); },
    delLocal: function (k) { safeDel('local', k); }
  };

  function getApiUrl() {
    var cfg = root.EDUKTI_CONFIG || {};
    var u = String(cfg.GAS_API_URL || '').trim();
    if (!u || u.indexOf('GANTI_URL') === 0 || u.indexOf('http') !== 0) return '';
    return u;
  }

  function hasGasHtmlService() {
    return typeof root.google !== 'undefined' && root.google && root.google.script && root.google.script.run;
  }

  function isDemoMode() {
    var tok = safeGet('sess', 'EDUKTI_TOKEN') || '';
    if (tok.indexOf('DEMO_') === 0) return true;
    return !getApiUrl() && !hasGasHtmlService();
  }

  // --- Transport Low-Level ---
  function kirimMentah(payload) {
    var useDemo = isDemoMode() || payload.aksi === 'auth.demo';
    if (useDemo && root.EduKTIDemo) {
      return Promise.resolve(root.EduKTIDemo.handle(payload));
    }
    if (hasGasHtmlService() && !getApiUrl()) {
      return new Promise(function (resolve, reject) {
        root.google.script.run
          .withSuccessHandler(function (res) { resolve(res); })
          .withFailureHandler(function (err) { reject(new Error(err && err.message ? err.message : 'Gagal menghubungi server Apps Script.')); })
          .apiCall(JSON.stringify(payload));
      });
    }
    var url = getApiUrl();
    if (!url) {
      return Promise.resolve(root.EduKTIDemo ? root.EduKTIDemo.handle(payload) : { ok: false, pesan: 'GAS_API_URL belum diisi.' });
    }
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  // --- SWR Cache, Dedupe, Write Epoch & Same-Tick Auto-Batcher ---
  var SWR_TTL_MS = 30000;
  var _cache = {};
  var _inflight = {};
  var _writeEpoch = 0;
  var _batchQueue = [];
  var _batchScheduled = false;
  var _stats = { lastMs: 0, lastCached: false, totalCalls: 0 };

  function keyOf(aksi, data) {
    return aksi + ':' + JSON.stringify(data || {});
  }

  function uidScope() {
    return safeGet('sess', 'EDUKTI_UID') || 'ANON';
  }

  function persistSwr(k, val) {
    try {
      safeSet('sess', 'SWR:' + uidScope() + ':' + k, JSON.stringify({ t: Date.now(), d: val }));
    } catch (e) {}
  }

  function readPersistedSwr(k) {
    try {
      var raw = safeGet('sess', 'SWR:' + uidScope() + ':' + k);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (Date.now() - obj.t > 10 * 60 * 1000) return null;
      return obj;
    } catch (e) { return null; }
  }

  function flushBatch() {
    _batchScheduled = false;
    var items = _batchQueue.splice(0, _batchQueue.length);
    if (!items.length) return;
    if (items.length === 1) {
      var s = items[0];
      kirimMentah({ aksi: s.aksi, data: s.data, token: safeGet('sess', 'EDUKTI_TOKEN') || '' })
        .then(function (res) {
          _stats.lastMs = res.ms || 0; _stats.lastCached = !!res.cached; _stats.totalCalls++;
          if (res.tokenBaru) safeSet('sess', 'EDUKTI_TOKEN', res.tokenBaru);
          if (!res.ok) s.reject(new Error(res.pesan || 'Permintaan gagal.'));
          else s.resolve(res.data);
        })
        .catch(s.reject);
      return;
    }

    var token = safeGet('sess', 'EDUKTI_TOKEN') || '';
    var daftar = items.map(function (it) { return { aksi: it.aksi, data: it.data }; });
    kirimMentah({ aksi: 'batch', daftar: daftar, token: token })
      .then(function (res) {
        _stats.lastMs = res.ms || 0; _stats.totalCalls++;
        if (res.tokenBaru) safeSet('sess', 'EDUKTI_TOKEN', res.tokenBaru);
        if (!res.ok || !Array.isArray(res.hasil)) {
          var err = new Error(res.pesan || 'Batch gagal.');
          items.forEach(function (it) { it.reject(err); });
          return;
        }
        items.forEach(function (it, idx) {
          var sub = res.hasil[idx];
          if (sub && sub.ok) it.resolve(sub.data);
          else it.reject(new Error((sub && sub.pesan) || 'Aksi gagal.'));
        });
      })
      .catch(function (err) {
        items.forEach(function (it) { it.reject(err); });
      });
  }

  function enqueueRead(aksi, data) {
    return new Promise(function (resolve, reject) {
      _batchQueue.push({ aksi: aksi, data: data || {}, resolve: resolve, reject: reject });
      if (!_batchScheduled) {
        _batchScheduled = true;
        Promise.resolve().then(flushBatch);
      }
    });
  }

  var Data = {
    isDemo: isDemoMode,
    hasLiveApi: function () { return !!getApiUrl() || hasGasHtmlService(); },
    stats: function () { return _stats; },

    token: function () { return safeGet('sess', 'EDUKTI_TOKEN') || ''; },
    setSession: function (token, user) {
      safeSet('sess', 'EDUKTI_TOKEN', token);
      if (user && user.user_id) safeSet('sess', 'EDUKTI_UID', user.user_id);
      if (user) safeSet('sess', 'EDUKTI_USER', JSON.stringify(user));
    },
    clearSession: function () {
      safeDel('sess', 'EDUKTI_TOKEN');
      safeDel('sess', 'EDUKTI_UID');
      safeDel('sess', 'EDUKTI_USER');
      _cache = {};
      _inflight = {};
    },

    /**
     * Baca data dengan SWR 30s + dedupe in-flight + proteksi write epoch.
     */
    get: function (aksi, data, opts) {
      opts = opts || {};
      var k = keyOf(aksi, data);
      var now = Date.now();
      var cached = _cache[k] || readPersistedSwr(k);

      if (!opts.force && cached && (now - cached.t) < SWR_TTL_MS) {
        _cache[k] = cached;
        return Promise.resolve(cached.d);
      }

      if (_inflight[k]) return _inflight[k];

      var epochStart = _writeEpoch;
      var p = enqueueRead(aksi, data).then(function (val) {
        delete _inflight[k];
        if (epochStart === _writeEpoch) {
          _cache[k] = { t: Date.now(), d: val };
          persistSwr(k, val);
        }
        return val;
      }).catch(function (err) {
        delete _inflight[k];
        throw err;
      });

      _inflight[k] = p;

      // Jika ada data stale di cache & caller menerima onFresh callback -> kembalikan instan!
      if (!opts.force && cached && typeof opts.onFresh === 'function') {
        p.then(function (fresh) { opts.onFresh(fresh); }).catch(function () {});
        return Promise.resolve(cached.d);
      }
      return p;
    },

    /**
     * Tulis/mutasi dengan dukungan _sesudah (tulis + baca dalam 1 roundtrip) & invalidasi cache.
     */
    write: function (aksi, data, sesudah) {
      _writeEpoch++;
      var payload = {
        aksi: aksi,
        data: data || {},
        token: safeGet('sess', 'EDUKTI_TOKEN') || ''
      };
      if (Array.isArray(sesudah) && sesudah.length) payload._sesudah = sesudah;

      return kirimMentah(payload).then(function (res) {
        _stats.lastMs = res.ms || 0;
        _stats.lastCached = !!res.cached;
        _stats.totalCalls++;
        if (res.tokenBaru) safeSet('sess', 'EDUKTI_TOKEN', res.tokenBaru);
        if (!res.ok) throw new Error(res.pesan || 'Operasi gagal.');
        _cache = {};
        if (res._sesudah) {
          for (var fa in res._sesudah) {
            if (!res._sesudah[fa]._err) {
              var fk = keyOf(fa, {});
              _cache[fk] = { t: Date.now(), d: res._sesudah[fa] };
              persistSwr(fk, res._sesudah[fa]);
            }
          }
        }
        return res;
      });
    },

    /**
     * Prefetch latar belakang saat idle atau niat klik (hover/touchstart/focusin).
     */
    prefetch: function (aksi, data) {
      if (!Data.token()) return;
      var k = keyOf(aksi, data);
      if (_cache[k] && (Date.now() - _cache[k].t) < SWR_TTL_MS) return;
      if (_inflight[k]) return;
      Data.get(aksi, data).catch(function () {});
    },

    /**
     * Warm-up ping ringan ke endpoint GAS saat pertama kali halaman dibuka.
     */
    warmup: function () {
      var u = getApiUrl();
      if (!u) return;
      fetch(u + '?w=inti', { method: 'GET', mode: 'no-cors' }).catch(function () {});
    }
  };

  root.EduKTIApi = Data;
})(window);
