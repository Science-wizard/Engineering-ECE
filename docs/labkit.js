/**
 * LabKit — shared helpers for the subject lab pages (Signals … Networks).
 * Builds on the canvas system from ptsp-labs.js / cvtt-labs.js so every
 * new subject looks and behaves like PTSP/CVTT: HiDPI canvases, amber
 * grid axes, mono labels, segmented controls, readouts.
 */
window.LabKit = (function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = MQ.matches;

  var INK = '#0c1118', GRID = 'rgba(243,237,228,0.07)', AXIS = 'rgba(243,237,228,0.22)';
  var C = { amber: '#f0a45c', cyan: '#7dd3e0', purple: '#b49ae0', green: '#7de0a3', pink: '#f08ac0', orange: '#f08a5c', red: '#f0937d', text: '#f3ede4', mut: '#8a8277' };

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function fmt(v, d) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) !== 0 && Math.abs(v) < 0.001 && d === undefined) return v.toExponential(1);
    var p = Math.pow(10, d === undefined ? 2 : d);
    return (Math.round(v * p) / p).toFixed(d === undefined ? 2 : d);
  }
  function fmtE(v) {
    if (!isFinite(v)) return '—';
    if (v !== 0 && Math.abs(v) < 0.01) return v.toExponential(1);
    return fmt(v, 2);
  }
  function gauss() {
    var u = 0, v = 0;
    while (u === 0) u = Math.random();
    v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function setText(id, txt) { var el = $(id); if (el) el.textContent = txt; }
  function val(id, dflt) { var el = $(id); var v = el ? parseFloat(el.value) : NaN; return isFinite(v) ? v : (dflt || 0); }

  /* ---------- canvas ---------- */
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
      pw: pw, ph: ph, m: m, xmin: xmin, xmax: xmax, ymin: ymin, ymax: ymax
    };
  }
  function label(c, txt, x, y, color, align, size) {
    c.fillStyle = color || C.mut; c.font = (size || 10) + 'px "JetBrains Mono", monospace';
    c.textAlign = align || 'left'; c.fillText(txt, x, y); c.textAlign = 'left';
  }
  function trace(g, ax, fn, xmin, xmax, color, width, samples, dash) {
    var N = samples || 220;
    g.c.strokeStyle = color; g.c.lineWidth = width || 2;
    g.c.setLineDash(dash || []);
    g.c.beginPath();
    for (var i = 0; i <= N; i++) {
      var x = xmin + (xmax - xmin) * i / N;
      var y = fn(x);
      var px = ax.X(clamp(x, xmin, xmax)), py = ax.Y(clamp(y, ax.ymin, ax.ymax));
      if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
    }
    g.c.stroke();
    g.c.setLineDash([]);
  }
  function fillUnder(g, ax, fn, xmin, xmax, color, samples) {
    var N = samples || 160;
    g.c.fillStyle = color; g.c.beginPath();
    for (var i = 0; i <= N; i++) {
      var x = xmin + (xmax - xmin) * i / N;
      var px = ax.X(x), py = ax.Y(clamp(fn(x), ax.ymin, ax.ymax));
      if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
    }
    g.c.lineTo(ax.X(xmax), ax.Y(0)); g.c.lineTo(ax.X(xmin), ax.Y(0)); g.c.closePath(); g.c.fill();
  }
  function dot(g, x, y, r, color) {
    g.c.fillStyle = color; g.c.beginPath(); g.c.arc(x, y, r || 3, 0, Math.PI * 2); g.c.fill();
  }
  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
  }
  function animate(cv, draw) {
    if (reduced) { var g0 = ctxOf(cv); if (g0) draw(g0, 0); return; }
    (function loop(ts) {
      if (visible(cv)) { var g = ctxOf(cv); if (g) draw(g, ts || 0); }
      requestAnimationFrame(loop);
    })(0);
  }

  /* ---------- controls ---------- */
  function seg(attr, cb) {
    document.querySelectorAll('[' + attr + ']').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var scope = btn.closest('.lab-card') || btn.parentElement;
        scope.querySelectorAll('[' + attr + ']').forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        cb(btn.getAttribute(attr), btn);
      });
    });
  }
  function segVal(attr, dflt) {
    var el = document.querySelector('[' + attr + '].is-on');
    return el ? el.getAttribute(attr) : dflt;
  }
  function bindRange(id, outId, formatter, cb) {
    var el = $(id); if (!el) return function () { return val(id); };
    function update(showOut) {
      var v = parseFloat(el.value);
      if (outId) setText(outId, formatter ? formatter(v) : fmt(v, 2));
      if (cb) cb(v);
    }
    el.addEventListener('input', update);
    update(true);
    return function () { return parseFloat(el.value); };
  }
  function on(id, ev, cb) { var el = $(id); if (el) el.addEventListener(ev, cb); }
  function safe(name, fn) {
    try { fn(); } catch (e) { if (window.console) console.warn('[lab] ' + name, e); }
  }
  /* complex helpers */
  function cx(re, im) { return { re: re, im: im || 0 }; }
  function cadd(a, b) { return cx(a.re + b.re, a.im + b.im); }
  function cmul(a, b) { return cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re); }
  function cdiv(a, b) { var d = b.re * b.re + b.im * b.im; if (d === 0) return cx(1e9, 0); return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); }
  function cabs(a) { return Math.hypot(a.re, a.im); }
  function carg(a) { return Math.atan2(a.im, a.re); }
  /* Durand–Kerner roots of poly coeffs highest-first */
  function polyRoots(coeffIn) {
    var coeff = coeffIn.slice();
    while (coeff.length > 1 && Math.abs(coeff[0]) < 1e-12) coeff.shift();
    var lead = coeff[0] || 1;
    for (var ci = 0; ci < coeff.length; ci++) coeff[ci] = coeff[ci] / lead;
    var n = coeff.length - 1;
    if (n < 1) return [];
    var roots = [];
    for (var i = 0; i < n; i++) roots.push(cx(Math.cos(2 * Math.PI * i / n + 0.4) * (1 + i * 0.1), Math.sin(2 * Math.PI * i / n + 0.4) * (1 + i * 0.1)));
    function P(z) {
      var acc = cx(coeff[0], 0);
      for (var k = 1; k < coeff.length; k++) acc = cadd(cmul(acc, z), cx(coeff[k], 0));
      return acc;
    }
    for (var it = 0; it < 80; it++) {
      for (var j = 0; j < n; j++) {
        var den = cx(1, 0);
        for (var m2 = 0; m2 < n; m2++) if (m2 !== j) den = cmul(den, cadd(roots[j], cx(-roots[m2].re, -roots[m2].im)));
        var delta = cdiv(P(roots[j]), den);
        if (cabs(den) > 1e-12) roots[j] = cadd(roots[j], cx(-delta.re, -delta.im));
      }
    }
    return roots;
  }
  function polyEval(coeff, x) {
    var acc = 0;
    for (var k = 0; k < coeff.length; k++) acc = acc * x + coeff[k];
    return acc;
  }

  return {
    $: $, reduced: reduced, C: C, INK: INK, GRID: GRID, AXIS: AXIS,
    clamp: clamp, lerp: lerp, fmt: fmt, fmtE: fmtE, gauss: gauss,
    setText: setText, val: val, ctxOf: ctxOf, axes: axes, label: label,
    trace: trace, fillUnder: fillUnder, dot: dot, visible: visible, animate: animate,
    seg: seg, segVal: segVal, bindRange: bindRange, on: on, safe: safe,
    cx: cx, cadd: cadd, cmul: cmul, cdiv: cdiv, cabs: cabs, carg: carg,
    polyRoots: polyRoots, polyEval: polyEval
  };
})();
