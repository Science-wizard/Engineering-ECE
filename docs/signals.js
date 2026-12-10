/**
 * Signals & Systems page: COURSE data (topics + quiz for course.js)
 * and labs for labkit.js.
 */
window.COURSE = {
  storeKey: 'signals-done-v1', short: 'Signals', unitWord: 'Unit',
  unitNames: ['Signal Basics', 'LTI Systems & Convolution', 'Fourier Series', 'Fourier Transform', 'Laplace Transform', 'Sampling, DTFT & DFT'],
  hours: [8, 10, 9, 10, 9, 8],
  topics: {
    1: [
      ['Continuous-time and discrete-time signals', 'x(t) defined for every instant vs x[n] defined only at integer instants. Almost every physical quantity starts continuous; almost every computer representation is discrete — sampling (Unit 6) bridges them.', 'x(t) · x[n]'],
      ['Periodic and aperiodic signals', 'Periodic: x(t+T)=x(t) for a fundamental period T. Aperiodic signals (single pulses, steps) never repeat — Fourier series needs periodicity, Fourier transform handles the rest.', 'x(t+T) = x(t)'],
      ['Even and odd decomposition', 'Any signal splits uniquely into an even part x_e(t)=(x(t)+x(−t))/2 and an odd part x_o(t)=(x(t)−x(−t))/2 — the first step in evaluating Fourier integrals by symmetry.', 'x = x_e + x_o'],
      ['Energy signals', 'Signals with finite total energy E=∫|x|²dt < ∞ (and hence zero average power): single pulses, decaying exponentials, clicks. Measured by energy, not power.', '0 < E < ∞ · P = 0'],
      ['Power signals', 'Signals with finite average power but infinite energy: sinusoids, periodic waves, steps. Measured by power per unit time, averaged over a long window.', '0 < P < ∞ · E = ∞'],
      ['Unit impulse and unit step', 'δ(t) is zero everywhere except t=0, where its integral is 1 — the mathematical “click” that reveals a system. u(t) is 0 for t<0, 1 for t>0, and δ = du/dt links them.', 'δ(t) = u′(t) · ∫δ = 1'],
      ['Ramp, exponential and sinusoidal signals', 'The standard test tones of ECE: ramps t·u(t) (integrals of steps), exponentials Ae^{at} (growth/decay), and sinusoids A·cos(ωt+φ) characterised by amplitude, frequency and phase.', 'A·e^{at} · A·cos(ωt+φ)'],
      ['Singularity functions', 'Step, ramp and higher ramps built by repeated integration of δ: u(t), t·u(t), (1/2)t²u(t)… — a basis for describing piecewise-polynomial inputs to circuits.', 'δ → u → ramp → …'],
      ['Time shifting', 'x(t−t₀) moves the whole waveform right by t₀ (delay); x(t+t₀) moves it left (advance). Shifting is how delay, echoes and propagation appear in equations.', 'x(t−t₀) delay'],
      ['Time scaling', 'x(at) with a>1 compresses time (faster oscillation), a<1 stretches it. Read expressions inside-out: scale first, then shift — x(at−b) = x(a(t−b/a)).', 'x(at) · a>1 compresses'],
      ['Time folding (reversal)', 'x(−t) mirrors the signal about the vertical axis. Combined shift+fold produces flipped, slid copies — the exact gesture of convolution (Unit 2).', 'x(−t)'],
      ['Amplitude scaling and signal combination', 'A·x(t) scales heights; x(t)+y(t) overlays signals. Linear systems (Unit 2) respect exactly these operations — superposition is their defining property.', 'A·x(t), x(t)+y(t)'],
      ['Deterministic and random signals', 'Deterministic: the value at every t is known in principle (a test tone). Random: only statistics are known (noise, fading) — the territory of PTSP, same waveforms, probabilistic description.', 'known vs statistical'],
      ['Discrete sequences: δ[n], u[n], exponentials', 'Sequence notation x[n] with unit sample δ[n] (1 at n=0 only), unit step u[n], and aⁿu[n] (geometric decay). Sums replace integrals; everything else parallels continuous time.', 'Σ|x[n]|² energy']
    ],
    2: [
      ['Systems and interconnections', 'A system maps input x to output y. Cascade (series), parallel and feedback interconnections compose systems; overall impulse responses combine by the rules of this unit.', 'cascade · parallel · feedback'],
      ['Linearity and superposition', 'A system is linear if scaled/shifted inputs produce correspondingly scaled/shifted-then-added outputs: a·x₁+b·x₂ → a·y₁+b·y₂. Superposition turns one impulse test into all responses.', 'a·x₁+b·x₂ → a·y₁+b·y₂'],
      ['Time invariance', 'Delaying the input delays the output identically: x(t−t₀) → y(t−t₀). Circuits with fixed component values are time-invariant; property fails for e.g. a time-varying gain.', 'shift in = shift out'],
      ['Causality', 'Output at time t depends only on inputs up to t: h(t)=0 for t<0. Physical real-time systems are causal; non-causal “systems” (offline smoothing) need future samples.', 'h(t) = 0, t<0'],
      ['Stability (BIBO)', 'Bounded inputs (for all t) produce bounded outputs. Equivalent impulse-response test: ∫|h(t)|dt < ∞ (CT) or Σ|h[n]| < ∞ (DT) — absolute integrability.', '∫|h| < ∞ ⟺ BIBO'],
      ['Memory and invertibility', 'Memoryless systems (resistors) have no state; memory systems (capacitors, integrators) remember. Invertible systems can recover x from y — equalisers exist only then.', 'y → x recovery'],
      ['Impulse response', 'h(t) is the output when the input is δ(t) — the system’s complete fingerprint. For LTI systems every response is a convolution with h (next topics).', 'x = δ ⟹ y = h'],
      ['Convolution integral (CT)', 'y(t) = ∫x(τ)h(t−τ)dτ: flip h, slide it to t, multiply by x, integrate. Each output sample is an overlap-weighted sum of the input’s past — the system’s memory made explicit.', 'y(t) = ∫x(τ)h(t−τ)dτ'],
      ['Convolution sum (DT)', 'y[n] = Σ_k x[k]·h[n−k] — the same flip-slide-multiply-add with sums. FIR filters literally execute this sum in hardware every sample.', 'y[n] = Σ x[k]h[n−k]'],
      ['Step response relationship', 'The step response s(t) is the running integral of h: s(t)=∫_{−∞}^t h(τ)dτ, and h = ds/dt. Measure one, differentiate/integrate to get the other.', 's(t) = ∫h · h = s′'],
      ['Properties of convolution', 'Convolution is commutative (x∗h = h∗x), associative and distributive — order of cascaded systems does not matter, and parallel branches add. Proofs are one substitution each.', 'x∗h = h∗x'],
      ['Graphical convolution', 'Four moves by hand: flip h(−τ), slide to t₀, multiply pointwise with x(τ), integrate the overlap. The lab below animates exactly this — the fastest way to avoid algebra slips.', 'flip · slide · multiply · integrate'],
      ['Differential and difference equations', 'LTI systems are described by Σa_k y⁽ᵏ⁾ = Σb_k x⁽ᵏ⁾ (CT) or y[n] = … (DT). Their solutions split into zero-input (initial conditions) and zero-state (input-driven) parts.', 'a₂y″+a₁y′+a₀y = b·x'],
      ['Zero-input and zero-state response', 'Total response = natural response from initial conditions (input zero) + forced response from the input with zero initial state. Superposition makes the split legal — only for linear systems.', 'y = y_zi + y_zs'],
      ['RLC circuits as LTI examples', 'Series RLC: L·i″+R·i′+i/C = v(t). Coefficients R, L, C are the system: poles of its transfer function (Unit 5) fix damping and ringing frequency.', 'L i″ + R i′ + i/C = v'],
      ['LTI filtering intuition', 'Convolution with a smoothing h averages nearby input values (low-pass); with a differencing h it emphasises change (high-pass). Every filter you will design is a cleverly chosen h.', 'h smooths → low-pass']
    ],
    3: [
      ['Periodic signals and the Fourier series idea', 'A periodic signal with period T can be written as a sum of harmonics kω₀ (ω₀=2π/T), k=0,±1,±2… — even a square wave, given infinitely many terms.', 'x(t) = Σ_k C_k e^{jkω₀t}'],
      ['Trigonometric Fourier series', 'Real form: a₀/2 + Σ[a_k·cos(kω₀t) + b_k·sin(kω₀t)]. a₀ is the DC average; (a_k,b_k) are each harmonic’s cosine/sine amplitudes.', 'a₀/2 + Σ a_k cos + b_k sin'],
      ['Exponential Fourier series coefficients', 'C_k = (1/T)∫_T x(t)e^{−jkω₀t}dt over one period. One formula replaces two; C_{−k}=C_k* for real signals, and |C_k|, ∠C_k are the line spectrum.', 'C_k = (1/T)∫x·e^{−jkω₀t}dt'],
      ['Dirichlet conditions (convergence)', 'Piecewise-monotone, finite extrema and absolutely integrable over a period ⇒ the series converges to x(t) at continuity points (to the midpoint at jumps).', 'converges a.e.'],
      ['Gibbs phenomenon', 'Near a jump, partial sums overshoot by ≈9% of the jump and ringing shrinks in width but never in height as N→∞. The lab above shows it refusing to die.', '≈ 8.95% overshoot'],
      ['Even/odd symmetry shortcuts', 'Even x(t) ⇒ only cosines (b_k=0); odd ⇒ only sines (a_k=0). Symmetry halves the integrals — always check the waveform before computing.', 'even→cos · odd→sin'],
      ['Half-wave symmetry', 'x(t+T/2) = −x(t) kills all even harmonics (k=2,4,… survive: none). Square and sine waves obey it; that is why their spectra have only odd lines.', 'only odd k ≠ 0'],
      ['Line spectrum', '|C_k| vs k is a discrete (“line”) spectrum: DC line at k=0 plus harmonic spikes. As T→∞ lines merge into the continuous Fourier spectrum (Unit 4).', 'discrete lines at kω₀'],
      ['Parseval relation (periodic)', 'Average power splits additively over harmonics: (1/T)∫|x|² = Σ_k |C_k|². Power budgeting per harmonic is how distortion (THD) is quantified.', 'P = Σ|C_k|²'],
      ['Effect of time shifting on FS', 'x(t−t₀) rotates each coefficient’s phase by −kω₀t₀; magnitudes |C_k| unchanged. Delay is invisible in the magnitude spectrum — only phase remembers when.', 'C_k → C_k·e^{−jkω₀t₀}'],
      ['Square wave worked example', 'Odd harmonics only, C_k ∝ 1/k (odd k): the synthesised square wave in the lab. 1/k decay means slow convergence — many harmonics to sharpen edges.', 'C_k ∝ 1/k (k odd)'],
      ['Sawtooth worked example', 'An odd ramp: all harmonics, C_k ∝ 1/k with specific phases (sine series b_k ∝ (−1)^{k+1}/k). Its spectrum decays like the square wave’s.', 'b_k ∝ (−1)^{k+1}/k'],
      ['Power in periodic signals', 'Each harmonic carries power |C_k|² (times 2 counting ±k); DC carries |C₀|². Fundamental usually dominates — “total power” questions are Parseval sums.', 'P_k = |C_k|²'],
      ['Applications: harmonic analysis', 'Power-system harmonics, audio THD, and clock jitter spectra are all read off C_k magnitudes. Standards (IEEE 519) limit each harmonic’s share of the fundamental.', 'THD = √(ΣP_k)/P₁']
    ],
    4: [
      ['Fourier transform definition (CTFT)', 'X(jω) = ∫_{−∞}^{∞} x(t)e^{−jωt}dt: correlate x with sinusoids at every frequency ω — the continuous-frequency fingerprint of an aperiodic signal.', 'X(jω) = ∫x(t)e^{−jωt}dt'],
      ['Inverse Fourier transform', 'x(t) = (1/2π)∫X(jω)e^{jωt}dω synthesises the signal back from all its frequencies — the Fourier inversion pair. F and F⁻¹ undo each other exactly.', 'x(t) = (1/2π)∫X e^{jωt}dω'],
      ['Standard pairs', 'δ(t)⟷1 (flat), u(t)⟷πδ(ω)+1/jω, e^{−a|t|}⟷2a/(a²+ω²) (Lorentzian), rect pulse ⟷ sinc. These five cover most exam and engineering needs.', 'e^{−a|t|} ⟷ 2a/(a²+ω²)'],
      ['Rectangular pulse ↔ sinc', 'A τ-wide pulse has spectrum τ·sinc(fτ) with first null at f=1/τ. Narrow in time ⇒ wide in frequency: the uncertainty principle in engineering dress (lab above).', 'rect ⟷ τ sinc(fτ)'],
      ['Linearity and time shifting', 'Sums transform termwise; x(t−t₀) ⟷ X(jω)e^{−jωt₀} — a pure phase ramp, magnitudes untouched. Delay lives only in phase (same moral as Unit 3).', 'delay ⟷ e^{−jωt₀}'],
      ['Frequency shifting (modulation)', 'x(t)·cos(ω₀t) ⟷ ½[X(j(ω−ω₀))+X(j(ω+ω₀))]: multiplication in time shifts copies in frequency. This IS amplitude modulation — the radio transmitter’s core move.', '×cos ω₀t ⟷ shift ±ω₀'],
      ['Scaling property', 'x(at) ⟷ (1/|a|)X(jω/a): compress time ⇒ stretch spectrum, height adjusts to conserve area. The pulse-width lab is this theorem with a slider.', 'x(at) ⟷ (1/a)X(jω/a)'],
      ['Convolution theorem', 'Time convolution ⟷ frequency multiplication: ℱ{x∗h} = X(jω)H(jω). Filtering (multiply by H) and Unit 2’s convolution are the same act in two domains.', 'x∗h ⟷ X·H'],
      ['Multiplication–convolution duality', 'Dual: x(t)·h(t) ⟷ (1/2π)·X∗H — modulating (Unit 4, above) is convolution in frequency. Sampling theory (Unit 6) is this duality with a pulse train.', 'x·h ⟷ X∗H /2π'],
      ['Differentiation and integration properties', 'dx/dt ⟷ jωX(jω) (derivative emphasises highs — a differentiator’s rising response); ∫x ⟷ X/jω + πX(0)δ(ω) (integrator boosts lows).', 'd/dt ⟷ ×jω'],
      ['Parseval / energy relation', '∫|x(t)|²dt = (1/2π)∫|X(jω)|²dω: energy is conserved across domains. Compute energy in whichever domain is easier — often frequency.', 'E_t = E_ω /2π'],
      ['Spectrum symmetries (real signals)', 'Real x(t) ⇒ X(−ω)=X*(ω): magnitude even, phase odd. Even x ⇒ X real & even; odd x ⇒ X purely imaginary & odd. Symmetry checks catch integration errors instantly.', '|X| even · ∠X odd'],
      ['Frequency response H(jω)', 'For LTI systems Y(jω)=H(jω)X(jω): H(jω)=ℱ{h} is gain+phase vs frequency. Evaluating it is the whole of steady-state sinusoidal analysis (AC circuits, Bode plots).', 'H(jω) = ℱ{h(t)}'],
      ['Ideal low-pass filtering', 'H(f)=1 for |f|<B, 0 beyond: components pass whole or vanish (lab above). Its impulse response is a sinc — infinite, non-causal: ideal filters cannot be built, only approached.', 'h_ideal(t) = 2B·sinc'],
      ['Band-limited signals', 'Signals with X(f)=0 for |f|>B: perfectly reconstructible from samples at f_s>2B (Unit 6). Music channels, video bases and phone signals are engineered band-limited-ish.', 'X(f)=0, |f|>B'],
      ['DTFT introduction', 'For sequences, X(e^{jω}) = Σ_n x[n]e^{−jωn}, periodic in ω with period 2π. It is the CTFT’s discrete sibling and the f(ω) that digital filters are designed against (DSP subject).', 'X(e^{jω}) = Σx[n]e^{−jωn}']
    ],
    5: [
      ['Laplace transform (bilateral)', 'X(s) = ∫_{−∞}^{∞} x(t)e^{−st}dt with s=σ+jω: Laplace = Fourier with exponential weighting. The weight tames signals whose Fourier transform does not exist (pure exponentials, steps).', 'X(s) = ∫x(t)e^{−st}dt'],
      ['Region of convergence (ROC)', 'The σ-strip where the integral converges; part of the transform’s identity. Same formula 1/(s+a) with ROC σ>−a is e^{−at}u(t); σ<−a is −e^{−at}u(−t) — ROC picks the signal.', 'ROC: Re(s) > σ₀'],
      ['Unilateral Laplace', 'Starts at t=0 and carries initial conditions (x(0⁺) terms) — the circuit/control engineer’s form, and the one CVTT Chapter 4 uses. Bilateral has no initial terms but an explicit ROC.', 'ℒ{x′} = sX − x(0⁺)'],
      ['Standard pairs and their ROCs', 'δ⟷1 (all s), u(t)⟷1/s (σ>0), e^{−at}u(t)⟷1/(s+a) (σ>−a), t·u(t)⟷1/s², cos/sin⟷ω/(s²+ω²) (σ>0). Memorise with ROCs attached.', '1/(s+a), σ > −a'],
      ['Shifting properties', 'Time delay x(t−t₀) ⟷ e^{−st₀}X(s) (phase-like factor); frequency shift e^{at}x(t) ⟷ X(s−a) moves poles/ROC right by a — exponential growth ↔ pole migration.', 'delay ⟷ e^{−st₀}'],
      ['Differentiation and integration', 'Differentiation ⟷ ×s (minus initial value); integration ⟷ ÷s. ODEs become algebraic equations — the reason Laplace dominates circuit analysis.', 'd/dt ⟷ s · ∫ ⟷ 1/s'],
      ['Convolution theorem (Laplace)', 'ℒ{x∗h} = X(s)H(s): Unit 2’s convolution becomes multiplication — partial fractions then split the product back (Inverse Laplace, CVTT Ch. 5).', 'x∗h ⟷ X(s)·H(s)'],
      ['Transfer function H(s)', 'H(s)=Y(s)/X(s) (zero initial conditions): numerator roots are zeros (block frequencies), denominator roots are poles (natural modes: decay/oscillation rates).', 'H(s) = N(s)/D(s)'],
      ['Poles, stability and causality', 'BIBO-stable ⟺ ROC includes the jω-axis ⟺ all poles in open LHP. Causal ⟺ ROC right of all poles. Right-sided signals have exterior ROCs; two-sided have annuli/strips.', 'stable ⟺ jω ∈ ROC'],
      ['Inverse Laplace via partial fractions', 'Split X(s) into Σ c_k/(s−p_k) (cover-up c_k=N(p_k)/D′(p_k)), invert termwise: Σ c_k e^{p_k t}u(t). Complex pairs give damped sinusoids — ringing, read directly.', 'c_k/(s−p_k) ⟷ c_k e^{p_k t}u(t)'],
      ['Initial and final value theorems', 'x(0⁺)=lim_{s→∞} sX(s); x(∞)=lim_{s→0} sX(s) if stable (poles in LHP only). Endpoints of transients without inverting anything.', 'x(∞) = lim_{s→0} sX(s)'],
      ['System function and impulse response', 'h(t)=ℒ⁻¹{H(s)} with causal ROC: the denominator’s poles are the modes you see in h and in every response. Reading poles = reading behaviour (lab above).', 'h(t) = ℒ⁻¹{H(s)}'],
      ['Frequency response from H(s)', 's=jω (if jω∈ROC): H(jω) is steady-state gain/phase — Bode plots are |H(jω)| portraits. Laplace strictly generalises phasor analysis to transients.', 's = jω ⟹ H(jω)'],
      ['Solving ODEs with Laplace', 'Transform both sides, algebra-solve Y(s), partial-fraction, invert. Initial conditions enter free — no guessing homogeneous solutions. The workhorse method of Units 2→5 synthesis.', 'ODE → Y(s) → y(t)']
    ],
    6: [
      ['Sampling theorem (Nyquist–Shannon)', 'A band-limited signal (max freq f_max) is perfectly reconstructible from samples taken at f_s > 2f_max. Nyquist rate = 2f_max (minimum); Nyquist interval T=1/f_s.', 'f_s > 2·f_max'],
      ['Aliasing', 'Undersampled components fold into the baseband at f′ = |f − k·f_s| (folded into [0, f_s/2]). Aliased copies are indistinguishable from true low frequencies — irreversible. The lab shows a 7 Hz tone masquerading as 3 Hz.', 'f′ = |f − k f_s|'],
      ['Anti-alias filtering', 'A low-pass filter before the ADC removes f>f_s/2 energy (which would fold). Practical filters roll off gradually, so f_s is oversampled 2.2–5× Nyquist in real systems (audio: 44.1 kHz for 20 kHz hearing).', 'filter first, then sample'],
      ['Reconstruction (sinc interpolation)', 'x(t) = Σ_n x[n]·sinc((t−nT)/T): each sample launches a sinc that sums with its neighbours to the exact original. Ideal reconstruction needs infinitely many samples — practice truncates.', 'x(t) = Σx[n] sinc(·)'],
      ['Impulse-train sampling', 'Sampling = multiplying by a pulse train Σδ(t−nT). In frequency: DTFT copies repeat every f_s and scale by 1/T — copy overlap is exactly aliasing. The cleanest derivation of Nyquist.', 'X_s(f) = (1/T)ΣX(f−kf_s)'],
      ['DTFT definition and periodicity', 'X(e^{jω}) = Σ_n x[n]e^{−jωn} exists for finite-energy sequences; it is 2π-periodic in ω (one period = all frequencies, 0..f_s). Digital filter responses are specified on this circle.', 'periodic 2π in ω'],
      ['DFT definition', 'X[k] = Σ_{n=0}^{N−1} x[n]e^{−j2πkn/N}, k=0..N−1: the spectrum sampled at N bins (Δf = f_s/N). The DFT is a sampled DTFT — finite length forces bin spacing and leakage.', 'X[k], k = 0..N−1'],
      ['DFT bins and frequency resolution', 'Bin spacing Δf = f_s/N = 1/(NT): longer observation ⇒ finer bins ⇒ sharper spectral lines. Resolution is set by duration, not by zero-padding (which only interpolates).', 'Δf = 1/(N·T)'],
      ['Spectral leakage and windowing', 'A sine not completing integer cycles in the window leaks energy across bins (rectangular sidelobes −13 dB). Hann/Hamming windows suppress sidelobes (−31/−43 dB) at the cost of a wider main lobe (DSP subject).', 'Hann sidelobes ≈ −31 dB'],
      ['FFT (radix-2 idea)', 'Split even/odd samples recursively (decimation-in-time): N-point DFT costs N·log₂N multiplications instead of N². N=1024: ~10⁴ vs 10⁶ ops — the algorithm that made DSP practical.', 'N² → N log₂N'],
      ['Circular convolution', 'DFT multiplication corresponds to circular (wrap-around) convolution of length-N sequences. Zero-pad to length ≥ L+M−1 and circular = linear convolution — FFT-based filtering (overlap-add).', 'DFT product ⟷ circular conv'],
      ['Z-transform bridge', 'X(z)=Σx[n]z^{−n} generalises DTFT (z=e^{jω} on |z|=1 gives DTFT) and mirrors Laplace for sequences: poles inside |z|<1 ⟺ stable (CVTT Ch. 6).', 'z = e^{jω} ⟹ DTFT'],
      ['Zero padding', 'Appending zeros interpolates the DTFT between DFT bins (smoother-looking spectrum) but adds no new information or resolution — a display aid, not a measurement improvement.', 'interpolates, no new info'],
      ['PCM chain recap', 'Sample (above Nyquist) → quantise → encode bits: the ADC pipeline. Audio 44.1 kHz×16 bit, telephony 8 kHz×8 bit (G.711) — every number traces to this unit + quantisation (DSP/Comms).', 'sample → quantise → bits'],
      ['Digital filter frequency response', 'H(e^{jω}) — evaluate H(z) on the unit circle. FIR/IIR design (DSP subject) shapes exactly this curve; stability = poles inside the unit disk.', 'H(z)|_{z=e^{jω}}']
    ]
  },
  quiz: [
    { u: 1, c: '#7dd3e0', q: 'x(t) = e^{−2t}u(t) is classified as…', opts: ['Power signal (finite P, infinite E)', 'Energy signal (finite E, zero P)', 'Neither — undefined', 'Both energy and power'], a: 1, why: '∫₀^∞ e^{−4t}dt = 1/4 < ∞ ⇒ finite energy; average power over infinite time → 0. Decaying transients are energy signals.' },
    { u: 2, c: '#f0a45c', q: 'In y(t₀) = ∫x(τ)h(t₀−τ)dτ, the h-function is first…', opts: ['Delayed by t₀', 'Flipped, then slid to t₀', 'Integrated', 'Sampled'], a: 1, why: 'Flip h(−τ), slide it right by t₀, multiply by x(τ) and integrate the overlap — the convolution lab animates exactly these moves.' },
    { u: 3, c: '#b49ae0', q: 'A periodic signal with x(t+T/2) = −x(t) (half-wave symmetry) has Fourier coefficients…', opts: ['All k terms nonzero', 'Only even harmonics (k=2,4,…)', 'Only odd harmonics (k=1,3,5,…)', 'Only DC'], a: 2, why: 'Half-wave symmetry kills even harmonics — square and sine waves (odd k only) are the lab examples. Gibbs overshoot ~9% persists regardless.' },
    { u: 4, c: '#7de0a3', q: 'Halving a rectangular pulse’s width τ does what to its spectrum?', opts: ['Halves its width too', 'Doubles its width; first null 1/τ doubles', 'Leaves it unchanged', 'Removes the sidelobes'], a: 1, why: 'rect(t/τ) ⟷ τ·sinc(fτ): Δt·Δf = 1 always — the uncertainty product the FT lab keeps constant.' },
    { u: 5, c: '#f08ac0', q: 'H(s) has a pole at s = +2 with causal ROC. The system is…', opts: ['Stable — pole is real', 'Unstable — pole in open RHP, ROC excludes jω axis', 'Marginally stable', 'Stable if gain is small'], a: 1, why: 'BIBO stability ⟺ ROC includes jω axis ⟺ all poles in LHP (Re<0). A pole at +2 makes e^{2t} modes blow up — see ζ<0 in the step-response lab.' },
    { u: 6, c: '#f08a5c', q: 'A 7 Hz sine is sampled at f_s = 10 Hz. What does the sample sequence look like?', opts: ['A perfect 7 Hz sine', 'A 3 Hz sine — aliasing (7 folds to |7−10|)', 'Pure noise', 'A 17 Hz sine'], a: 1, why: 'f > f_s/2 = 5 Hz violates Nyquist: 7 Hz folds to 3 Hz in the baseband. Anti-alias filtering before sampling prevents it — the sampling lab shows the impostor wave.' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACCENT = '#7dd3e0';

  /* ---------- HERO: sum of sines ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    var comps = [{ a: 1, f: 1, c: C.amber }, { a: 0.55, f: 2.3, c: C.pink }, { a: 0.35, f: 3.7, c: C.green }];
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      var ax = L.axes(g, { l: 14, r: 14, t: 16, b: 26 }, 0, 12.6, -2.3, 2.3);
      comps.forEach(function (cp, i) {
        L.label(g.c, 'f' + (i + 1) + ' = ' + cp.f.toFixed(1), ax.m.l + 8 + i * 86, g.H - 8, cp.c);
      });
      comps.forEach(function (cp) {
        g.c.fillStyle = cp.c;
        var bx = 12 + (cp.f / 4) * (g.W - 60);
        g.c.fillRect(bx, g.H - 22, 26, -Math.abs(cp.a) * 26);
      });
      L.trace(g, ax, function (x) {
        var s = 0;
        comps.forEach(function (cp) { s += cp.a * Math.sin(cp.f * x + t * 0.7); });
        return s;
      }, 0, 12.6, ACCENT, 2.5, 260);
      L.label(g.c, 'x(t) = Σ Aₖ sin(2πfₖt + φₖ)', ax.m.l + 4, ax.m.t + 12, C.mut);
    });
  });

  /* ---------- U1: signal classifier ---------- */
  L.safe('u1-classifier', function () {
    var cv = $('u1Cv'); if (!cv) return;
    var mode = 'sine';
    function sig(t, A, w) {
      switch (mode) {
        case 'sine': return A * Math.sin(w * t);
        case 'exp': return t >= 0 ? A * Math.exp(-w * t) : 0;
        case 'step': return t >= 0 ? A : 0;
        case 'pulse': return (t >= -1 && t <= 1) ? A : 0;
        case 'ramp': return t >= 0 ? A * t / 2 : 0;
      }
      return 0;
    }
    function draw() {
      var A = L.val('sigA', 1), w = L.val('sigW', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, -6, 6, -2.4, 2.4);
      L.trace(g, ax, function (t) { return (sig(t, A, w) + sig(-t, A, w)) / 2; }, -6, 6, C.pink, 1.6, 240, [5, 4]);
      L.trace(g, ax, function (t) { return (sig(t, A, w) - sig(-t, A, w)) / 2; }, -6, 6, C.green, 1.6, 240, [2, 4]);
      L.trace(g, ax, function (t) { return sig(t, A, w); }, -6, 6, ACCENT, 2.6, 280);
      L.label(g.c, 'x(t) solid · even dashed · odd dotted', ax.m.l + 2, ax.m.t + 12, C.mut);
      var E = 0, Ee = 0, T = 60, dt = 12 / 1200;
      for (var i = 0; i < 1200; i++) {
        var t = -6 + i * dt;
        var v = sig(t, A, w);
        E += v * v * dt;
        var ve = (sig(t, A, w) + sig(-t, A, w)) / 2;
        Ee += ve * ve * dt;
      }
      var P = E / 12;
      L.setText('u1Energy', L.fmt(E, E > 99 ? 0 : 2));
      L.setText('u1Power', L.fmt(P, 2));
      L.setText('u1EvenShare', E > 0 ? Math.round(100 * Ee / E) + '%' : '—');
      L.setText('u1Class', mode === 'exp' || mode === 'pulse' ? 'Energy' : (mode === 'sine' || mode === 'step' ? 'Power' : 'Neither ∞'));
    }
    L.seg('data-sigfn', function (v) {
      mode = v;
      L.setText('sigWLabel', (mode === 'exp') ? 'Decay a' : (mode === 'ramp' ? 'Slope scale' : 'Frequency ω'));
      draw();
    });
    L.bindRange('sigA', 'sigAVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('sigW', 'sigWVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U1: time operations ---------- */
  L.safe('u1-ops', function () {
    var cv = $('u1bCv'); if (!cv) return;
    var fold = false;
    function base(t) { return Math.max(0, 1 - Math.abs(t)); } // triangle on [-1,1]
    function draw() {
      var t0 = L.val('u1bShift', 0), a = L.val('u1bScale', 1), A = L.val('u1bAmp', 1);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 14, b: 24 }, -6, 6, -0.3, 2.3);
      L.trace(g, ax, base, -6, 6, C.mut, 1.5, 160, [4, 4]);
      L.trace(g, ax, function (t) {
        var tt = fold ? -t : t;
        return A * base(a * tt - t0);
      }, -6, 6, ACCENT, 2.6, 260);
      var parts = A !== 1 ? L.fmt(A, 1) + '·' : '';
      var inner = 'x(' + (fold ? '−' : '') + (a !== 1 ? L.fmt(a, 2) + 't' : 't') + (t0 > 0.05 ? '−' + L.fmt(t0, 1) : (t0 < -0.05 ? '+' + L.fmt(-t0, 1) : '')) + ')';
      L.setText('u1bFormula', parts + inner + (fold ? ' — folded, scaled, shifted.' : ' — scaled and shifted.'));
      L.label(g.c, 'dashed = original x(t)', ax.m.l + 2, ax.m.t + 12, C.mut);
    }
    L.on('u1bFold', 'click', function () {
      fold = !fold;
      this.classList.toggle('is-on', fold);
      this.setAttribute('aria-pressed', String(fold));
      draw();
    });
    L.bindRange('u1bShift', 'u1bShiftVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u1bScale', 'u1bScaleVal', function (v) { return L.fmt(v, 2); }, draw);
    L.bindRange('u1bAmp', 'u1bAmpVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U2: convolution machine ---------- */
  L.safe('u2-conv', function () {
    var cv = $('convCv'); if (!cv) return;
    function x(t) { return (t >= 0 && t <= 1) ? 1 : 0; }
    function h(t) { return t >= 0 ? Math.exp(-t) : 0; }
    function draw() {
      var t0 = L.val('convT', 0.8);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, -0.6, 2.8, -0.2, 1.5);
      // y(t) full curve faint
      L.trace(g, ax, function (t) {
        var s = 0, lo = Math.max(0, t - 1), hi = Math.min(t, 2.5);
        for (var u = lo; u <= hi; u += 0.01) s += x(u) * h(t - u) * 0.01;
        return s;
      }, -0.6, 2.8, 'rgba(125,211,224,0.35)', 1.5, 150);
      L.trace(g, ax, x, -0.6, 2.8, ACCENT, 2.4, 200);
      L.trace(g, ax, function (t) { return h(t0 - t); }, -0.6, 2.8, C.pink, 2.4, 220);
      // overlap shading
      var area = 0, lo2 = Math.max(0, t0 - 3), hi2 = Math.min(1, t0);
      g.c.fillStyle = 'rgba(240,164,92,0.35)';
      g.c.beginPath();
      var started = false;
      for (var t = lo2; t <= hi2; t += 0.01) {
        var m = Math.min(x(t), h(t0 - t));
        area += m * 0.01;
        var px = ax.X(t), py = ax.Y(m);
        if (!started) { g.c.moveTo(px, ax.Y(0)); started = true; }
        g.c.lineTo(px, py);
      }
      if (started) { g.c.lineTo(ax.X(hi2), ax.Y(0)); g.c.closePath(); g.c.fill(); }
      // marker for y(t0) on faint curve
      var y0 = 0;
      for (var u2 = Math.max(0, t0 - 1); u2 <= Math.min(t0, 1); u2 += 0.005) y0 += x(u2) * h(t0 - u2) * 0.005;
      L.dot(g, ax.X(t0), ax.Y(y0), 4.5, C.amber);
      L.label(g.c, 'x(τ) cyan · h(t₀−τ) pink · overlap amber', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, 't₀', ax.X(t0) + 6, ax.Y(0) + 14, C.amber);
      L.setText('convY', L.fmt(y0, 3));
      L.setText('convOv', hi2 > lo2 ? L.fmt(hi2 - lo2, 2) + ' s' : '0 — no overlap');
    }
    L.bindRange('convT', 'convTVal', function (v) { return L.fmt(v, 2); }, draw);
  });

  /* ---------- U2: impulse/step response ---------- */
  L.safe('u2-sys', function () {
    var cv = $('sysCv'); if (!cv) return;
    var mode = 'rc';
    function draw() {
      var p = L.val('sysP', 0.8);
      var g = L.ctxOf(cv); if (!g) return;
      if (mode === 'rc') {
        var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 6, -0.15, 1.5);
        L.trace(g, ax, function (t) { return (1 / p) * Math.exp(-t / p); }, 0, 6, C.pink, 2, 160);
        L.trace(g, ax, function (t) { return 1 - Math.exp(-t / p); }, 0, 6, ACCENT, 2.6, 180);
        L.label(g.c, 'step resp. cyan · h(t) pink', ax.m.l + 2, ax.m.t + 12, C.mut);
        L.setText('sysH', 'h(t) = (1/τ)e^(−t/τ)u(t)');
        L.setText('sysSettle', '1.00 (DC gain)');
        L.setText('sysNote', 'RC: τ = RC. Step response 1−e^(−t/τ) reaches 63% at t=τ, 98% at 4τ.');
      } else if (mode === 'fir') {
        var M = Math.max(2, Math.round(p * 10));
        var ax2 = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, -1, M + 4, -0.15, 1.5);
        // stems h[n] = 1/M on 0..M-1 ; step at n
        for (var n = 0; n < M; n++) {
          g.c.strokeStyle = C.pink; g.c.lineWidth = 2;
          g.c.beginPath(); g.c.moveTo(ax2.X(n), ax2.Y(0)); g.c.lineTo(ax2.X(n), ax2.Y(1 / M * 3)); g.c.stroke();
          L.dot(g, ax2.X(n), ax2.Y(1 / M * 3), 3, C.pink);
        }
        L.trace(g, ax2, function (nn) { return L.clamp(nn / M, 0, 1); }, 0, M + 3, ACCENT, 2.6, 200);
        L.label(g.c, 'step resp. cyan (ramp to 1) · h[n] pink stems', ax2.m.l + 2, ax2.m.t + 12, C.mut);
        L.setText('sysH', 'h[n] = 1/' + M + ' (M = ' + M + ' taps)');
        L.setText('sysSettle', '1.00 after ' + M + ' samples');
        L.setText('sysNote', 'Moving average: FIR — settles exactly after M samples, memory = M samples. Smoothing window length trades noise for lag.');
      } else {
        var a = L.clamp(p / 3, 0.05, 0.98);
        var ax3 = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, -1, 30, -0.15, 1.6);
        for (var n2 = 0; n2 <= 28; n2++) {
          var hv = (1 - a) * Math.pow(a, n2);
          g.c.strokeStyle = C.pink; g.c.lineWidth = 1.6;
          g.c.beginPath(); g.c.moveTo(ax3.X(n2), ax3.Y(0)); g.c.lineTo(ax3.X(n2), ax3.Y(hv * 3)); g.c.stroke();
          L.dot(g, ax3.X(n2), ax3.Y(hv * 3), 2.6, C.pink);
        }
        L.trace(g, ax3, function (nn) { return 1 - Math.pow(a, Math.max(0, nn)); }, 0, 29, ACCENT, 2.6, 200);
        L.label(g.c, 'step resp. cyan · h[n]=(1−a)aⁿ pink', ax3.m.l + 2, ax3.m.t + 12, C.mut);
        L.setText('sysH', 'a = ' + L.fmt(a, 2));
        L.setText('sysSettle', '1.00 (slowly)');
        L.setText('sysNote', 'Leaky integrator (IIR): h decays geometrically aⁿ — infinite memory, exponential approach. a→1: very long memory.');
      }
    }
    L.seg('data-sysfn', function (v) {
      mode = v;
      L.setText('sysPLabel', mode === 'rc' ? 'Time constant τ' : (mode === 'fir' ? 'Window (×10 taps)' : 'Leak (× 1/3)'));
      draw();
    });
    L.bindRange('sysP', 'sysPVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U3: Fourier synthesis ---------- */
  L.safe('u3-fs', function () {
    var cv = $('fsCv'); if (!cv) return;
    var mode = 'square';
    function ideal(t) {
      var ph = ((t % 2) + 2) % 2; // period 2 in [-1,1]
      if (mode === 'square') return ph < 1 ? 1 : -1;
      if (mode === 'saw') return ph - 1;
      return 1 - 2 * Math.abs(ph - 1); // triangle -1..1
    }
    var coefCache = {};
    function coefs(N) {
      var key = mode + ':' + N;
      if (coefCache[key]) return coefCache[key];
      var a = [0], b = [0];
      for (var k = 1; k <= N; k++) {
        var sa = 0, sb = 0, M = 800;
        for (var i = 0; i <= M; i++) {
          var t = -1 + 2 * i / M;
          var wt = (i === 0 || i === M) ? 0.5 : 1;
          sa += wt * ideal(t) * Math.cos(k * Math.PI * t);
          sb += wt * ideal(t) * Math.sin(k * Math.PI * t);
        }
        a.push(sa * (2 / M));
        b.push(sb * (2 / M));
      }
      coefCache[key] = { a: a, b: b };
      return coefCache[key];
    }
    function partial(t, N) {
      var c = coefs(N);
      var pp = t - 2 * Math.floor((t + 1) / 2); // fold into [-1,1] fundamental period
      var s = 0;
      for (var k = 1; k <= N; k++) s += c.a[k] * Math.cos(k * Math.PI * pp) + c.b[k] * Math.sin(k * Math.PI * pp);
      return s;
    }
    function draw() {
      var N = Math.round(L.val('fsN', 5));
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, -2, 2, -1.6, 1.6);
      L.trace(g, ax, ideal, -2, 2, 'rgba(243,237,228,0.45)', 1.6, 400);
      L.trace(g, ax, function (t) { return partial(t, N); }, -2, 2, ACCENT, 2.4, 400);
      L.label(g.c, 'ideal grey · partial sum cyan (N=' + N + ')', ax.m.l + 2, ax.m.t + 12, C.mut);
      var mx = -9, err = 0, cnt = 0;
      for (var t = -1; t <= 1; t += 0.002) {
        var v = partial(t, N);
        if (mode === 'square' && v > mx && Math.abs(t) < 0.9) mx = v;
        err += Math.pow(v - ideal(t), 2); cnt++;
      }
      L.setText('fsGibbs', mode === 'square' ? (mx > 0 ? Math.round((mx - 1) * 100) + '%' : '—') : (mode === 'tri' ? 'none (smooth)' : '≈9% at jumps'));
      L.setText('fsErr', L.fmt(Math.sqrt(err / cnt), 3));
    }
    L.seg('data-fsfn', function (v) { mode = v; draw(); });
    L.bindRange('fsN', 'fsNVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U3: symmetry spectrum ---------- */
  L.safe('u3-symmetry', function () {
    var cv = $('fsbCv'); if (!cv) return;
    var mode = 'even';
    function mag(k) {
      if (mode === 'even') return k % 2 === 1 ? 1 / k : 0;
      if (mode === 'odd') return 1 / k;
      return k % 2 === 1 ? 1 / k : 0; // halfwave: odd only (like even case pattern) — differentiate verdict
    }
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 12, 0, 1.15);
      for (var k = 1; k <= 11; k++) {
        var m = mag(k);
        var x0 = ax.X(k - 0.32), x1 = ax.X(k + 0.32);
        g.c.fillStyle = m > 0 ? ACCENT : 'rgba(243,237,228,0.10)';
        var top = ax.Y(m);
        g.c.fillRect(x0, top, x1 - x0, ax.Y(0) - top);
        if (m === 0) L.label(g.c, '0', ax.X(k), ax.Y(0) - 6, C.mut, 'center');
        L.label(g.c, String(k), ax.X(k), g.H - 8, C.mut, 'center');
      }
      L.label(g.c, 'harmonic k →', ax.m.l + ax.pw - 70, ax.m.t + 12, ACCENT);
      L.label(g.c, '|Cₖ| magnitude', ax.m.l + 2, ax.m.t + 12, C.mut);
      var v = mode === 'even' ? 'Even ⇒ cosine terms only; odd harmonics ∝ 1/k. Even-k bars are dead zero.' :
              mode === 'odd' ? 'Odd ⇒ sine terms only; every harmonic present, magnitudes 1/k.' :
              'Half-wave symmetry x(t+T/2)=−x(t) ⇒ NO even harmonics at all (k=2,4,6… zero).';
      L.setText('fsbVerdict', v);
    }
    L.seg('data-fsb', function (v2) { mode = v2; draw(); });
    draw();
  });

  /* ---------- U4: FT duality ---------- */
  L.safe('u4-ft', function () {
    var cv = $('ftCv'); if (!cv) return;
    var mode = 'rect';
    function pulse(t, w) {
      if (mode === 'rect') return (Math.abs(t) <= w / 2) ? 1 : 0;
      if (mode === 'gauss') return Math.exp(-Math.pow(t / w, 2) * 2);
      return t >= 0 ? Math.exp(-t / w) : 0;
    }
    function draw() {
      var w = L.val('ftW', 1);
      var g = L.ctxOf(cv); if (!g) return;
      g.c.fillStyle = L.INK; g.c.fillRect(0, 0, g.W, g.H);
      var half = g.H / 2;
      // top: time
      var axT = L.axes(g, { l: 38, r: 14, t: 10, b: 6 }, -4, 4, -0.15, 1.25);
      // clip axes area manually: redraw axes limited - approximate with trace only
      L.trace(g, axT, function (t) { return pulse(t, w); }, -4, 4, ACCENT, 2.4, 300);
      g.c.strokeStyle = L.AXIS; g.c.beginPath(); g.c.moveTo(axT.m.l, axT.Y(0)); g.c.lineTo(axT.m.l + axT.pw, axT.Y(0)); g.c.stroke();
      L.label(g.c, 'x(t) — time', axT.m.l + 2, axT.m.t + 10, ACCENT);
      // bottom: spectrum — use sub-axes via save/translate trick: draw with own axes() offset by translating context
      g.c.save();
      g.c.translate(0, half);
      var axF = L.axes(g, { l: 38, r: 14, t: -half + 12, b: 24 }, -4 / w, 4 / w, 0, (mode === 'rect' ? w * 1.15 : w * 1.3));
      if (mode === 'rect') {
        L.trace(g, axF, function (f) { var u = Math.PI * f * w; return Math.abs(u < 1e-9 ? w : Math.sin(u) / (Math.PI * f)); }, -4 / w, 4 / w, C.pink, 2.2, 300);
      } else if (mode === 'gauss') {
        L.trace(g, axF, function (f) { return w * Math.sqrt(Math.PI / 2) * Math.exp(-Math.pow(Math.PI * f * w, 2) / 2); }, -4 / w, 4 / w, C.pink, 2.2, 260);
      } else {
        L.trace(g, axF, function (f) { var a = 1 / w; return a / Math.sqrt(a * a + Math.pow(2 * Math.PI * f, 2)); }, -4 / w, 4 / w, C.pink, 2.2, 260);
      }
      L.label(g.c, '|X(f)| — frequency (note axis rescales with w)', axF.m.l + 2, axF.m.t + half - 4, C.pink);
      g.c.restore();
      var nullTxt = mode === 'rect' ? L.fmt(1 / w, 2) + ' Hz' : (mode === 'gauss' ? 'no nulls' : 'no nulls');
      L.setText('ftNull', nullTxt);
      L.setText('ftProd', mode === 'rect' ? 'Δt·Δf = 1.00' : (mode === 'gauss' ? 'min. product' : '≈ 0.16 (exp)'));
    }
    L.seg('data-ftfn', function (v) {
      mode = v;
      L.setText('ftWLabel', mode === 'gauss' ? 'Gaussian width σ' : (mode === 'exp' ? 'Decay time 1/a' : 'Pulse width τ'));
      draw();
    });
    L.bindRange('ftW', 'ftWVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U4: ideal low-pass ---------- */
  L.safe('u4-filter', function () {
    var cv = $('filtCv'); if (!cv) return;
    function draw() {
      var fc = L.val('filtFc', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 6, -2.4, 2.4);
      function input(t) { return Math.sin(2 * Math.PI * 1 * t) + 0.7 * Math.sin(2 * Math.PI * 3 * t + 0.6); }
      function output(t) {
        var s = 0;
        if (fc >= 1) s += Math.sin(2 * Math.PI * 1 * t);
        if (fc >= 3) s += 0.7 * Math.sin(2 * Math.PI * 3 * t + 0.6);
        return s;
      }
      L.trace(g, ax, input, 0, 6, 'rgba(243,237,228,0.4)', 1.6, 300);
      L.trace(g, ax, output, 0, 6, ACCENT, 2.6, 300);
      L.label(g.c, 'input grey · filtered cyan', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('filtPass1', fc >= 1 ? 'PASSES ✓' : 'blocked');
      L.setText('filtPass3', fc >= 3 ? 'PASSES ✓' : 'blocked ✕');
    }
    L.bindRange('filtFc', 'filtFcVal', function (v) { return L.fmt(v, 1) + ' Hz'; }, draw);
  });

  /* ---------- U5: Laplace probe ---------- */
  L.safe('u5-laplace', function () {
    var cv = $('lapCv'); if (!cv) return;
    var mode = 'exp';
    var SIGS = {
      exp: { label: 'X(s) = 1/(s+1.5)', roc: 'ROC: σ > −1.5 (right of pole at −1.5)', fn: function (s) { return L.cdiv(L.cx(1, 0), L.cx(s.re + 1.5, s.im)); }, poles: [[-1.5, 0]], rocTest: function (sg) { return sg > -1.5; } },
      dampedcos: { label: 'X(s) = (s+1.5)/[(s+1.5)²+9]', roc: 'ROC: σ > −1.5 (right of poles −1.5±3j)', fn: function (s) { var d = L.cx(Math.pow(s.re + 1.5, 2) - Math.pow(s.im, 2) + 9, 2 * (s.re + 1.5) * s.im); return L.cdiv(L.cx(s.re + 1.5, s.im), d); }, poles: [[-1.5, 3], [-1.5, -3]], rocTest: function (sg) { return sg > -1.5; } },
      left: { label: 'X(s) = 1/(s+1.5), left-sided', roc: 'ROC: σ < −1.5 (LEFT of pole — the −e^{−1.5t}u(−t) signal)', fn: function (s) { return L.cdiv(L.cx(1, 0), L.cx(s.re + 1.5, s.im)); }, poles: [[-1.5, 0]], rocTest: function (sg) { return sg < -1.5; } },
      step: { label: 'X(s) = 1/s', roc: 'ROC: σ > 0 (right of pole at origin)', fn: function (s) { return L.cdiv(L.cx(1, 0), s); }, poles: [[0, 0]], rocTest: function (sg) { return sg > 0; } }
    };
    function draw() {
      var sg = L.val('lapSigma2', 0.5), om = L.val('lapOm2', 0);
      var S = SIGS[mode];
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 14, b: 26 }, -3.5, 2.5, -5, 5);
      // ROC shading
      var xEdge = S.rocTest(0.01) && mode !== 'left' ? ax.X([[-1.5], [-1.5], [-1.5], [0]][['exp', 'dampedcos', 'left', 'step'].indexOf(mode)][0]) : ax.X(-1.5);
      if (mode === 'step') xEdge = ax.X(0);
      g.c.fillStyle = 'rgba(125,222,161,0.13)';
      if (mode === 'left') g.c.fillRect(ax.m.l, ax.m.t, xEdge - ax.m.l, ax.ph);
      else g.c.fillRect(xEdge, ax.m.t, ax.m.l + ax.pw - xEdge, ax.ph);
      // jw axis
      g.c.strokeStyle = ACCENT; g.c.setLineDash([4, 4]); g.c.beginPath();
      g.c.moveTo(ax.X(0), ax.m.t); g.c.lineTo(ax.X(0), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'jω axis', ax.X(0) + 4, ax.m.t + 12, ACCENT);
      S.poles.forEach(function (p) {
        g.c.strokeStyle = C.red; g.c.lineWidth = 2;
        var px = ax.X(p[0]), py = ax.Y(p[1]);
        g.c.beginPath(); g.c.moveTo(px - 6, py - 6); g.c.lineTo(px + 6, py + 6); g.c.moveTo(px + 6, py - 6); g.c.lineTo(px - 6, py + 6); g.c.stroke();
      });
      var X = S.fn(L.cx(sg, om));
      L.dot(g, ax.X(sg), ax.Y(om), 5, C.amber);
      L.label(g.c, 'probe s=' + L.fmt(sg, 1) + (om >= 0 ? '+' : '') + L.fmt(om, 1) + 'j', ax.X(sg) + 8, ax.Y(om) - 8, C.amber);
      L.label(g.c, '× pole', ax.m.l + 4, g.H - 8, C.red);
      L.label(g.c, 'σ →', ax.m.l + ax.pw - 30, ax.Y(0) + 16, C.mut);
      L.setText('lapMag2', L.fmt(L.cabs(X), 3));
      L.setText('lapPhase2', L.fmt(Math.atan2(X.im, X.re) * 180 / Math.PI, 0) + '°');
      var inRoc = S.rocTest(sg);
      L.setText('lapInRoc2', inRoc ? 'YES ✓' : 'NO ✕');
      L.setText('lapFormula2', S.label);
      L.setText('lapRocNote2', S.roc + (inRoc ? ' Probe is inside — X(s) is the true transform value there.' : ' Probe is OUTSIDE the ROC — the integral diverges; that s is not part of this transform.'));
    }
    L.seg('data-lapsig2', function (v) { mode = v; draw(); });
    L.bindRange('lapSigma2', 'lapSigma2Val', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('lapOm2', 'lapOm2Val', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U5: second-order step response ---------- */
  L.safe('u5-stab', function () {
    var cv = $('stabCv'); if (!cv) return;
    function stepResp(t, zeta, wn) {
      if (Math.abs(zeta) < 0.001) return 1 - Math.cos(wn * t);
      if (zeta > 0 && zeta < 1) {
        var wd = wn * Math.sqrt(1 - zeta * zeta);
        return 1 - Math.exp(-zeta * wn * t) * (Math.cos(wd * t) + (zeta * wn / wd) * Math.sin(wd * t));
      }
      if (zeta >= 1) {
        var sq = wn * Math.sqrt(Math.max(0, zeta * zeta - 1));
        var s1 = -zeta * wn + sq, s2 = -zeta * wn - sq;
        if (Math.abs(sq) < 1e-9) return 1 - (1 + wn * t) * Math.exp(-wn * t);
        return 1 + (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s1 - s2);
      }
      // zeta <= 0: unstable or undamped
      if (Math.abs(zeta) < 1e-9) return 1 - Math.cos(wn * t);
      var wd2 = wn * Math.sqrt(Math.max(0.0001, 1 - zeta * zeta));
      return 1 - Math.exp(-zeta * wn * t) * (Math.cos(wd2 * t) + (zeta * wn / wd2) * Math.sin(wd2 * t));
    }
    function draw() {
      var zeta = L.val('stabZeta', 0.4), wn = L.val('stabWn', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 8, -0.4, 2.2);
      L.trace(g, ax, function (t) { return stepResp(t, zeta, wn); }, 0, 8, ACCENT, 2.6, 260);
      g.c.strokeStyle = 'rgba(125,222,161,0.5)'; g.c.setLineDash([4, 4]); g.c.beginPath();
      g.c.moveTo(ax.m.l, ax.Y(1)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(1)); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'final value 1', ax.m.l + 4, ax.Y(1) - 6, '#7ddea1');
      var os = '—';
      if (zeta > 0 && zeta < 1) os = Math.round(100 * Math.exp(-Math.PI * zeta / Math.sqrt(1 - zeta * zeta))) + '%';
      else if (Math.abs(zeta) < 1e-9) os = '100% (never settles)';
      else if (zeta <= 0) os = '∞ (diverges)';
      else os = '0%';
      L.setText('stabOS', os);
      L.setText('stabVerdict', zeta < 0 ? 'UNSTABLE ✕' : (Math.abs(zeta) < 1e-9 ? 'Marginal' : 'Stable ✓'));
    }
    L.bindRange('stabZeta', 'stabZetaVal', function (v) { return L.fmt(v, 2); }, draw);
    L.bindRange('stabWn', 'stabWnVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U6: sampling & aliasing ---------- */
  L.safe('u6-sampling', function () {
    var cv = $('sampCv'); if (!cv) return;
    function draw() {
      var f = L.val('sampF', 3), fs = L.val('sampFs', 10);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 2, -1.4, 1.4);
      L.trace(g, ax, function (t) { return Math.sin(2 * Math.PI * f * t); }, 0, 2, 'rgba(240,138,192,0.65)', 2, 360);
      var Ts = 1 / fs;
      var fa = f % fs; if (fa > fs / 2) fa = fs - fa;
      var isAlias = Math.abs(fa - f) > 1e-9;
      for (var tn = 0; tn <= 2.001; tn += Ts) {
        var v = Math.sin(2 * Math.PI * f * tn);
        g.c.strokeStyle = C.amber; g.c.lineWidth = 1.4;
        g.c.beginPath(); g.c.moveTo(ax.X(tn), ax.Y(0)); g.c.lineTo(ax.X(tn), ax.Y(v)); g.c.stroke();
        L.dot(g, ax.X(tn), ax.Y(v), 3.2, C.amber);
      }
      if (isAlias) L.trace(g, ax, function (t) { return Math.sin(2 * Math.PI * fa * t); }, 0, 2, ACCENT, 2, 300);
      L.label(g.c, 'true ' + L.fmt(f, 1) + ' Hz pink · samples amber' + (isAlias ? ' · traces ' + L.fmt(fa, 1) + ' Hz impostor cyan' : ''), ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('sampAlias', isAlias ? L.fmt(fa, 1) + ' Hz (impostor!)' : L.fmt(f, 1) + ' Hz ✓ true');
      L.setText('sampNyq', f < fs / 2 ? 'f < f_s/2 ✓ OK' : 'VIOLATED ✕');
    }
    L.bindRange('sampF', 'sampFVal', function (v) { return L.fmt(v, 1) + ' Hz'; }, draw);
    L.bindRange('sampFs', 'sampFsVal', function (v) { return L.fmt(v, 0) + ' Hz'; }, draw);
  });

  /* ---------- U6: DFT & leakage ---------- */
  L.safe('u6-dft', function () {
    var cv = $('dftCv'); if (!cv) return;
    var mode = 'bin';
    function draw() {
      var N = Math.round(L.val('dftN', 32));
      var x = new Array(N).fill(0);
      if (mode === 'bin') { for (var n = 0; n < N; n++) x[n] = Math.cos(2 * Math.PI * 4 * n / N); }
      else if (mode === 'offbin') { for (var n2 = 0; n2 < N; n2++) x[n2] = Math.cos(2 * Math.PI * 4.5 * n2 / N); }
      else if (mode === 'pulse') { for (var n3 = 0; n3 < Math.min(4, N); n3++) x[n3] = 1; }
      else { x[0] = 1; }
      var mags = [];
      for (var k = 0; k < N / 2; k++) {
        var re = 0, im = 0;
        for (var m = 0; m < N; m++) {
          var a = -2 * Math.PI * k * m / N;
          re += x[m] * Math.cos(a); im += x[m] * Math.sin(a);
        }
        mags.push(Math.hypot(re, im) / N);
      }
      var mx = Math.max.apply(null, mags.concat([0.001]));
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, N / 2, 0, 1.15);
      for (var k2 = 0; k2 < N / 2; k2++) {
        var hgt = mags[k2] / mx;
        g.c.fillStyle = k2 === mags.indexOf(mx) ? C.amber : ACCENT;
        g.c.globalAlpha = 0.55 + 0.45 * hgt;
        var x0 = ax.X(k2), x1 = ax.X(k2 + 1);
        g.c.fillRect(x0 + 1, ax.Y(hgt), Math.max(1, x1 - x0 - 2), ax.Y(0) - ax.Y(hgt));
        g.c.globalAlpha = 1;
      }
      L.label(g.c, 'bin k', ax.m.l + ax.pw - 36, g.H - 8, C.mut);
      L.label(g.c, '|X[k]|/N', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('dftPeak', 'k* = ' + mags.indexOf(mx));
      L.setText('dftChar', mode === 'bin' ? 'one clean spike' : mode === 'offbin' ? 'leakage everywhere' : mode === 'pulse' ? 'wide (short pulse)' : 'flat (impulse)');
    }
    L.seg('data-dftfn', function (v) { mode = v; draw(); });
    L.bindRange('dftN', 'dftNVal', function (v) { return String(Math.round(v)); }, draw);
  });
})();
