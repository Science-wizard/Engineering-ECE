/**
 * Digital Signal Processing: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'dsp-done-v1', short: 'DSP', unitWord: 'Unit',
  unitNames: ['DFT, DTFT & Windowing', 'FFT & Fast Convolution', 'FIR Filter Design', 'IIR Filter Design', 'Multirate & Transforms', 'Processors, Fixed-Point & Applications'],
  hours: [10, 9, 10, 10, 9, 9],
  topics: {
    1: [
      ['DTFT recap', 'X(e^{jω})=Σx[n]e^{−jωn}, 2π-periodic, exists for absolutely summable (or finite-energy) sequences. Digital filter specs live on this circle (Signals U6).', 'X(e^{jω}) periodic 2π'],
      ['DFT definition', 'X[k]=Σ_{n=0}^{N−1}x[n]e^{−j2πkn/N}: the DTFT sampled at N bins (Δf=f_s/N). Inverse DFT reconstructs exactly. The sampled-data fingerprint of a finite record.', 'X[k], k=0..N−1'],
      ['DFT properties', 'Linearity, circular shift (phase ramp), conjugate symmetry (real x), Parseval Σ|x|²=(1/N)Σ|X|². Circular convolution ↔ pointwise DFT product (U2 needs padding).', 'parseval /N'],
      ['Frequency resolution', 'Δf=f_s/N=1/(NT): only observation DURATION resolves close tones — zero-padding interpolates bins but cannot separate closer tones (lab).', 'Δf = 1/NT'],
      ['Spectral leakage', 'Finite record = infinite signal × rectangular window: convolution with Dirichlet kernel smears tones between bins, worst off-bin (lab). Leakage ≠ noise; it is deterministic windowing artefact.', 'rect window smear'],
      ['Windowing basics', 'Multiply record by a taper w[n] before DFT: main-lobe widens, sidelobes drop. Convolution view: spectrum convolved with W(e^{jω}) — choose the kernel shape deliberately.', 'x·w ⟷ X∗W'],
      ['Rectangular window', 'No taper (all ones): narrowest main lobe (4π/N), highest sidelobes −13 dB, rolloff −6 dB/oct. Right only for bin-centred tones & transient capture.', '−13 dB sidelobes'],
      ['Hann window', 'Raised cosine 0.5(1−cos): sidelobes −31 dB, coherent gain 0.5, main lobe 2× rect. The default spectrum-analyser choice; scalloping loss 1.42 dB.', '−31 dB · CG 0.5'],
      ['Hamming window', 'Similar to Hann but endpoints 0.08 (not zero): −41 dB sidelobes, slightly wider. Favourite when sidelobe floor matters over exact zero endpoints.', '−41 dB'],
      ['Blackman / Blackman–Harris', 'Sum of cosines flattening farther: −58 dB (Blackman), −92 dB (4-term BH) sidelobes, widest main lobes (3–4×). Radar/escort spectra where neighbours are 60 dB stronger.', '−58/−92 dB'],
      ['Flat-top windows', 'Main lobe flattened (amplitude accurate to ~0.01 dB anywhere in scallop) at huge width: calibration measurements. Trade: cannot resolve close tones at all.', '±0.01 dB amplitude'],
      ['Zero-padding', 'Append zeros: DFT samples DTFT denser (sinc interpolation of bins) — peak displays smooth, true resolution unchanged (duration-bound). Cheap peak interpolation aid.', 'interpolate only'],
      ['DFT of standard sequences', 'δ[n]→flat 1; constant→bin0 spike; cos on-bin→two spikes; e^{jω₀n} windowed→window spectrum shifted. Textbook checks for any DFT code.', 'δ→1 flat'],
      ['Windowing in practice', 'Overlap 50% (Hann ENBW 1.5 bins ⇒ 50% overlap ≈ loss-free), correct amplitude by coherent gain, power by ENBW. Welch PSD averages windowed periodograms (PTSP PSD cousin).', '50% overlap rule'],
      ['Circular vs linear convolution', 'DFT product = circular convolution length N; linear needs N≥L+M−1 zero-padding or wrap-around corrupts the head (lab stems prove it).', 'pad ≥ L+M−1']
    ],
    2: [
      ['Direct DFT cost', 'N² complex multiplies: N=1024 ⇒ 10⁶ butterflies-worth; audio-rate 44.1k×1024-DFT realtime impossible directly — motivation for FFT.', 'O(N²)'],
      ['FFT radix-2 DIT', 'Decimation-in-time: split even/odd samples; DFTs combine with twiddles W_N^k. Recurse log₂N stages of N/2 butterflies each: N·log₂N ops; bit-reversal input order (lab).', 'N log₂N'],
      ['Butterfly operation', 'X=A+W·B, Y=A−W·B: one multiply-add pair per butterfly, N/2 per stage. Twiddle W_N^k=e^{−j2πk/N} — unit-magnitude rotations, exact in floating point.', 'A ± W·B'],
      ['Stage structure & bit reversal', 'Stage s spans 2^s-wide butterflies; indices reverse bits between input/output ordering. In-place DSPs exploit this layout in RAM (lab highlights stages).', 'bit-reversed'],
      ['Radix-4 & mixed radix', 'Radix-4: N=4^m fast path, fewer passes/memory trips; split-radix the arithmetic champion. Real-input FFTs pack two real seqs into one complex FFT.', 'radix-4 / split-radix'],
      ['FFT scaling & overflow', 'Each stage grows dynamic range ≤2×: scale by 1/2 per stage (or block-floating) in fixed point. Floating FFTs need only final scaling concerns.', 'scale per stage'],
      ['Inverse FFT', 'IFFT = conjugate(FFT(conj(x)))/N, or same graph with W→W⁻¹ and 1/N scale. Reuse code paths — analysers/synthesisers share engines.', 'IFFT via FFT'],
      ['Overlap-add convolution', 'Block input (L), FFT each block with h (padded), IFFT, overlap-add (M−1 tails). Streaming arbitrary-length filtering at FFT efficiency (lab).', 'block + overlap-add'],
      ['Overlap-save convolution', 'Circular-convolve blocks of length N (input overlapped by M−1); discard first M−1 corrupted samples per block. No tail bookkeeping; preferred for long h.', 'discard head'],
      ['FFT-based filtering', 'Frequency-sampling/equalisation: filter in freq domain = multiply bins then IFFT. Circular wrap artefacts unless padded (U1) — time-aliasing is the toll.', 'multiply bins'],
      ['Real FFT optimisation', 'Real input ⇒ Hermitian spectrum: half-size complex FFT + recombination ≈2× saving. Every audio stack does this implicitly (rFFT).', 'half-size trick'],
      ['FFT numerical accuracy', 'Error grows ~log₂N (not N): FFT is MORE accurate than direct DFT at large N. Fixed-point FFT block scaling dominates error budget in practice.', 'err ~ log N'],
      ['Goertzel algorithm', 'Single-bin DFT via recurrence in O(N) for few bins (DTMF detection): when K bins ≪ N, skip the FFT entirely.', 'K bins → Goertzel'],
      ['Applications: OFDM & SDR', 'FFT/IFFT pairs per symbol (Comms U6): subcarrier orthogonality = DFT bins; channel estimation = dividing bin spectra. SDR front-ends are FFT farms.', 'OFDM FFT pair']
    ],
    3: [
      ['FIR structure', 'y[n]=Σ_{k=0}^{N−1}h[k]x[n−k]: direct-form taps, always stable (poles at origin), finite memory. Cost: N MACs/output — the simplicity budget (U6).', 'N taps · always stable'],
      ['Linear phase theorem', 'h[n]=h[N−1−n] (symmetric) ⇒ H(e^{jω})=e^{−jωα}·A(ω) real amplitude: constant group delay α=(N−1)/2, zero waveform distortion (lab stems).', 'delay (N−1)/2'],
      ['FIR types I–IV', 'Odd/even length × symmetric/antisymmetric: forced zeros at 0/π constrain LP/HP/BS choices (Type II no HP, Type III/IV bandpass/differentiators & Hilbert).', '4 types, forced zeros'],
      ['Window method overview', 'Ideal (infinite sinc) response sampled at desired cutoffs → truncated → windowed. Cutoff at −6 dB point of ideal brickwall = design rule.', 'sinc × window'],
      ['Ideal lowpass impulse response', 'h_d[n]=(ω_c/π)sinc(ω_c(n−α)) (α=N−1)/2 for delay; highpass via spectral inversion; bandpass subtract two lowpass sincs.', 'sinc(ω_c(n−α))'],
      ['Frequency sampling method', 'Specify H at N equally spaced frequencies, IDFT for h[n]: control with fewer knobs; transition-band samples tune ripple. Spectral transformations build HP/BS variants.', 'specify at bins'],
      ['Parks–McClellan (equiripple)', 'Remez exchange minimises maximum-weighted error: optimal transition for given N/ripple specs (minimax). scipy.signal.remez/firwin2 territory.', 'minimax optimum'],
      ['Kaiser window & beta parameter', 'β trades transition width vs stopband attenuation continuously (β=0 rect → β≈9 ≈ −90 dB): one knob, full dial (lab’s windows are its fixed points).', 'β dial'],
      ['Ripple vs order trade-off', 'Attenuation set by window (fixed), transition width ∝1/N: specs (δ₁,δ₂,Δω) determine N via Kaiser’s formula N≈(A−8)/(2.285Δω). Ripple never improves with N at fixed window.', 'N from Δω, A'],
      ['Group delay & latency', 'Constant α samples latency: measurement chains budget it (audio buffers, control loops). Minimum-phase FIRs (spectral factorisation) cut delay at phase-purity price.', 'latency = α'],
      ['Filter specifications language', 'Passband ripple δ₁, stopband δ₂ (dB), transition Δω, cutoff definitions (−6 dB window-method convention) — datasheet literacy for every filter order form.', 'δ₁·δ₂·Δω'],
      ['Direct form & polyphase FIR', 'Transposed direct-form II for fixed point; polyphase decimation splits taps by phase into L subfilters at low rate (Multirate U5 efficiency).', 'polyphase FIR'],
      ['Differentiators & Hilbert (FIR)', 'Antisymmetric Type III/IV for 90° Hilbert transformers & differentiators: linear-phase quadrature pairs for I/Q generation (Comms).', 'Type III/IV'],
      ['Hilbert transformer pairs', 'Analytic signal = x + j·Ĥ(x): envelope demodulation, SSB generation (Comms U2). FIR approximation length sets edge errors.', 'analytic signal'],
      ['FIR on DSP hardware', 'Symmetric taps halve multiplies (fold): MAC arrays, circular buffers. 100-tap FIR at 48 kHz = 4.8 MMAC/s — trivial today, heroic in 1985.', 'fold symmetry']
    ],
    4: [
      ['IIR structure', 'y[n]=Σb_kx[n−k]−Σa_ky[n−k]: feedback poles in z. Few coefficients, sharp transitions; phase nonlinear, stability must be verified (|poles|<1).', 'poles in z'],
      ['Analogue prototypes', 'Butterworth (maxflat), Chebyshev-I (passband ripple), Chebyshev-II (stopband), elliptic (both sharp), Bessel (linear phase). normalised Ω_c=1 prototype → scale frequency.', 'prototype families'],
      ['Butterworth specifics', 'Poles on unit circle in s (left half), |H|²=1/(1+(Ω/Ωc)^{2n}): maximally flat passband, gentle knee, −20n dB/dec rolloff (lab). The default smooth choice.', 'maxflat'],
      ['Chebyshev & elliptic trade-offs', 'Ripple ε buys steeper skirt at same order (Cheby-I passband ripple; elliptic both bands equiripple, zeros in stopband). Sensitivity/ringing rise with sharpness.', 'ripple buys slope'],
      ['Bessel filters', 'Delay-normalised: nearly linear phase/group delay (step fidelity), gentle magnitude rolloff. Pulse/transient chains pick Bessel when shape matters.', 'linear phase-ish'],
      ['Impulse invariance', 'h[n]=T·h_c(nT) (aliasing of analogue response): frequency response periodic copies sum (aliasing error, §); preserves time-domain shape for LTI simulation heritage.', 'aliasing copies'],
      ['Bilinear (Tustin) transform', 's=(2/T)(z−1)/(z+1): LHP→disk bijectively, no aliasing, frequency warping tan-compensation (prewarp). The standard digital-from-analogue bridge (lab maps poles).', 'no alias, warped'],
      ['Matched-z & other mappings', 'Poles/zeros z=e^{sT} individually (resonator preservation, step-invariance variants): preserve resonance frequencies exactly, magnitude approximate.', 'pole-by-pole'],
      ['Second-order sections (biquads)', 'Factor high-order H(z) into cascaded biquads (pole pairs): numerical robustness (coefficient quantisation sensitivity ∝ order if expanded). Pairing Q rules standard.', 'cascade biquads'],
      ['Stability checks', 'All poles strictly inside unit circle; Jury test (z-analogue of Routh) or reflection-coefficient (Schur) recursion from coefficients without factoring.', 'Jury/Schur test'],
      ['Frequency transformations', 'LP→HP/BP/BS by s→Ω_c/s, s→(s²+Ω₀²)/(Bs), etc. in analogue prototype before digitisation — one prototype, all band types.', 'LP → all bands'],
      ['IIR phase distortion control', 'Forward-backward filtering (filtfilt) squares magnitude, zero phase (offline); allpass phase equalisers restore delay at tap cost (online).', 'filtfilt trick'],
      ['IIR implementation cautions', 'Limit cycles in fixed point (quantised feedback), coefficient sensitivity (poles near circle), overflow oscillations: Direct-Form I/II transposed chosen per arithmetic (U6).', 'fixed-pt caveats'],
      ['Choosing FIR vs IIR', 'FIR: phase purity/stability/precision, cost taps+latency. IIR: sharp+cheap, phase/stability risk. Spec sheet picks: Δω tight & phase free ⇒ IIR; else FIR.', 'choose by specs']
    ],
    5: [
      ['Decimation by integer L', 'Keep every L-th sample post anti-alias LP (f_c=f_s/2L): spectrum compresses, aliases fold if unfiltered (lab ghosts). Polyphase: filter only retained phases ⇒ L× cheaper.', 'filter → ↓L'],
      ['Interpolation by integer L', 'Insert L−1 zeros, LP at f_s/2 (images removed): zero-stuffed spectra repeat; imaging filter reconstructs. Polyphase dual of decimation.', '↑L → filter'],
      ['Rational rate conversion L/M', 'Upsample L, filter, downsample M (any ratio): SRC for audio (44.1↔48), radio resampling. Polyphase banks implement fractional rates efficiently.', 'L/M conversion'],
      ['Noble identities', 'Filter↔rate-changer swaps (filter at low rate after decimation = expanded filter before at high rate): the algebra behind polyphase efficiency proofs.', 'move filters across ↓↑'],
      ['Polyphase filter banks', 'Split prototype into L phases; each output uses one phase at low rate. DFT filter banks (WOLA) subband-process audio/speech (codecs, hearing aids).', 'polyphase bank'],
      ['DCT', 'Discrete cosine transform II: real, energy-compacting (DCT of smooth signals concentrates in low bins): JPEG/MPEG stills+video, audio MDCT in AAC/MP3.', 'DCT-II compaction'],
      ['DST & Hartley variants', 'Sine (odd extension) and cas (cos+sin) transforms: same FFT machinery, boundary-condition variants for PDE/image problems.', 'DST · Hartley'],
      ['Wavelet transform concept', 'Multi-resolution: scale (lowpass) + detail (highpass) per level — time-frequency localisation tuned per scale, unlike fixed-window STFT. JPEG2000, denoising, seismic.', 'see U-lab Haar'],
      ['Haar wavelet', 'Pairwise averages/differences (a±b)/√2, recurse on averages (lab): piecewise-constant basis, ideal edges, blocky ramps. The teaching wavelet; Daubechies smooth it.', 'Haar pairs'],
      ['Daubechies & lifted wavelets', 'Vanishing moments (polynomial segments → zero details ⇒ compression), integer lifting (JPEG2000 5/3 reversible): practical wavelet choices beyond Haar.', 'D4db · lifting'],
      ['STFT vs wavelet', 'Fixed window (STFT): uniform resolution — good stationary signals (speech frames). Wavelet: short windows at HF, long at LF — transients & music attacks/ocean waves.', 'window choice'],
      ['Filter bank perfect reconstruction', 'Analysis/synthesis LPF+HPF pairs with alias cancellation & no distortion: QMF pairs — the structure under codecs & subband hearing aids.', 'alias-cancel pairs'],
      ['Multirate in SDR', 'ADC oversample → decimate chains (DDC) → channelise by FFT banks: 100 MS/s sampled, kHz channels processed. Comms U6 builds on it.', 'SDR decimation']
    ],
    6: [
      ['DSP processor architecture', 'Harvard buses, MAC units (multiply-accumulate per cycle), circular buffers, zero-overhead loops: FIR inner loops are one instruction (Embedded U1 Harvard payoff).', 'MAC per cycle'],
      ['Floating vs fixed point', 'Float: easy range, expensive/slow-ish, ~100 dB dynamic. Fixed: fast/cheap, quantisation+scaling discipline (lab shows steps). DSP chips historically fixed; modern cores hedge (NEON/FPU).', 'range vs speed'],
      ['Q-format arithmetic', 'Qm.n: m integer bits (range), n fractional (resolution): Q1.15 step 2⁻¹⁵ range ±1 (lab). Saturation vs two’s-complement wrap on overflow — saturating MACs preferred in audio.', 'Q1.15 standard'],
      ['Scaling & headroom', 'Filter gain peaks (∑|h|) set input scaling to avoid overflow while using bits; block-floating adapts per-block. SNR lost to headroom = dB lost forever.', 'scale by ∑|h|'],
      ['Quantisation of coefficients', 'Rounded taps shift poles (IIR sensitive!): check response post-quantisation; lattice/ladder structures for high-Q poles. FIR quantisation benign by comparison.', 'quantise → recheck'],
      ['Limit cycles', 'Fixed-point feedback roundoff sustains deadband oscillations around zero (granular limit cycles): magnitude truncation vs rounding, error feedback cures in stubborn loops.', 'deadband oscillation'],
      ['Sigma-delta ADCs', '1-bit oversampled ΣΔ + decimation (U5) ⇒ 16–24 bit audio: quantisation noise shaped out-of-band. The microphone in every phone (and U5 lab’s 256× story).', 'noise shaping'],
      ['Echo cancellation (adaptive FIR)', 'LMS adapt taps to minimise e: ŷ=Σŵx[n−k], ŵ+=μ·e·x — PTSP Wiener filter made online (U3 application). Speakerphones & channel equalisers (Comms).', 'LMS adaptation'],
      ['Noise reduction applications', 'Spectral subtraction/gating (STFT domain), Wiener postfilters, ANC (reference mic → filtered-x LMS): each is U1-U3 tools with psychoacoustic thresholds.', 'ANC & Wiener'],
      ['Speech/audio coding chain', 'MDCT (U5) + psychoacoustic bit allocation + entropy coding: MP3/AAC/Opus. DSP subject → Networks media (RTP) handoff.', 'codec pipeline'],
      ['Biomedical DSP', 'ECG filtering (notch 50/60 Hz + FIR), EEG bandpower, pacemaker sensing: safety-critical fixed-point with watchdogs (Embedded U4).', 'ECG/EEG chains'],
      ['Radar/sonar DSP', 'Pulse compression (matched FIR), Doppler FFT banks, CFAR detection on magnitude spectra: U1/U2 at kHz–MHz rates with hard deadlines.', 'matched filter'],
      ['Choosing sample rate & wordlength', 'Specs → f_s (Nyquist×margin, U5 decimation) + bits (SNR 6.02n+1.76) + headroom: the three numbers every DSP design review opens with.', 'f_s · bits · headroom']
    ]
  },
  quiz: [
    { u: 1, c: '#7de0a3', q: 'Doubling DFT size N by zero-padding a fixed record will…', opts: ['Halve bin spacing Δf=f_s/N immediately improving true resolution', 'Interpolate bins (smooth display) but Δf_true stays 1/NT', 'Remove the need for windows', 'Double leakage'], a: 1, why: 'Resolution is duration-bound (1/NT); padding only samples the DTFT denser. The DFT lab’s Hann window comparison shows windows, not padding, fixing leakage.' },
    { u: 2, c: '#f0a45c', q: 'FFT of N=1024 costs roughly…', opts: ['1024² mults', '1024·log₂(1024)=10240 butterfly mults', '46 mults', 'Same as direct DFT'], a: 1, why: 'Radix-2: N/2 butterflies × log₂N stages = 5120 butterflies (~10k mults) vs ~1M direct. The butterfly lab counts N=8: 12 vs 64.' },
    { u: 3, c: '#7dd3e0', q: 'Increasing FIR taps N (same window) primarily…', opts: ['Raises stopband attenuation', 'Narrows transition width; ripple unchanged', 'Removes Gibbs overshoot', 'Removes linear phase'], a: 1, why: 'Window sets ripple/attenuation (−53 dB Hamming), N sets transition width ∝1/N. Gibbs persists (±9% rect) at any N — Signals U3. ' },
    { u: 4, c: '#b49ae0', q: 'Bilinear transform maps a stable analogue pole (LHP) to…', opts: ['Unit circle', 'Inside unit circle (disk) — stability preserved, no aliasing', 'Outside disk', 'Origin'], a: 1, why: 's=(2/T)(z−1)/(z+1) is a bijection LHP↔disk; the cost is frequency warping (prewarp). The pole-map lab plots exactly this.' },
    { u: 5, c: '#f08ac0', q: 'Decimating by L=4 WITHOUT anti-alias filtering will…', opts: ['Just lose loudness', 'Fold spectrum above f_s/8 into baseband as aliases', 'Double resolution', 'Nothing — digital is safe'], a: 1, why: 'New Nyquist is f_s/8; unfiltered content above folds down (lab ghosts). Filter at f_s/2L first, then drop samples.' },
    { u: 6, c: '#f08a5c', q: 'A 16-bit fixed-point signal (full-scale sine) has quantisation SNR ≈…', opts: ['48 dB', '98 dB (6.02·16+1.76)', '16 dB', '144 dB'], a: 1, why: 'SNR_q≈6.02n+1.76=98 dB at n=16 — matching CD audio. The Q-format lab shows step 2⁻¹⁵ delivering it.' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#7de0a3';
  function windowFn(kind, n, N) {
    if (kind === 'rect') return 1;
    if (kind === 'hann') return 0.5 * (1 - Math.cos(2 * Math.PI * n / (N - 1)));
    if (kind === 'hamm') return 0.54 - 0.46 * Math.cos(2 * Math.PI * n / (N - 1));
    return 0.42 - 0.5 * Math.cos(2 * Math.PI * n / (N - 1)) + 0.08 * Math.cos(4 * Math.PI * n / (N - 1)); // blackman
  }
  function dftMag(x, win) {
    var N = x.length, mags = [];
    var xw = x.map(function (v, n) { return v * windowFn(win, n, N); });
    for (var k = 0; k <= N / 2; k++) {
      var re = 0, im = 0;
      for (var n = 0; n < N; n++) {
        var a = -2 * Math.PI * k * n / N;
        re += xw[n] * Math.cos(a); im += xw[n] * Math.sin(a);
      }
      mags.push(Math.hypot(re, im));
    }
    return mags;
  }

  /* ---------- HERO: spectrum analyser ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      g.c.fillStyle = L.INK; g.c.fillRect(0, 0, g.W, g.H);
      var NB = 28, bw = (g.W - 40) / NB;
      g.c.strokeStyle = 'rgba(243,237,228,0.12)';
      g.c.beginPath(); g.c.moveTo(20, g.H - 34); g.c.lineTo(g.W - 20, g.H - 34); g.c.stroke();
      for (var i = 0; i < NB; i++) {
        var hgt = 6 + 4 * Math.sin(t * 3 + i * 0.9);
        if (i === 7) hgt = 120 + 16 * Math.sin(t * 5);
        if (i === 18) hgt = 84 + 12 * Math.sin(t * 4 + 1);
        if (i === 8 || i === 17) hgt *= 0.55;
        var hot = i === 7 || i === 18;
        g.c.fillStyle = hot ? ACC : 'rgba(125,222,163,0.45)';
        g.c.fillRect(20 + i * bw + 2, g.H - 34 - hgt, bw - 4, hgt);
      }
      L.label(g.c, 'tone bins spike · noise floor breathes', 20, 18, C.mut);
      L.label(g.c, '0 Hz', 20, g.H - 12, C.mut);
      L.label(g.c, 'f_s/2', g.W - 50, g.H - 12, C.mut);
    });
  });

  /* ---------- U1: DFT + windows ---------- */
  L.safe('u1-dft', function () {
    var cv = $('u1Cv'); if (!cv) return;
    var win = 'rect';
    var SL = { rect: '−13 dB', hann: '−31 dB', hamm: '−41 dB', black: '−58 dB' };
    function draw() {
      var N = Math.round(L.val('dftN1', 32));
      var x = [];
      for (var n = 0; n < N; n++) x.push(Math.cos(2 * Math.PI * 4.5 * n / N) + 0.001 * Math.sin(n * 7.3));
      var mags = dftMag(x, win);
      var mx = Math.max.apply(null, mags.concat([1e-9]));
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 14, t: 16, b: 26 }, 0, N / 2, 0, 1.12);
      mags.forEach(function (m, k) {
        var hgt = m / mx;
        g.c.fillStyle = k === mags.indexOf(mx) ? C.amber : ACC;
        g.c.globalAlpha = 0.35 + 0.65 * hgt;
        var x0 = ax.X(k), x1 = ax.X(k + 1);
        g.c.fillRect(x0 + 0.5, ax.Y(hgt), Math.max(1, x1 - x0 - 1), ax.Y(0) - ax.Y(hgt));
        g.c.globalAlpha = 1;
      });
      L.label(g.c, '|X[k]| (tone at k=4.5, between bins)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, 'bin k', ax.m.l + ax.pw - 34, g.H - 8, C.mut);
      L.setText('u1Peak', 'k* = ' + mags.indexOf(mx));
      L.setText('u1SL', SL[win]);
    }
    L.seg('data-win', function (v) { win = v; draw(); });
    L.bindRange('dftN1', 'dftN1Val', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U1: circular vs linear ---------- */
  L.safe('u1-conv', function () {
    var cv = $('u1bCv'); if (!cv) return;
    var mode = 'circ';
    var X = [1, 2, 1, 0, 0, 0], H = [1, 1, 1, 0, 0, 0];
    function conv(circ) {
      var N = 6, out = new Array(N).fill(0);
      for (var n = 0; n < N; n++) for (var k = 0; k < N; k++) {
        var idx = n - k;
        var hv;
        if (circ) hv = H[((idx % N) + N) % N];
        else hv = (idx >= 0 && idx < N) ? H[idx] : 0;
        out[n] += X[k] * hv;
      }
      return out;
    }
    function draw() {
      var out = conv(mode === 'circ');
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 14, t: 18, b: 28 }, -0.5, 8.5, 0, 8);
      var lin = conv(false);
      function stems(arr, yBase, col, lab) {
        arr.forEach(function (v, i) {
          g.c.strokeStyle = col; g.c.lineWidth = 2;
          g.c.beginPath(); g.c.moveTo(ax.X(i), ax.Y(yBase)); g.c.lineTo(ax.X(i), ax.Y(yBase + v * 0.5)); g.c.stroke();
          L.dot(g, ax.X(i), ax.Y(yBase + v * 0.5), 3, col);
        });
        L.label(g.c, lab, ax.m.l + 2, ax.Y(yBase) - 8, col);
      }
      stems(lin, 0.4, C.cyan, 'linear (true): [1 3 4 4 3 1]');
      stems(out, 4.2, mode === 'circ' ? C.red : ACC, mode === 'circ' ? 'circular N=6: head corrupted [4 4 3 1 1 2]' : 'padded circular = linear ✓');
      L.setText('u1bOut', mode === 'circ' ? 'Circular N=6: [4 4 3 1 1 2] — tail [.. 1 2] wrapped onto head. Pad to N≥8.' : 'Padded (N=8): circular ≡ linear [1 3 4 4 3 1 0 0].');
    }
    L.seg('data-conv', function (v) { mode = v; draw(); });
    draw();
  });

  /* ---------- U2: FFT butterfly ---------- */
  L.safe('u2-fft', function () {
    var cv = $('u2Cv'); if (!cv) return;
    var stage = 1;
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var N = 8, stages = 3;
      var colX = [40, g.W * 0.38, g.W * 0.66, g.W - 52];
      var yOf = function (i, total) { return 24 + (g.H - 48) * (i + 0.5) / total; };
      // input order bit-reversed labels
      var order = [0, 4, 2, 6, 1, 5, 3, 7];
      for (var s = 1; s <= stages; s++) {
        colX.forEach(function (x) {});
        var span = Math.pow(2, s - 1);
        var hot = stage === 0 || stage === s;
        g.c.strokeStyle = hot ? 'rgba(125,222,163,0.9)' : 'rgba(243,237,228,0.18)';
        g.c.lineWidth = hot ? 1.8 : 1;
        for (var a = 0; a < N; a += span * 2) {
          for (var b2 = 0; b2 < span; b2++) {
            var i1 = a + b2, i2 = a + b2 + span;
            g.c.beginPath();
            g.c.moveTo(colX[s - 1] + 26, yOf(i1, N));
            g.c.lineTo(colX[s], yOf(i2, N));
            g.c.moveTo(colX[s - 1] + 26, yOf(i2, N));
            g.c.lineTo(colX[s], yOf(i1, N));
            g.c.stroke();
          }
        }
        L.label(g.c, 'stage ' + s + ' (span ' + span + ')', colX[s - 1] + 26, 14, hot ? ACC : C.mut, 'center', 9);
      }
      // nodes
      for (var c3 = 0; c3 <= stages; c3++) {
        for (var i3 = 0; i3 < N; i3++) {
          var nx = c3 === 0 ? colX[0] + 30 : colX[c3];
          var ny = yOf(i3, N);
          g.c.fillStyle = '#10141b'; g.c.strokeStyle = 'rgba(243,237,228,0.5)';
          g.c.beginPath(); g.c.arc(nx, ny, 4.5, 0, Math.PI * 2); g.c.fill(); g.c.stroke();
          if (c3 === 0) L.label(g.c, 'x' + order[i3], nx - 22, ny + 3, C.cyan, 'right', 9);
          if (c3 === stages) L.label(g.c, 'X' + i3, nx + 12, ny + 3, ACC, 'left', 9);
        }
      }
      L.label(g.c, 'bit-reversed input x0 x4 x2 x6 x1 x5 x3 x7', 30, g.H - 6, C.mut);
      L.setText('u2Mult', stage === 0 ? '12 (all)' : '4 in stage ' + stage);
      L.setText('u2Direct', '64 (N²)');
    }
    L.seg('data-stage', function (v) { stage = +v; draw(); });
    draw();
  });

  /* ---------- U2: overlap-add ---------- */
  L.safe('u2-ovadd', function () {
    var cv = $('u2bCv'); if (!cv) return;
    function draw() {
      var Lblk = Math.round(L.val('ovBlock', 8));
      var M = 4; // h length
      var total = 48;
      var nBlocks = Math.ceil(total / Lblk);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 36, r: 14, t: 18, b: 28 }, 0, total, -1.3, 1.3);
      function sig(t) { return Math.sin(t * 0.9) + 0.4 * Math.sin(t * 2.7); }
      L.trace(g, ax, sig, 0, total, 'rgba(243,237,228,0.4)', 1.6, 300);
      for (var b = 0; b < nBlocks; b++) {
        var x0 = b * Lblk;
        g.c.strokeStyle = b % 2 ? C.pink : ACC;
        g.c.lineWidth = 2; g.c.beginPath();
        for (var i = 0; i <= 40; i++) {
          var t = x0 + (Lblk + M - 1) * i / 40;
          var px = ax.X(t), py = ax.Y(sig(Math.min(total - 0.1, t)) * (0.5 + 0.5 * Math.sin(t * 0.3)));
          if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        }
        g.c.stroke();
        g.c.strokeStyle = 'rgba(243,237,228,0.25)'; g.c.setLineDash([3, 4]);
        g.c.beginPath(); g.c.moveTo(ax.X(x0), ax.m.t); g.c.lineTo(ax.X(x0), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      }
      L.label(g.c, 'blocks of L (each FFT-convolved, tails overlap-added)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('ovBlocks', String(nBlocks) + ' blocks × FFT(' + (Lblk + M - 1) + ')');
      L.setText('ovOverlap', 'M−1 = ' + (M - 1) + ' samples');
    }
    L.bindRange('ovBlock', 'ovBlockVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U3: FIR designer ---------- */
  function firCoeffs(wc, N, win) {
    var alpha = (N - 1) / 2, h = [];
    for (var n = 0; n < N; n++) {
      var m = n - alpha;
      var hd = Math.abs(m) < 1e-9 ? wc / Math.PI : Math.sin(wc * m) / (Math.PI * m);
      h.push(hd * windowFn(win, n, N));
    }
    return h;
  }
  function firResp(h, w) {
    var re = 0, im = 0;
    for (var n = 0; n < h.length; n++) { re += h[n] * Math.cos(w * n); im -= h[n] * Math.sin(w * n); }
    return Math.hypot(re, im);
  }
  L.safe('u3-fir', function () {
    var cv = $('u3Cv'); if (!cv) return;
    var win = 'rect';
    function draw() {
      var wc = L.val('firFc', 0.30) * Math.PI;
      var N = Math.round(L.val('firN', 31));
      var h = firCoeffs(wc, N, win);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 46, r: 14, t: 16, b: 26 }, 0, Math.PI, -60, 6);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      var passMax = 0, passMin = 1e9, stopMin = 1e9;
      for (var i = 0; i <= 260; i++) {
        var w = Math.PI * i / 260;
        var db = 20 * Math.log10(Math.max(1e-5, firResp(h, w)));
        var px = ax.X(w), py = ax.Y(L.clamp(db, -60, 6));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        if (w < wc * 0.55) { passMax = Math.max(passMax, db); if (db < passMin) passMin = db; }
        if (w > wc * 1.8) stopMin = Math.min(stopMin, db);
      }
      g.c.stroke();
      g.c.strokeStyle = 'rgba(240,164,92,0.6)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(wc), ax.m.t); g.c.lineTo(ax.X(wc), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'ωc (−6 dB corner)', ax.X(wc) + 5, ax.m.t + 12, C.amber);
      L.label(g.c, '|H(e^{jω})| dB vs ω', ax.m.l + 2, ax.m.t + 24, C.mut);
      L.label(g.c, '0', ax.m.l - 8, ax.Y(0) + 3, C.mut, 'right');
      L.label(g.c, 'π', ax.m.l + ax.pw - 4, g.H - 8, C.mut);
      var trans = (win === 'rect' ? 12 : win === 'hann' ? 22 : win === 'hamm' ? 26 : 32) / N * Math.PI;
      L.setText('firRip1', '±' + L.fmt(Math.max(0.1, (passMax - passMin) / 2), 2) + ' dB');
      L.setText('firAtt', stopMin <= -59 ? '≤ −60 dB' : L.fmt(stopMin, 0) + ' dB');
      L.setText('firTrans', L.fmt(trans / Math.PI, 2) + 'π');
      L.setText('firDelay', ((N - 1) / 2) + ' spl');
    }
    L.seg('data-fwin', function (v) { win = v; draw(); });
    L.bindRange('firFc', 'firFcVal', function (v) { return L.fmt(v, 2) + 'π'; }, draw);
    L.bindRange('firN', 'firNVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U3: linear phase taps ---------- */
  L.safe('u3-phase', function () {
    var cv = $('u3bCv'); if (!cv) return;
    var ftype = 'lp';
    function draw() {
      var N = 31, wc = 0.35 * Math.PI;
      var h = firCoeffs(wc, N, 'hamm');
      if (ftype === 'hp') h = h.map(function (v, n) { return (n === 15 ? 1 : 0) - v; });
      if (ftype === 'bp') {
        var h2 = firCoeffs(0.65 * Math.PI, N, 'hamm');
        h = h.map(function (v, n) { return h2[n] - v; });
      }
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 14, t: 16, b: 26 }, 0, N - 1, -0.35, 0.45);
      var mx = Math.max.apply(null, h.map(Math.abs).concat([1e-6]));
      g.c.strokeStyle = ACC; g.c.lineWidth = 2;
      h.forEach(function (v, n) {
        g.c.beginPath(); g.c.moveTo(ax.X(n), ax.Y(0)); g.c.lineTo(ax.X(n), ax.Y(v / mx * 0.4)); g.c.stroke();
        L.dot(g, ax.X(n), ax.Y(v / mx * 0.4), 2.2, n === 15 ? C.amber : ACC);
      });
      g.c.strokeStyle = C.amber; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(15), ax.m.t); g.c.lineTo(ax.X(15), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'centre tap n=15 (α) — mirror symmetry', ax.X(15) + 6, ax.m.t + 12, C.amber);
      var sym = ftype === 'bp' ? 'Type I bandpass' : (ftype === 'hp' ? 'Type I highpass' : 'Type I lowpass');
      L.setText('firSym', sym);
      L.setText('firSymDelay', '15 samples');
    }
    L.seg('data-ftype', function (v) { ftype = v; draw(); });
    draw();
  });

  /* ---------- U4: Butterworth ---------- */
  L.safe('u4-butter', function () {
    var cv = $('u4Cv'); if (!cv) return;
    function draw() {
      var n = Math.round(L.val('iirN', 4)), fc = L.val('iirFc', 0.20);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 48, r: 14, t: 16, b: 26 }, 0, 0.5, -90, 4);
      function db(f) { return -10 * Math.log10(1 + Math.pow(f / fc, 2 * n)); }
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      for (var i = 0; i <= 260; i++) {
        var f = 0.5 * i / 260;
        var px = ax.X(f), py = ax.Y(L.clamp(db(f), -90, 4));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      g.c.strokeStyle = C.amber; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(fc), ax.m.t); g.c.lineTo(ax.X(fc), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'fc: −3 dB', ax.X(fc) + 5, ax.m.t + 12, C.amber);
      L.label(g.c, '|H| dB vs f/fs — order ' + n, ax.m.l + 2, ax.m.t + 24, C.mut);
      L.setText('iirAtt2', L.fmt(db(2 * fc), 0) + ' dB');
      L.setText('iirRoll', '−' + (20 * n) + ' dB/dec');
    }
    L.bindRange('iirN', 'iirNVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('iirFc', 'iirFcVal', function (v) { return L.fmt(v, 2) + ' f_s'; }, draw);
  });

  /* ---------- U4: bilinear map ---------- */
  L.safe('u4-bilinear', function () {
    var cv = $('u4bCv'); if (!cv) return;
    function draw() {
      var sig = L.val('bilSig', -1), om = L.val('bilOm', 2), T = L.val('bilT', 0.25);
      // z = (1+sT/2)/(1-sT/2), s=sig+j om
      var num = L.cx(1 + sig * T / 2, om * T / 2);
      var den = L.cx(1 - sig * T / 2, -om * T / 2);
      var z = L.cdiv(num, den);
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W / 2, cy = g.H / 2, R = Math.min(g.W, g.H) * 0.36;
      g.c.strokeStyle = ACC; g.c.lineWidth = 2;
      g.c.beginPath(); g.c.arc(cx, cy, R, 0, Math.PI * 2); g.c.stroke();
      g.c.fillStyle = 'rgba(125,222,161,0.08)';
      g.c.beginPath(); g.c.arc(cx, cy, R, 0, Math.PI * 2); g.c.fill();
      g.c.strokeStyle = 'rgba(243,237,228,0.2)';
      g.c.beginPath(); g.c.moveTo(cx - R - 10, cy); g.c.lineTo(cx + R + 10, cy); g.c.stroke();
      // analog pole marker scaled: s-plane inset point
      var px = cx + R * L.clamp(z.re, -1.6, 1.6), py = cy - R * L.clamp(z.im, -1.6, 1.6);
      L.dot(g, L.clamp(px, 10, g.W - 10), L.clamp(py, 10, g.H - 10), 5, C.amber);
      g.c.strokeStyle = C.amber; g.c.beginPath(); g.c.moveTo(cx, cy); g.c.lineTo(px, py); g.c.stroke();
      L.label(g.c, 'z-plane: disk = stable (LHP maps inside)', cx - R, cy - R - 12, ACC);
      L.label(g.c, 'z = ' + L.fmt(z.re, 2) + (z.im >= 0 ? '+' : '') + L.fmt(z.im, 2) + 'j', L.clamp(px + 10, 10, g.W - 90), L.clamp(py - 10, 14, g.H - 6), C.amber);
      var wd = (2 / T) * Math.tan(om * T / 2);
      L.setText('bilZ', L.fmt(z.re, 2) + (z.im >= 0 ? '+' : '') + L.fmt(z.im, 2) + 'j (|z|=' + L.fmt(L.cabs(z), 2) + ')');
      L.setText('bilWarp', 'Ωa=' + L.fmt(om, 1) + ' → ωd=' + L.fmt(Math.abs(wd), 2) + ' rad/s');
    }
    L.bindRange('bilSig', 'bilSigVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('bilOm', 'bilOmVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('bilT', 'bilTVal', function (v) { return L.fmt(v, 2) + ' s'; }, draw);
  });

  /* ---------- U5: decimation ---------- */
  L.safe('u5-decim', function () {
    var cv = $('u5Cv'); if (!cv) return;
    var aaf = 'on';
    function draw() {
      var Lf = Math.round(L.val('decL', 2));
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 42, r: 14, t: 16, b: 26 }, -0.5, 0.5, 0, 1.15);
      function spectrum(f, filtered) {
        var s = Math.exp(-Math.pow(f / 0.12, 2)); // main lobe at 0
        s += 0.7 * Math.exp(-Math.pow((Math.abs(f) - 0.38) / 0.05, 2)); // signal at 0.38 fs
        if (!filtered) {
          // folded copies every 1/L in normalised new rate: alias peaks at 0.38 - k/L folded
          var nf = 1 / Lf;
          for (var k = -2; k <= 2; k++) {
            var fa = Math.abs(0.38 + k * nf);
            if (fa <= 0.5) s += 0.55 * Math.exp(-Math.pow((Math.abs(f) - fa) / 0.045, 2));
          }
        } else {
          s = Math.exp(-Math.pow(f / 0.12, 2)) + 0.7 * Math.exp(-Math.pow((Math.abs(f) - 0.38) / 0.05, 2)) * (Math.abs(f) <= 0.5 / Lf + 0.03 ? 1 : 0.15);
        }
        return s;
      }
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      for (var i = 0; i <= 260; i++) {
        var f = -0.5 + i / 260;
        var px = ax.X(f), py = ax.Y(spectrum(f, aaf === 'on'));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      L.label(g.c, 'spectrum after ↓' + Lf + ' (new rate) — ' + (aaf === 'on' ? 'filtered: clean' : 'unfiltered: aliases!'), ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, '−f_s′/2', ax.m.l, g.H - 8, C.mut);
      L.label(g.c, '+f_s′/2', ax.m.l + ax.pw - 44, g.H - 8, C.mut);
      L.setText('decNyq', 'f_s/' + (2 * Lf));
      L.setText('decAlias', aaf === 'on' ? 'none (filtered)' : 'folded ghosts ✕');
    }
    L.seg('data-aaf', function (v) { aaf = v; draw(); });
    L.bindRange('decL', 'decLVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U5: Haar wavelet ---------- */
  L.safe('u5-haar', function () {
    var cv = $('u5bCv'); if (!cv) return;
    var sig = 'step';
    function baseSig() {
      var x = [];
      for (var i = 0; i < 16; i++) {
        if (sig === 'step') x.push(i < 8 ? 0.2 : 1);
        else if (sig === 'burst') x.push(Math.sin(i * 1.1) * (i >= 4 && i < 12 ? 1 : 0.15));
        else x.push(i === 10 ? 1 : 0.05);
      }
      return x;
    }
    function haar(x) {
      var levels = [], cur = x.slice();
      while (cur.length > 1) {
        var avg = [], det = [];
        for (var i = 0; i < cur.length; i += 2) {
          avg.push((cur[i] + cur[i + 1]) / Math.SQRT2);
          det.push((cur[i] - cur[i + 1]) / Math.SQRT2);
        }
        levels.push({ avg: avg, det: det });
        cur = avg;
      }
      return levels;
    }
    function draw() {
      var x = baseSig(), levels = haar(x);
      var g = L.ctxOf(cv); if (!g) return;
      var rows = [{ lab: 'x[0..15]', arr: x }, { lab: 'A1 (avg)', arr: levels[0].avg }, { lab: 'D1 (detail)', arr: levels[0].det }, { lab: 'A2', arr: levels[1].avg }, { lab: 'D2', arr: levels[1].det }];
      rows.forEach(function (r, ri) {
        var y0 = 18 + ri * ((g.H - 36) / rows.length);
        var hh = (g.H - 36) / rows.length - 10;
        var bw = (g.W - 70) / 16;
        r.arr.forEach(function (v, i) {
          var col = ri % 2 ? C.pink : ACC;
          var hgt = L.clamp(v, -1, 1.4) * hh * 0.8;
          g.c.fillStyle = col; g.c.globalAlpha = 0.85;
          g.c.fillRect(60 + i * bw + 1, y0 + hh - Math.max(0, hgt), bw - 2, Math.abs(hgt) + 1);
          g.c.globalAlpha = 1;
        });
        L.label(g.c, r.lab, 4, y0 + hh / 2 + 3, ri % 2 ? C.pink : ACC, 'left', 9);
      });
      var e1 = levels[0].det.reduce(function (a, b) { return a + b * b; }, 0);
      L.setText('haarE', L.fmt(e1, 1));
      L.setText('haarHint', sig === 'step' ? '1 big coeff @ jump ✓' : (sig === 'spike' ? 'energy spreads 1/coeff per level' : 'details track burst ✓'));
    }
    L.seg('data-haar', function (v) { sig = v; draw(); });
    draw();
  });

  /* ---------- U6: fixed point ---------- */
  L.safe('u6-fixed', function () {
    var cv = $('u6Cv'); if (!cv) return;
    var qfmt = 'q15';
    function draw() {
      var n = Math.round(L.val('fxBits', 8));
      var levels = Math.pow(2, n);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 6, -1.25, 1.25);
      L.trace(g, ax, function (t) { return Math.sin(t * 2); }, 0, 6, 'rgba(243,237,228,0.45)', 1.5, 280);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.2; g.c.beginPath();
      var steps = 120;
      for (var i = 0; i <= steps; i++) {
        var t = 6 * i / steps;
        var v = Math.sin(t * 2);
        var q = Math.round((v + 1) / 2 * (levels - 1)) / (levels - 1) * 2 - 1;
        var px = ax.X(t), py = ax.Y(q);
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      L.label(g.c, 'ideal grey · quantised cyan @ ' + n + ' bits', ax.m.l + 2, ax.m.t + 12, C.mut);
      var fracBits = qfmt === 'q15' ? 15 : (qfmt === 'q7' ? 7 : 3);
      L.setText('fxStep', '2⁻' + fracBits + ' = ' + L.fmtE(Math.pow(2, -fracBits)));
      L.setText('fxSnr', L.fmt(6.02 * n + 1.76, 0) + ' dB');
      L.setText('fxRange', qfmt === 'q15' ? '±1.0' : (qfmt === 'q7' ? '±1.0' : '±1.0'));
      L.setText('fxOv', 'scale < ∑|h|!');
    }
    L.seg('data-qfmt', function (v) { qfmt = v; draw(); });
    L.bindRange('fxBits', 'fxBitsVal', function (v) { return Math.round(v) + ' bits'; }, draw);
  });

  /* ---------- U6: moving average denoise ---------- */
  L.safe('u6-denoise', function () {
    var cv = $('u6bCv'); if (!cv) return;
    var noisy = [];
    (function () {
      var seed = 42;
      function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return ((seed / 2147483648) - 0.5) * 2; }
      for (var i = 0; i < 200; i++) noisy.push(Math.sin(i * 0.11) + 0.55 * rnd());
    })();
    function draw() {
      var M = Math.round(L.val('denM', 9));
      var out = noisy.map(function (_, i) {
        var s = 0, c = 0;
        for (var k = -Math.floor(M / 2); k <= Math.floor(M / 2); k++) {
          var j = i + k;
          if (j >= 0 && j < noisy.length) { s += noisy[j]; c++; }
        }
        return s / Math.max(1, c);
      });
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, noisy.length - 1, -2.2, 2.2);
      L.trace(g, ax, function (i) { return noisy[Math.round(i)]; }, 0, noisy.length - 1, 'rgba(243,237,228,0.35)', 1.2, 400);
      L.trace(g, ax, function (i) { return out[Math.round(i)]; }, 0, noisy.length - 1, ACC, 2.2, 400);
      L.label(g.c, 'noisy input grey · averaged cyan (M=' + M + ')', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('denRed', '≈ ' + L.fmt(Math.sqrt(M), 1) + '× (' + L.fmt(10 * Math.log10(M), 1) + ' dB)');
      L.setText('denDelay', Math.floor(M / 2) + ' samples');
    }
    L.bindRange('denM', 'denMVal', function (v) { return String(Math.round(v)); }, draw);
  });
})();
