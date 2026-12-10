/**
 * Subject registry — THE one place to add an ECE subject.
 *
 * To add a new subject:
 *   1. Create its page (e.g. docs/signals.html, following ptsp.html/cvtt.html)
 *   2. Add one entry below with status 'live' and href 'signals.html'
 *   3. Done — the home gateway, header dropdown and mobile menu update everywhere.
 *
 * icon: key into ICONS below. accent: CSS colour for the card.
 */
(function () {
  'use strict';

  var ICONS = {
    dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.2" cy="8.2" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.8" cy="8.2" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.2" cy="15.8" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.8" cy="15.8" r="1.3" fill="currentColor" stroke="none"/>',
    complex: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5v17"/><path d="M12 12c0-3 2-4.5 4.5-4.5S21 9 21 12"/>',
    wave: '<path d="M2.5 12c2.5-7 5-7 7.5 0s5 7 7.5 0 3.5-5 4-4"/>',
    logic: '<path d="M5 4v16h3.5l5.5-8-5.5-8z"/><path d="M14 8h6M14 16h6M8.5 12H3"/>',
    transistor: '<circle cx="12" cy="12" r="8.5"/><path d="M14.5 5v14M14.5 9h4M14.5 15h4M14.5 12h-4M10.5 12L7 8M10.5 12l-3.5 4"/><path d="M7 8V5.5M7 16v2.5"/>',
    cpu: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="10.2" y="10.2" width="3.6" height="3.6"/><path d="M9.5 7V3.5M12 7V3.5M14.5 7V3.5M9.5 20.5V17M12 20.5V17M14.5 20.5V17M7 9.5H3.5M7 12H3.5M7 14.5H3.5M20.5 9.5H17M20.5 12H17M20.5 14.5H17"/>',
    antenna: '<circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M8.8 8.8a4.5 4.5 0 0 0 0 6.4M15.2 8.8a4.5 4.5 0 0 1 0 6.4M6 6a8.5 8.5 0 0 0 0 12M18 6a8.5 8.5 0 0 1 0 12"/>',
    control: '<path d="M4 7h9M16 7h4M4 17h3M10 17h10"/><circle cx="14.5" cy="7" r="2.2"/><circle cx="8.5" cy="17" r="2.2"/>',
    spectrum: '<path d="M3.5 20.5h17"/><path d="M6.5 20.5V13M10.5 20.5V6M14.5 20.5V10M18.5 20.5V15.5"/>',
    vlsi: '<path d="M5 5h6v6H5zM13 13h6v6h-6zM11 8h5v5"/><circle cx="8" cy="16.5" r="1.4" fill="currentColor" stroke="none"/><path d="M9.4 15.2 13 13M8 11v4"/>',
    comms: '<path d="M7 4 3.5 7.5 7 11"/><path d="M3.5 7.5H16"/><path d="M17 13l3.5 3.5L17 20"/><path d="M20.5 16.5H8"/>',
    network: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="8" cy="18" r="2.2"/><circle cx="18" cy="17.5" r="2.2"/><path d="M8 7l7.8.7M7 8.2l.7 7.6M15.9 9.8l1.4 5.4M10.2 17.2l5.4.2"/>'
  };

  var SUBJECTS = [
    { id: 'ptsp', num: '01', name: 'Probability Theory & Stochastic Processes', short: 'PTSP', blurb: 'Randomness made measurable — probability, random variables & processes, stationarity, and filters fed by noise. Every theory as a live lab.', meta: '6 units · 96 topics · interactive labs', href: 'ptsp.html', status: 'live', accent: '#f0a45c', icon: 'dice' },
    { id: 'cvtt', num: '02', name: 'Complex Variables & Transformation Techniques', short: 'CVTT', blurb: 'Why complex numbers run ECE — then differentiation, residues, conformal mapping & the Smith chart, Laplace and Z transforms.', meta: 'Prologue + 6 chapters · 61 topics', href: 'cvtt.html', status: 'live', accent: '#b49ae0', icon: 'complex' },
    { id: 'signals', num: '03', name: 'Signals & Systems', short: 'Signals', blurb: 'Fourier, convolution and sampling — the language every other subject in ECE speaks.', meta: '6 units · 89 topics · interactive labs', href: 'signals.html', status: 'live', accent: '#7dd3e0', icon: 'wave' },
    { id: 'digital', num: '04', name: 'Digital Electronics & Logic Design', short: 'Digital', blurb: 'From logic gates to state machines — how 0s and 1s become thought.', meta: '6 units · 85 topics · interactive labs', href: 'digital.html', status: 'live', accent: '#7de0a3', icon: 'logic' },
    { id: 'devices', num: '05', name: 'Electronic Devices & Circuits', short: 'Devices', blurb: 'Diodes, transistors and amplifiers — the atoms of every circuit ever built.', meta: '6 units · 86 topics · interactive labs', href: 'devices.html', status: 'live', accent: '#f08ac0', icon: 'transistor' },
    { id: 'micro', num: '06', name: 'Microprocessors & Embedded Systems', short: 'Embedded', blurb: 'Programming the tiny computers that live inside cars, phones, implants and robots.', meta: '6 units · 84 topics · interactive labs', href: 'embedded.html', status: 'live', accent: '#f0a45c', icon: 'cpu' },
    { id: 'emwaves', num: '07', name: 'Electromagnetic Waves & Antennas', short: 'EM Waves', blurb: 'Maxwell’s equations in engineering form — propagation, waveguides and antennas that launch signals into space.', meta: '6 units · 86 topics · interactive labs', href: 'emwaves.html', status: 'live', accent: '#7dd3e0', icon: 'antenna' },
    { id: 'control', num: '08', name: 'Control Systems', short: 'Control', blurb: 'Feedback, stability and design — systems that sense themselves and correct themselves.', meta: '6 units · 84 topics · interactive labs', href: 'control.html', status: 'live', accent: '#b49ae0', icon: 'control' },
    { id: 'dsp', num: '09', name: 'Digital Signal Processing', short: 'DSP', blurb: 'Filtering, spectra and transforms — teaching machines to listen, see and understand.', meta: '6 units · 84 topics · interactive labs', href: 'dsp.html', status: 'live', accent: '#7de0a3', icon: 'spectrum' },
    { id: 'vlsi', num: '10', name: 'VLSI & Chip Design', short: 'VLSI', blurb: 'From logic to layout — designing entire universes on a sliver of silicon.', meta: '6 units · 84 topics · interactive labs', href: 'vlsi.html', status: 'live', accent: '#f08a5c', icon: 'vlsi' },
    { id: 'comms', num: '11', name: 'Communication Systems', short: 'Comms', blurb: 'Modulation, coding and channels — how messages survive noise, distance and interference.', meta: '6 units · 83 topics · interactive labs', href: 'comms.html', status: 'live', accent: '#f08ac0', icon: 'comms' },
    { id: 'networks', num: '12', name: 'Computer Networks', short: 'Networks', blurb: 'How data crosses the internet — reliably, securely, and at planetary scale.', meta: '6 units · 83 topics · interactive labs', href: 'networks.html', status: 'live', accent: '#7dd3e0', icon: 'network' }
  ];

  function iconSvg(key, size) {
    return '<svg viewBox="0 0 24 24" width="' + (size || 26) + '" height="' + (size || 26) + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[key] || ICONS.wave) + '</svg>';
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* ---------- Header dropdown (every page) ---------- */
  document.querySelectorAll('[data-subject-menu]').forEach(function (mount) {
    mount.innerHTML = SUBJECTS.map(function (s) {
      if (s.status === 'live') {
        return '<a class="subjects-menu-item" href="' + s.href + '" style="--unit:' + s.accent + '">' +
          '<span class="subjects-menu-dot"></span><span class="subjects-menu-name">' + esc(s.name) + '</span>' +
          '<span class="subjects-menu-go">Open →</span></a>';
      }
      return '<span class="subjects-menu-item is-soon" aria-disabled="true">' +
        '<span class="subjects-menu-dot"></span><span class="subjects-menu-name">' + esc(s.name) + '</span>' +
        '<span class="subjects-menu-soon">Soon</span></span>';
    }).join('');
  });

  document.querySelectorAll('.nav-subjects').forEach(function (wrap) {
    var btn = wrap.querySelector('.nav-subjects-btn');
    var menu = wrap.querySelector('.subjects-menu');
    if (!btn || !menu) return;
    function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      document.querySelectorAll('.subjects-menu').forEach(function (m) { m.hidden = true; });
      document.querySelectorAll('.nav-subjects-btn').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      if (open) { menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); }
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); btn.focus(); } });
  });

  /* ---------- Mobile nav list (every page) ---------- */
  document.querySelectorAll('[data-subject-mobile]').forEach(function (mount) {
    mount.innerHTML = '<p class="mobile-subjects-head">Subjects</p>' + SUBJECTS.map(function (s) {
      if (s.status === 'live') {
        return '<a href="' + s.href + '" style="--unit:' + s.accent + '"><span class="subjects-menu-dot"></span>' + esc(s.short) + ' — ' + esc(s.name) + ' →</a>';
      }
      return '<span class="mobile-subject-soon" aria-disabled="true"><span class="subjects-menu-dot"></span>' + esc(s.short) + ' · ' + esc(s.name) + ' <em>soon</em></span>';
    }).join('');
  });

  /* ---------- Home gateway grid ---------- */
  var grid = document.getElementById('subjectGrid');
  if (grid) {
    var searchEl = document.getElementById('subjectSearch');
    var emptyEl = document.getElementById('subjectEmpty');
    var filter = 'all';

    function cardHtml(s) {
      var live = s.status === 'live';
      var inner =
        '<div class="subject-card-top"><span class="subject-card-num">' + s.num + '</span>' +
        (live ? '<span class="subject-status is-live"><span class="signal-live-dot"></span>Live now</span>'
              : '<span class="subject-status">Coming soon</span>') + '</div>' +
        '<div class="subject-icon">' + iconSvg(s.icon) + '</div>' +
        '<h3>' + esc(s.name) + '</h3><p>' + esc(s.blurb) + '</p>' +
        '<div class="subject-meta">' + esc(s.meta) + '</div>' +
        (live
          ? '<span class="subject-cta">Open subject <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
          : '<span class="subject-cta is-soon">In the works<svg class="subject-lock" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>');
      return live
        ? '<a class="subject-card is-live" data-search="' + esc((s.name + ' ' + s.blurb + ' ' + s.short).toLowerCase()) + '" data-status="live" style="--unit:' + s.accent + '" href="' + s.href + '" aria-label="Open ' + esc(s.name) + '">' + inner + '</a>'
        : '<article class="subject-card" data-search="' + esc((s.name + ' ' + s.blurb + ' ' + s.short).toLowerCase()) + '" data-status="soon" style="--unit:' + s.accent + '" aria-disabled="true">' + inner + '</article>';
    }

    grid.innerHTML = SUBJECTS.map(cardHtml).join('');

    function applyFilter() {
      var q = searchEl ? searchEl.value.trim().toLowerCase() : '';
      var any = false;
      grid.querySelectorAll('.subject-card').forEach(function (card) {
        var show = (filter === 'all' || card.getAttribute('data-status') === filter) &&
          (!q || card.getAttribute('data-search').indexOf(q) !== -1);
        card.classList.toggle('is-hidden', !show);
        if (show) any = true;
      });
      if (emptyEl) emptyEl.hidden = any;
    }
    document.querySelectorAll('[data-subject-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filter = btn.getAttribute('data-subject-filter');
        document.querySelectorAll('[data-subject-filter]').forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        applyFilter();
      });
    });
    if (searchEl) searchEl.addEventListener('input', applyFilter);

    var countEl = document.getElementById('subjectCounts');
    if (countEl) {
      var liveN = SUBJECTS.filter(function (s) { return s.status === 'live'; }).length;
      countEl.textContent = liveN + ' live now · ' + (SUBJECTS.length - liveN) + ' in the works · ' + SUBJECTS.length + ' subjects, one site';
    }
  }
})();
