/**
 * PTSP interactive labs. Each lab is self-contained and guarded:
 * if its elements are absent it simply does nothing.
 * Labs: hero sampler · Venn · Bayes · entropy/capacity ·
 * distribution playground · transformations · queues ·
 * joint Gaussian · CLT · ensemble · correlation ·
 * Shannon–Fano · Wiener–Khinchin · ergodicity · denoising ·
 * probability of error · LTI system · thermal/shot noise.
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = MQ.matches;

  /* ---------- maths helpers ---------- */
  function randn() { // Box–Muller
    var u = 0, v = 0;
    while (u === 0) u = Math.random();
    v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function erfApprox(x) { // Abramowitz–Stegun 7.1.26
    var s = Math.sign(x); x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  var erfc = function (x) {
    if (x < 2.5) return Math.max(0, 1 - erfApprox(x));
    // asymptotic series (optimal truncation) — keeps relative accuracy in the far tail
    var sum = 1, term = 1, x2 = x * x;
    for (var m = 1; m <= 12; m++) {
      var next = term * (-(2 * m - 1) / (2 * x2));
      if (Math.abs(next) >= Math.abs(term)) break;
      sum += next; term = next;
    }
    return Math.exp(-x2) / (x * Math.sqrt(Math.PI)) * sum;
  };
  var Q = function (x) { return 0.5 * erfc(x / Math.SQRT2); };
  function gaussPdf(x, mu, sig) { return Math.exp(-((x - mu) * (x - mu)) / (2 * sig * sig)) / (sig * Math.sqrt(2 * Math.PI)); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function fmt(v, d) { return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }

  /* ---------- canvas helpers ---------- */
  var INK = '#0c1118', GRID = 'rgba(243,237,228,0.07)', AXIS = 'rgba(243,237,228,0.22)';
  var AMBER = '#f0a45c', CYAN = '#7dd3e0', MUT = '#8a8277';
  function ctxOf(cv) {
    if (!cv) return null;
    var w = cv.clientWidth || 600, h = cv.clientHeight || 200;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var key = w + 'x' + h + '@' + dpr;
    if (cv._k !== key) {
      cv._k = key; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    var c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    c.fillStyle = INK; c.fillRect(0, 0, w, h);
    return { c: c, W: w, H: h };
  }
  // margins -> mapper. opts: {grid:bool}
  function axes(g, m, xmin, xmax, ymin, ymax) {
    var pw = g.W - m.l - m.r, ph = g.H - m.t - m.b;
    g.c.strokeStyle = GRID; g.c.lineWidth = 1;
    for (var i = 0; i <= 4; i++) {
      var gx = m.l + pw * i / 4, gy = m.t + ph * i / 4;
      g.c.beginPath(); g.c.moveTo(gx, m.t); g.c.lineTo(gx, m.t + ph); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(m.l, gy); g.c.lineTo(m.l + pw, gy); g.c.stroke();
    }
    g.c.strokeStyle = AXIS;
    if (xmin < 0 && xmax > 0) { var zx = m.l + pw * (0 - xmin) / (xmax - xmin); g.c.beginPath(); g.c.moveTo(zx, m.t); g.c.lineTo(zx, m.t + ph); g.c.stroke(); }
    if (ymin < 0 && ymax > 0) { var zy = m.t + ph * (ymax - 0) / (ymax - ymin); g.c.beginPath(); g.c.moveTo(m.l, zy); g.c.lineTo(m.l + pw, zy); g.c.stroke(); }
    return {
      X: function (x) { return m.l + pw * (x - xmin) / (xmax - xmin); },
      Y: function (y) { return m.t + ph * (ymax - y) / (ymax - ymin); },
      pw: pw, ph: ph, m: m
    };
  }
  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
  }
  function label(c, txt, x, y, color, align) {
    c.fillStyle = color || MUT; c.font = '10px "JetBrains Mono", monospace';
    c.textAlign = align || 'left'; c.fillText(txt, x, y); c.textAlign = 'left';
  }
  function segSingle(attr, cb) {
    document.querySelectorAll('[' + attr + ']').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.parentElement.querySelectorAll('[' + attr + ']');
        group.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        cb(btn.getAttribute(attr), btn);
      });
    });
  }

  /* ============================================================
     HERO — pointer-steered Gaussian sampler
     ============================================================ */
  (function hero() {
    var cv = $('heroCv'); if (!cv) return;
    var mu = 0, sig = 1, tMu = 0, tSig = 1;
    cv.addEventListener('pointermove', function (e) {
      var r = cv.getBoundingClientRect();
      tMu = -2 + 4 * ((e.clientX - r.left) / r.width);
      tSig = clamp(0.35 + 1.7 * (1 - (e.clientY - r.top) / r.height), 0.35, 2);
    });
    cv.addEventListener('pointerleave', function () { tMu = 0; tSig = 1; });
    function draw(ts) {
      var g = ctxOf(cv); if (!g) return;
      if (!reduced) {
        if (!cv.matches(':hover')) { tMu = Math.sin(ts / 2600) * 1.3; tSig = 1 + Math.sin(ts / 3800) * 0.35; }
        mu += (tMu - mu) * 0.06; sig += (tSig - sig) * 0.06;
      }
      var ax = axes(g, { l: 38, r: 14, t: 16, b: 26 }, -4.2, 4.2, 0, 0.85);
      var N = 1400, bins = 42, counts = new Array(bins).fill(0);
      var bw = 8.4 / bins;
      for (var i = 0; i < N; i++) {
        var x = mu + sig * randn();
        if (x >= -4.2 && x < 4.2) counts[Math.floor((x + 4.2) / bw)]++;
      }
      var scale = N * bw;
      g.c.fillStyle = 'rgba(240,164,92,0.55)';
      for (var b = 0; b < bins; b++) {
        var hgt = (counts[b] / scale) * ax.ph;
        g.c.fillRect(ax.X(-4.2 + b * bw) + 1, ax.Y(0) - hgt, Math.max(1, ax.pw / bins - 2), hgt);
      }
      g.c.strokeStyle = CYAN; g.c.lineWidth = 2; g.c.beginPath();
      for (var s = 0; s <= 160; s++) {
        var xx = -4.2 + 8.4 * s / 160;
        var px = ax.X(xx), py = ax.Y(gaussPdf(xx, mu, sig));
        if (s === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      label(g.c, 'sample histogram (amber) → true PDF (cyan)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'μ = ' + fmt(mu, 2) + '  σ = ' + fmt(sig, 2), ax.m.l + 2, g.H - 8, AMBER);
    }
    if (reduced) { draw(0); }
    else { (function loop(ts) { if (visible(cv)) draw(ts || 0); requestAnimationFrame(loop); })(0); }
  })();

  /* ============================================================
     UNIT 1 — Venn, Bayes, entropy
     ============================================================ */
  (function venn() {
    var slider = $('vennOverlap'); if (!slider) return;
    var PA = 0.55, PB = 0.45;
    var circB = $('vennB'), lab = $('vennJointLabel');
    function update() {
      var pab = parseFloat(slider.value);
      $('vennOverlapVal').textContent = fmt(pab, 2);
      var bcx = 218 - pab * 200; // more overlap -> B slides left
      if (circB) circB.setAttribute('cx', bcx);
      if (lab) lab.setAttribute('x', (118 + bcx) / 2);
      $('vennCondB').textContent = PB ? fmt(pab / PB, 2) : '—';
      $('vennCondA').textContent = PA ? fmt(pab / PA, 2) : '—';
      var gap = Math.abs(pab - PA * PB);
      $('vennVerdict').textContent = gap < 0.02 ? 'Yes — independent ✓' : 'No — dependent';
      $('vennVerdict').style.color = gap < 0.02 ? '#9fdcc2' : '';
    }
    slider.addEventListener('input', update); update();
    document.querySelectorAll('[data-venn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        btn.classList.toggle('is-on');
        var on = btn.classList.contains('is-on');
        var a = $('vennA'), b = $('vennB'), ab = $('vennJointLabel');
        if (btn.getAttribute('data-venn') === 'A' && a) a.classList.toggle('is-dim', !on);
        if (btn.getAttribute('data-venn') === 'B' && b) b.classList.toggle('is-dim', !on);
        if (btn.getAttribute('data-venn') === 'AB' && ab) ab.style.opacity = on ? 1 : 0.15;
      });
    });
  })();

  (function bayes() {
    var prior = $('bayesPrior'); if (!prior) return;
    function pct(v) { return Math.round(v * 1000) / 10 + '%'; }
    function update() {
      var P = parseFloat(prior.value), SN = parseFloat($('bayesSens').value), SP = parseFloat($('bayesSpec').value);
      $('bayesPriorVal').textContent = pct(P);
      $('bayesSensVal').textContent = pct(SN);
      $('bayesSpecVal').textContent = pct(SP);
      var post = (SN * P) / (SN * P + (1 - SP) * (1 - P));
      $('bayesPost').textContent = pct(post);
      var N = 10000, D = P * N, noD = N - D;
      $('bayesTP').textContent = Math.round(SN * D);
      $('bayesFP').textContent = Math.round((1 - SP) * noD);
      $('bayesFN').textContent = Math.round((1 - SN) * D);
      $('bayesTN').textContent = Math.round(SP * noD);
    }
    [prior, $('bayesSens'), $('bayesSpec')].forEach(function (s) { if (s) s.addEventListener('input', update); });
    update();
  })();

  (function entropy() {
    var cv = $('entCv'); if (!cv) return;
    var slider = $('entP');
    function H(p) { if (p <= 0 || p >= 1) return 0; return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p); }
    function draw() {
      var p = parseFloat(slider.value);
      $('entPVal').textContent = fmt(p, 2);
      $('entH').textContent = fmt(H(p), 3);
      $('entCap').textContent = fmt(1 - H(p), 3);
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 34, r: 12, t: 14, b: 24 }, 0, 0.5, 0, 1.05);
      function curve(fn, color) {
        g.c.strokeStyle = color; g.c.lineWidth = 2; g.c.beginPath();
        for (var i = 0; i <= 120; i++) { var x = 0.5 * i / 120; var px = ax.X(x), py = ax.Y(fn(x)); i ? g.c.lineTo(px, py) : g.c.moveTo(px, py); }
        g.c.stroke();
      }
      curve(H, AMBER);
      curve(function (x) { return 1 - H(x); }, CYAN);
      g.c.strokeStyle = 'rgba(243,237,228,0.45)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(p), ax.m.t); g.c.lineTo(ax.X(p), ax.Y(0)); g.c.stroke(); g.c.setLineDash([]);
      g.c.fillStyle = '#f6f1e8';
      g.c.beginPath(); g.c.arc(ax.X(p), ax.Y(H(p)), 4, 0, 7); g.c.fill();
      g.c.beginPath(); g.c.arc(ax.X(p), ax.Y(1 - H(p)), 4, 0, 7); g.c.fill();
      label(g.c, 'H(p) amber · capacity 1−H(p) cyan', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'p→', ax.X(0.5), g.H - 8, MUT, 'right');
    }
    slider.addEventListener('input', draw);
    draw();
    window.addEventListener('resize', draw);
  })();

  /* ============================================================
     UNIT 2 — distribution playground, transforms, queue
     ============================================================ */
  var DIST = {
    gaussian: {
      name: 'Gaussian N(μ, σ²)', discrete: false,
      params: [
        { k: 'mu', label: 'Mean μ', min: -3, max: 3, step: 0.1, val: 0 },
        { k: 'sig', label: 'Std dev σ', min: 0.3, max: 3, step: 0.1, val: 1 }
      ],
      range: function (p) { return [p.mu - 4 * p.sig, p.mu + 4 * p.sig]; },
      pdf: function (x, p) { return gaussPdf(x, p.mu, p.sig); },
      cdf: function (x, p) { return Q((p.mu - x) / p.sig); },
      sample: function (p) { return p.mu + p.sig * randn(); },
      stats: function (p) { return { mean: p.mu, var: p.sig * p.sig, mode: p.mu }; },
      formula: function (p) { return 'f(x) = (1/σ√2π)·e<sup>−(x−μ)²/2σ²</sup> with μ=' + fmt(p.mu, 1) + ', σ=' + fmt(p.sig, 1) + '. Symmetric bell; ±2σ holds ≈95% of probability.'; }
    },
    binomial: {
      name: 'Binomial(n, p)', discrete: true,
      params: [
        { k: 'n', label: 'Trials n', min: 2, max: 40, step: 1, val: 12, int: true },
        { k: 'p', label: 'Success p', min: 0.05, max: 0.95, step: 0.05, val: 0.4 }
      ],
      pmf: function (k, p) {
        if (k < 0 || k > p.n) return 0;
        var c = 1; for (var i = 1; i <= k; i++) c = c * (p.n - k + i) / i;
        return c * Math.pow(p.p, k) * Math.pow(1 - p.p, p.n - k);
      },
      range: function (p) { return [-1, p.n + 1]; },
      sample: function (p) { var s = 0; for (var i = 0; i < p.n; i++) if (Math.random() < p.p) s++; return s; },
      stats: function (p) { return { mean: p.n * p.p, var: p.n * p.p * (1 - p.p), mode: Math.floor((p.n + 1) * p.p) }; },
      formula: function (p) { return 'P(X=k)=C(' + p.n + ',k)·' + fmt(p.p, 2) + '<sup>k</sup>·' + fmt(1 - p.p, 2) + '<sup>n−k</sup>. E.g. errors in a block of ' + p.n + ' bits.'; }
    },
    poisson: {
      name: 'Poisson(λ)', discrete: true,
      params: [{ k: 'lam', label: 'Rate λ (per interval)', min: 0.5, max: 20, step: 0.5, val: 5 }],
      pmf: function (k, p) { if (k < 0) return 0; var v = Math.exp(-p.lam); for (var i = 1; i <= k; i++) v *= p.lam / i; return v; },
      range: function (p) { return [-1, Math.ceil(p.lam + 4 * Math.sqrt(p.lam) + 2)]; },
      sample: function (p) { var L = Math.exp(-p.lam), k = 0, pr = 1; do { k++; pr *= Math.random(); } while (pr > L && k < 200); return k - 1; },
      stats: function (p) { return { mean: p.lam, var: p.lam, mode: Math.floor(p.lam) }; },
      formula: function (p) { return 'P(X=k) = e<sup>−λ</sup>λ<sup>k</sup>/k! with λ=' + fmt(p.lam, 1) + '. Mean = variance = λ. Arrivals, errors, photons.'; }
    },
    uniform: {
      name: 'Uniform[a, b]', discrete: false,
      params: [
        { k: 'a', label: 'Lower a', min: -5, max: 0, step: 0.5, val: -2 },
        { k: 'b', label: 'Upper b', min: 0.5, max: 5, step: 0.5, val: 3 }
      ],
      range: function (p) { return [p.a - 0.6, p.b + 0.6]; },
      width: function (p) { return Math.max(0.3, p.b - p.a); },
      pdf: function (x, p) { return (x >= p.a && x <= p.b) ? 1 / this.width(p) : 0; },
      cdf: function (x, p) { return clamp((x - p.a) / this.width(p), 0, 1); },
      sample: function (p) { return p.a + Math.random() * this.width(p); },
      stats: function (p) { var w = this.width(p); return { mean: (p.a + p.b) / 2, var: w * w / 12, mode: 'any (flat)' }; },
      formula: function (p) { return 'f(x) = 1/(b−a) on [' + fmt(p.a, 1) + ', ' + fmt(p.b, 1) + ']. Equal likelihood everywhere — quantisation & dither.'; }
    },
    exponential: {
      name: 'Exponential(λ)', discrete: false,
      params: [{ k: 'rate', label: 'Rate λ', min: 0.2, max: 3, step: 0.1, val: 1 }],
      range: function (p) { return [0, Math.min(14, 6 / p.rate)]; },
      pdf: function (x, p) { return x < 0 ? 0 : p.rate * Math.exp(-p.rate * x); },
      cdf: function (x, p) { return x < 0 ? 0 : 1 - Math.exp(-p.rate * x); },
      sample: function (p) { return -Math.log(1 - Math.random()) / p.rate; },
      stats: function (p) { return { mean: 1 / p.rate, var: 1 / (p.rate * p.rate), mode: 0 }; },
      formula: function (p) { return 'f(x)=λe<sup>−λx</sup>, λ=' + fmt(p.rate, 1) + '. Waiting times between Poisson events; memoryless.'; }
    },
    rayleigh: {
      name: 'Rayleigh(σ)', discrete: false,
      params: [{ k: 'sig', label: 'σ', min: 0.4, max: 3, step: 0.1, val: 1.2 }],
      range: function (p) { return [0, 4 * p.sig]; },
      pdf: function (x, p) { return x < 0 ? 0 : (x / (p.sig * p.sig)) * Math.exp(-(x * x) / (2 * p.sig * p.sig)); },
      cdf: function (x, p) { return x < 0 ? 0 : 1 - Math.exp(-(x * x) / (2 * p.sig * p.sig)); },
      sample: function (p) { return p.sig * Math.sqrt(-2 * Math.log(1 - Math.random())); },
      stats: function (p) { return { mean: p.sig * Math.sqrt(Math.PI / 2), var: (4 - Math.PI) / 2 * p.sig * p.sig, mode: p.sig }; },
      formula: function (p) { return 'f(r)=(r/σ²)e<sup>−r²/2σ²</sup>, σ=' + fmt(p.sig, 1) + '. Envelope of narrowband noise — wireless fading amplitude.'; }
    }
  };

  (function distPlayground() {
    var cv = $('distCv'); if (!cv) return;
    var cur = 'gaussian', mode = 'pdf';
    var P = {}, samples = null;
    DIST.gaussian.params.forEach(function (d) { P[d.k] = d.val; });
    function syncP(key) {
      var keep = {};
      DIST[key].params.forEach(function (d) { keep[d.k] = (P[d.k] !== undefined ? P[d.k] : d.val); });
      P = keep;
    }
    function buildParams() {
      var box = $('distParams'); box.innerHTML = '';
      DIST[cur].params.forEach(function (d) {
        var wrap = document.createElement('div'); wrap.className = 'ctl';
        wrap.innerHTML = '<label><span>' + d.label + '</span><output></output></label>' +
          '<input type="range" min="' + d.min + '" max="' + d.max + '" step="' + d.step + '" value="' + P[d.k] + '">';
        var inp = wrap.querySelector('input'), out = wrap.querySelector('output');
        out.textContent = d.int ? String(Math.round(P[d.k])) : fmt(P[d.k], d.step < 0.1 ? 2 : 1);
        inp.addEventListener('input', function () {
          P[d.k] = parseFloat(inp.value);
          out.textContent = d.int ? String(Math.round(P[d.k])) : fmt(P[d.k], d.step < 0.1 ? 2 : 1);
          samples = null; draw();
        });
        box.appendChild(wrap);
      });
    }
    function draw() {
      var D = DIST[cur];
      var g = ctxOf(cv); if (!g) return;
      var rg = D.range(P), xmin = rg[0], xmax = rg[1];
      var ymax;
      if (mode === 'cdf') ymax = 1.08;
      else if (D.discrete) { ymax = 0; for (var k = 0; k <= Math.floor(xmax); k++) ymax = Math.max(ymax, D.pmf(k, P)); ymax *= 1.25; }
      else { ymax = 0; for (var i = 0; i <= 120; i++) { var x = xmin + (xmax - xmin) * i / 120; ymax = Math.max(ymax, D.pdf(x, P)); } ymax *= 1.25; }
      var ax = axes(g, { l: 38, r: 14, t: 16, b: 28 }, xmin, xmax, 0, ymax);
      // sample histogram first (underlay)
      if (samples && samples.length) {
        var bins = 36, counts = new Array(bins).fill(0), bw = (xmax - xmin) / bins;
        samples.forEach(function (s) { var b = Math.floor((s - xmin) / bw); if (b >= 0 && b < bins) counts[b]++; });
        g.c.fillStyle = 'rgba(240,164,92,0.45)';
        var scaleN = samples.length * bw;
        var tgt = (mode === 'cdf') ? null : counts;
        if (tgt) for (var b2 = 0; b2 < bins; b2++) {
          var hh = (counts[b2] / scaleN) * ax.ph;
          g.c.fillRect(ax.X(xmin + b2 * bw) + 1, ax.Y(0) - hh, Math.max(1, ax.pw / bins - 2), hh);
        }
      }
      if (D.discrete) {
        var kmax = Math.floor(xmax);
        g.c.fillStyle = CYAN;
        var run = 0;
        for (var kk = 0; kk <= kmax; kk++) {
          var pv = D.pmf(kk, P); run += pv;
          if (mode === 'pdf') {
            var bh = pv * ax.ph / ymax;
            g.c.fillRect(ax.X(kk - 0.38), ax.Y(0) - bh, ax.X(kk + 0.38) - ax.X(kk - 0.38), bh);
          } else {
            g.c.strokeStyle = CYAN; g.c.lineWidth = 2; g.c.beginPath();
            g.c.moveTo(ax.X(kk - 0.5), ax.Y(run - pv)); g.c.lineTo(ax.X(kk - 0.5), ax.Y(run)); g.c.lineTo(ax.X(kk + 0.5), ax.Y(run)); g.c.stroke();
            g.c.fillStyle = CYAN; g.c.beginPath(); g.c.arc(ax.X(kk), ax.Y(run), 3, 0, 7); g.c.fill(); g.c.fillStyle = CYAN;
            label(g.c, String(kk), ax.X(kk), g.H - 12, MUT, 'center');
            continue;
          }
          label(g.c, String(kk), ax.X(kk), g.H - 12, MUT, 'center');
        }
      } else {
        g.c.strokeStyle = CYAN; g.c.lineWidth = 2.2; g.c.beginPath();
        for (var s2 = 0; s2 <= 220; s2++) {
          var xx2 = xmin + (xmax - xmin) * s2 / 220;
          var val = (mode === 'cdf') ? D.cdf(xx2, P) : D.pdf(xx2, P);
          var px = ax.X(xx2), py = ax.Y(clamp(val, 0, ymax));
          s2 ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
        }
        g.c.stroke();
        if (mode === 'pdf') { // shade under pdf
          g.c.lineTo(ax.X(xmax), ax.Y(0)); g.c.lineTo(ax.X(xmin), ax.Y(0)); g.c.closePath();
          g.c.fillStyle = 'rgba(125,211,224,0.13)'; g.c.fill();
        }
      }
      label(g.c, D.name + ' — ' + (mode === 'cdf' ? 'CDF F(x)=P(X≤x)' : (D.discrete ? 'PMF p(k)=P(X=k)' : 'PDF f(x)')), ax.m.l + 2, ax.m.t + 12, MUT);
      var st = D.stats(P);
      $('distMean').textContent = typeof st.mean === 'number' ? fmt(st.mean, 2) : st.mean;
      $('distVar').textContent = typeof st.var === 'number' ? fmt(st.var, 2) : st.var;
      $('distModeVal').textContent = typeof st.mode === 'number' ? fmt(st.mode, 2) : st.mode;
      $('distEmp').textContent = (samples && samples.length) ? fmt(samples.reduce(function (a, b) { return a + b; }, 0) / samples.length, 2) + ' (n=2000)' : '— draw samples';
      $('distFormula').innerHTML = D.formula(P);
    }
    segSingle('data-dist', function (name) { cur = name; syncP(name); samples = null; buildParams(); draw(); });
    segSingle('data-distmode', function (m) { mode = m; draw(); });
    $('sampleBtn').addEventListener('click', function () {
      var D = DIST[cur]; samples = [];
      for (var i = 0; i < 2000; i++) samples.push(D.sample(P));
      draw();
    });
    buildParams(); draw();
    window.addEventListener('resize', draw);
  })();

  (function transforms() {
    var cv = $('transCv'); if (!cv) return;
    var xs = []; for (var i = 0; i < 170; i++) xs.push(randn() * 1.25);
    var FNS = {
      id: { g: function (x) { return x; }, yr: [-3.4, 3.4], note: 'Identity: dots stay put — the density of Y is the density of X.' },
      square: { g: function (x) { return x * x; }, yr: [-0.6, 9.5], note: 'Y=X² folds negatives onto positives and crushes everything near 0 flat — density piles up at small Y. (Rayleigh & fading live here.)' },
      abs: { g: function (x) { return Math.abs(x); }, yr: [-0.4, 3.4], note: 'Y=|X| folds the left half onto the right: density doubles for y>0.' },
      exp: { g: function (x) { return Math.exp(x / 2); }, yr: [-0.4, 5.2], note: 'Y=e^{X/2} stretches the right tail and compresses the left — log-normal territory, multiplicative noise.' },
      cube: { g: function (x) { return x * x * x / 2; }, yr: [-12, 12], note: 'Y=X³/2 is flat near 0 (samples bunch) and steep in the tails (samples thin out) — the Jacobian 1/|g′| in action.' }
    };
    var cur = 'id';
    function draw() {
      var F = FNS[cur];
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 36, r: 12, t: 14, b: 24 }, -3.4, 3.4, F.yr[0], F.yr[1]);
      g.c.strokeStyle = 'rgba(180,154,224,0.75)'; g.c.lineWidth = 1.8; g.c.beginPath();
      for (var s = 0; s <= 140; s++) {
        var x = -3.4 + 6.8 * s / 140;
        var px = ax.X(x), py = ax.Y(F.g(x));
        s ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      }
      g.c.stroke();
      g.c.fillStyle = AMBER;
      xs.forEach(function (x) { g.c.beginPath(); g.c.arc(ax.X(x), ax.Y(F.g(x)), 2.6, 0, 7); g.c.fill(); });
      label(g.c, 'dot = one sample (X, g(X))', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'X →', ax.X(3.4), g.H - 8, MUT, 'right');
      $('transNote').textContent = F.note;
    }
    segSingle('data-trans', function (t) { cur = t; draw(); });
    draw(); window.addEventListener('resize', draw);
  })();

  (function queue() {
    var cv = $('qCv'); if (!cv) return;
    var ticks = [];
    function regen() {
      var lam = parseFloat($('qLam').value);
      ticks = []; var t = 0;
      while (t < 30) { t += -Math.log(1 - Math.random()) / lam; if (t < 30) ticks.push(t); }
    }
    function draw() {
      var lam = parseFloat($('qLam').value), mu = parseFloat($('qMu').value);
      $('qLamVal').textContent = fmt(lam, 1) + ' /s';
      $('qMuVal').textContent = fmt(mu, 1) + ' /s';
      var rho = lam / mu;
      $('qRho').textContent = fmt(rho, 2);
      var bar = $('qRhoBar');
      bar.style.width = clamp(rho * 100, 0, 100) + '%';
      bar.style.background = rho >= 1 ? '#e07a6a' : '';
      if (rho >= 1) {
        $('qL').textContent = '∞ (unstable)'; $('qW').textContent = '∞';
        $('qStatus').innerHTML = '<strong>λ ≥ μ: the queue grows without bound.</strong> Arrivals outpace service — add servers or shed load. Stability needs ρ &lt; 1.';
      } else {
        $('qL').textContent = fmt(rho / (1 - rho), 2) + ' packets';
        $('qW').textContent = fmt(1 / (mu - lam), 3) + ' s';
        $('qStatus').textContent = 'Poisson arrivals (exponential gaps, memoryless) + exponential service = M/M/1. Mean wait W = 1/(μ−λ) blows up as ρ→1 — keep headroom!';
      }
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 12, r: 12, t: 14, b: 26 }, 0, 30, 0, 1);
      g.c.strokeStyle = AXIS; g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(0.35)); g.c.lineTo(g.W - ax.m.r, ax.Y(0.35)); g.c.stroke();
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2;
      ticks.forEach(function (t) { g.c.beginPath(); g.c.moveTo(ax.X(t), ax.Y(0.78)); g.c.lineTo(ax.X(t), ax.Y(0.35)); g.c.stroke(); });
      g.c.fillStyle = AMBER;
      ticks.forEach(function (t) { g.c.beginPath(); g.c.arc(ax.X(t), ax.Y(0.78), 2.4, 0, 7); g.c.fill(); });
      label(g.c, 'packet arrivals over 30 s (Poisson, λ=' + fmt(lam, 1) + '/s)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'time →', ax.X(30), g.H - 8, MUT, 'right');
    }
    $('qLam').addEventListener('input', function () { regen(); draw(); });
    $('qMu').addEventListener('input', draw);
    regen(); draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     UNIT 3 — joint Gaussian scatter, CLT
     ============================================================ */
  (function joint() {
    var cv = $('jointCv'); if (!cv) return;
    var rho = 0.6, pts = [];
    function gen() {
      pts = [];
      for (var i = 0; i < 900; i++) {
        var x = randn(), z = randn();
        pts.push([x, rho * x + Math.sqrt(1 - rho * rho) * z]);
      }
      var mx = 0, my = 0;
      pts.forEach(function (p) { mx += p[0]; my += p[1]; });
      mx /= pts.length; my /= pts.length;
      var cxy = 0, cxx = 0, cyy = 0;
      pts.forEach(function (p) { cxy += (p[0] - mx) * (p[1] - my); cxx += (p[0] - mx) * (p[0] - mx); cyy += (p[1] - my) * (p[1] - my); });
      $('jointCorr').textContent = fmt(cxy / Math.sqrt(cxx * cyy), 2);
      $('jointCov').textContent = fmt(cxy / pts.length, 2);
    }
    function draw() {
      $('corrVal').textContent = fmt(rho, 2);
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 44, r: 56, t: 30, b: 34 }, -3.4, 3.4, -3.4, 3.4);
      // marginal histograms (top: X, right: Y)
      function hist(vals, horiz) {
        var bins = 24, counts = new Array(bins).fill(0);
        vals.forEach(function (v) { var b = Math.floor((v + 3.4) / 6.8 * bins); if (b >= 0 && b < bins) counts[b]++; });
        var mx = Math.max.apply(null, counts.concat([1]));
        g.c.fillStyle = 'rgba(125,211,224,0.5)';
        counts.forEach(function (cn, b) {
          if (horiz) { var hh = 20 * cn / mx; g.c.fillRect(ax.X(-3.4 + 6.8 * b / bins) + 1, ax.m.t - 3 - hh, ax.pw / bins - 2, hh); }
          else { var ww = 20 * cn / mx; g.c.fillRect(g.W - ax.m.r - 3 - ww, ax.Y(3.4 - 6.8 * (b + 1) / bins) + 1, ww, ax.ph / bins - 2); }
        });
      }
      hist(pts.map(function (p) { return p[0]; }), true);
      hist(pts.map(function (p) { return p[1]; }), false);
      // 1-sigma ellipse
      var l1 = Math.sqrt(1 + rho), l2 = Math.sqrt(1 - rho);
      g.c.strokeStyle = 'rgba(246,241,232,0.75)'; g.c.setLineDash([5, 4]); g.c.lineWidth = 1.4; g.c.beginPath();
      for (var s = 0; s <= 90; s++) {
        var t = 2 * Math.PI * s / 90;
        var ex = (l1 * Math.cos(t) + l2 * Math.sin(t)) / Math.SQRT2;
        var ey = (l1 * Math.cos(t) - l2 * Math.sin(t)) / Math.SQRT2;
        var px = ax.X(ex), py = ax.Y(ey);
        s ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      }
      g.c.closePath(); g.c.stroke(); g.c.setLineDash([]);
      g.c.fillStyle = 'rgba(180,154,224,0.8)';
      pts.forEach(function (p) { g.c.fillRect(ax.X(p[0]) - 1, ax.Y(p[1]) - 1, 2.2, 2.2); });
      label(g.c, 'Y ↑ · X →', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'marginals', g.W - ax.m.r - 52, ax.m.t - 10, MUT);
    }
    $('corrSlider').addEventListener('input', function (e) { rho = parseFloat(e.target.value); gen(); draw(); });
    $('indepBtn').addEventListener('click', function () { rho = 0; $('corrSlider').value = 0; gen(); draw(); });
    $('regenJoint').addEventListener('click', function () { gen(); draw(); });
    gen(); draw(); window.addEventListener('resize', draw);
  })();

  (function clt() {
    var cv = $('cltCv'); if (!cv) return;
    var BASE = {
      uniform: { s: function () { return Math.random() * 2 - 1; }, mean: 0, var: 1 / 3, range: 1.05 },
      exp: { s: function () { return -Math.log(1 - Math.random()) - 1; }, mean: 0, var: 1, range: 1.3 },
      bern: { s: function () { return Math.random() < 0.5 ? -1 : 1; }, mean: 0, var: 1, range: 1.05 }
    };
    function draw() {
      var key = $('cltDist').value, n = parseInt($('cltN').value, 10);
      var B = BASE[key];
      $('cltNVal').textContent = n;
      var N = 3000, vals = [];
      for (var i = 0; i < N; i++) {
        var sum = 0; for (var j = 0; j < n; j++) sum += B.s();
        vals.push(sum / n);
      }
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 38, r: 14, t: 16, b: 28 }, -B.range, B.range, 0, 1.6);
      var bins = 36, counts = new Array(bins).fill(0), bw = 2 * B.range / bins;
      vals.forEach(function (v) { var b = Math.floor((v + B.range) / bw); if (b >= 0 && b < bins) counts[b]++; });
      var vmax = Math.max.apply(null, counts.concat([1])) / (N * bw);
      var sig = Math.sqrt(B.var / n);
      var ymax = Math.max(vmax, gaussPdf(0, 0, sig)) * 1.18;
      // redraw axes with proper ymax
      g.c.fillStyle = INK; g.c.fillRect(0, 0, g.W, g.H);
      ax = axes(g, { l: 38, r: 14, t: 16, b: 28 }, -B.range, B.range, 0, ymax);
      g.c.fillStyle = 'rgba(240,164,92,0.55)';
      counts.forEach(function (cn, b) {
        var hh = (cn / (N * bw)) * ax.ph / ymax;
        g.c.fillRect(ax.X(-B.range + b * bw) + 1, ax.Y(0) - hh, Math.max(1, ax.pw / bins - 2), hh);
      });
      g.c.strokeStyle = CYAN; g.c.lineWidth = 2.2; g.c.beginPath();
      for (var s = 0; s <= 180; s++) {
        var x = -B.range + 2 * B.range * s / 180;
        var px = ax.X(x), py = ax.Y(gaussPdf(x, B.mean, sig));
        s ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      }
      g.c.stroke();
      label(g.c, 'histogram of sample means (amber) · Gaussian N(μ, σ²/n) (cyan)', ax.m.l + 2, ax.m.t + 12, MUT);
      $('cltMean').textContent = fmt(B.mean, 2);
      $('cltVar').textContent = fmt(B.var / n, 3);
      $('cltNote').textContent = n === 1
        ? 'n=1: the raw distribution in its original shape — flat, skewed or two spikes. The cyan Gaussian is just the (poor) guess.'
        : 'n=' + n + ': averaging ' + n + ' independent samples. Shape melts toward Gaussian; spread shrinks as σ²/n. The ingredients\' shape is being forgotten.';
    }
    $('cltDist').addEventListener('change', draw);
    $('cltN').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     UNIT 4 — ensemble, autocorrelation, cross-correlation, Shannon–Fano
     ============================================================ */
  (function ensemble() {
    var cv = $('procCv'); if (!cv) return;
    var playing = !reduced, offset = 0, highlight = -1;
    var LEN = 320, paths = [], meta = [];
    var COLORS = ['#f0a45c', '#7dd3e0', '#b49ae0', '#7de0a3', '#f08ac0', '#f2d49b', '#9fdcc2', '#f0937d', '#a9dce5'];
    function gen(type) {
      paths = []; meta = [];
      for (var i = 0; i < 9; i++) {
        var arr = [], v = 0, ph = Math.random() * 2 * Math.PI, amp = 0.7 + Math.random() * 0.4;
        if (type === 'phase') { meta.push({ ph: ph, amp: amp, om: 0.045 + Math.random() * 0.02 }); }
        else if (type === 'ar') {
          for (var k = 0; k < LEN + 60; k++) { v = 0.93 * v + randn() * 0.5; arr.push(v); }
          paths.push(arr.slice(60));
        } else {
          var mean = 0;
          for (var k2 = 0; k2 < LEN + 60; k2++) { v += randn() * 0.16; arr.push(v); mean += v; }
          mean /= arr.length;
          paths.push(arr.slice(60).map(function (x) { return (x - mean) * 1.6; }));
        }
      }
    }
    var DESCS = {
      phase: 'Every path is the same sinusoid with a different random phase φ — a pure tone through a fading channel, say. Ensemble mean is 0; each path’s power is A²/2.',
      ar: 'Filtered noise: each step keeps 93% of the last value plus fresh noise. Strongly correlated neighbours, slowly forgetting — a model of ambient RF noise.',
      walk: 'Random walk: steps accumulate, the process wanders and may never return. Non-stationary — its variance grows with time. (Handle with care in Unit 5!)'
    };
    function draw() {
      var type = $('procType').value;
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 34, r: 12, t: 14, b: 24 }, 0, LEN, -2.6, 2.6);
      var count = type === 'phase' ? meta.length : paths.length;
      for (var pi = 0; pi < count; pi++) {
        var arr = paths[pi], i = pi;
        var isHl = highlight === i;
        g.c.strokeStyle = COLORS[i % COLORS.length];
        g.c.globalAlpha = (highlight < 0 || isHl) ? (isHl ? 1 : 0.55) : 0.16;
        g.c.lineWidth = isHl ? 2.6 : 1.3;
        g.c.beginPath();
        for (var s = 0; s < LEN; s += 2) {
          var idx = Math.floor(offset + s) % LEN, x, yv;
          if (type === 'phase') { var m = meta[i]; yv = m.amp * Math.cos(m.om * (offset + s) + m.ph); }
          else yv = arr[idx % arr.length];
          x = s;
          var px = ax.X(x), py = ax.Y(clamp(yv, -2.6, 2.6));
          s === 0 ? g.c.moveTo(px, py) : g.c.lineTo(px, py);
        }
        g.c.stroke(); g.c.globalAlpha = 1;
      }
      label(g.c, '9 sample paths X(t, ωᵢ) — one per possible world', ax.m.l + 2, ax.m.t + 12, MUT);
      $('procDesc').textContent = DESCS[type];
    }
    function loop() {
      if (playing && visible(cv)) { offset += 1.6; draw(); }
      requestAnimationFrame(loop);
    }
    $('procType').addEventListener('change', function () { gen($('procType').value); draw(); });
    $('procPlay').addEventListener('click', function (e) {
      playing = !playing;
      e.currentTarget.textContent = playing ? '❚❚ Pause' : '▶ Play';
      if (playing) draw();
    });
    $('procHighlight').addEventListener('click', function () {
      highlight = (highlight + 1) % 10; if (highlight === 9) highlight = -1;
      $('procHighlight').textContent = highlight < 0 ? 'Highlight one path' : 'Highlighting path ' + (highlight + 1) + ' — click to cycle';
      draw();
    });
    if (reduced) $('procPlay').textContent = '▶ Play';
    gen('phase'); draw();
    if (!reduced) requestAnimationFrame(loop);
    window.addEventListener('resize', draw);
  })();

  function makeAR(a, n, innov) {
    var arr = [], v = 0;
    for (var i = 0; i < n; i++) { v = a * v + randn() * innov; arr.push(v); }
    return arr;
  }
  function autocorr(arr, maxLag) {
    var n = arr.length, mean = 0;
    arr.forEach(function (x) { mean += x; }); mean /= n;
    var r0 = 0;
    arr.forEach(function (x) { r0 += (x - mean) * (x - mean); });
    r0 /= n;
    var out = [];
    for (var lag = 0; lag <= maxLag; lag++) {
      var s = 0, cnt = n - lag;
      for (var i = 0; i < cnt; i++) s += (arr[i] - mean) * (arr[i + lag] - mean);
      out.push((s / cnt) / r0);
    }
    return out;
  }

  (function autocorrLab() {
    var cv = $('autoCv'); if (!cv) return;
    var path = makeAR(0.82, 3000, 1);
    var R = autocorr(path, 60);
    function draw() {
      var lag = parseInt($('autoLag').value, 10);
      $('autoLagVal').textContent = lag;
      $('autoR').textContent = fmt(R[lag], 3);
      $('autoTheory').textContent = fmt(Math.pow(0.82, lag), 3);
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 36, r: 12, t: 14, b: 24 }, 0, 40, -0.25, 1.08);
      g.c.strokeStyle = CYAN; g.c.setLineDash([5, 4]); g.c.lineWidth = 1.6; g.c.beginPath();
      for (var s = 0; s <= 120; s++) { var x = 40 * s / 120; var px = ax.X(x), py = ax.Y(Math.pow(0.82, x)); s ? g.c.lineTo(px, py) : g.c.moveTo(px, py); }
      g.c.stroke(); g.c.setLineDash([]);
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2.2; g.c.beginPath();
      for (var s2 = 0; s2 <= 40; s2++) { var px2 = ax.X(s2), py2 = ax.Y(R[s2]); s2 ? g.c.lineTo(px2, py2) : g.c.moveTo(px2, py2); }
      g.c.stroke();
      g.c.strokeStyle = 'rgba(246,241,232,0.5)'; g.c.setLineDash([3, 3]);
      g.c.beginPath(); g.c.moveTo(ax.X(lag), ax.m.t); g.c.lineTo(ax.X(lag), ax.Y(-0.25)); g.c.stroke(); g.c.setLineDash([]);
      g.c.fillStyle = '#f6f1e8'; g.c.beginPath(); g.c.arc(ax.X(lag), ax.Y(R[lag]), 4, 0, 7); g.c.fill();
      label(g.c, 'empirical R(τ)/R(0) amber · theory 0.82^τ cyan dashed', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'lag τ →', ax.X(40), g.H - 8, MUT, 'right');
    }
    $('autoLag').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  (function crosscorrLab() {
    var cv = $('crossCv'); if (!cv) return;
    var base = makeAR(0.7, 1500, 1);
    function draw() {
      var d = parseInt($('crossDelay').value, 10);
      $('crossDelayVal').textContent = d;
      var Y = base.map(function (_, i) { return (i - d >= 0 ? base[i - d] : 0) + randn() * 0.45; });
      var n = base.length, mx = 0, my = 0;
      base.forEach(function (x) { mx += x; }); mx /= n;
      Y.forEach(function (y) { my += y; }); my /= n;
      var vx = 0, vy = 0;
      base.forEach(function (x) { vx += (x - mx) * (x - mx); });
      Y.forEach(function (y) { vy += (y - my) * (y - my); });
      var norm = Math.sqrt(vx * vy) / n;
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 36, r: 12, t: 12, b: 22 }, -15, 15, -0.35, 1.05);
      g.c.strokeStyle = '#7de0a3'; g.c.lineWidth = 2; g.c.beginPath();
      for (var tau = -15; tau <= 15; tau++) {
        var s = 0, cnt = 0;
        for (var t = Math.max(0, -tau); t < Math.min(n, n - tau); t++) { s += (base[t] - mx) * (Y[t + tau] - my); cnt++; }
        var val = (s / cnt) / norm;
        var px = ax.X(tau), py = ax.Y(val);
        tau === -15 ? g.c.moveTo(px, py) : g.c.lineTo(px, py);
      }
      g.c.stroke();
      g.c.strokeStyle = 'rgba(246,241,232,0.55)'; g.c.setLineDash([3, 3]);
      g.c.beginPath(); g.c.moveTo(ax.X(d), ax.m.t); g.c.lineTo(ax.X(d), ax.Y(-0.35)); g.c.stroke(); g.c.setLineDash([]);
      label(g.c, 'R_XY(τ) peaks at τ = delay = ' + d + ' (dashed)', ax.m.l + 2, ax.m.t + 11, MUT);
    }
    $('crossDelay').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  (function shannonFano() {
    var box = $('sfInputs'); if (!box) return;
    var weights = [38, 22, 18, 12, 10];
    var NAMES = ['A', 'B', 'C', 'D', 'E'];
    var sliders = [];
    NAMES.forEach(function (nm, i) {
      var row = document.createElement('div'); row.className = 'sf-sym';
      row.innerHTML = '<span class="sf-name">Symbol ' + nm + '</span>' +
        '<input type="range" min="2" max="60" step="1" value="' + weights[i] + '" aria-label="Relative probability of symbol ' + nm + '">' +
        '<output></output>';
      box.appendChild(row);
      var inp = row.querySelector('input');
      sliders.push(inp);
      inp.addEventListener('input', function () { weights[i] = parseFloat(inp.value); draw(); });
    });
    $('sfReset').addEventListener('click', function () {
      weights = [38, 22, 18, 12, 10];
      sliders.forEach(function (s, i) { s.value = weights[i]; });
      draw();
    });
    function codesFor(items) {
      // items: [{name,p}] sorted desc. Returns map name->code.
      var map = {};
      (function split(list, prefix) {
        if (list.length === 1) { map[list[0].name] = prefix || '0'; return; }
        if (list.length === 2) { map[list[0].name] = prefix + '0'; map[list[1].name] = prefix + '1'; return; }
        var total = list.reduce(function (a, b) { return a + b.p; }, 0), acc = 0, cut = 1, best = 1e9;
        for (var i = 0; i < list.length - 1; i++) {
          acc += list[i].p;
          var diff = Math.abs(total - 2 * acc);
          if (diff < best) { best = diff; cut = i + 1; }
        }
        split(list.slice(0, cut), prefix + '0');
        split(list.slice(cut), prefix + '1');
      })(items, '');
      return map;
    }
    function draw() {
      var tot = weights.reduce(function (a, b) { return a + b; }, 0);
      var probs = weights.map(function (w) { return w / tot; });
      sliders.forEach(function (s, i) { s.closest('.sf-sym').querySelector('output').textContent = Math.round(probs[i] * 100) + '%'; });
      var items = NAMES.map(function (nm, i) { return { name: nm, p: probs[i] }; }).sort(function (a, b) { return b.p - a.p; });
      var map = codesFor(items);
      var tb = $('sfTable'); tb.innerHTML = '';
      var H = 0, L = 0;
      items.forEach(function (it) {
        H += -it.p * Math.log2(it.p); L += it.p * map[it.name].length;
        var tr = document.createElement('tr');
        tr.innerHTML = '<td>' + it.name + '</td><td>' + it.p.toFixed(3) + '</td><td class="code"></td><td>' + map[it.name].length + ' bit' + (map[it.name].length > 1 ? 's' : '') + '</td>';
        tr.querySelector('.code').textContent = map[it.name];
        tb.appendChild(tr);
      });
      $('sfH').textContent = fmt(H, 3) + ' bits';
      $('sfL').textContent = fmt(L, 3) + ' bits';
      var eff = H / L;
      $('sfEff').textContent = fmt(eff * 100, 1) + '%';
      $('sfEffBar').style.width = (eff * 100) + '%';
    }
    draw();
  })();

  /* ============================================================
     UNIT 5 — Wiener–Khinchin, ergodicity, denoising, P_e
     ============================================================ */
  (function wk() {
    var cv = $('wkCv'); if (!cv) return;
    function R(tau, a, f0) { return Math.exp(-a * Math.abs(tau)) * Math.cos(2 * Math.PI * f0 * tau); }
    function draw() {
      var a = parseFloat($('wkA').value), f0 = parseFloat($('wkF0').value);
      $('wkAVal').textContent = fmt(a, 2);
      $('wkF0Val').textContent = fmt(f0, 2);
      // PSD by numerical cosine transform (R even, real)
      var FS = [], fmax = 2, NF = 161;
      for (var i = 0; i < NF; i++) {
        var f = -fmax + 2 * fmax * i / (NF - 1), s = 0, dt = 0.04;
        for (var tau = -8; tau <= 8; tau += dt) s += R(tau, a, f0) * Math.cos(2 * Math.PI * f * tau) * dt;
        FS.push([f, Math.max(0, s)]);
      }
      var smax = Math.max.apply(null, FS.map(function (p) { return p[1]; }).concat([0.01]));
      var halfW = 0, df = 2 * fmax / (NF - 1);
      FS.forEach(function (p) { if (p[1] >= smax / 2) halfW += df; });
      $('wkPow').textContent = '1.00 (fixed)';
      $('wkBw').textContent = fmt(halfW, 2) + ' Hz';
      var g = ctxOf(cv); if (!g) return;
      var half = g.W / 2;
      // left panel R(tau)
      var axL = axes(g, { l: 36, r: half - 44 - 36 + 40, t: 20, b: 26 }, -4, 4, -1.15, 1.15);
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2.2; g.c.beginPath();
      for (var s = 0; s <= 200; s++) {
        var t = -4 + 8 * s / 200;
        var px = axL.X(t), py = axL.Y(R(t, a, f0));
        s ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      }
      g.c.stroke();
      label(g.c, 'R(τ) = e^−a|τ|·cos(2πf₀τ)', axL.m.l, 14, AMBER);
      label(g.c, 'τ', axL.X(4), g.H - 8, MUT, 'right');
      // right panel S(f) — manual axes in right half
      var mR = { l: half + 8, t: 20, b: 26 };
      var pw = g.W - mR.l - 12;
      function XR(f) { return mR.l + pw * (f + fmax) / (2 * fmax); }
      function YR(v) { return mR.t + (g.H - mR.t - mR.b) * (1 - v / (smax * 1.15)); }
      g.c.strokeStyle = GRID;
      for (var gy = 0; gy <= 4; gy++) { var yy = mR.t + (g.H - mR.t - mR.b) * gy / 4; g.c.beginPath(); g.c.moveTo(mR.l, yy); g.c.lineTo(mR.l + pw, yy); g.c.stroke(); }
      g.c.strokeStyle = AXIS;
      g.c.beginPath(); g.c.moveTo(XR(0), mR.t); g.c.lineTo(XR(0), g.H - mR.b); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(mR.l, YR(0)); g.c.lineTo(mR.l + pw, YR(0)); g.c.stroke();
      g.c.strokeStyle = CYAN; g.c.lineWidth = 2.2; g.c.beginPath();
      FS.forEach(function (p, idx) { var px2 = XR(p[0]), py2 = YR(p[1]); idx ? g.c.lineTo(px2, py2) : g.c.moveTo(px2, py2); });
      g.c.stroke();
      g.c.lineTo(XR(fmax), YR(0)); g.c.lineTo(XR(-fmax), YR(0)); g.c.closePath();
      g.c.fillStyle = 'rgba(125,211,224,0.13)'; g.c.fill();
      label(g.c, 'S(f) = 𝔽{R(τ)}', mR.l, 14, CYAN);
      label(g.c, 'f', XR(fmax), g.H - 8, MUT, 'right');
    }
    $('wkA').addEventListener('input', draw);
    $('wkF0').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  (function erg() {
    var cv = $('ergCv'); if (!cv) return;
    var MU = 0.5, N = 2000;
    var main = [], v = 0;
    for (var i = 0; i < N; i++) { v = 0.85 * v + randn() * 0.55; main.push(MU + v); }
    var others = [];
    for (var p = 0; p < 16; p++) { var arr = [], vv = 0; for (var k = 0; k < 500; k++) { vv = 0.85 * vv + randn() * 0.55; arr.push(MU + vv); } others.push(arr); }
    var cum = [], s = 0;
    main.forEach(function (x, idx) { s += x; cum.push(s / (idx + 1)); });
    var playing = false;
    function drawAt(T) {
      T = clamp(T, 20, N);
      $('ergT').value = T;
      $('ergTVal').textContent = T;
      $('ergEns').textContent = fmt(MU, 2);
      $('ergTime').textContent = fmt(cum[T - 1], 3);
      var g = ctxOf(cv); if (!g) return;
      var topH = g.H * 0.58;
      // top: ensemble paths (own mini-axes via transform-free manual mapping)
      var m = { l: 30, r: 12, t: 16, b: 6 };
      var pw = g.W - m.l - m.r;
      function YT(y) { return m.t + (topH - m.t) * (1 - (y + 1.8) / 4.1); }
      g.c.strokeStyle = GRID;
      for (var gy = 0; gy <= 3; gy++) { var yy = m.t + (topH - m.t) * gy / 3; g.c.beginPath(); g.c.moveTo(m.l, yy); g.c.lineTo(m.l + pw, yy); g.c.stroke(); }
      g.c.strokeStyle = 'rgba(243,237,228,0.4)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(m.l, YT(MU)); g.c.lineTo(m.l + pw, YT(MU)); g.c.stroke(); g.c.setLineDash([]);
      others.forEach(function (arr) {
        g.c.strokeStyle = 'rgba(243,237,228,0.16)'; g.c.lineWidth = 1; g.c.beginPath();
        arr.forEach(function (x, idx) { var px = m.l + pw * idx / 499; idx ? g.c.lineTo(px, YT(x)) : g.c.moveTo(px, YT(x)); });
        g.c.stroke();
      });
      g.c.strokeStyle = CYAN; g.c.lineWidth = 2; g.c.beginPath();
      for (var j = 0; j < T; j++) { var px3 = m.l + pw * j / (N - 1); j ? g.c.lineTo(px3, YT(main[j])) : g.c.moveTo(px3, YT(main[j])); }
      g.c.stroke();
      g.c.fillStyle = 'rgba(12,17,24,0.82)'; g.c.fillRect(m.l, m.t - 2, 360, 15);
      label(g.c, 'ensemble (grey) + ONE long path (cyan) — mean 0.5 dashed', m.l + 2, m.t + 10, MUT);
      // bottom: running time average
      var bTop = topH + 14, bH = g.H - bTop - 26;
      function YB(y) { return bTop + bH * (1 - (y - 0) / 1); }
      g.c.strokeStyle = GRID;
      for (var gy2 = 0; gy2 <= 2; gy2++) { var yy2 = bTop + bH * gy2 / 2; g.c.beginPath(); g.c.moveTo(m.l, yy2); g.c.lineTo(m.l + pw, yy2); g.c.stroke(); }
      g.c.strokeStyle = 'rgba(243,237,228,0.4)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(m.l, YB(MU)); g.c.lineTo(m.l + pw, YB(MU)); g.c.stroke(); g.c.setLineDash([]);
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2; g.c.beginPath();
      for (var j2 = 0; j2 < T; j2++) { var px4 = m.l + pw * j2 / (N - 1); j2 ? g.c.lineTo(px4, YB(clamp(cum[j2], 0, 1))) : g.c.moveTo(px4, YB(clamp(cum[j2], 0, 1))); }
      g.c.stroke();
      g.c.fillStyle = '#f6f1e8'; g.c.beginPath(); g.c.arc(m.l + pw * (T - 1) / (N - 1), YB(clamp(cum[T - 1], 0, 1)), 3.5, 0, 7); g.c.fill();
      g.c.fillStyle = 'rgba(12,17,24,0.82)'; g.c.fillRect(m.l, bTop - 2, 300, 15);
      label(g.c, 'running time-average ⟨X⟩_T → ensemble mean', m.l + 2, bTop + 11, AMBER);
      label(g.c, 't = ' + T, m.l + pw, g.H - 6, MUT, 'right');
    }
    function loop() {
      if (playing && visible(cv)) {
        var T = parseInt($('ergT').value, 10) + 14;
        if (T >= N) { playing = false; $('ergPlay').textContent = '▶ Play time-average'; T = N; }
        drawAt(T);
      }
      if (playing) requestAnimationFrame(loop);
    }
    $('ergT').addEventListener('input', function () { drawAt(parseInt($('ergT').value, 10)); });
    $('ergPlay').addEventListener('click', function (e) {
      playing = !playing;
      e.currentTarget.textContent = playing ? '❚❚ Pause' : '▶ Play time-average';
      if (playing) { if (parseInt($('ergT').value, 10) >= N) drawAt(20); requestAnimationFrame(loop); }
    });
    drawAt(400); window.addEventListener('resize', function () { drawAt(parseInt($('ergT').value, 10)); });
  })();

  (function denoise() {
    var cv = $('denCv'); if (!cv) return;
    var N = 600, noisy = [];
    for (var i = 0; i < N; i++) noisy.push(Math.sin(2 * Math.PI * i / 90) + randn() * 0.95);
    function draw() {
      var M = parseInt($('denM').value, 10);
      $('denMVal').textContent = M;
      var clean = noisy.map(function (_, i) {
        var s = 0, cnt = 0, h = Math.floor(M / 2);
        for (var k = i - h; k <= i + h && k < N; k++) { if (k >= 0) { s += noisy[k]; cnt++; } }
        return s / cnt;
      });
      var g = ctxOf(cv); if (!g) return;
      var rowH = g.H / 2 - 16;
      function panel(top, fn, colSig, lab) {
        var m = { l: 14, r: 12, t: top, b: 4 };
        function Y(y) { return m.t + rowH * (1 - (y + 2.4) / 4.8); }
        g.c.strokeStyle = GRID;
        g.c.beginPath(); g.c.moveTo(m.l, Y(0)); g.c.lineTo(g.W - m.r, Y(0)); g.c.stroke();
        fn(Y, m);
        label(g.c, lab, m.l + 4, m.t + 12, MUT);
      }
      var pw = g.W - 26;
      panel(8, function (Y, m) {
        g.c.strokeStyle = CYAN; g.c.lineWidth = 1.4; g.c.beginPath();
        for (var i = 0; i < N; i += 2) { var px = m.l + pw * i / (N - 1); i ? g.c.lineTo(px, Y(Math.sin(2 * Math.PI * i / 90))) : g.c.moveTo(px, Y(Math.sin(2 * Math.PI * i / 90))); }
        g.c.stroke();
        g.c.strokeStyle = 'rgba(243,237,228,0.45)'; g.c.lineWidth = 1; g.c.beginPath();
        for (var j = 0; j < N; j += 2) { var px2 = m.l + pw * j / (N - 1); j ? g.c.lineTo(px2, Y(noisy[j])) : g.c.moveTo(px2, Y(noisy[j])); }
        g.c.stroke();
      }, CYAN, 'signal (cyan) + noise (faint)');
      panel(g.H / 2 + 8, function (Y, m) {
        g.c.strokeStyle = AMBER; g.c.lineWidth = 2; g.c.beginPath();
        for (var i = 0; i < N; i += 2) { var px = m.l + pw * i / (N - 1); i ? g.c.lineTo(px, Y(clean[i])) : g.c.moveTo(px, Y(clean[i])); }
        g.c.stroke();
      }, AMBER, 'after correlation / averaging, M=' + M);
    }
    $('denM').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  (function peLab() {
    var cv = $('peCv'); if (!cv) return;
    function Pe(db) { var v = 0.5 * erfc(Math.sqrt(Math.pow(10, db / 10))); return Math.max(v, 1e-12); }
    function draw() {
      var db = parseFloat($('peDb').value);
      $('peDbVal').textContent = fmt(db, 1) + ' dB';
      var pe = Pe(db);
      $('peVal').textContent = pe < 0.001 ? pe.toExponential(2) : fmt(pe, 4);
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 44, r: 14, t: 14, b: 26 }, -2, 14, -12, 0);
      g.c.fillStyle = MUT; g.c.font = '9px "JetBrains Mono", monospace';
      for (var e = -1; e >= -11; e--) {
        var yy = ax.Y(e);
        label(g.c, '10^' + e, 4, yy + 3, MUT);
      }
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2.2; g.c.beginPath();
      for (var i = 0; i <= 160; i++) {
        var x = -2 + 16 * i / 160;
        var px = ax.X(x), py = ax.Y(Math.log10(Pe(x)));
        i ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      }
      g.c.stroke();
      g.c.strokeStyle = 'rgba(246,241,232,0.5)'; g.c.setLineDash([3, 3]);
      g.c.beginPath(); g.c.moveTo(ax.X(db), ax.m.t); g.c.lineTo(ax.X(db), ax.Y(-12)); g.c.stroke(); g.c.setLineDash([]);
      g.c.fillStyle = '#f6f1e8'; g.c.beginPath(); g.c.arc(ax.X(db), ax.Y(Math.log10(pe)), 4, 0, 7); g.c.fill();
      label(g.c, 'P_e for BPSK (log scale)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'E_b/N_0 (dB) →', ax.X(14), g.H - 8, MUT, 'right');
    }
    $('peDb').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     UNIT 6 — LTI simulator + noise floor
     ============================================================ */
  (function lti() {
    var cv = $('ltiCv'); if (!cv) return;
    var N = 1200, input = [];
    for (var i = 0; i < N; i++) input.push(randn());
    var playing = !reduced, offset = 0;
    var kernel = [], output = [];
    var CFGS = {
      ma: { label: 'Window length M', min: 3, max: 80, step: 1, val: 25, build: function (M) { var h = []; for (var k = 0; k < M; k++) h.push(1 / M); return h; } },
      rc: { label: 'Time constant τ (samples)', min: 2, max: 80, step: 1, val: 18, build: function (tau) { var a = 1 / tau, h = []; for (var k = 0; k < 160; k++) h.push(a * Math.pow(1 - a, k)); return h; } },
      res: { label: 'Carrier period (samples/cycle)', min: 8, max: 80, step: 1, val: 26, build: function (P) { var h = [], dec = P * 1.4, s = 0; for (var k = 0; k < 180; k++) { var v = Math.exp(-k / dec) * Math.cos(2 * Math.PI * k / P); h.push(v); s += Math.abs(v); } return h.map(function (v) { return v * 2 / s; }); } }
    };
    function compute() {
      var type = $('ltiFilter').value, prm = parseFloat($('ltiParam').value);
      kernel = CFGS[type].build(prm);
      output = new Array(N).fill(0);
      for (var n = 0; n < N; n++) {
        var s = 0;
        for (var k = 0; k < kernel.length; k++) s += kernel[k] * input[(n - k + N) % N];
        output[n] = s;
      }
      // stats
      var mi = 0, mo = 0, mso = 0;
      input.forEach(function (x) { mi += x; });
      output.forEach(function (y) { mo += y; mso += y * y; });
      mi /= N; mo /= N; mso /= N;
      var r1n = 0, r1d = 0;
      for (var j = 0; j < N - 1; j++) { r1n += (output[j] - mo) * (output[j + 1] - mo); r1d += (output[j] - mo) * (output[j] - mo); }
      $('ltiMeanIn').textContent = fmt(mi, 2);
      $('ltiMeanOut').textContent = fmt(mo, 2);
      $('ltiMsOut').textContent = fmt(mso, 3);
      $('ltiR1').textContent = fmt(r1n / r1d, 2);
      drawPsd();
    }
    function drawPsd() {
      var p = $('ltiPsdCv'); if (!p) return;
      var g = ctxOf(p); if (!g) return;
      var NB = 90, vals = [];
      for (var b = 0; b <= NB; b++) {
        var f = 0.5 * b / NB, re = 0, im = 0;
        for (var k = 0; k < kernel.length; k++) { var ph = 2 * Math.PI * f * k; re += kernel[k] * Math.cos(ph); im -= kernel[k] * Math.sin(ph); }
        vals.push(re * re + im * im);
      }
      var mx = Math.max.apply(null, vals.concat([0.001]));
      var ax = axes(g, { l: 36, r: 12, t: 14, b: 24 }, 0, 0.5, 0, mx * 1.15);
      g.c.strokeStyle = CYAN; g.c.lineWidth = 2; g.c.beginPath();
      vals.forEach(function (v, idx) { var px = ax.X(0.5 * idx / NB), py = ax.Y(v); idx ? g.c.lineTo(px, py) : g.c.moveTo(px, py); });
      g.c.stroke();
      g.c.lineTo(ax.X(0.5), ax.Y(0)); g.c.lineTo(ax.X(0), ax.Y(0)); g.c.closePath();
      g.c.fillStyle = 'rgba(125,211,224,0.14)'; g.c.fill();
      label(g.c, 'S_YY(f) = |H(f)|² · S_XX(f), S_XX flat (white in)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'f (cycles/sample) →', ax.X(0.5), g.H - 8, MUT, 'right');
    }
    function draw() {
      var g = ctxOf(cv); if (!g) return;
      var LENW = 260, rowH = g.H / 2 - 14;
      function row(top, arr, color, labTxt, wdt) {
        var m = { l: 14, r: 12, t: top };
        function Y(y) { return m.t + rowH * (1 - (y + 3) / 6); }
        g.c.strokeStyle = GRID; g.c.beginPath(); g.c.moveTo(m.l, Y(0)); g.c.lineTo(g.W - m.r, Y(0)); g.c.stroke();
        g.c.strokeStyle = color; g.c.lineWidth = wdt; g.c.beginPath();
        for (var s = 0; s <= LENW; s++) {
          var idx = Math.floor(offset + s) % N;
          var px = m.l + (g.W - m.l - m.r) * s / LENW, py = Y(clamp(arr[idx], -3, 3));
          s ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
        }
        g.c.stroke();
        label(g.c, labTxt, m.l + 4, m.t + 12, MUT);
      }
      row(10, input, 'rgba(125,211,224,0.85)', 'input X(t) — white noise', 1.2);
      row(g.H / 2 + 6, output, AMBER, 'output Y(t) = X ∗ h', 1.8);
      // kernel inset
      var kw = 130, kh = 44, kx = g.W - kw - 22, ky = 16;
      g.c.fillStyle = 'rgba(12,17,24,0.82)'; g.c.fillRect(kx - 8, ky - 14, kw + 16, kh + 26);
      g.c.strokeStyle = 'rgba(243,237,228,0.18)'; g.c.strokeRect(kx - 8, ky - 14, kw + 16, kh + 26);
      var kmax = Math.max.apply(null, kernel.map(Math.abs).concat([0.001]));
      g.c.strokeStyle = '#f6f1e8'; g.c.lineWidth = 1.6; g.c.beginPath();
      kernel.forEach(function (hv, idx) {
        var px = kx + kw * idx / Math.max(1, kernel.length - 1);
        var py = ky + kh / 2 - (hv / kmax) * (kh / 2 - 3);
        idx ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      });
      g.c.stroke();
      label(g.c, 'h(t)', kx, ky - 4, '#f6f1e8');
    }
    function loop() {
      if (playing && visible(cv)) { offset += 1.8; draw(); }
      requestAnimationFrame(loop);
    }
    $('ltiFilter').addEventListener('change', function () {
      var cfg = CFGS[$('ltiFilter').value];
      var sl = $('ltiParam');
      sl.min = cfg.min; sl.max = cfg.max; sl.step = cfg.step; sl.value = cfg.val;
      $('ltiParamLabel').textContent = cfg.label;
      $('ltiParamVal').textContent = cfg.val;
      compute(); draw();
    });
    $('ltiParam').addEventListener('input', function () {
      $('ltiParamVal').textContent = $('ltiParam').value;
      compute(); draw();
    });
    $('ltiPlay').addEventListener('click', function (e) {
      playing = !playing;
      e.currentTarget.textContent = playing ? '❚❚ Pause' : '▶ Play';
      if (playing) draw();
    });
    if (reduced) $('ltiPlay').textContent = '▶ Play';
    compute(); draw();
    if (!reduced) requestAnimationFrame(loop);
    window.addEventListener('resize', function () { draw(); drawPsd(); });
  })();

  (function noiseLab() {
    var cv = $('noiseCv'); if (!cv) return;
    var kB = 1.380649e-23, q = 1.602176634e-19;
    function draw() {
      var T = parseFloat($('nT').value), Bmhz = parseFloat($('nB').value), Ima = parseFloat($('nI').value), Psig = parseFloat($('nPsig').value);
      var B = Bmhz * 1e6;
      $('nTVal').textContent = Math.round(T) + ' K';
      $('nBVal').textContent = fmt(Bmhz, 1) + ' MHz';
      $('nIVal').textContent = fmt(Ima, 1) + ' mA';
      $('nPsigVal').textContent = fmt(Psig, Psig < 1 ? 2 : 1) + ' µW';
      var Pth = kB * T * B;
      var shot = 2 * q * (Ima * 1e-3);
      $('nThermP').textContent = ((10 * Math.log10(Pth / 1e-3)).toFixed(1)) + ' dBm';
      $('nShot').textContent = shot.toExponential(1) + ' A²/Hz';
      var snr = (Psig * 1e-6) / Pth;
      $('nSnr').textContent = fmt(10 * Math.log10(snr), 1) + ' dB';
      var C = B * Math.log2(1 + snr);
      $('nCap').textContent = C >= 1e6 ? fmt(C / 1e6, 2) + ' Mbit/s' : fmt(C / 1e3, 1) + ' kbit/s';
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 44, r: 14, t: 14, b: 24 }, 0, 1, -182, -158);
      function flatLine(dbVal, color, txt, yOff) {
        g.c.strokeStyle = color; g.c.lineWidth = 2.4; g.c.beginPath();
        g.c.moveTo(ax.X(0), ax.Y(dbVal)); g.c.lineTo(ax.X(1), ax.Y(dbVal)); g.c.stroke();
        label(g.c, txt, ax.X(0) + 6, ax.Y(dbVal) + yOff, color);
      }
      var thDb = 10 * Math.log10(kB * T / 1e-3); // dBm/Hz
      flatLine(clamp(thDb, -182, -158), CYAN, 'thermal kT = ' + thDb.toFixed(1) + ' dBm/Hz', 15);
      if (Ima > 0) {
        var shDb = 10 * Math.log10(shot * 50 / 1e-3); // into 50 ohm, for visual scale
        flatLine(clamp(shDb, -182, -158), AMBER, 'shot 2qI (50Ω ref) = ' + shDb.toFixed(1) + ' dBm/Hz', -7);
      }
      label(g.c, 'PSD (dBm/Hz, log scale) — both spectra are WHITE (flat)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'frequency →', ax.X(1), g.H - 8, MUT, 'right');
    }
    [$('nT'), $('nB'), $('nI'), $('nPsig')].forEach(function (s) { if (s) s.addEventListener('input', draw); });
    draw(); window.addEventListener('resize', draw);
  })();
})();
