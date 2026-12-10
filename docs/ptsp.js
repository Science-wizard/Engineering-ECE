/**
 * PTSP page behaviour:
 * - Topic explorer: renders all 96 syllabus topics (data below),
 *   each with a plain-language explanation, key formula and a
 *   "mark done" toggle persisted in localStorage.
 * - Live search across topics, unit tabs with scrollspy.
 * - Overall + per-unit progress bars.
 * - 6-question self-check quiz (one per unit).
 * The interactive labs live in ptsp-labs.js.
 */
(function () {
  'use strict';

  /* ================= Topic data =================
     [title, explanation, formula?]
     Titles follow the official PTSP syllabus wording. */
  var TOPICS = {
    1: [
      ['Set definitions', 'A set collects distinct outcomes. Union A∪B (either), intersection A∩B (both), complement Aᶜ (not A), and the empty set ∅ organise every event you will ever name.', 'A∪B · A∩B · Aᶜ · ∅'],
      ['Sample points and sample spaces', 'A sample point ω is one single outcome of an experiment; the sample space S is the set of all possible sample points — flip a coin twice and S = {HH, HT, TH, TT}.', 'ω ∈ S'],
      ['Probability of random events', 'Probability P assigns each event a number between 0 and 1 measuring its likelihood, with P(S) = 1 for the whole sample space.', '0 ≤ P(A) ≤ 1 · P(S) = 1'],
      ['Laws of probability', 'Disjoint events add; the complement subtracts from 1; overlapping events need the correction term. These three rules generate every probability calculation.', 'P(A∪B) = P(A)+P(B)−P(A∩B)'],
      ['Joint probability', 'The probability that two events happen together — the area where both circles overlap in a Venn diagram.', 'P(A∩B)'],
      ['Marginal probability', 'Collapse a joint description down to one event by summing (or integrating) the other variable away.', 'P(A) = Σ_B P(A∩B)'],
      ['Conditional probability', 'Probability of A given that B already happened — rescale the joint by the size of the world where B is true.', 'P(A|B) = P(A∩B)/P(B)'],
      ['Total probability theorem', 'Split the sample space into a partition B₁…Bₙ (mutually exclusive, exhaustive) and add up A’s share inside each piece.', 'P(A) = Σᵢ P(A|Bᵢ)·P(Bᵢ)'],
      ['Bayes’ theorem', 'Run conditioning backwards: from P(evidence | hypothesis) to P(hypothesis | evidence). The engine of diagnosis, decoding and learning.', 'P(Bᵢ|A) = P(A|Bᵢ)P(Bᵢ) / P(A)'],
      ['Statistical independence', 'Events A and B are independent when knowing one tells you nothing about the other — the joint probability factorises.', 'P(A∩B) = P(A)·P(B)'],
      ['Applications of Bayes’ theorem in channel capacity', 'A receiver decides what was sent by computing posterior probabilities P(sent symbol | received symbol). Bayes-optimal decoding is what makes reliable communication at capacity possible.', 'ŝ = argmax_s P(r|s)·P(s)'],
      ['Information theory', 'Shannon’s framework: information is reduction of uncertainty, measured in bits, and both sources and channels have fundamental limits.', '—'],
      ['Entropy', 'The average surprise (in bits) of a random variable. A fair coin has maximal entropy 1 bit; a biased coin less; a certain outcome zero.', 'H(X) = −Σ p(x)·log₂ p(x)'],
      ['Mutual information', 'How much knowing Y reduces uncertainty about X — the overlap of information the two share. Channel capacity is maximised mutual information.', 'I(X;Y) = H(X) − H(X|Y)']
    ],
    2: [
      ['Probability distribution functions', 'The CDF F(x) = P(X ≤ x) sweeps from 0 to 1 as x grows — the complete fingerprint of any random variable, discrete or continuous.', 'F(x) = P(X ≤ x)'],
      ['Discrete random variables', 'Variables taking countable values: coin flips, packet counts, number of errors. Described by probabilities attached to each value.', 'X ∈ {x₁, x₂, …}'],
      ['Probability mass function (PMF)', 'The list p(xₖ) = P(X = xₖ). Probabilities are non-negative and sum to exactly 1.', 'p(x) = P(X = x) · Σ p(x) = 1'],
      ['Expected values', 'The probability-weighted average — the “centre of mass” of a distribution, and the long-run average you would measure over many trials.', 'E[g(X)] = Σ g(x)p(x) or ∫ g(x)f(x)dx'],
      ['Continuous random variables', 'Variables taking uncountably many values (voltages, delays). Individual points have probability zero; only intervals carry probability.', 'P(a ≤ X ≤ b) from areas'],
      ['Probability density functions (PDF)', 'f(x) is probability per unit length: area under the curve between a and b is P(a ≤ X ≤ b), and total area is 1.', 'P(a<X<b) = ∫ₐᵇ f(x)dx'],
      ['Complex random variables', 'Z = X + jY with real and imaginary parts — the natural language of phasors, I/Q signals and analytic envelopes in communications.', 'Z = X + jY = R·e^{jθ}'],
      ['Moments', 'E[Xᵏ] summarises shape: mean (direction), variance (spread, from the 2nd central moment), skewness and kurtosis describe the rest.', 'μₖ = E[(X−μ)ᵏ]'],
      ['Characteristic functions', 'φ(t) = E[e^{jtX}] — one function encoding the entire distribution; moments are its derivatives at zero, and it makes sums easy.', 'φ(t) = E[e^{jtX}]'],
      ['Probability distributions and their properties', 'Every valid distribution: probabilities ≥ 0, total 1, with a mean, variance and tail behaviour that decide how it behaves in systems.', 'Σ/∫ = 1 · ≥ 0'],
      ['Binomial distribution', 'Count of successes in n independent trials with success probability p — e.g. error counts in a block of n bits.', 'P(X=k) = C(n,k)·pᵏ(1−p)ⁿ⁻ᵏ'],
      ['Poisson distribution', 'Count of events in an interval at average rate λ — packet arrivals, photon counts, calls per minute. The Binomial’s limit for rare events.', 'P(X=k) = e^{−λ}λᵏ/k!'],
      ['Uniform distribution', 'Equal density everywhere on [a, b] — quantisation noise, random phase, dither. Mean is the midpoint.', 'f(x) = 1/(b−a) on [a,b]'],
      ['Gaussian distribution', 'The bell curve N(μ, σ²): nature’s default, thanks to the Central Limit Theorem (Unit 3). Thermal noise is Gaussian.', 'f(x) = (1/σ√2π)·e^{−(x−μ)²/2σ²}'],
      ['Exponential distribution', 'Time until an event in a Poisson process — waiting times, inter-arrival gaps. Famous for being memoryless: the past does not matter.', 'f(x) = λe^{−λx}, x ≥ 0'],
      ['Rayleigh distribution', 'Envelope of a narrowband Gaussian signal (or of two Gaussians) — the classic model of fading amplitude in wireless channels.', 'f(r) = (r/σ²)·e^{−r²/2σ²}']
    ],
    3: [
      ['Joint probability distribution functions', 'F(x, y) = P(X ≤ x, Y ≤ y) captures two variables together — everything marginal/conditional follows from it.', 'F(x,y) = P(X≤x, Y≤y)'],
      ['Joint probability densities', 'f(x, y) is probability per unit area in the (x, y) plane; integrate over any region to get its probability. Total volume = 1.', 'P(region) = ∬_region f(x,y) dx dy'],
      ['Conditional probability distribution functions', 'F(x | y) = P(X ≤ x | Y = y): the CDF of X once Y’s value is known — the “zoom into one slice” view.', 'F(x|y) = P(X≤x | Y=y)'],
      ['Marginal distributions and density functions', 'Integrate the partner variable away to recover each variable’s own law from the joint description.', 'f_X(x) = ∫ f(x,y) dy'],
      ['Conditional probability densities', 'The joint density rescaled by the marginal: f(x|y) = f(x,y)/f_Y(y). Bayesian updating in density form.', 'f(x|y) = f(x,y) / f_Y(y)'],
      ['Expected value of a function of random variables', 'E[g(X,Y)] averages any function over the joint law — double sums for discrete, double integrals for continuous.', 'E[g(X,Y)] = ∬ g(x,y)f(x,y) dx dy'],
      ['Joint moments', 'E[XᵐYⁿ] cross-summarises the pair; m=n=1 with centring gives covariance, the linear “togetherness” measure.', 'E[XᵐYⁿ] · Cov(X,Y) = E[(X−μ_X)(Y−μ_Y)]'],
      ['Joint characteristic functions', 'φ(u,v) = E[e^{j(uX+vY)}] — encodes the whole joint law; marginals and independence become simple factorisations.', 'φ(u,v) = E[e^{j(uX+vY)}]'],
      ['Sum of two random variables', 'Z = X+Y has a density given by convolution: every split z = x + (z−x) contributes f_X(x)·f_Y(z−x).', 'f_Z(z) = ∫ f_X(x)f_Y(z−x) dx'],
      ['Sum of several random variables', 'Repeated convolution: sums of many variables smooth out and march toward the Gaussian (next topic). The practical route to noise models.', 'Z = X₁+…+Xₙ'],
      ['Central Limit Theorem (proof not expected)', 'Sums of many independent finite-variance variables, properly scaled, always approach a Gaussian — whatever the ingredients. You are not expected to prove it; you are expected to use it.', '(ΣXᵢ − nμ)/(σ√n) → N(0,1)'],
      ['Jointly Gaussian random variables', 'Any linear combination is Gaussian; the pair is fully described by means μ_X, μ_Y, variances and covariance ρσ_Xσ_Y.', 'mean vector + covariance matrix'],
      ['Independent random variables', 'Independent means the joint density factorises everywhere: f(x,y) = f_X(x)·f_Y(y) — knowing one never informs the other.', 'f(x,y) = f_X(x)·f_Y(y)'],
      ['Transformations of multiple random variables', 'Map a vector through g: (U,V) = g(X,Y). Densities transform with the Jacobian determinant |∂(x,y)/∂(u,v)|.', 'f_{U,V} = f_{X,Y}·|J|'],
      ['Applications: Design of optimum filters', 'The Wiener/MMSE filter needs only means and covariances (joint moments) of signal and noise vectors — the best linear estimate in one matrix formula.', 'Ŝ = R_{xy}R_{yy}^{−1}·y']
    ],
    4: [
      ['Definition and concept of random processes', 'A random process is a family of random variables indexed by time: X(t, ω). Each ω gives one sample path — a whole possible waveform.', 'X(t, ω)'],
      ['Probabilistic structure', 'The collection of all finite-dimensional distributions {X(t₁), …, X(tₙ)} for every n and every choice of times — ideally, complete; practically, summarised by mean and correlation.', 'F_{t₁…tₙ}(x₁…xₙ)'],
      ['Classification of random processes', 'By time (discrete/continuous), by state (discrete/continuous) and by statistics (stationary or not, Gaussian or not, Markov or not). The class decides the tools.', '—'],
      ['Formal definition', 'On a probability space (S, F, P), a random process is a mapping X: T × S → ℝ: for each t a random variable, for each ω a sample function.', 'X(t, ·) is an RV ∀t'],
      ['Description using joint distributions', 'Pick any finite set of times; the joint CDF of {X(t₁),…,X(tₙ)} characterises the process at those instants. All such joints = full description.', 'F(x₁,…,xₙ; t₁,…,tₙ)'],
      ['Analytical description using random variables', 'At fixed times the process is just a random vector (Unit 3) — tools transfer directly: marginals, conditionals, moments at and across times.', 'X(t₁),…,X(tₙ) as RV vector'],
      ['Statistical averages', 'Two kinds of average: ensemble average (over ω at fixed t, theoretical) and time average (over t for one path, experimental). Ergodicity (Unit 5) links them.', 'E[·] vs ⟨·⟩_T'],
      ['Mean', 'The ensemble mean function μ_X(t) = E[X(t)] — expected value as a function of time; constant for stationary processes.', 'μ_X(t) = E[X(t)]'],
      ['Autocorrelation', 'R_XX(t₁,t₂) = E[X(t₁)X(t₂)] measures how the process at one time relates to itself at another.', 'R_XX(t₁,t₂) = E[X(t₁)X(t₂)]'],
      ['Autocovariance', 'Centred version: C_XX(t₁,t₂) = E[(X(t₁)−μ(t₁))(X(t₂)−μ(t₂))] = R_XX − μ(t₁)μ(t₂).', 'C_XX = R_XX − μ₁μ₂'],
      ['Autocorrelation coefficient', 'Normalised autocovariance between −1 and 1: ρ_XX(t₁,t₂) = C_XX/(σ(t₁)σ(t₂)) — correlation strength independent of units.', 'ρ = C_XX / (σ₁σ₂)'],
      ['Two or more random processes', 'Jointly defined processes {X(t), Y(t)} on one probability space — input and output, transmitted and received, I and Q.', '{X(t), Y(t)}'],
      ['Cross-correlation function', 'R_XY(t₁,t₂) = E[X(t₁)Y(t₂)] exposes relationships between processes — peaks reveal delays (this unit’s lab shows it live).', 'R_XY(t₁,t₂) = E[X(t₁)Y(t₂)]'],
      ['Cross-covariance function', 'C_XY(t₁,t₂) = R_XY − μ_X(t₁)μ_Y(t₂): the centred cross-correlation, covariance between two processes at two times.', 'C_XY = R_XY − μ_Xμ_Y'],
      ['Cross-correlation coefficient', 'ρ_XY = C_XY/(σ_Xσ_Y) ∈ [−1, 1]: a unit-free measure of how linearly related the two processes are.', 'ρ_XY = C_XY/(σ_Xσ_Y)'],
      ['Applications: Calculation of coding efficiency of Shannon–Fano coding', 'Entropy H is the floor for average code length; efficiency η = H/L̄ ≤ 1 scores any code. Shannon–Fano splitting (lab below) gets η close to 1.', 'η = H / L̄ ≤ 1']
    ],
    5: [
      ['Strict-sense stationarity (SSS)', 'All finite-dimensional distributions are invariant under time shift: {X(t₁+τ),…} has the same law as {X(t₁),…} for every τ. Strongest form.', 'F(t+τ) = F(t) ∀τ'],
      ['Wide-sense stationarity (WSS)', 'Only first two moments behave: mean constant, and autocorrelation depends only on lag τ = t₂−t₁. The working hypothesis of communication theory.', 'μ const · R(t₁,t₂)=R(τ)'],
      ['Autocorrelation function of real WSS random processes', 'For real WSS processes R_XX(τ) = E[X(t)X(t+τ)]: one even function of lag describing all second-order structure.', 'R_XX(τ) = E[X(t)X(t+τ)]'],
      ['Properties of autocorrelation', 'Even: R(−τ)=R(τ). Maximal at τ=0: |R(τ)| ≤ R(0). R(0) is mean-square value. Its Fourier transform is ≥ 0 (it is a PSD).', 'R(−τ)=R(τ) · |R(τ)|≤R(0)'],
      ['Cross-correlation function', 'For a jointly WSS pair, R_XY(τ) = E[X(t)Y(t+τ)] depends only on lag τ and typically peaks where Y echoes X.', 'R_XY(τ) = E[X(t)Y(t+τ)]'],
      ['Properties of cross-correlation', 'R_XY(τ) = R_YX(−τ); bounded by √(R_XX(0)R_YY(0)); its peak location measures the delay between the processes.', 'R_XY(τ)=R_YX(−τ)'],
      ['Power spectral density function (PSD)', 'S_XX(f): how mean-square power is distributed across frequency — the spectrum of a random process (it behaves like energy spectrum, per Hz).', 'S_XX(f) = 𝔽{R_XX(τ)}'],
      ['Properties of PSD', 'Non-negative everywhere; integrates to total mean-square power; even and real for real processes; white noise has flat S(f) = N₀/2.', 'S(f) ≥ 0 · ∫S df = R(0)'],
      ['Wiener–Khinchin theorem', 'The PSD and autocorrelation are a Fourier pair — measure either one and you own the other.', 'S(f)=∫R(τ)e^{−j2πfτ}dτ'],
      ['Power and bandwidth calculations', 'Total power P = R(0) = ∫S(f)df; bandwidth from where S(f) falls (half-power or noise-equivalent B). Filters and antennas are sized by these numbers.', 'P = ∫ S(f) df'],
      ['Cross-power spectral density function', 'S_XY(f) = 𝔽{R_XY(τ)}: power shared between two processes at each frequency — basis of coherence and transfer-function measurement.', 'S_XY(f) = 𝔽{R_XY(τ)}'],
      ['Properties of cross-power spectral density', '|S_XY(f)| ≤ √(S_XX(f)·S_YY(f)); coherence γ² = |S_XY|²/(S_XX S_YY) ∈ [0,1] measures linear relatedness per frequency.', 'γ²(f) = |S_XY|²/(S_XX·S_YY)'],
      ['Time averaging and ergodicity', 'A single long recording’s time averages estimate ensemble statistics when the process is ergodic — the licence to measure instead of ensemble-average.', '⟨g(X)⟩_T → E[g(X)]'],
      ['Interpretation of time averages', '⟨X⟩_T = (1/T)∫₀ᵀ X(t)dt is what instruments actually compute (a low-pass filter output). As T→∞ it settles to the true mean if ergodic.', '⟨X⟩_T = (1/T)∫₀ᵀ X(t) dt'],
      ['Mean and variance', 'Time mean m = ⟨X⟩ and time variance σ² = ⟨X²⟩ − ⟨X⟩² estimate ensemble μ and σ² from one path — the bread and butter of spectrum analysers.', 'σ² = ⟨X²⟩ − ⟨X⟩²'],
      ['General definition of ergodicity', 'A process is ergodic for a function g if time averages of g(X(t)) converge (in mean square / probability) to ensemble averages E[g(X)] for all reasonable g.', '⟨g(X)⟩_T → E[g(X)]'],
      ['Mean ergodicity', 'Time average converges to ensemble mean; holds iff Var(⟨X⟩_T) → 0, which happens when R(τ) decays so its integral stays bounded.', 'Var(⟨X⟩_T) → 0'],
      ['Correlation ergodicity', 'Time-averaged products converge to ensemble autocorrelation: (1/T)∫X(t)X(t+τ)dt → R(τ) — you can measure R from one recording.', '⟨X(t)X(t+τ)⟩_T → R(τ)'],
      ['Applications: Noise removal using correlation', 'Correlating against a delayed copy (or averaging M samples) keeps the correlated signal and suppresses uncorrelated noise by ~√M — radar and GPS live on this.', 'SNR gain ≈ M (averaging)'],
      ['Probability of error in digital communications', 'With Gaussian noise, decisions err with P_e = Q(√(2E_b/N₀)) for BPSK: the tail of the Gaussian (Unit 2) decides link reliability.', 'P_e = Q(√(2E_b/N₀))']
    ],
    6: [
      ['Response of linear systems to random signals', 'An LTI system fed by a random process outputs another random process, fully characterised by transforming mean, correlation and spectrum through h(t).', 'X(t) → h → Y(t)'],
      ['Convolution', 'Output at each instant is the input weighted by flipped, shifted h: y(t) = ∫x(τ)h(t−τ)dτ (discrete: a sum). The system’s memory made explicit.', 'y(t) = ∫ x(τ)h(t−τ)dτ'],
      ['Mean response of linear systems', 'Means pass through convolution like deterministic signals: μ_Y(t) = ∫μ_X(τ)h(t−τ)dτ; for WSS input, μ_Y = μ_X·H(0) (DC gain).', 'μ_Y = μ_X·H(0) (WSS)'],
      ['Mean-squared response', 'E[Y²(t)] = R_YY(t,t) = ∬R_XX(τ₁,τ₂)h(t−τ₁)h(t−τ₂)dτ₁dτ₂ — output power from input correlation.', 'E[Y²] = ∬ R_XX·h·h'],
      ['Autocorrelation of output', 'R_YY = R_XX convolved with the autocorrelation of h (h ⋆ h reversed): the filter’s memory smears the input correlation.', 'R_YY(τ) = (R_XX ⋆ R_hh)(τ)'],
      ['Input-output cross-correlation', 'R_XY(τ) = ∫R_XX(τ−s)h(s)ds — how output echoes input; its transform H(f)S_XX(f) is how transfer functions are measured.', 'S_XY(f) = H(f)S_XX(f)'],
      ['Output power spectral density', 'The master formula: output PSD = input PSD shaped by |H(f)|². Design H, design the output spectrum.', 'S_YY(f) = |H(f)|²·S_XX(f)'],
      ['Bandpass processes', 'Spectrum concentrated near ±f_c (a carrier band): e.g. modulated signals and resonant-filter outputs. Described by envelope + phase.', 'energy near ±f_c'],
      ['Band-limited processes', 'Spectrum identically zero beyond ±B: sampling, anti-alias filtering and channel bandwidth all live here. Correlation is sinc-shaped.', 'S(f)=0 for |f|>B'],
      ['Narrowband processes', 'Bandpass with B ≪ f_c: envelope and phase vary slowly; envelope ≈ Rayleigh, quadratures ≈ Gaussian — Unit 2’s distributions return.', 'B ≪ f_c'],
      ['Thermal noise', 'Johnson–Nyquist noise from resistor heat: white PSD S = kT (≈ −174 dBm/Hz at 300 K), power = kTB in bandwidth B. The ultimate receiver floor.', 'S_th = kT · P = kTB'],
      ['Shot noise', 'Current fluctuations from discrete electron arrival (Poisson): white PSD S = 2qI. Dominates diodes and photodetectors at low frequencies… and high currents.', 'S_shot = 2qI'],
      ['Entropy and information theory', 'Shannon–Hartley closes the loop: capacity C = B·log₂(1 + P/(N₀B)) — bandwidth, signal power and the thermal floor from this unit set the bit-rate limit.', 'C = B·log₂(1 + SNR)']
    ]
  };
  TOPICS[2].push(
    ['Transformations of random variables', 'Y = g(X) reshapes density: where g is steep the density thins, where flat it piles up — divided by |g′(x)| (the Jacobian in 1-D).', 'f_Y(y) = f_X(x)·|dx/dy|'],
    ['Applications: Designing telecommunications queues using Binomial and Poisson distributions', 'Slot the timeline into n tiny trials (Binomial) or let arrivals flow at rate λ (Poisson): utilisation ρ = λ/μ sizes buffers, delays and drop probability of switches and base stations.', 'ρ = λ/μ < 1 (stability)']
  );

  var UNIT_META = {
    1: { name: 'Probability Theory', hours: 10 },
    2: { name: 'Random Variables', hours: 8 },
    3: { name: 'Random Vectors', hours: 8 },
    4: { name: 'Random Processes', hours: 10 },
    5: { name: 'Stationarity & Correlation', hours: 9 },
    6: { name: 'Linear Systems with Random Inputs', hours: 9 }
  };

  /* ================= State / persistence ================= */
  var STORE_KEY = 'ptsp-done-v1';
  var done = {};
  try { done = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (e) { done = {}; }
  function saveDone() { try { localStorage.setItem(STORE_KEY, JSON.stringify(done)); } catch (e) {} }

  /* ================= Render topic cards ================= */
  var grids = document.querySelectorAll('.topic-grid');
  var totalTopics = 0;

  grids.forEach(function (grid) {
    var unit = +grid.getAttribute('data-unit');
    var topics = TOPICS[unit] || [];
    totalTopics += topics.length;

    var head = document.createElement('div');
    head.className = 'topics-head reveal visible';
    head.innerHTML =
      '<h3 class="topics-title">Every topic in Unit ' + unit + '</h3>' +
      '<span class="topics-count" data-unit-count="' + unit + '"></span>';
    grid.parentNode.insertBefore(head, grid);

    var frag = document.createDocumentFragment();
    topics.forEach(function (t, i) {
      var key = 'u' + unit + '-' + i;
      var card = document.createElement('article');
      card.className = 'topic-card reveal visible' + (done[key] ? ' is-done' : '');
      card.setAttribute('data-search', (t[0] + ' ' + t[1] + ' ' + (t[2] || '') + ' unit ' + unit + ' ' + UNIT_META[unit].name).toLowerCase());
      card.innerHTML =
        '<div class="topic-top"><span class="topic-num">TOPIC ' + String(i + 1).padStart(2, '0') + '</span>' +
        '<button type="button" class="topic-done-btn" data-key="' + key + '" aria-pressed="' + !!done[key] + '" aria-label="Mark topic done: ' + t[0].replace(/"/g, '') + '" title="Mark as mastered">✓</button></div>' +
        '<h4></h4><p></p>' +
        (t[2] && t[2] !== '—' ? '<div class="topic-formula"></div>' : '');
      card.querySelector('h4').textContent = t[0];
      card.querySelector('p').textContent = t[1];
      if (t[2] && t[2] !== '—') card.querySelector('.topic-formula').textContent = t[2];
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  });

  function updateProgress() {
    var doneCount = 0, per = {};
    Object.keys(done).forEach(function (k) { if (done[k]) { var u = k.split('-')[0]; per[u] = (per[u] || 0) + 1; doneCount++; } });
    var pct = totalTopics ? Math.round((doneCount / totalTopics) * 100) : 0;
    var bar = document.getElementById('overallBar');
    var pctEl = document.getElementById('overallPct');
    if (bar) bar.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '% · ' + doneCount + '/' + totalTopics;
    for (var u = 1; u <= 6; u++) {
      var n = TOPICS[u].length, d = per['u' + u] || 0;
      document.querySelectorAll('[data-fill="' + u + '"]').forEach(function (el) { el.style.width = (n ? (d / n) * 100 : 0) + '%'; });
      document.querySelectorAll('[data-count="' + u + '"]').forEach(function (el) { el.textContent = d + '/' + n; });
      document.querySelectorAll('[data-unit-count="' + u + '"]').forEach(function (el) { el.textContent = d + ' of ' + n + ' mastered · ' + UNIT_META[u].hours + ' hrs'; });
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

  /* ================= Search ================= */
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
      document.querySelectorAll('.topic-grid').forEach(function (grid) {
        var sec = grid.closest('.unit-section');
        if (!sec) return;
        var has = !!grid.querySelector('.topic-card:not(.is-hidden)');
        sec.style.display = (!q || has) ? '' : 'none';
      });
      if (searchEmpty) searchEmpty.hidden = !q || anyVisible;
      if (q && anyVisible) {
        var first = document.querySelector('.topic-card:not(.is-hidden)');
        if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  /* ================= Scrollspy ================= */
  var spyLinks = document.querySelectorAll('[data-spy]');
  function setSpy(id) {
    spyLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-spy') === String(id)); });
  }
  if ('IntersectionObserver' in window) {
    var spyObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setSpy(en.target.id === 'quiz' ? 'quiz' : en.target.id.replace('u', ''));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('.unit-section, #quiz').forEach(function (s) { spyObs.observe(s); });
  }

  /* ================= Quiz ================= */
  var QUIZ = [
    { u: 1, c: '#f0a45c', q: 'A test is 99% sensitive, 95% specific, and prevalence is 1%. Your test is positive. Roughly, P(disease | +) is…',
      opts: ['About 99%', 'About 17% — most positives are false alarms', 'About 95%', 'Exactly 50%'], a: 1,
      why: 'Per 10,000: 99 true positives vs 495 false positives → 99/594 ≈ 17%. Rare events swamp even good tests — Bayes’ theorem (Unit 1 lab) shows it live.' },
    { u: 2, c: '#7dd3e0', q: 'Packets arrive as a Poisson process at λ = 4 per second. P(exactly 2 arrivals in 1 s) is…',
      opts: ['2⁴·e⁻⁴/2! ≈ 0.15', '4²·e⁻⁴/2! ≈ 0.15', 'e⁻⁴·4² ≈ 0.29', '1/3'], a: 1,
      why: 'Poisson PMF: e^{−λ}λᵏ/k! with λ=4, k=2 → e⁻⁴·16/2 ≈ 0.147. Mean = variance = λ is the Poisson signature.' },
    { u: 3, c: '#b49ae0', q: 'You average n = 100 i.i.d. samples of any distribution. The sample mean is approximately…',
      opts: ['Still the same shape as the original', 'Gaussian with variance σ²/100', 'Uniform', 'Exponential'], a: 1,
      why: 'Central Limit Theorem: averages become Gaussian with variance σ²/n regardless of the base shape — watch the CLT lab morph as n grows.' },
    { u: 4, c: '#7de0a3', q: 'For a wide-sense stationary process, the autocorrelation R(t₁, t₂) depends only on…',
      opts: ['t₁ and t₂ separately', 'The lag τ = t₂ − t₁', 't₁ + t₂', 'Neither — it is constant'], a: 1,
      why: 'WSS: constant mean, R(t₁,t₂) = R(τ). One curve of lag characterises the whole second-order behaviour.' },
    { u: 5, c: '#f08ac0', q: 'White noise has autocorrelation R(τ) shaped like a spike at τ=0. Its PSD is therefore…',
      opts: ['A spike at f=0', 'Also spike-shaped', 'Flat (constant) across frequency', 'Zero everywhere'], a: 2,
      why: 'Wiener–Khinchin: S(f) = 𝔽{R(τ)}. A delta in time ↔ a constant in frequency. That is why thermal noise is called “white”.' },
    { u: 6, c: '#f08a5c', q: 'White noise (flat PSD S₀) passes through an LTI filter H(f). The output PSD is…',
      opts: ['S₀·H(f)', 'S₀·|H(f)|²', 'S₀ (unchanged)', '∫H(f)df'], a: 1,
      why: 'S_YY(f) = |H(f)|²·S_XX(f) — the filter’s magnitude-squared stamps its fingerprint on the spectrum (see the Unit 6 PSD lab).' }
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
        '<span class="quiz-unit" style="color:' + item.c + '">Unit ' + item.u + ' · ' + UNIT_META[item.u].name + '</span>' +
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
          why.innerHTML = (oi === item.a ? '<strong>Correct.</strong> ' : '<strong class="is-bad">Not quite.</strong> ') + '';
          why.append(document.createTextNode(item.why));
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
