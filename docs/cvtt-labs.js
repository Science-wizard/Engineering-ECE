/**
 * CVTT interactive labs. Self-contained, guarded per lab.
 * Labs: hero phasor · phasor · RLC impedance · grid warp/derivative ·
 * contour integral · residues · conformal warp · Smith chart ·
 * Laplace pairs/ROC · pole step-response · inverse Laplace ·
 * Bromwich contour · Z-plane explorer · filter response · inverse Z.
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function fmt(v, d) { d = d === undefined ? 2 : d; return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  function fmtC(z, d) {
    return (z[0] >= 0 ? '' : '-') + fmt(Math.abs(z[0]), d === undefined ? 2 : d) + (z[1] >= 0 ? ' + ' : ' - ') + fmt(Math.abs(z[1]), d === undefined ? 2 : d) + 'j';
  }
  function fmtCshort(z) {
    function f(v) { return (Math.round(v * 100) / 100).toString(); }
    return f(z[0]) + (z[1] >= 0 ? '+' : '') + f(z[1]) + 'j';
  }
  /* complex arithmetic on [re, im] */
  function cadd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function csub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function cmul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function cdiv(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
  function cabs(a) { return Math.hypot(a[0], a[1]); }
  function cargDeg(a) { var d = Math.atan2(a[1], a[0]) * 180 / Math.PI; return d; }
  function cpoly(coeffs, z) { // descending real coeffs, Horner
    var r = [0, 0];
    for (var i = 0; i < coeffs.length; i++) r = cadd(cmul(r, z), [coeffs[i], 0]);
    return r;
  }
  function cpowInt(z, n) { var r = [1, 0]; for (var i = 0; i < n; i++) r = cmul(r, z); return r; }
  function cexp(z) { var e = Math.exp(z[0]); return [e * Math.cos(z[1]), e * Math.sin(z[1])]; }

  var INK = '#0c1118', GRID = 'rgba(243,237,228,0.07)', AXIS = 'rgba(243,237,228,0.22)';
  var AMBER = '#f0a45c', CYAN = '#7dd3e0', PINK = '#f08ac0', MUT = '#8a8277', RED = '#f0937d', GREEN = '#7de0a3', VIOLET = '#b49ae0';

  function ctxOf(cv) {
    if (!cv) return null;
    var w = cv.clientWidth || 600, h = cv.clientHeight || 200;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var key = w + 'x' + h + '@' + dpr;
    if (cv._k !== key) { cv._k = key; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    var c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    c.fillStyle = INK; c.fillRect(0, 0, w, h);
    return { c: c, W: w, H: h };
  }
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
  function panel(g, x0, y0, x1, y1, xmin, xmax, ymin, ymax) {
    g.c.strokeStyle = AXIS; g.c.strokeRect(x0, y0, x1 - x0, y1 - y0);
    g.c.strokeStyle = GRID;
    if (xmin < 0 && xmax > 0) { var zx = x0 + (x1 - x0) * (0 - xmin) / (xmax - xmin); g.c.beginPath(); g.c.moveTo(zx, y0); g.c.lineTo(zx, y1); g.c.stroke(); }
    if (ymin < 0 && ymax > 0) { var zy = y0 + (y1 - y0) * (ymax - 0) / (ymax - ymin); g.c.beginPath(); g.c.moveTo(x0, zy); g.c.lineTo(x1, zy); g.c.stroke(); }
    return {
      X: function (x) { return x0 + (x - xmin) / (xmax - xmin) * (x1 - x0); },
      Y: function (y) { return y0 + (ymax - y) / (ymax - ymin) * (y1 - y0); },
      invX: function (px) { return xmin + (px - x0) / (x1 - x0) * (xmax - xmin); },
      invY: function (py) { return ymax - (py - y0) / (y1 - y0) * (ymax - ymin); },
      box: [x0, y0, x1, y1]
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
        btn.parentElement.querySelectorAll('[' + attr + ']').forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        cb(btn.getAttribute(attr));
      });
    });
  }
  function ellipsePath(c, cx, cy, rx, ry) {
    c.beginPath();
    if (c.ellipse) c.ellipse(cx, cy, Math.abs(rx), Math.abs(ry), 0, 0, Math.PI * 2);
    else c.arc(cx, cy, Math.abs(rx), 0, Math.PI * 2);
  }
  function dataScales(ax) { return [Math.abs(ax.X(1) - ax.X(0)), Math.abs(ax.Y(0) - ax.Y(1))]; }
  function crossMark(c, x, y, s, color, wdt) {
    c.strokeStyle = color; c.lineWidth = wdt || 2;
    c.beginPath();
    c.moveTo(x - s, y - s); c.lineTo(x + s, y + s);
    c.moveTo(x + s, y - s); c.lineTo(x - s, y + s);
    c.stroke();
  }

  /* ============================================================
     PHASOR LAB (generic: hero + prologue)
     ============================================================ */
  function phasorLab(cvId, omegaFn, playBtnId) {
    var cv = $(cvId); if (!cv) return;
    var theta = 0.7, playing = !reduced, dragging = false;
    var histC = [], histS = [];
    for (var i = 199; i >= 0; i--) { var t = 0.7 - i * 0.045; histC.push(Math.cos(t)); histS.push(Math.sin(t)); }
    function draw() {
      var g = ctxOf(cv); if (!g) return;
      var cx = Math.min(120, g.W * 0.27), cy = g.H / 2, R = Math.min(74, g.H * 0.34);
      var tx0 = cx + R + 26, tx1 = g.W - 14;
      var px = cx + R * Math.cos(theta), py = cy - R * Math.sin(theta);
      // traces background
      g.c.strokeStyle = AXIS; g.c.strokeRect(tx0, 14, tx1 - tx0, g.H - 28);
      g.c.strokeStyle = GRID;
      g.c.beginPath(); g.c.moveTo(tx0, cy); g.c.lineTo(tx1, cy); g.c.stroke();
      function trace(hist, color) {
        g.c.strokeStyle = color; g.c.lineWidth = 1.8; g.c.beginPath();
        hist.forEach(function (v, idx) {
          var X = tx0 + (tx1 - tx0) * idx / Math.max(1, hist.length - 1);
          var Y = cy - v * (g.H / 2 - 20);
          idx ? g.c.lineTo(X, Y) : g.c.moveTo(X, Y);
        });
        g.c.stroke();
      }
      trace(histS, PINK); trace(histC, CYAN);
      label(g.c, 'Re: cos ωt', tx0 + 6, 26, CYAN);
      label(g.c, 'Im: sin ωt', tx0 + 6, 40, PINK);
      label(g.c, 'time →', tx1, g.H - 6, MUT, 'right');
      // circle + phasor
      g.c.strokeStyle = AXIS; g.c.lineWidth = 1.4;
      g.c.beginPath(); g.c.arc(cx, cy, R, 0, 7); g.c.stroke();
      g.c.strokeStyle = GRID;
      g.c.beginPath(); g.c.moveTo(cx - R - 8, cy); g.c.lineTo(cx + R + 8, cy); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(cx, cy - R - 8); g.c.lineTo(cx, cy + R + 8); g.c.stroke();
      g.c.setLineDash([4, 4]); g.c.strokeStyle = 'rgba(243,237,228,0.4)';
      g.c.beginPath(); g.c.moveTo(px, py); g.c.lineTo(px, cy); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(px, py); g.c.lineTo(cx, py); g.c.stroke();
      g.c.setLineDash([]);
      g.c.strokeStyle = AMBER; g.c.lineWidth = 3;
      g.c.beginPath(); g.c.moveTo(cx, cy); g.c.lineTo(px, py); g.c.stroke();
      g.c.fillStyle = AMBER; g.c.beginPath(); g.c.arc(px, py, 4.5, 0, 7); g.c.fill();
      g.c.fillStyle = CYAN; g.c.beginPath(); g.c.arc(px, cy, 3, 0, 7); g.c.fill();
      g.c.fillStyle = PINK; g.c.beginPath(); g.c.arc(cx, py, 3, 0, 7); g.c.fill();
      label(g.c, 'e^(jωt)', cx - R - 4, cy - R - 10, AMBER);
      label(g.c, 'Re', cx + R + 2, cy + 12, MUT);
      label(g.c, 'Im', cx + 4, cy - R - 4, MUT);
    }
    function loop(ts) {
      if ((playing || dragging) && visible(cv)) {
        theta += omegaFn() * 0.016 * 1.4;
        histC.push(Math.cos(theta)); histS.push(Math.sin(theta));
        if (histC.length > 220) { histC.shift(); histS.shift(); }
        draw();
      }
      requestAnimationFrame(loop);
    }
    function angleFromEvent(e) {
      var r = cv.getBoundingClientRect();
      var cx = Math.min(120, (cv.clientWidth || 600) * 0.27), cy = (cv.clientHeight || 260) / 2;
      return Math.atan2(-((e.clientY - r.top) - cy), (e.clientX - r.left) - cx);
    }
    cv.addEventListener('pointerdown', function (e) {
      var r = cv.getBoundingClientRect();
      if (e.clientX - r.left < cv.clientWidth * 0.45) { dragging = true; theta = angleFromEvent(e); cv.setPointerCapture(e.pointerId); draw(); }
    });
    cv.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      theta = angleFromEvent(e);
      histC.push(Math.cos(theta)); histS.push(Math.sin(theta));
      if (histC.length > 220) { histC.shift(); histS.shift(); }
      draw();
    });
    cv.addEventListener('pointerup', function () { dragging = false; });
    if (playBtnId) {
      var btn = $(playBtnId);
      if (btn) btn.addEventListener('click', function () {
        playing = !playing;
        btn.textContent = playing ? '❚❚ Pause' : '▶ Play';
        if (playing) draw();
      });
      if (reduced) btn.textContent = '▶ Play';
    }
    draw();
    if (!reduced) requestAnimationFrame(loop);
    window.addEventListener('resize', draw);
  }
  phasorLab('heroCv', function () { return 0.85; }, null);
  phasorLab('phasorCv', function () { var s = $('phasorW'); return s ? parseFloat(s.value) : 1.6; }, 'phasorPlay');
  (function () {
    var s = $('phasorW'); if (!s) return;
    var out = $('phasorWVal');
    s.addEventListener('input', function () { out.textContent = fmt(parseFloat(s.value), 1) + ' rad/s'; });
  })();

  /* ============================================================
     RLC IMPEDANCE LAB
     ============================================================ */
  (function rlc() {
    var cv = $('rlcCv'); if (!cv) return;
    function vals() {
      return {
        R: parseFloat($('rlcR').value),
        L: parseFloat($('rlcL').value),
        C: parseFloat($('rlcC').value) * 1e-6,
        w: Math.pow(10, parseFloat($('rlcW').value))
      };
    }
    function draw() {
      var v = vals();
      $('rlcRVal').textContent = Math.round(v.R) + ' Ω';
      $('rlcLVal').textContent = fmt(v.L, 2) + ' H';
      $('rlcCVal').textContent = Math.round(v.C * 1e6) + ' µF';
      $('rlcWVal').textContent = fmt(v.w, 1) + ' rad/s';
      var X = v.w * v.L - 1 / (v.w * v.C);
      var mag = Math.hypot(v.R, X);
      $('rlcZ').textContent = fmt(v.R, 0) + (X >= 0 ? '+' : '-') + fmt(Math.abs(X), 1) + 'j Ω';
      $('rlcMag').textContent = fmt(mag, 1) + ' Ω';
      $('rlcPhase').textContent = fmt(Math.atan2(X, v.R) * 180 / Math.PI, 0) + '°';
      var w0 = 1 / Math.sqrt(v.L * v.C);
      $('rlcRes').textContent = fmt(w0, 1) + ' rad/s';
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 44, r: 12, t: 16, b: 26 }, 0, 3, 0, 1);
      var pts = [];
      for (var i = 0; i <= 200; i++) {
        var lw = 3 * i / 200, w = Math.pow(10, lw);
        var xx = w * v.L - 1 / (w * v.C);
        pts.push([lw, Math.hypot(v.R, xx)]);
      }
      var mx = Math.max.apply(null, pts.map(function (p) { return p[1]; }).concat([v.R * 1.2]));
      // redraw with real scale
      g.c.fillStyle = INK; g.c.fillRect(0, 0, g.W, g.H);
      ax = axes(g, { l: 44, r: 12, t: 16, b: 26 }, 0, 3, 0, mx * 1.15);
      g.c.strokeStyle = 'rgba(180,154,224,0.55)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(Math.log10(w0)), ax.m.t); g.c.lineTo(ax.X(Math.log10(w0)), ax.Y(0)); g.c.stroke(); g.c.setLineDash([]);
      g.c.strokeStyle = CYAN; g.c.lineWidth = 2.2; g.c.beginPath();
      pts.forEach(function (p, idx) { var px = ax.X(p[0]), py = ax.Y(p[1]); idx ? g.c.lineTo(px, py) : g.c.moveTo(px, py); });
      g.c.stroke();
      var resX = ax.X(Math.log10(w0));
      if (resX > g.W * 0.62) label(g.c, 'resonance ω₀: X=0 → Z=R', resX - 6, ax.m.t + 12, VIOLET, 'right');
      else label(g.c, 'resonance ω₀: X=0 → Z=R', resX + 6, ax.m.t + 12, VIOLET);
      var mxp = ax.X(Math.log10(v.w));
      g.c.strokeStyle = 'rgba(246,241,232,0.5)'; g.c.setLineDash([3, 3]);
      g.c.beginPath(); g.c.moveTo(mxp, ax.m.t); g.c.lineTo(mxp, ax.Y(0)); g.c.stroke(); g.c.setLineDash([]);
      g.c.fillStyle = '#f6f1e8'; g.c.beginPath(); g.c.arc(mxp, ax.Y(mag), 4, 0, 7); g.c.fill();
      label(g.c, '|Z(ω)| vs log ω', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'ω: 1 → 1000 rad/s (log) →', ax.X(3), g.H - 8, MUT, 'right');
    }
    ['rlcR', 'rlcL', 'rlcC', 'rlcW'].forEach(function (id) { $(id).addEventListener('input', draw); });
    draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     GRID-WARP ENGINE (Ch1 differentiation + Ch3 conformal)
     ============================================================ */
  var WARPS = {
    square: function (z) { return [z[0] * z[0] - z[1] * z[1], 2 * z[0] * z[1]]; },
    cube: function (z) { return [z[0] * z[0] * z[0] - 3 * z[0] * z[1] * z[1], 3 * z[0] * z[0] * z[1] - z[1] * z[1] * z[1]]; },
    exp: function (z) { return cexp(z); },
    inv: function (z) { var d = z[0] * z[0] + z[1] * z[1] + 1e-9; return [z[0] / d, -z[1] / d]; },
    mobius: function (z) { return cdiv([z[0] - 1, z[1]], [z[0] + 1, z[1]]); }
  };
  function numericDeriv(f, z) {
    var h = 1e-3;
    var fx = cdiv(csub(f([z[0] + h, z[1]]), f([z[0] - h, z[1]])), [2 * h, 0]);
    var fy = cdiv(csub(f([z[0], z[1] + h]), f([z[0], z[1] - h])), [0, 2 * h]);
    return { fx: fx, fy: [fy[0] / 1, fy[1] / 1] };
  }
  function drawWarp(g, f, pt, opts) {
    opts = opts || {};
    var W = g.W, H = g.H;
    // square panels (equal px/unit on both axes), centred as a pair
    var ph = H - 48, pw = ph; // left range is 4.4 units tall/wide
    var total = 2 * pw + 36;
    var x0 = Math.max(8, (W - total) / 2);
    var L = panel(g, x0, 20, x0 + pw, 20 + ph, -2.2, 2.2, -2.2, 2.2);
    var Rp = panel(g, x0 + pw + 36, 20, x0 + 2 * pw + 36, 20 + ph, -4.2, 4.2, -4.2, 4.2);
    // straight grid left
    g.c.lineWidth = 1;
    for (var gx = -2; gx <= 2.001; gx += 0.5) {
      g.c.strokeStyle = gx === 0 ? AXIS : GRID;
      g.c.beginPath(); g.c.moveTo(L.X(gx), L.Y(-2.2)); g.c.lineTo(L.X(gx), L.Y(2.2)); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(L.X(-2.2), L.Y(gx)); g.c.lineTo(L.X(2.2), L.Y(gx)); g.c.stroke();
    }
    // warped grid right
    function warpLine(pts) {
      g.c.beginPath();
      var pen = false;
      pts.forEach(function (p) {
        var w = f(p);
        var ok = isFinite(w[0]) && isFinite(w[1]) && Math.abs(w[0]) <= 4.2 && Math.abs(w[1]) <= 4.2;
        if (!ok) { pen = false; return; }
        var px = Rp.X(w[0]), py = Rp.Y(w[1]);
        if (!pen) { g.c.moveTo(px, py); pen = true; } else g.c.lineTo(px, py);
      });
      g.c.stroke();
    }
    var steps = 44;
    for (var gx2 = -2; gx2 <= 2.001; gx2 += 0.5) {
      var col = [], row = [];
      for (var s = 0; s <= steps; s++) {
        var t = -2 + 4 * s / steps;
        col.push([gx2, t]); row.push([t, gx2]);
      }
      g.c.strokeStyle = 'rgba(125,211,224,0.5)'; warpLine(col);
      g.c.strokeStyle = 'rgba(240,164,92,0.5)'; warpLine(row);
    }
    label(g.c, 'z-plane', x0 + 2, 12, MUT);
    label(g.c, 'w = f(z)', x0 + pw + 40, 12, MUT);
    // point + square
    var sHalf = opts.squareHalf || 0;
    if (sHalf > 0) {
      g.c.strokeStyle = '#f6f1e8'; g.c.lineWidth = 1.8;
      g.c.strokeRect(L.X(pt[0] - sHalf), L.Y(pt[1] + sHalf), L.X(pt[0] + sHalf) - L.X(pt[0] - sHalf), L.Y(pt[1] - sHalf) - L.Y(pt[1] + sHalf));
      var corners = [];
      for (var e = 0; e < 4; e++) {
        for (var q = 0; q <= 6; q++) {
          var u = -sHalf + 2 * sHalf * q / 6;
          var pz = e === 0 ? [pt[0] + u, pt[1] - sHalf] : e === 1 ? [pt[0] + sHalf, pt[1] + u] : e === 2 ? [pt[0] - u, pt[1] + sHalf] : [pt[0] - sHalf, pt[1] - u];
          corners.push(f(pz));
        }
      }
      g.c.beginPath();
      corners.forEach(function (w, idx) { var px = Rp.X(clamp(w[0], -4.2, 4.2)), py = Rp.Y(clamp(w[1], -4.2, 4.2)); idx ? g.c.lineTo(px, py) : g.c.moveTo(px, py); });
      g.c.closePath(); g.c.stroke();
    }
    var wpt = f(pt);
    g.c.fillStyle = AMBER; g.c.beginPath(); g.c.arc(L.X(pt[0]), L.Y(pt[1]), 5, 0, 7); g.c.fill();
    g.c.fillStyle = CYAN;
    if (isFinite(wpt[0]) && Math.abs(wpt[0]) <= 4.2 && Math.abs(wpt[1]) <= 4.2) { g.c.beginPath(); g.c.arc(Rp.X(wpt[0]), Rp.Y(wpt[1]), 5, 0, 7); g.c.fill(); }
    g.c.strokeStyle = 'rgba(246,241,232,0.65)'; g.c.setLineDash([4, 4]); g.c.lineWidth = 1.2;
    g.c.beginPath(); g.c.moveTo(L.X(pt[0]), L.Y(pt[1])); g.c.lineTo(L.X(pt[0]), 18); g.c.stroke();
    g.c.beginPath(); g.c.moveTo(L.X(pt[0]), L.Y(pt[1])); g.c.lineTo(x0, L.Y(pt[1])); g.c.stroke();
    g.c.setLineDash([]);
    return { L: L, Rp: Rp, wpt: wpt };
  }

  /* Ch1 — drag the point */
  (function diffLab() {
    var cv = $('diffCv'); if (!cv) return;
    var cur = 'square', pt = [0.8, 0.6], viewL = null;
    function draw() {
      var g = ctxOf(cv); if (!g) return;
      var f = WARPS[cur];
      var r = drawWarp(g, f, pt, { squareHalf: 0 });
      viewL = r.L;
      var h = 1e-3;
      var fx = cdiv(csub(f([pt[0] + h, pt[1]]), f([pt[0] - h, pt[1]])), [2 * h, 0]);
      var fyI = cdiv(csub(f([pt[0], pt[1] + h]), f([pt[0], pt[1] - h])), [0, 2 * h]); // d f / d(jy) scaled
      // fy (partial wrt y) = J * (direction (0,1)) -> df/dy : use real diff quotient in y
      var fy = cdiv(csub(f([pt[0], pt[1] + h]), f([pt[0], pt[1] - h])), [2 * h, 0]);
      var deriv = fx;
      $('diffZ').textContent = fmtCshort(pt);
      $('diffFz').textContent = fmtC(r.wpt);
      $('diffDeriv').textContent = fmtC(deriv);
      $('diffMag').textContent = fmt(cabs(deriv), 2) + ' · ' + fmt(cargDeg(deriv), 0) + '°';
      var ux = fx[0], vx = fx[1], uy = fy[0], vy = fy[1];
      $('crOne').textContent = fmt(ux, 3) + '  vs  ' + fmt(vy, 3) + (Math.abs(ux - vy) < 0.01 ? '  ✓' : '  ✗');
      $('crTwo').textContent = fmt(uy, 3) + '  vs  ' + fmt(-vx, 3) + (Math.abs(uy + vx) < 0.01 ? '  ✓' : '  ✗');
      label(g.c, 'drag the amber point on the z-plane', 34, g.H - 8, MUT);
    }
    function setFromEvent(e) {
      if (!viewL) return;
      var r = cv.getBoundingClientRect();
      var x = clamp(viewL.invX(e.clientX - r.left), -2, 2);
      var y = clamp(viewL.invY(e.clientY - r.top), -2, 2);
      pt = [x, y]; draw();
    }
    var dragging = false;
    cv.addEventListener('pointerdown', function (e) {
      var r = cv.getBoundingClientRect();
      var px = e.clientX - r.left;
      if (viewL && px >= viewL.box[0] - 24 && px <= viewL.box[2] + 24) { dragging = true; cv.setPointerCapture(e.pointerId); setFromEvent(e); }
    });
    cv.addEventListener('pointermove', function (e) { if (dragging) setFromEvent(e); });
    cv.addEventListener('pointerup', function () { dragging = false; });
    segSingle('data-dfn', function (name) { cur = name; draw(); });
    draw(); window.addEventListener('resize', draw);
  })();

  /* Ch3 — conformal warp with square + point on unit circle */
  (function confLab() {
    var cv = $('confCv'); if (!cv) return;
    var cur = 'exp';
    function draw() {
      var g = ctxOf(cv); if (!g) return;
      var th = parseFloat($('confT').value) * Math.PI / 180;
      $('confTVal').textContent = Math.round(parseFloat($('confT').value)) + '°';
      var pt = [Math.cos(th), Math.sin(th)];
      var f = WARPS[cur];
      var r = drawWarp(g, f, pt, { squareHalf: 0.18 });
      var h = 1e-3;
      var fx = cdiv(csub(f([pt[0] + h, pt[1]]), f([pt[0] - h, pt[1]])), [2 * h, 0]);
      var finite = isFinite(fx[0]) && isFinite(fx[1]);
      $('confRot').textContent = finite ? fmt(cargDeg(fx), 0) + '°' : '∞ (pole)';
      $('confMag').textContent = finite ? fmt(cabs(fx), 2) : '∞ (pole)';
      label(g.c, 'small square: rotated by arg f′, scaled by |f′|', 34, g.H - 8, MUT);
    }
    $('confT').addEventListener('input', draw);
    segSingle('data-cfn', function (name) { cur = name; draw(); });
    draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     CH2 — contour integral + residues
     ============================================================ */
  (function contourLab() {
    var cv = $('contourCv'); if (!cv) return;
    function draw() {
      var a = parseFloat($('contourA').value), R = parseFloat($('contourR').value);
      $('contourAVal').textContent = fmt(a, 1);
      $('contourRVal').textContent = fmt(R, 1);
      var inside = Math.abs(a) < R;
      // numeric integral
      var N = 720, sum = [0, 0];
      for (var k = 0; k < N; k++) {
        var th = 2 * Math.PI * (k + 0.5) / N;
        var z = [R * Math.cos(th), R * Math.sin(th)];
        var fv = cdiv([1, 0], csub(z, [a, 0]));
        var dz = cmul([0, 1], cmul([R, 0], [Math.cos(th), Math.sin(th)])); // dz/dθ = j·z
        var term = cmul(fv, dz);
        sum = cadd(sum, [term[0] * 2 * Math.PI / N, term[1] * 2 * Math.PI / N]);
      }
      $('contourRes').textContent = fmtC(sum, 2);
      var v = $('contourVerdict');
      v.textContent = inside ? 'Pole INSIDE → 2πj ✓' : 'Pole outside → 0 ✓';
      v.style.color = inside ? GREEN : '';
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 34, r: 12, t: 16, b: 26 }, -3, 3, -2.3, 2.3);
      var sc = dataScales(ax);
      if (inside) {
        g.c.fillStyle = 'rgba(125,224,163,0.08)';
        ellipsePath(g.c, ax.X(0), ax.Y(0), R * sc[0], R * sc[1]); g.c.fill();
      }
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2.2;
      ellipsePath(g.c, ax.X(0), ax.Y(0), R * sc[0], R * sc[1]); g.c.stroke();
      // CCW arrow at top (tangent points in −x direction)
      var tx = ax.X(0), ty = ax.Y(R);
      g.c.fillStyle = AMBER;
      g.c.beginPath(); g.c.moveTo(tx - 9, ty); g.c.lineTo(tx + 3, ty - 5); g.c.lineTo(tx + 3, ty + 5); g.c.closePath(); g.c.fill();
      crossMark(g.c, ax.X(a), ax.Y(0), 7, RED, 2.4);
      label(g.c, 'pole a=' + fmt(a, 1) + (inside ? ' (inside)' : ' (outside)'), ax.X(a) + 10, ax.Y(0) - 8, RED);
      label(g.c, '∮ dz/(z−a), contour |z|=' + fmt(R, 1), ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'Re →', ax.X(3), g.H - 8, MUT, 'right');
    }
    $('contourA').addEventListener('input', draw);
    $('contourR').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  (function residueLab() {
    var cv = $('resCv'); if (!cv) return;
    var PRESETS = {
      quad: {
        f: function (z) { return cdiv([1, 0], cpoly([1, 0, 1], z)); },
        poles: [[0, 1], [0, -1]], exact: ['-j/2', '+j/2']
      },
      lin: {
        f: function (z) { return cdiv([1, 0], cmul(z, csub(z, [1, 0]))); },
        poles: [[0, 0], [1, 0]], exact: ['-1', '+1']
      },
      dbl: {
        f: function (z) { var e = cexp(z), d = csub(z, [1, 0]); return cdiv(e, cmul(d, d)); },
        poles: [[1, 0]], exact: ['e ≈ 2.718']
      }
    };
    var cur = 'quad';
    function numericResidue(f, c) {
      var r = 0.12, N = 360, sum = [0, 0];
      for (var k = 0; k < N; k++) {
        var th = 2 * Math.PI * (k + 0.5) / N;
        var dir = [Math.cos(th), Math.sin(th)];
        var z = cadd(c, [r * dir[0], r * dir[1]]);
        var dz = cmul([0, 1], [r * dir[0], r * dir[1]]);
        var term = cmul(f(z), dz);
        sum = cadd(sum, [term[0] * 2 * Math.PI / N, term[1] * 2 * Math.PI / N]);
      }
      return cdiv(sum, [0, 2 * Math.PI]);
    }
    function draw() {
      var P = PRESETS[cur];
      var tb = $('resTable'); tb.innerHTML = '';
      var total = [0, 0];
      P.poles.forEach(function (p, i) {
        var res = numericResidue(P.f, p);
        total = cadd(total, res);
        var tr = document.createElement('tr');
        tr.innerHTML = '<td>' + fmtCshort(p) + '</td><td>' + fmtC(res, 3) + '</td><td>' + P.exact[i] + '</td>';
        tb.appendChild(tr);
      });
      $('resSum').textContent = fmtC(total, 3) + '  →  ∮ = 2πj·Σ = ' + fmtC(cmul([0, 2 * Math.PI], total), 2);
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 34, r: 12, t: 16, b: 26 }, -2.2, 2.2, -2, 2);
      var sc2 = dataScales(ax);
      g.c.strokeStyle = 'rgba(246,241,232,0.5)'; g.c.setLineDash([5, 4]); g.c.lineWidth = 1.6;
      ellipsePath(g.c, ax.X(0), ax.Y(0), 1.8 * sc2[0], 1.8 * sc2[1]); g.c.stroke(); g.c.setLineDash([]);
      label(g.c, 'big contour |z| = 1.8', ax.X(-1.3), ax.Y(1.55), MUT);
      P.poles.forEach(function (p) {
        g.c.strokeStyle = CYAN; g.c.lineWidth = 1.6;
        ellipsePath(g.c, ax.X(p[0]), ax.Y(p[1]), 0.12 * sc2[0], 0.12 * sc2[1]); g.c.stroke();
        crossMark(g.c, ax.X(p[0]), ax.Y(p[1]), 6, RED, 2.2);
      });
    }
    segSingle('data-resfn', function (name) { cur = name; draw(); });
    draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     CH3 — Smith chart rotation
     ============================================================ */
  (function smithLab() {
    var cv = $('smithCv'); if (!cv) return;
    function draw() {
      var Rn = parseFloat($('smithR').value), Xn = parseFloat($('smithX').value), beta = parseFloat($('smithLen').value) * Math.PI / 180;
      $('smithRVal').textContent = fmt(Rn, 1);
      $('smithXVal').textContent = fmt(Xn, 1);
      $('smithLenVal').textContent = Math.round(parseFloat($('smithLen').value)) + '°';
      var gL = cdiv([Rn - 1, Xn], [Rn + 1, Xn]);
      var rot = [Math.cos(-2 * beta), Math.sin(-2 * beta)];
      var gIn = cmul(gL, rot);
      var zin = cdiv(cadd([1, 0], gIn), csub([1, 0], gIn));
      $('smithGL').textContent = fmtC(gL);
      $('smithGIn').textContent = fmtC(gIn);
      $('smithZIn').textContent = fmtC(zin);
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 38, r: 14, t: 18, b: 28 }, -1.3, 1.3, -1.3, 1.3);
      var scS = dataScales(ax);
      // constant-resistance circles
      g.c.strokeStyle = 'rgba(243,237,228,0.13)'; g.c.lineWidth = 1;
      [0.2, 0.5, 1, 2, 5].forEach(function (r) {
        var cc = r / (r + 1), rad = 1 / (r + 1);
        ellipsePath(g.c, ax.X(cc), ax.Y(0), rad * scS[0], rad * scS[1]); g.c.stroke();
      });
      g.c.strokeStyle = AXIS; g.c.lineWidth = 1.6;
      ellipsePath(g.c, ax.X(0), ax.Y(0), scS[0], scS[1]); g.c.stroke();
      // rotation arc
      var a0 = Math.atan2(gL[1], gL[0]), sweep = -2 * beta;
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2.4; g.c.beginPath();
      for (var i = 0; i <= 40; i++) {
        var aa = a0 + sweep * i / 40;
        var px = ax.X(Math.cos(aa)), py = ax.Y(Math.sin(aa));
        i ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      }
      g.c.stroke();
      g.c.fillStyle = VIOLET; g.c.beginPath(); g.c.arc(ax.X(gL[0]), ax.Y(gL[1]), 5, 0, 7); g.c.fill();
      g.c.fillStyle = CYAN; g.c.beginPath(); g.c.arc(ax.X(gIn[0]), ax.Y(gIn[1]), 5, 0, 7); g.c.fill();
      label(g.c, 'ΓL (load)', ax.X(gL[0]) + 8, ax.Y(gL[1]) - 6, VIOLET);
      label(g.c, 'Γin', ax.X(gIn[0]) + 8, ax.Y(gIn[1]) + 14, CYAN);
      label(g.c, 'Smith (Γ) plane — unit circle |Γ|=1', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'Re Γ →', ax.X(1.3), g.H - 10, MUT, 'right');
    }
    ['smithR', 'smithX', 'smithLen'].forEach(function (id) { $(id).addEventListener('input', draw); });
    draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     CH4 — Laplace pairs/ROC + pole step response
     ============================================================ */
  (function laplaceLab() {
    var cv = $('lapCv'); if (!cv) return;
    var SIGS = {
      exp: { num: [1], den: [1, 1.5], poles: [[-1.5, 0]], bound: -1.5, formula: 'X(s) = 1/(s+1.5) ⟷ e<sup>−1.5t</sup>·u(t)', roc: 'ROC: Re(s) > −1.5 — right of the pole at s=−1.5 (causal, stable).' },
      step: { num: [1], den: [1, 0], poles: [[0, 0]], bound: 0, formula: 'X(s) = 1/s ⟷ u(t)', roc: 'ROC: Re(s) > 0 — right of the pole at the origin (marginal: step does not decay).' },
      dampedcos: { num: [1, 1.5], den: [1, 3, 11.25], poles: [[-1.5, 3], [-1.5, -3]], bound: -1.5, formula: 'X(s) = (s+1.5)/[(s+1.5)²+9] ⟷ e<sup>−1.5t</sup>cos(3t)·u(t)', roc: 'ROC: Re(s) > −1.5 — right of the complex pole pair. Damping 1.5 sets the decay, 3 rad/s the ringing.' },
      cos: { num: [1, 0], den: [1, 0, 9], poles: [[0, 3], [0, -3]], bound: 0, formula: 'X(s) = s/(s²+9) ⟷ cos(3t)·u(t)', roc: 'ROC: Re(s) > 0 — poles ON the jω axis: an everlasting oscillation (marginally stable).' },
      ramp: { num: [1], den: [1, 0, 0], poles: [[0, 0], [0, 0]], bound: 0, formula: 'X(s) = 1/s² ⟷ t·u(t)', roc: 'ROC: Re(s) > 0 — double pole at origin: the ramp grows without bound.' }
    };
    var cur = 'exp';
    function draw() {
      var S = SIGS[cur];
      var sig = parseFloat($('lapSig').value), om = parseFloat($('lapOm').value);
      $('lapSigmaVal').textContent = fmt(sig, 1);
      $('lapOmegaVal').textContent = fmt(om, 1);
      var sval = cdiv(cpoly(S.num, [sig, om]), cpoly(S.den, [sig, om]));
      var inRoc = sig > S.bound;
      $('lapMag').textContent = cabs(sval) >= 100 ? cabs(sval).toExponential(2) : fmt(cabs(sval), 3);
      $('lapPhase').textContent = fmt(cargDeg(sval), 0) + '°';
      var rocEl = $('lapInRoc');
      rocEl.textContent = inRoc ? 'YES ✓' : 'NO ✗';
      rocEl.style.color = inRoc ? GREEN : RED;
      $('lapFormula').innerHTML = S.formula;
      $('lapRoc').textContent = inRoc ? S.roc : 'Probe is OUTSIDE the ROC: the same formula 1/(s−p) there belongs to a left-sided signal (−e^{pt}u(−t)). The ROC is part of the transform.';
      $('lapRoc').style.color = inRoc ? '' : RED;
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 40, r: 12, t: 16, b: 26 }, -4, 2, -6, 6);
      // ROC shading
      g.c.fillStyle = 'rgba(125,224,163,0.09)';
      g.c.fillRect(ax.X(S.bound), ax.m.t, ax.m.l + ax.pw - ax.X(S.bound), ax.ph);
      // jw axis highlight
      g.c.strokeStyle = 'rgba(246,241,232,0.55)'; g.c.lineWidth = 1.6;
      g.c.beginPath(); g.c.moveTo(ax.X(0), ax.m.t); g.c.lineTo(ax.X(0), ax.m.t + ax.ph); g.c.stroke();
      // ROC boundary
      g.c.strokeStyle = CYAN; g.c.setLineDash([5, 4]); g.c.lineWidth = 1.8;
      g.c.beginPath(); g.c.moveTo(ax.X(S.bound), ax.m.t); g.c.lineTo(ax.X(S.bound), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      S.poles.forEach(function (p, i) {
        var off = S.poles.length > 1 && S.poles[0][0] === p[0] && S.poles[0][1] === p[1] ? (i === 0 ? -0.18 : 0.18) : 0;
        crossMark(g.c, ax.X(p[0]), ax.Y(p[1] + off), 6, RED, 2.2);
      });
      // probe
      var pmx = ax.X(sig), pmy = ax.Y(om);
      if (inRoc) { g.c.fillStyle = AMBER; g.c.beginPath(); g.c.arc(pmx, pmy, 5, 0, 7); g.c.fill(); }
      else { g.c.strokeStyle = RED; g.c.lineWidth = 2; g.c.beginPath(); g.c.arc(pmx, pmy, 6, 0, 7); g.c.stroke(); }
      label(g.c, 's-plane: σ →, jω ↑ · shaded = ROC', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'jω axis', ax.X(0) + 6, ax.m.t + 24, MUT);
      label(g.c, 'probe s = σ+jω', pmx + 9, pmy - 8, AMBER);
    }
    $('lapSig').addEventListener('input', draw);
    $('lapOm').addEventListener('input', draw);
    segSingle('data-lapsig', function (name) { cur = name; draw(); });
    draw(); window.addEventListener('resize', draw);
  })();

  (function stepLab() {
    var cv = $('stepCv'); if (!cv) return;
    function draw() {
      var a = parseFloat($('stepA').value);
      $('stepAVal').textContent = fmt(a, 1);
      $('stepPole').textContent = 's = ' + fmt(-a, 1);
      var st = $('stepStable'), hint = $('stepHint');
      if (a > 0.05) { st.textContent = 'STABLE (LHP) ✓'; st.style.color = GREEN; hint.textContent = 'Pole in the left half-plane (a>0): step response settles to DC gain 1/a = ' + fmt(1 / a, 2) + '. The pole’s distance from the axis sets the settling speed.'; }
      else if (a < -0.05) { st.textContent = 'UNSTABLE (RHP) ✗'; st.style.color = RED; hint.textContent = 'Pole crossed into the RIGHT half-plane: the response explodes exponentially. One sign flip in the denominator is the difference between a filter and an oscillator-blowup.'; }
      else { st.textContent = 'MARGINAL (on axis)'; st.style.color = AMBER; hint.textContent = 'Pole at the origin: an integrator. Step in → ramp out, growing linearly forever (but not exponentially).'; }
      hint.style.color = '';
      var g = ctxOf(cv); if (!g) return;
      var ymax = a > 0.05 ? clamp(1.3 / a, 1.4, 12) : 7;
      var ax = axes(g, { l: 38, r: 12, t: 16, b: 26 }, 0, 6, -0.4, ymax);
      if (a > 0.05) {
        g.c.strokeStyle = 'rgba(125,224,163,0.6)'; g.c.setLineDash([4, 4]);
        g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(1 / a)); g.c.lineTo(g.W - ax.m.r, ax.Y(1 / a)); g.c.stroke(); g.c.setLineDash([]);
        label(g.c, 'DC gain 1/a = ' + fmt(1 / a, 2), ax.m.l + 4, ax.Y(1 / a) - 6, GREEN);
      }
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2.4; g.c.beginPath();
      var pen = false;
      for (var i = 0; i <= 240; i++) {
        var t = 6 * i / 240;
        var y = Math.abs(a) < 0.05 ? t : (1 - Math.exp(-a * t)) / a;
        if (y > ymax || y < -0.4) { pen = false; continue; }
        var px = ax.X(t), py = ax.Y(y);
        if (!pen) { g.c.moveTo(px, py); pen = true; } else g.c.lineTo(px, py);
      }
      g.c.stroke();
      label(g.c, 'step response 1−e^{−at} (×1/a)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 't →', ax.X(6), g.H - 8, MUT, 'right');
    }
    $('stepA').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     CH5 — inverse Laplace workbench + Bromwich
     ============================================================ */
  var INV_PRESETS = {
    p1: { num: [1], den: [1, 3, 2], poles: [[-1, 0], [-2, 0]], label: '1/[(s+1)(s+2)]' },
    p2: { num: [1, 3], den: [1, 5, 17, 13], poles: [[-1, 0], [-2, 3], [-2, -3]], label: '(s+3)/[(s+1)(s²+4s+13)]' },
    p3: { num: [1, 0], den: [1, 6, 11, 6], poles: [[-1, 0], [-2, 0], [-3, 0]], label: 's/[(s+1)(s+2)(s+3)]' }
  };
  function polyDeriv(coeffs) {
    var n = coeffs.length - 1, out = [];
    for (var i = 0; i < n; i++) out.push(coeffs[i] * (n - i));
    return out;
  }
  function invResidues(P) {
    var Dp = polyDeriv(P.den);
    return P.poles.map(function (p) { return cdiv(cpoly(P.num, p), cpoly(Dp, p)); });
  }
  (function invLab() {
    var cv = $('invCv'); if (!cv) return;
    var cur = 'p1';
    function draw() {
      var P = INV_PRESETS[cur];
      var res = invResidues(P);
      var tb = $('invTable'); tb.innerHTML = '';
      P.poles.forEach(function (p, i) {
        var tr = document.createElement('tr');
        var term = fmtCshort(res[i]) + ' · e^(' + fmtCshort(p) + 't)';
        tr.innerHTML = '<td>' + fmtCshort(p) + '</td><td>' + fmtC(res[i]) + '</td><td>' + term + '</td>';
        tb.appendChild(tr);
      });
      function X(sv) { return cdiv(cpoly(P.num, sv), cpoly(P.den, sv)); }
      var x0 = cmul([1000, 0], X([1000, 0]))[0];
      var allStable = P.poles.every(function (p) { return p[0] < 0; });
      $('invX0').textContent = fmt(x0, 3);
      $('invXInf').textContent = allStable ? fmt(1e-4 * X([1e-4, 0])[0], 3) : '— (no final value)';
      var terms = P.poles.map(function (p, i) { return '(' + fmtCshort(res[i]) + ')·e^(' + fmtCshort(p) + 't)'; }).join(' + ');
      $('invFormula').innerHTML = 'X(s) = ' + P.label + ' &nbsp;⟹&nbsp; x(t) = [ ' + terms.replace(/\+ -/g, '− ') + ' ]·u(t) &nbsp;(residues by cover-up cₖ=N(pₖ)/D′(pₖ); conjugate pairs merge into damped sinusoids).';
      function xt(t) {
        var s = [0, 0];
        P.poles.forEach(function (p, i) {
          var e = cexp([p[0] * t, p[1] * t]);
          s = cadd(s, cmul(res[i], e));
        });
        return s[0];
      }
      var samples = [];
      for (var i2 = 0; i2 <= 200; i2++) samples.push(xt(6 * i2 / 200));
      var mx = Math.max.apply(null, samples.map(Math.abs).concat([0.3]));
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 38, r: 12, t: 16, b: 26 }, 0, 6, -mx * 1.2, mx * 1.2);
      g.c.strokeStyle = CYAN; g.c.lineWidth = 2.2; g.c.beginPath();
      samples.forEach(function (v, idx) { var px = ax.X(6 * idx / 200), py = ax.Y(v); idx ? g.c.lineTo(px, py) : g.c.moveTo(px, py); });
      g.c.stroke();
      label(g.c, 'x(t) for t ≥ 0 (u(t) implied)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 't →', ax.X(6), g.H - 8, MUT, 'right');
    }
    segSingle('data-invfn', function (name) { cur = name; draw(); });
    draw(); window.addEventListener('resize', draw);
  })();

  (function bromLab() {
    var cv = $('bromCv'); if (!cv) return;
    var poles = [[-1, 0], [-2, 3], [-2, -3]];
    function draw() {
      var sig = parseFloat($('bromSig').value);
      $('bromSigVal').textContent = fmt(sig, 1);
      var maxRe = Math.max.apply(null, poles.map(function (p) { return p[0]; }));
      var ok = sig > maxRe;
      var w = $('bromWarn');
      w.innerHTML = ok
        ? '<strong style="color:#7de0a3">✓ σ₀ = ' + fmt(sig, 1) + ' is right of all poles (max Re = ' + fmt(maxRe, 1) + ') — causal inverse enclosed.</strong> x(t) = (1/2πj)·∫ X(s)e<sup>st</sup>ds up the line, for t>0 closed left.'
        : '<strong style="color:#f0937d">✗ σ₀ = ' + fmt(sig, 1) + ' is LEFT of a pole — that pole is now excluded, silently changing x(t) (adds left-sided terms).</strong> Slide right of σ = ' + fmt(maxRe, 1) + '.';
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 40, r: 12, t: 16, b: 26 }, -4.5, 2, -6, 6);
      // contour: semicircle to the left of line (clipped to plot area)
      var R = 4.6;
      g.c.save();
      g.c.beginPath(); g.c.rect(ax.m.l, ax.m.t, ax.pw, ax.ph); g.c.clip();
      g.c.strokeStyle = CYAN; g.c.lineWidth = 1.4; g.c.setLineDash([5, 4]); g.c.beginPath();
      for (var i = 0; i <= 50; i++) {
        var ang = Math.PI / 2 + Math.PI * i / 50;
        var px = ax.X(sig + R * Math.cos(ang)), py = ax.Y(R * Math.sin(ang));
        i ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      }
      g.c.stroke(); g.c.setLineDash([]);
      g.c.restore();
      // vertical line + arrow
      g.c.strokeStyle = AMBER; g.c.lineWidth = 2.6;
      g.c.beginPath(); g.c.moveTo(ax.X(sig), ax.Y(-6)); g.c.lineTo(ax.X(sig), ax.Y(6)); g.c.stroke();
      var ay = ax.Y(4.6);
      g.c.fillStyle = AMBER;
      g.c.beginPath(); g.c.moveTo(ax.X(sig) - 5, ay + 8); g.c.lineTo(ax.X(sig) + 5, ay + 8); g.c.lineTo(ax.X(sig), ay - 3); g.c.closePath(); g.c.fill();
      poles.forEach(function (p) { crossMark(g.c, ax.X(p[0]), ax.Y(p[1]), 6, RED, 2.2); });
      label(g.c, 's-plane · poles ✗ · Bromwich line σ₀ (amber, ↑ jω)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'σ₀', ax.X(sig) + 7, ax.Y(5.4), AMBER);
    }
    $('bromSig').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  /* ============================================================
     CH6 — Z explorer, filter response, inverse Z
     ============================================================ */
  (function zLab() {
    var cv = $('zCv'); if (!cv) return;
    var PRESETS = {
      exp: {
        evalX: function (z) { return cdiv(z, csub(z, [0.6, 0])); },
        poles: [[0.6, 0]], bound: 0.6,
        formula: 'X(z) = z/(z−0.6) ⟷ (0.6)ⁿ·u[n]',
        roc: 'ROC: |z| > 0.6 — exterior of the pole circle (causal). Stable because the pole is inside |z|=1 and the ROC includes the unit circle.'
      },
      step: {
        evalX: function (z) { return cdiv(z, csub(z, [1, 0])); },
        poles: [[1, 0]], bound: 1,
        formula: 'X(z) = z/(z−1) ⟷ u[n]',
        roc: 'ROC: |z| > 1 — pole ON the unit circle: marginally stable (the step never decays).'
      },
      rampish: {
        evalX: function (z) { var d = csub(z, [0.6, 0]); return cdiv(z, cmul(d, d)); },
        poles: [[0.6, 0], [0.6, 0]], bound: 0.6,
        formula: 'X(z) = z/(z−0.6)² ⟷ n·(0.6)ⁿ⁻¹·u[n]',
        roc: 'ROC: |z| > 0.6 — double pole (two ✗ markers). Repeated poles ↔ polynomial growth n·aⁿ.'
      },
      delta: {
        evalX: function () { return [1, 0]; },
        poles: [], bound: 0,
        formula: 'X(z) = 1 ⟷ δ[n]',
        roc: 'ROC: entire finite plane — a single impulse needs no convergence help.'
      }
    };
    var cur = 'exp';
    function draw() {
      var P = PRESETS[cur];
      var r = parseFloat($('zR').value), thDeg = parseFloat($('zTheta').value);
      var th = thDeg * Math.PI / 180;
      $('zRVal').textContent = fmt(r, 2);
      $('zThetaVal').textContent = Math.round(thDeg) + '°';
      var z = [r * Math.cos(th), r * Math.sin(th)];
      var ok = P.bound === 0 ? true : r > P.bound;
      var Xv = P.evalX(z);
      $('zMag').textContent = cabs(Xv) >= 100 ? cabs(Xv).toExponential(2) : fmt(cabs(Xv), 3);
      $('zPhase').textContent = fmt(cargDeg(Xv), 0) + '°';
      var rocEl = $('zInRoc');
      rocEl.textContent = ok ? 'YES ✓' : 'NO ✗';
      rocEl.style.color = ok ? GREEN : RED;
      $('zFormula').innerHTML = P.formula;
      $('zRoc').textContent = ok ? P.roc : 'Probe is outside the ROC ring (|z| must exceed ' + fmt(P.bound, 2) + ') — the series Σx[n]z^{−n} diverges there; formula values are analytic continuation.';
      $('zRoc').style.color = ok ? '' : RED;
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 40, r: 12, t: 16, b: 26 }, -2.1, 2.1, -2.1, 2.1);
      var scZ = dataScales(ax);
      if (P.bound > 0) {
        g.c.fillStyle = 'rgba(125,224,163,0.09)';
        g.c.beginPath();
        g.c.rect(ax.m.l, ax.m.t, ax.pw, ax.ph);
        if (g.c.ellipse) g.c.ellipse(ax.X(0), ax.Y(0), P.bound * scZ[0], P.bound * scZ[1], 0, 0, Math.PI * 2);
        else g.c.arc(ax.X(0), ax.Y(0), P.bound * scZ[0], 0, Math.PI * 2);
        g.c.fill('evenodd');
      }
      // unit circle
      g.c.strokeStyle = 'rgba(246,241,232,0.55)'; g.c.setLineDash([5, 4]); g.c.lineWidth = 1.4;
      ellipsePath(g.c, ax.X(0), ax.Y(0), scZ[0], scZ[1]); g.c.stroke(); g.c.setLineDash([]);
      label(g.c, 'unit circle |z|=1 (DTFT lives here)', ax.X(-0.95), ax.Y(1.12), MUT);
      if (P.bound > 0) {
        g.c.strokeStyle = CYAN; g.c.lineWidth = 1.4;
        ellipsePath(g.c, ax.X(0), ax.Y(0), P.bound * scZ[0], P.bound * scZ[1]); g.c.stroke();
        label(g.c, 'ROC boundary |z|=' + fmt(P.bound, 2), ax.X(0) + P.bound * scZ[0] + 5, ax.Y(0.12), CYAN);
      }
      P.poles.forEach(function (p, i) {
        var off = P.poles.length > 1 ? (i === 0 ? -0.09 : 0.09) : 0;
        crossMark(g.c, ax.X(p[0]), ax.Y(p[1] + off), 6, RED, 2.2);
      });
      var px = ax.X(z[0]), py = ax.Y(z[1]);
      if (ok) { g.c.fillStyle = AMBER; g.c.beginPath(); g.c.arc(px, py, 5, 0, 7); g.c.fill(); }
      else { g.c.strokeStyle = RED; g.c.lineWidth = 2; g.c.beginPath(); g.c.arc(px, py, 6, 0, 7); g.c.stroke(); }
      label(g.c, 'probe z = r·e^{jθ}', px + 9, py - 8, AMBER);
      label(g.c, 'Re z →', ax.X(2.1), g.H - 8, MUT, 'right');
    }
    $('zR').addEventListener('input', draw);
    $('zTheta').addEventListener('input', draw);
    segSingle('data-zfn', function (name) { cur = name; draw(); });
    draw(); window.addEventListener('resize', draw);
  })();

  (function respLab() {
    var cv = $('respCv'); if (!cv) return;
    function draw() {
      var a = parseFloat($('respA').value);
      $('respAVal').textContent = fmt(a, 2);
      var st = $('respStable');
      if (a < 1) { st.textContent = '|a| = ' + fmt(a, 2) + ' < 1 — STABLE ✓'; st.style.color = GREEN; }
      else if (a === 1) { st.textContent = '|a| = 1 — MARGINAL (pole on unit circle)'; st.style.color = AMBER; }
      else { st.textContent = '|a| = ' + fmt(a, 2) + ' > 1 — UNSTABLE ✗'; st.style.color = RED; }
      $('respHint').textContent = a < 1
        ? 'H(z) evaluated on |z|=1 (z=e^{jω}) gives the DTFT magnitude (top, peaked near ω=0 for a>0). Below: h[n]=aⁿu[n] decaying — a stable low-pass.'
        : 'Pole outside the unit disk: frequency response still computes, but h[n]=aⁿu[n] grows without bound — the filter is unstable; no real implementation survives.';
      var g = ctxOf(cv); if (!g) return;
      var rowH = (g.H - 44) / 2;
      // top: |H(e^jw)|
      var m1 = { l: 40, r: 12, t: 16 };
      function Y1(v, mx) { return m1.t + rowH * (1 - v / mx); }
      var vals = [];
      for (var i = 0; i <= 180; i++) {
        var w = 2 * Math.PI * i / 180;
        var den = Math.hypot(1 - a * Math.cos(w), a * Math.sin(w));
        vals.push([w, 1 / den]);
      }
      var mx = Math.max.apply(null, vals.map(function (p) { return p[1]; }).concat([1]));
      g.c.strokeStyle = GRID;
      for (var gy = 0; gy <= 2; gy++) { var yy = m1.t + rowH * gy / 2; g.c.beginPath(); g.c.moveTo(m1.l, yy); g.c.lineTo(g.W - m1.r, yy); g.c.stroke(); }
      g.c.strokeStyle = AXIS;
      g.c.beginPath(); g.c.moveTo(m1.l, Y1(0, mx)); g.c.lineTo(g.W - m1.r, Y1(0, mx)); g.c.stroke();
      g.c.strokeStyle = CYAN; g.c.lineWidth = 2; g.c.beginPath();
      vals.forEach(function (p, idx) {
        var px = m1.l + (g.W - m1.l - m1.r) * p[0] / (2 * Math.PI), py = Y1(p[1], mx * 1.1);
        idx ? g.c.lineTo(px, py) : g.c.moveTo(px, py);
      });
      g.c.stroke();
      label(g.c, '|H(e^{jω})|', m1.l + 2, m1.t + 12, CYAN);
      label(g.c, '0', m1.l, m1.t + rowH + 13, MUT);
      label(g.c, 'π', m1.l + (g.W - m1.l - m1.r) / 2, m1.t + rowH + 13, MUT, 'center');
      label(g.c, '2π', g.W - m1.r, m1.t + rowH + 13, MUT, 'right');
      // bottom: stems h[n]=a^n
      var bTop = m1.t + rowH + 22, bH = g.H - bTop - 12, by = bTop + bH;
      var hmax = Math.max(1, Math.pow(Math.abs(a), 20));
      var yTop = bTop + 6;
      function Y2(v) { return by - (v / hmax) * (by - yTop); }
      g.c.strokeStyle = GRID;
      g.c.beginPath(); g.c.moveTo(m1.l, Y2(0)); g.c.lineTo(g.W - m1.r, Y2(0)); g.c.stroke();
      g.c.strokeStyle = AMBER; g.c.lineWidth = 1.6;
      for (var n = 0; n <= 20; n++) {
        var hv = Math.pow(a, n);
        if (!isFinite(hv)) continue;
        var px2 = m1.l + (g.W - m1.l - m1.r) * n / 20;
        g.c.beginPath(); g.c.moveTo(px2, Y2(0)); g.c.lineTo(px2, Y2(clamp(hv, -hmax, hmax))); g.c.stroke();
        g.c.fillStyle = AMBER; g.c.beginPath(); g.c.arc(px2, Y2(clamp(hv, -hmax, hmax)), 2.6, 0, 7); g.c.fill();
      }
      label(g.c, 'h[n] = aⁿu[n] stems (n=0…20)', m1.l + 2, bTop + 4, AMBER);
    }
    $('respA').addEventListener('input', draw);
    draw(); window.addEventListener('resize', draw);
  })();

  (function invzLab() {
    var cv = $('invzCv'); if (!cv) return;
    var PRESETS = {
      z1: { M: [1, 0], poles: [[0.5, 0], [0.8, 0]], label: 'z²/[(z−0.5)(z−0.8)]' },
      z2: { M: [2, -1], poles: [[0, 0], [0.5, 0], [-0.5, 0]], label: '(2z−1)/[(z−0.5)(z+0.5)]' },
      z3: { M: [1, 0], poles: [[0.8, 0], [0, 0.8], [0, -0.8]], label: 'z²/[(z−0.8)(z²+0.64)]' }
    };
    var cur = 'z1';
    function draw() {
      var P = PRESETS[cur];
      var cs = P.poles.map(function (p, i) {
        var den = [1, 0];
        P.poles.forEach(function (pj, j) { if (j !== i) den = cmul(den, csub(p, pj)); });
        return cdiv(cpoly(P.M, p), den);
      });
      var tb = $('invzTable'); tb.innerHTML = '';
      P.poles.forEach(function (p, i) {
        var tr = document.createElement('tr');
        tr.innerHTML = '<td>' + fmtCshort(p) + '</td><td>' + fmtC(cs[i]) + '</td>';
        tb.appendChild(tr);
      });
      var maxAbs = Math.max.apply(null, P.poles.map(cabs));
      $('invzRoc').textContent = 'X(z) = ' + P.label + '. Causal inverse (ROC |z| > ' + fmt(maxAbs, 2) + '): x[n] = Σ cₖ·pₖⁿ·u[n] with cₖ from X(z)/z cover-up.';
      var xs = [];
      for (var n = 0; n <= 18; n++) {
        var s = [0, 0];
        P.poles.forEach(function (p, i) { s = cadd(s, cmul(cs[i], cpowInt(p, n))); });
        xs.push(s[0]);
      }
      var mx = Math.max.apply(null, xs.map(Math.abs).concat([0.2]));
      var g = ctxOf(cv); if (!g) return;
      var ax = axes(g, { l: 38, r: 12, t: 14, b: 24 }, -0.5, 18.5, -mx * 1.2, mx * 1.2);
      g.c.strokeStyle = AMBER; g.c.lineWidth = 1.8;
      xs.forEach(function (v, n) {
        var px = ax.X(n);
        g.c.beginPath(); g.c.moveTo(px, ax.Y(0)); g.c.lineTo(px, ax.Y(v)); g.c.stroke();
        g.c.fillStyle = AMBER; g.c.beginPath(); g.c.arc(px, ax.Y(v), 3, 0, 7); g.c.fill();
      });
      label(g.c, 'x[n] (causal inverse)', ax.m.l + 2, ax.m.t + 12, MUT);
      label(g.c, 'n →', ax.X(18.5), g.H - 8, MUT, 'right');
    }
    segSingle('data-invzfn', function (name) { cur = name; draw(); });
    draw(); window.addEventListener('resize', draw);
  })();
})();
