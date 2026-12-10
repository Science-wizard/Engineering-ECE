/**
 * CVTT page behaviour (mirrors ptsp.js):
 * - Renders all 61 chapter topics with explanations + key formulas
 *   and "mark done" toggles persisted in localStorage.
 * - Live search, scrollspy chapter tabs, progress bars.
 * - 6-question self-check quiz.
 * Interactive labs live in cvtt-labs.js.
 */
(function () {
  'use strict';

  /* [title, explanation, formula?] */
  var TOPICS = {
    1: [
      ['The complex plane and polar form', 'z = x + jy plotted as a point (or arrow) in the plane; polar form r·e^{jθ} gives magnitude (distance) and argument (angle) — the two numbers every ECE signal carries.', 'z = x+jy = r·e^{jθ}'],
      ['Functions of a complex variable', 'f(z) = u(x,y) + j·v(x,y): a rule sending each input point to an output point — a map of the plane to itself, e.g. f(z)=z², e^z, 1/z.', 'w = f(z) = u + jv'],
      ['Limits and continuity', 'f(z)→L as z→z₀ must hold from every direction in the plane at once — far stricter than on the real line, where only two directions exist.', 'lim_{z→z₀} f(z) = L'],
      ['Derivative of a complex function', 'f′(z) = lim_{h→0} [f(z+h)−f(z)]/h with complex h → the limit exists only if the same value comes from all directions.', 'f′(z) = lim [f(z+h)−f(z)]/h'],
      ['Analytic (holomorphic) functions', 'Functions differentiable at every point of a region — infinitely smooth, given by power series, rigidly structured. The star citizens of this subject.', 'f′ exists on a region'],
      ['Cauchy–Riemann equations', 'f = u+jv is analytic iff ∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x throughout the region (both must hold together).', 'uₓ = v_y · u_y = −v_x'],
      ['Harmonic functions and conjugates', 'Analytic ⇒ u and v separately satisfy Laplace’s equation ∇²u = 0 — potentials in electrostatics and fluid stream-functions are harmonic pairs.', '∇²u = 0 · ∇²v = 0'],
      ['Elementary complex functions', 'exp, sin, cos, log extended to complex arguments: e^{z}=e^x(cos y + j sin y); log is multi-valued (branches matter); sin/cos become unbounded along imaginary axes.', 'e^{x+jy} = e^x·e^{jy}'],
      ['Zeros, poles and singularities', 'Points where f vanishes, blows up (→ pole, like 1/z at 0), or is undefined. Their locations encode system behaviour everywhere in ECE.', 'f(z₀)=0 vs |f|→∞'],
      ['Derivative as rotation + scaling', 'Near z₀, f behaves like multiplication by f′(z₀): a rotation through arg f′(z₀) and a stretch by |f′(z₀)|; squares map to squares — the seed of conformality.', 'f(z₀+Δ) ≈ f(z₀) + f′(z₀)Δ']
    ],
    2: [
      ['Contour (path) integrals', '∫_C f(z) dz along a directed curve z(t): sum f(z)·Δz along the path. Parametrize the contour, then integrate a real function of t.', '∫_C f(z)dz = ∫ f(z(t))·z′(t)dt'],
      ['Path independence & fundamental theorem', 'For analytic f in a simply-connected region, the integral depends only on endpoints: ∫_a^b f′ = f(b)−f(a), and closed loops give zero.', '∮ f′ dz = 0'],
      ['Cauchy’s integral theorem', 'If f is analytic inside and on a closed contour C, then ∮_C f(z) dz = 0 — unless singularities are enclosed, which is where it gets interesting.', '∮_C f(z)dz = 0'],
      ['Cauchy’s integral formula', 'Values inside are determined by values on the boundary: f(z₀) = (1/2πj)·∮ f(z)/(z−z₀) dz. The seed of the residue theorem and transform inversion.', 'f(z₀) = (1/2πj)∮ f/(z−z₀) dz'],
      ['Higher derivatives from integrals', 'Differentiate Cauchy’s formula under the integral sign: f⁽ⁿ⁾(z₀) = n!/(2πj)·∮ f(z)/(z−z₀)^{n+1} dz — derivatives for free.', 'f⁽ⁿ⁾(z₀) = (n!/2πj)∮ f/(z−z₀)^{n+1} dz'],
      ['Taylor series', 'Analytic f expands about z₀ in powers of (z−z₀) up to the nearest singularity — e.g. entire functions like e^z expand everywhere.', 'f(z) = Σ aₙ(z−z₀)ⁿ'],
      ['Laurent series', 'In an annulus around an isolated singularity, negative powers appear too: principal part (negative powers) + regular part.', 'f(z) = Σ_{n<0} + Σ_{n≥0}'],
      ['Classification of singularities', 'Removable (bounded), pole of order m (blows up like (z−z₀)^{−m}), or essential (wild, e.g. e^{1/z}) — determines residue behaviour.', 'removable · pole · essential'],
      ['Residue at an isolated singularity', 'Res f(z₀) = coefficient of 1/(z−z₀) in the Laurent expansion = (1/2πj)∮ around z₀. For a simple pole: lim (z−z₀)f(z).', 'Res = [coeff of (z−z₀)⁻¹]'],
      ['Residue theorem', '∮_C f(z) dz = 2πj × (sum of residues of all singularities inside C, counter-clockwise positive).', '∮ f dz = 2πj·Σ Res'],
      ['Evaluation of real integrals', 'Close a real integral with a semicircular contour (Jordan’s lemma) and read off ∫ dx/(1+x²) = π and friends from two residues.', '∫₋∞^∞ dx/(1+x²) = π']
    ],
    3: [
      ['Angle preservation defined', 'A map is conformal at z₀ if it preserves the magnitude (and orientation) of angles between curves through z₀ — only rotation + uniform scaling locally.', 'arg preserved'],
      ['Analytic with f′(z) ≠ 0 ⇒ conformal', 'The local linearisation is multiplication by f′(z₀) ≠ 0: rotate by arg f′, scale by |f′|. Where f′=0 (e.g. z² at 0) angles double — not conformal.', 'f′ ≠ 0 ⇒ conformal'],
      ['Elementary maps', 'Translation (z+b), rotation (e^{jθ}z), scaling (az), inversion (1/z): the LEGO bricks of map-building; inversion swaps inside/outside and flips orientation of circles.', 'z → az+b, 1/z'],
      ['Bilinear (Möbius) transformations', 'w = (az+b)/(cz+d), ad−bc ≠ 0: maps circles/lines to circles/lines — and maps the impedance half-plane to the Γ-disk of the Smith chart.', 'w = (az+b)/(cz+d)'],
      ['Exponential and logarithm maps', 'e^z wraps horizontal strips into annuli/sectors (periodic in y); log unwraps sectors into strips. Fourier/Gabor intuition for strip↔frequency maps.', 'strip ⟷ annulus'],
      ['Power maps and branch issues', 'w = zⁿ multiplies angles by n (and wraps the plane n times); roots need branches — the domain must be slit to stay single-valued.', 'arg w = n·arg z'],
      ['Mapping regions & boundaries', 'Where circuits/fields need help: map a complicated domain onto a rectangle or half-plane where Laplace’s equation is easy, solve, map back.', 'solve → map back'],
      ['Mapping polygons (Schwarz–Christoffel idea)', 'A single integral maps the upper half-plane onto any polygon — the heavy machinery behind field/flow solutions in polygonal geometries.', 'polygon maps'],
      ['Applications: fields, flow & Smith chart', 'Electrostatic potentials around electrodes, airflow (Joukowski aerofoil), and transmission-line Γ rotation — conformal maps turn hard boundaries into easy ones.', 'Γ_in = Γ_L·e^{−2jβl}']
    ],
    4: [
      ['Laplace transform definition', 'X(s) = ∫₀^∞ x(t)e^{−st} dt (unilateral): weight the signal by a decaying exponential and integrate; s = σ+jω is a generalised frequency.', 'X(s) = ∫₀^∞ x(t)e^{−st} dt'],
      ['Unilateral vs bilateral', 'Unilateral starts at t=0 and carries initial conditions (x(0⁺) terms) — the circuit engineer’s version. Bilateral integrates over all time with an explicit ROC.', 'ℒ{x′} = sX(s) − x(0⁺)'],
      ['Region of convergence (ROC)', 'The strip of σ values where the integral converges; same formula + different ROC = different signal (e.g. e^{−at}u(t) vs −e^{−at}u(−t)). ROC decides causality/stability.', 'Re(s) > σ₀'],
      ['Standard transform pairs', 'δ(t)⟷1, u(t)⟷1/s, e^{−at}u(t)⟷1/(s+a), t·u(t)⟷1/s², sin/cos⟷ω/(s²+ω²), s/(s²+ω²) — the alphabet of the subject.', '1/(s+a) ⟷ e^{−at}u(t)'],
      ['Linearity, scaling and shifting', 'Sums scale termwise; time-scaling x(at) ⟷ (1/a)X(s/a); delay x(t−t₀) ⟷ e^{−st₀}X(s) — a pure phase factor, the algebra of propagation delay.', 'e^{−st₀} delay factor'],
      ['Differentiation and integration properties', 'Differentiation ↔ multiply by s (minus initial term); integration ↔ divide by s. Differential equations become algebraic equations.', 'ℒ{x′} = sX − x(0⁺)'],
      ['Convolution theorem', 'Convolution in time (every LTI system’s response!) becomes multiplication in s: ℒ{x∗h} = X(s)·H(s). Filtering = shaping a fraction.', 'ℒ{x∗h} = X(s)H(s)'],
      ['Transfer functions: poles and zeros', 'H(s) = Y(s)/X(s) as a fraction: zeros (roots of numerator) block frequencies; poles (denominator roots) set natural responses.', 'H(s) = N(s)/D(s)'],
      ['Stability and pole locations', 'BIBO-stable ⟺ all poles in the open left half-plane (Re(s) < 0) with ROC including the jω-axis. Pole map = stability map.', 'Re(pole) < 0 ⟺ stable'],
      ['Frequency response from H(s)', 'Set s = jω: H(jω) is the steady-state gain/phase at each frequency — Bode/Nyquist plots are portraits of the same fraction.', 'H(jω), s=jω'],
      ['Solving ODEs and circuits with Laplace', 'KVL/KCL + element laws (R, 1/(sC), sL) become algebra in s; solve for I(s), invert (Ch. 5) for the exact transient — initial conditions included free.', 'Z_C = 1/(sC) · Z_L = sL']
    ],
    5: [
      ['Inverse Laplace definition (Bromwich integral)', 'x(t) = (1/2πj)·∫_{σ₀−j∞}^{σ₀+j∞} X(s)e^{st} ds along a vertical line in the ROC — the contour that undoes Chapter 4.', 'Bromwich integral'],
      ['Partial fractions — distinct poles', 'Write X(s) as Σ cₖ/(s−pₖ) with cₖ = N(pₖ)/D′(pₖ) (cover-up), then invert term-by-term from the table.', 'cₖ = N(pₖ)/D′(pₖ)'],
      ['Repeated poles', 'A/(s+a) + B/(s+a)² + … invert to (A + Bt + …)e^{−at}: polynomial-times-exponential — critically damped and resonant cases.', 't^{k−1}e^{−at}/(k−1)!'],
      ['Complex-conjugate pole pairs', 'Poles at σ±jω invert to damped sinusoids e^{σt}cos(ωt+φ)u(t) — ringing filters and underdamped channels, directly visible.', 'e^{σt}cos(ωt+φ)'],
      ['Inverse via convolution and tables', 'When partial fractions are messy, write X(s) as a product of known transforms and convolve their time functions.', 'product → convolution'],
      ['ROC and causality in inversion', 'The ROC you choose picks the signal: pole terms invert to right-sided e^{pt}u(t) for causal inverses (ROC right of all poles).', 'causal: ROC beyond poles'],
      ['Initial value theorem', 'x(0⁺) = lim_{s→∞} sX(s) — the starting value of the response without inverting anything (needs X(s)/s proper).', 'x(0⁺) = lim_{s→∞} sX(s)'],
      ['Final value theorem', 'x(∞) = lim_{s→0} sX(s), valid only if all poles are in the open LHP (except possibly a simple pole at origin) — stability first!', 'x(∞) = lim_{s→0} sX(s)'],
      ['System response from H(s)X(s)', 'Overall response = inverse of (transfer function × input transform): partial fractions give the exact waveform of circuits, channels and controllers.', 'page… circuit → waveform']
    ],
    6: [
      ['Z-transform definition', 'For a sequence x[n]: X(z) = Σ_{n=−∞}^{∞} x[n]·z^{−n}, z = r·e^{jω} — a power series in z⁻¹, the discrete twin of Laplace.', 'X(z) = Σ x[n] z^{−n}'],
      ['Region of convergence (z-plane)', 'The annulus/ring (or disk/exterior) where the sum converges — shaped by the sequence’s growth and sidedness. ROC is part of the transform.', 'r₁ < |z| < r₂'],
      ['Standard Z pairs', 'δ[n]⟷1, u[n]⟷z/(z−1) (|z|>1), aⁿu[n]⟷z/(z−a) (|z|>|a|), n·a^{n−1}u[n]⟷z/(z−a)² — the discrete alphabet.', 'aⁿu[n] ⟷ z/(z−a)'],
      ['Properties: shift, differentiation, convolution', 'x[n−n₀] ⟷ z^{−n₀}X(z) (delay = phase on unit circle); convolution in n ↔ multiplication in z — digital filtering as algebra.', 'delay ⟷ z^{−n₀}'],
      ['DTFT as Z on the unit circle', 'Set z = e^{jω} (|z|=1): X(e^{jω}) is the DTFT — frequency response of discrete-time systems is the Z-transform restricted to the unit circle.', 'z = e^{jω}'],
      ['Transfer functions & pole–zero diagrams', 'H(z) = N(z)/D(z): zeros block frequencies, poles set ringing; plotting them in the z-plane is the digital designer’s sketchpad.', 'H(z) pole–zero plot'],
      ['Stability and causality criteria', 'Stable (BIBO) ⟺ ROC includes the unit circle ⟺ all poles strictly inside |z|<1. Causal ⟺ ROC is exterior to the outermost pole.', '|poles| < 1 ⟺ stable'],
      ['Inverse Z — partial fraction method', 'Expand X(z)/z = Σ cₖ/(z−pₖ) by cover-up; then x[n] = Σ cₖ·pₖⁿ·u[n] for the causal (exterior-ROC) inverse.', 'x[n] = Σ cₖ pₖⁿ u[n]'],
      ['Inverse Z — long division / power series', 'Divide N(z) by D(z) in descending powers of z^{−1}: coefficients spill out as x[0], x[1], x[2],… — guaranteed, no factoring needed.', 'series coefficients'],
      ['Inverse Z — contour / residue method', 'x[n] = (1/2πj)∮ X(z)·z^{n−1} dz around the ROC contour — Chapter 2’s machinery pays off again for sequences.', 'x[n]=(1/2πj)∮X(z)z^{n−1}dz'],
      ['Digital filters & difference equations', 'y[n] = Σaₖy[n−k] + Σbₖx[n−k] becomes Y(z)/X(z) = H(z): design poles/zeros, check |z|<1, and the DSP implements the fraction.', 'H(z) = Y(z)/X(z)']
    ]
  };
  TOPICS[5][8] = ['System response from H(s)X(s)', 'Overall response = inverse of (transfer function × input transform): partial fractions give the exact waveform of circuits, channels and controllers.', 'Y(s) = H(s)·X(s)'];

  var CH_META = {
    1: { name: 'Complex Differentiation' },
    2: { name: 'Complex Integration' },
    3: { name: 'Conformal Mapping' },
    4: { name: 'Laplace Transform' },
    5: { name: 'Inverse Laplace Transform' },
    6: { name: 'Z & Inverse Z Transform' }
  };

  var STORE_KEY = 'cvtt-done-v1';
  var done = {};
  try { done = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (e) { done = {}; }
  function saveDone() { try { localStorage.setItem(STORE_KEY, JSON.stringify(done)); } catch (e) {} }

  var grids = document.querySelectorAll('.topic-grid');
  var totalTopics = 0;

  grids.forEach(function (grid) {
    var ch = +grid.getAttribute('data-chapter');
    var topics = TOPICS[ch] || [];
    totalTopics += topics.length;

    var head = document.createElement('div');
    head.className = 'topics-head reveal visible';
    head.innerHTML =
      '<h3 class="topics-title">Every topic in Chapter ' + ch + ' — ' + CH_META[ch].name + '</h3>' +
      '<span class="topics-count" data-ch-count="' + ch + '"></span>';
    grid.parentNode.insertBefore(head, grid);

    var frag = document.createDocumentFragment();
    topics.forEach(function (t, i) {
      var key = 'c' + ch + '-' + i;
      var card = document.createElement('article');
      card.className = 'topic-card reveal visible' + (done[key] ? ' is-done' : '');
      card.setAttribute('data-search', (t[0] + ' ' + t[1] + ' ' + (t[2] || '') + ' chapter ' + ch + ' ' + CH_META[ch].name).toLowerCase());
      card.innerHTML =
        '<div class="topic-top"><span class="topic-num">TOPIC ' + String(i + 1).padStart(2, '0') + '</span>' +
        '<button type="button" class="topic-done-btn" data-key="' + key + '" aria-pressed="' + !!done[key] + '" aria-label="Mark topic done: ' + t[0].replace(/"/g, '') + '" title="Mark as mastered">✓</button></div>' +
        '<h4></h4><p></p>' +
        (t[2] ? '<div class="topic-formula"></div>' : '');
      card.querySelector('h4').textContent = t[0];
      card.querySelector('p').textContent = t[1];
      if (t[2]) card.querySelector('.topic-formula').textContent = t[2];
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  });

  function updateProgress() {
    var doneCount = 0, per = {};
    Object.keys(done).forEach(function (k) { if (done[k]) { var c = k.split('-')[0]; per[c] = (per[c] || 0) + 1; doneCount++; } });
    var pct = totalTopics ? Math.round((doneCount / totalTopics) * 100) : 0;
    var bar = document.getElementById('overallBar');
    var pctEl = document.getElementById('overallPct');
    if (bar) bar.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '% · ' + doneCount + '/' + totalTopics;
    for (var c = 1; c <= 6; c++) {
      var n = TOPICS[c].length, d = per['c' + c] || 0;
      document.querySelectorAll('[data-fill="' + c + '"]').forEach(function (el) { el.style.width = (n ? (d / n) * 100 : 0) + '%'; });
      document.querySelectorAll('[data-count="' + c + '"]').forEach(function (el) { el.textContent = d + '/' + n; });
      document.querySelectorAll('[data-ch-count="' + c + '"]').forEach(function (el) { el.textContent = d + ' of ' + n + ' mastered'; });
    }
  }

  document.querySelectorAll('.topic-done-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-key');
      done[key] = !done[key];
      if (!done[key]) delete done[key];
      btn.setAttribute('aria-pressed', String(!!done[key]));
      var card = btn.closest('.topic-card');
      if (card) card.classList.toggle('is-done', !!done[key]);
      saveDone(); updateProgress();
    });
  });
  updateProgress();

  /* Search */
  var searchInput = document.getElementById('topicSearch');
  var searchEmpty = document.getElementById('searchEmpty');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim().toLowerCase();
      var anyVisible = false;
      document.querySelectorAll('.topic-card').forEach(function (card) {
        var show = !q || card.getAttribute('data-search').indexOf(q) !== -1;
        card.classList.toggle('is-hidden', !show);
        if (show) anyVisible = true;
      });
      document.querySelectorAll('.unit-section').forEach(function (sec) {
        if (sec.id === 'why') return;
        var grid = sec.querySelector('.topic-grid');
        if (!grid) return;
        var has = !!grid.querySelector('.topic-card:not(.is-hidden)');
        sec.style.display = (!q || has) ? '' : 'none';
      });
      if (searchEmpty) searchEmpty.hidden = !q || anyVisible;
    });
  }

  /* Scrollspy */
  var spyLinks = document.querySelectorAll('[data-spy]');
  function setSpy(id) {
    spyLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-spy') === String(id)); });
  }
  if ('IntersectionObserver' in window) {
    var spyObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        setSpy(id === 'quiz' ? 'quiz' : (id === 'why' ? 'why' : id.replace('c', '')));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('.unit-section, #quiz').forEach(function (s) { spyObs.observe(s); });
  }

  /* Quiz */
  var QUIZ = [
    { u: 'Why', c: '#b49ae0', q: 'Why does ECE reach for complex numbers first, before tackling AC circuits or modulation?',
      opts: ['Because real numbers were banned in 1950', 'Because e^{jωt} unifies cos & sin: magnitude + phase in one object, so oscillation, impedance and modulation become algebra', 'Because calculators prefer them', 'Only for exam questions'], a: 1,
      why: 'A rotating phasor e^{jωt} carries amplitude and phase together; differentiation is rotation+scaling. Circuits, I/Q constellations and channels all become complex algebra.' },
    { u: 'Ch 1', c: '#7dd3e0', q: 'f(z) = u(x,y) + j·v(x,y) is analytic at a point only if…',
      opts: ['u and v are both constants', 'uₓ = v_y and u_y = −vₓ (Cauchy–Riemann)', 'u = v everywhere', '∂u/∂x = 0'], a: 1,
      why: 'Cauchy–Riemann: uₓ = v_y, u_y = −vₓ. The lab verifies both equalities numerically at the dragged point.' },
    { u: 'Ch 2', c: '#7de0a3', q: '∮ dz/(z²+1) around a large counter-clockwise circle equals…',
      opts: ['2πj', 'πj', '0 — residues at ±j are −j/2 and +j/2 and cancel', '∞'], a: 2,
      why: 'Residue theorem: 2πj·ΣRes = 2πj·(−j/2 + j/2) = 0. The residue lab measures each tiny-circle residue numerically.' },
    { u: 'Ch 3', c: '#b49ae0', q: 'A map is conformal at z₀ (angles preserved) when…',
      opts: ['f′(z₀) = 0', 'f is analytic and f′(z₀) ≠ 0', 'f is a polynomial', 'The map is linear'], a: 1,
      why: 'Locally the map is multiplication by f′(z₀): rotation + scaling, no shear — provided f′(z₀)≠0. At f′=0 (z² at origin) angles multiply and conformality breaks.' },
    { u: 'Ch 4–5', c: '#f0a45c', q: 'X(s) = 1/(s+2) (causal). The system is stable and its final value is…',
      opts: ['Unstable, no final value', 'Stable (pole at −2, LHP); x(∞) = lim sX(s) = 0', 'Stable; x(∞) = 2', 'Marginally stable'], a: 1,
      why: 'Pole in the open LHP ⇒ stable. Final value theorem: x(∞) = lim_{s→0} sX(s) = lim s/(s+2) = 0 — e^{−2t} decays to zero, exactly as the inverse lab shows.' },
    { u: 'Ch 6', c: '#f08a5c', q: 'H(z) has a pole at z = 0.5 with ROC |z| > 0.5. The filter is…',
      opts: ['Unstable — pole outside unit circle', 'Stable & causal: |pole| < 1 and ROC includes unit circle', 'Stable but non-causal', 'Cannot tell from poles'], a: 1,
      why: 'Stability ⟺ ROC includes |z|=1 ⟺ all poles inside the unit disk. Exterior ROC ⇒ causal. The Z-plane lab lets you probe it.' }
  ];

  var quizWrap = document.getElementById('quizWrap');
  var quizScoreEl = document.getElementById('quizScore');
  var answered = {};
  function renderQuiz() {
    if (!quizWrap) return;
    answered = {};
    quizWrap.innerHTML = '';
    QUIZ.forEach(function (item, qi) {
      var card = document.createElement('article');
      card.className = 'quiz-card reveal visible';
      card.innerHTML =
        '<span class="quiz-unit" style="color:' + item.c + '">' + item.u + '</span>' +
        '<p class="quiz-q"></p><div class="quiz-opts"></div><p class="quiz-why" hidden></p>';
      card.querySelector('.quiz-q').textContent = item.q;
      var opts = card.querySelector('.quiz-opts');
      var why = card.querySelector('.quiz-why');
      item.opts.forEach(function (opt, oi) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'quiz-opt'; b.textContent = opt;
        b.addEventListener('click', function () {
          if (answered[qi] !== undefined) return;
          answered[qi] = oi;
          opts.querySelectorAll('.quiz-opt').forEach(function (el, idx) {
            el.disabled = true;
            if (idx === item.a) el.classList.add('is-correct');
            else if (idx === oi) el.classList.add('is-wrong');
          });
          why.hidden = false;
          var head = document.createElement('strong');
          head.textContent = oi === item.a ? 'Correct. ' : 'Not quite. ';
          if (oi !== item.a) head.className = 'is-bad';
          why.appendChild(head);
          why.appendChild(document.createTextNode(item.why));
          var score = Object.keys(answered).filter(function (k) { return answered[k] === QUIZ[k].a; }).length;
          if (quizScoreEl) quizScoreEl.textContent = score + ' / ' + QUIZ.length;
        });
        opts.appendChild(b);
      });
      quizWrap.appendChild(card);
    });
    if (quizScoreEl) quizScoreEl.textContent = '0 / ' + QUIZ.length;
  }
  renderQuiz();
  var quizReset = document.getElementById('quizReset');
  if (quizReset) quizReset.addEventListener('click', renderQuiz);
})();
