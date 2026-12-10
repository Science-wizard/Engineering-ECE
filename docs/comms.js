/**
 * Communication Systems: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'comms-done-v1', short: 'Comms', unitWord: 'Unit',
  unitNames: ['Communication Basics & Noise', 'Analog Modulation', 'Digital Modulation', 'Multiplexing & Spread Spectrum', 'Capacity, Source & Channel Coding', 'OFDM, MIMO & Modern Air Interfaces'],
  hours: [9, 10, 10, 9, 9, 8],
  topics: {
    1: [
      ['Communication system model', 'Source → encoder → modulator → channel (noise/interference) → demodulator → decoder → sink. Every block in this subject maps to one box; Shannon separates source from channel coding (U5).', 'src→ch→rx chain'],
      ['Baseband vs passband', 'Baseband = message frequencies as-is (audio, pulses); passband = modulated onto carrier for radiation/multiplexing. Why modulation exists at all: antennas are efficient near λ/2, wires are not.', 'BB vs carrier'],
      ['Friis transmission equation', 'P_r=P_tG_tG_r(λ/4πR)² (far-field): power falls 1/R². The link lab’s waterfall — every dB accounted (EM U6 formula, here as budget tool).', 'Friis 1/R²'],
      ['Free-space path loss', 'FSPL(dB)=20log₁₀(4πR/λ)=32.44+20log₁₀(R_km)+20log₁₀(f_MHz). Doubling R or f costs 6 dB — higher bands need gain back.', 'FSPL formula'],
      ['Decibels & link budgets', 'dB turns products into sums: P_r(dBm)=P_t(dBm)+G_t+G_r−FSPL−losses. Margins (fade, implementation) close the budget; sensitivity −174+10logB+NF(dBm) floors it.', 'add in dB'],
      ['Thermal noise kTB', 'N=kTB W: −174 dBm/Hz at 290 K (lab). Noise figure F adds receiver excess (NF dB): system noise = kT₀B·F. Cooling lowers T₀ — radio telescopes, quantum receivers.', 'N=kTB·F'],
      ['SNR and E_b/N_0', 'SNR=P_r/(kTB); E_b/N_0=(S/N)·(B/R_b): energy per bit vs noise density — the universal digital yardstick (BER curves U3). Widening B at fixed rate drops SNR but not E_b/N₀.', 'E_b/N₀ key metric'],
      ['Noise figure & system temperature', 'F=1+(T_e/T₀): cascaded stages Friis formula (first stage dominates). LNA-first front ends exist because first-stage NF×gain sets the rest.', 'Friis cascade'],
      ['Shannon–Hartley preview', 'C=B·log₂(1+SNR): even ideal links cap out (U5 lab prices this). Noise floor + bandwidth jointly cap every design before modulation choices begin.', 'C preview'],
      ['Channel impairments', 'Attenuation, multipath fading (PTSP Rayleigh), Doppler, interference (co-channel/adjacent), nonlinear distortion, phase noise: each has a countermeasure industry (equalisers U6, coding U5).', 'impairment zoo'],
      ['Bandwidth definitions', 'Noise bandwidth, 3-dB bandwidth, occupied bandwidth (99% power): filters/antennas/channels quote different ones — convert carefully in budgets.', '3 flavours'],
      ['Simplex/half/full duplex', 'Simplex one-way (broadcast), half-duplex alternate (walkie), full-duplex simultaneous (phone: FDD/FDM-separation or TDD time-switching, U4).', 'duplex modes'],
      ['Regulators & allocations', 'ITU bands: spectrum is licensed scarcity — guard bands, emission masks, EIRP caps cap the link lab’s P_t choices legally (EIRP=P_tG_t).', 'EIRP caps'],
      ['Link margin & availability', 'Design margin (fade margin dB) trades range vs outage probability (PTSP error/fading laws): 99.99% links are margin purchases.', 'margin = availability']
    ],
    2: [
      ['Need for modulation', 'Antenna efficiency at λ/2, multiplexing separation, noise shifting (1/f noise avoided), regulatory channelisation. §§ all four modulate for all four reasons in mixtures.', '4 reasons'],
      ['AM generation & envelope', 's(t)=[A_c+μ·m(t)]cos: multiplexer/envelope amplifier; μ=m_p/A_c. Envelope detector (diode+RC) recovers m when μ≤1 (lab fold at μ>1).', 'envelope detect'],
      ['AM power & efficiency', 'P_t=P_c(1+μ²/2); η=μ²/(2+μ²)≤33%: carrier wastes power (lab). DSBSC deletes carrier (×100% efficient, coherent detection needed), SSB halves bandwidth further.', 'η≤33% AM'],
      ['DSB-SC & coherent detection', 'Multiply by carrier replica: product-to-sum recovers baseband scaled; phase error θ costs cosθ (pilot carrier machinery in receivers).', 'coherent demod'],
      ['SSB generation', 'Filter/phasing methods: sideband filtering needs sharp filters; Weaver/phasing perfect in DSP (Comms receivers do SSB in firmware).', 'one sideband'],
      ['VSB & vestigial', 'Television compromise: keep full one sideband + vestige of other for cheap filter rolloff; receiver slope-corrects. NTSC/PAL ancestry.', 'TV vestige'],
      ['FM/PM fundamentals', 'FM: f=f_c+k_f m(t); PM: φ=ω_ct+k_p m(t). PM≅FM of integral (and vice versa) — generators/demodulators interchangeable via integrators.', 'angle modulation'],
      ['Modulation index & deviation', 'β=Δf/f_m: NBFM β≪1 (BW≈2f_m, AM-like), WBFM β≫1 (Carson). Lab β=3 sits between (broadcast FM β=15).', 'β regimes'],
      ['Carson’s rule', 'BW≈2(Δf+f_m) contains ~98% power: bandwidth bought linearly with deviation (lab readout). Spectrum per FM station is regulatory fact.', 'Carson BW'],
      ['FM generation methods', 'Direct VCO reactance modulation (simple, drifty) vs indirect (integrate+NBFM-then-upconvert, WBFM broadcast standard): synthesis PLLs dominate today.', 'VCO vs indirect'],
      ['FM detection: discriminator & PLL', 'Slope/limiter-discriminator converts freq→voltage; PLL locks & tracks (digital demod in DSP). Capture effect: stronger FM signal suppresses weaker (multiuser!).', 'capture effect'],
      ['NBFM vs WBFM trade-offs', 'Noise immunity ∝β² (de-emphasis/pre-emphasis networks in broadcast): spectrum↔SNR exchange rate set by Carson + de-emphasis curves.', 'β² SNR gain'],
      ['Superheterodyne receiver', 'RF→IF (fixed filter gain/selectivity)→demod→audio: one IF chain tunes all stations (Armstrong 1918, every radio since). Image rejection via high-side injection choices.', 'superhet chain'],
      ['Pre-emphasis/de-emphasis', 'HF boost at TX, cut at RX (75/50 µs): FM hiss lives at HF, so this lifts SNR ~13 dB perceptual. Studio links exchange bandwidth-standardised curves.', '75 µs networks'],
      ['Analog TV systems', 'NTSC/PAL/SECAM: VSB vision + FM sound + colour subcarrier — a museum of U2 compromises; digital killed it but spectrum plans remember.', 'analog TV archaeology']
    ],
    3: [
      ['Digital modulation concepts', 'Symbols from M-ary alphabet at rate 1/T_s: bits/symbol=log₂M. Baseband pulses (NRZ etc.) + carrier I/Q (CVTT prologue) generate passband constellations.', 'M symbols · log₂M bits'],
      ['BPSK', 'Two antipodal points ±A: distance 2A max, P_b=Q(√(2E_b/N₀)) best-in-class power efficiency, 1 bit/symbol (lab baseline).', '1 bit/sym · best P_b'],
      ['QPSK & offset QPSK', 'Four points (2 bits): same P_b as BPSK (Gray coding, I/Q independent), 2 bits/symbol. OQPSK staggers I/Q half-symbol: envelope dips halved (PA-friendly).', '2 bits/sym'],
      ['M-PSK (8PSK)', 'Phase-only M-ary: points on circle, distance shrinks 2A·sin(π/M) — spectral efficiency ↑, power efficiency ↓ (π/4-DQPSK in EDGE/P25 mitigates envelope).', 'phase-only crowding'],
      ['QAM: rectangular constellations', '16/64/256-QAM grid: bits on both I and Q amplitudes. P_b≈(3/4)Q(√(4E_b/(5N₀))) 16-QAM: 4 bits/sym at ~4 dB over QPSK for BER 10⁻⁶ (lab).', '16-QAM pricing'],
      ['Gray coding', 'Adjacent points differ in 1 bit: nearest-neighbour errors cost 1 bit — near-optimal BER without extra power. Universal in practice.', '1-bit neighbours'],
      ['BER curves & E_b/N_0', 'P_b vs E_b/N₀ (dB): steep waterfalls — 1 dB ≈ 10× BER near 10⁻⁵. Requirement tables (BER 10⁻⁶: BPSK 10.5 dB, 16QAM 14.5 dB incl. coding margins).', 'waterfall region'],
      ['Matched filter', 'h(t)=s(T−t): maximises sampled SNR (=√(2E/N₀) for antipodal) — correlate with expected pulse. Decision at peak = optimum (the SI lab’s front end).', 'max SNR filter'],
      ['ISI & Nyquist pulse shaping', 'Raised-cosine pulses: zero ISI at sampling instants with excess BW (1+β)/2T (eye lab β slider). Sinc (β=0) ideal but infinite ringing.', 'RC zero-ISI'],
      ['Eye diagram', 'Overlaid symbol traces: height=amplitude margin, width=timing margin, crossing slope=jitter tolerance. Scope on every high-speed link (serdes, HDMI).', 'eye opening'],
      ['Carrier & clock recovery', 'PLL×2 / Costas loops strip phase; timing recovery (early-late/Gardner) locks symbol instants blind. Phase noise specs (±x°) gate high-order QAM.', 'sync loops'],
      ['Differential encoding', 'DBPSK/DQPSK: info in phase differences — immune to 180° ambiguity; small SNR penalty. π/4-DQPSK swings smaller envelopes.', 'diff. phase'],
      ['FSK & GMSK', 'Frequency-shift keying: constant envelope (PA-friendly), noncoherent detection (no carrier recovery): Bluetooth/GSM GMSK (Gaussian-filtered MSK, compact spectrum).', 'const. envelope'],
      ['Spread-spectrum signalling (preview)', 'DSSS chipping (U4 lab) precedes modulation analysis fully: same constellations, wider BW, processing gain.', 'chipping'],
      ['Adaptive modulation & coding', 'SNR-adaptive scheme+hopping (WiFi/LTE rates): trade spectral efficiency for BER as channel moves — lab’s three schemes are one adaptive ladder’s rungs.', 'AMC ladder']
    ],
    4: [
      ['Multiplexing overview', 'Many signals → one medium: FDM (frequency slices) vs TDM (time slices) vs CDM (code slices): guard overhead is the tax (lab efficiency readout).', 'F/T/C division'],
      ['FDM & guard bands', 'Filters need transition room: guard = (1−η) fraction. Analog FM/TV channel plans are FDM fossils; DWDM optics is FDM at 100 GHz spacing.', 'guards in Hz'],
      ['TDM & framing', 'Frame = slots per user cycle; sync words + guard times for switching/clock skews. T1/E1 (24/30 ch) digital telephony hierarchy?', 'frames & slots'],
      ['Statistical TDM/packet switching', 'Variable-length packets share on demand (Networks): bursty efficiency gain vs analysis complexity — the Internet’s choice.', 'packets win'],
      ['FDMA', 'Fixed frequency sub-bands per user (satellite transponders): simple, wasteful for bursty data; guard bands per carrier.', 'FDMA fixed slices'],
      ['TDMA', 'Time slots per frame + guard times + synchronisation (GSM!): burst transmitters, battery friendly; timing advance for range (555 µs guard cell).', 'GSM slots'],
      ['CDMA/schemes', 'Orthogonal PN codes share band+time: capacity interference-limited; near-far problem ⇒ fast power control (IS-95/UMTS).', 'code sharing'],
      ['OFDMA preview', 'Frequency slices resized per frame (LTE/NR resource blocks): FDMA granularity + TDMA scheduling (U6 builds it).', 'OFDMA'],
      ['DSSS processing gain', 'G_p=R_chip/R_bit: despreading correlation suppresses narrowband jammers/multiple-access by G_p (lab 31 chips ≈ 15 dB). FHSS hops instead (Bluetooth AFH...).', 'G_p dB'],
      ['FHSS frequency hopping', 'Carrier hops pseudo-randomly: jammer must cover all hops; Bluetooth/GSM slow-hop derivatives; obstacle: spectral coexistence etiquette.', 'hop sets'],
      ['Cellular reuse', 'Reuse factor N=i²+ij inflates SIR≈(3N)^{γ/2}: cluster sizing trades capacity vs co-channel interference (γ≈4 urban).', 'SIR reuse'],
      ['SDMA/beamforming preview', 'Spatial division by antenna beams (EM U6 arrays): reuse same f/t in different directions — 5G massive MIMO (U6).', 'spatial reuse'],
      [' near-far & power control', 'CDMA’s loud-nearby user drowns far ones (lab note): closed-loop power control 800 Hz updates in IS-95 equalise received powers.', 'power control']
    ],
    5: [
      ['Shannon–Hartley theorem', 'C=B·log₂(1+SNR) absolute cap for reliable rate (lab curves). Achievability needs long codes approaching capacity — modern LDPC/polar within <1 dB.', 'C = B log₂(1+SNR)'],
      ['Spectral efficiency', 'η=C/B=log₂(1+SNR) b/s/Hz: 0 dB⇒1, 10 dB⇒3.46, 20 dB⇒6.66. Shannon curve vs real systems’ gap = implementation loss budget.', 'η(SNR)'],
      ['Source coding & entropy', 'Huffman/variable-length removes redundancy to entropy H bits/symbol (PTSP U1): lossless floor. Lossy (DCT quantisation) trades fidelity for rate beyond H (DSP U5 codecs).', 'compress to H'],
      ['Channel coding concept', 'Add structured redundancy: block/convolutional/LDPC/turbo/polar codes; decoder = ML search exploiting redundancy (Hamming lab syndrome is the toy version).', 'redundancy → correction'],
      ['Linear block codes', 'Generator G, parity-check H (code algebra: c·Hᵀ=0): syndrome decoding like Hamming lab: s=r·Hᵀ points at error pattern.', 'G/H matrices'],
      ['Hamming codes', 'SEC Hamming(7,4) d_min=3: parity positions 1,2,4 overlapping subsets (lab). Extended SECDED (add overall parity, d_min=4) in server ECC memory.', 'SECDED'],
      ['CRC', 'Cyclic redundancy: polynomial division remainder as frame check (Networks FCS): burst-error detection, undetected-error probability 2^{−r}. Not correction.', 'CRC checksum'],
      ['Convolutional codes & Viterbi', 'Rate-1/2,K=7 trellis codes, Viterbi ML decoding: GSM/CDMA voice workhorse; puncturing trades rate. Turbo/LDPC descendants dominate 4G/5G data.', 'Viterbi trellis'],
      ['Interleaving', 'Permute coded bits so burst errors scatter into correctable singles: fading channels (GSM interleaving depth ~20 ms).', 'burst → singles'],
      ['ARQ vs FEC', 'Retransmission (ARQ: detect+resend, latency) vs forward correction (FEC: spend BW upfront): hybrids (HARQ in LTE) do both.', 'ARQ/FEC/HARQ'],
      ['Turbo & LDPC codes', 'Iterative belief-propagation decoders achieve within ~0.5 dB of Shannon (4G LDPC, 5G polar+LDPC): capacity made practical after 1993.', 'near-Shannon'],
      ['Polar codes', 'Channel polarisation: synthesised bit-channels polarise to perfect/useless; frozen bits select good ones (5G control channels).', 'polarisation'],
      ['Constellation shaping & coding gain', 'Coded modulation: trellis-coded modulation gains ~3–5 dB at same rate; shaping (probabilistic amplitude shaping in fibre) approaches AWGN capacity within 1 dB.', 'coded modulation']
    ],
    6: [
      ['Multipath channel effects', 'Echoes with delays τ_i create frequency-selective fading (notches), ISI for wideband signals: delay spread σ_τ sets coherence bandwidth B_c≈1/σ_τ (flat vs selective).', 'B_c = 1/σ_τ'],
      ['OFDM principle', 'Split into N slow subcarriers (IFFT), each flat-faded: per-bin equalisation = one complex multiply. Orthogonality spacing Δf=1/T_u (lab waveform builds them).', 'IFFT symbols'],
      ['Cyclic prefix', 'CP copies tail→head (length ≥ delay spread): linear conv becomes circular per bin, ISI/ICI from multipath absorbed (lab overhead). Cost: CP fraction throughput.', 'CP guard'],
      ['OFDM drawbacks', 'PAPR (sum of sines occasionally peaks: PA backoff), frequency-offset sensitivity (orthogonality fragile), phase noise: DFT-s-OFDM uplink mitigates PAPR (5G).', 'PAPR problem'],
      ['Channel estimation/pilots', 'Pilot subcarriers measure H[k] per bin (LS/MMSE interpolation time/freq): OFDM receiver’s per-bin one-tap equaliser input.', 'pilots → H[k]'],
      ['MIMO channel matrix', 'y=Hx+n: H (N_r×N_t) from scattering geometry; rank(H) & singular values set modes. SVD diagonalises into parallel pipes (precoding).', 'y = Hx + n'],
      ['SIMO/MISO gains', 'SIMONE receive combining (array gain+diversity), MISO transmit diversity (Alamouti STBC: rate-1, no CSI at TX): reliability without multiplexing.', 'diversity modes'],
      ['Spatial multiplexing', 'Independent streams per mode: rate ∝ rank (≈min(Nt,Nr) rich scattering, lab). Needs decorrelated antennas/channel richness; keyhole collapse caveat.', 'streams multiply'],
      ['Capacity scaling law', 'C≈B·min(Nt,Nr)·log₂(1+SNR/Nt) at high SNR (lab approx): linear in antennas — the 4G/5G capacity engine (vs log in SNR).', 'linear in min(N)'],
      ['Massive MIMO', '64–256 elements: favourable propagation (channels orthogonalise), beamfocusing, pilot contamination limits: base-station arrays (EM U6 AF, scaled).', 'massive arrays'],
      ['Millimetre-wave reality', '28/39/60 GHz: huge BW, brutal FSPL/blockage: hybrid beamforming (analogue phases + digital streams) + lens/transition — backhaul/fronthaul links.', 'mmWave beams'],
      ['5G NR air interface', 'CP-OFDM DL, DFT-sOFDM UL, scalable numerology (15·2^μ kHz), flexible TDD, LDPC data/polar control coding (U5), massive MIMO: units 1–5 integrated.', 'NR stack'],
      ['Software-defined radio', 'ADC/DAC + FPGA/DSP: waveform in software (DSP U6 chains): same hardware → WiFi/LTE/radar by reprogramming. Lab-to-field pipeline for research.', 'SDR ethos']
    ]
  },
  quiz: [
    { u: 1, c: '#f08ac0', q: 'A link budget: P_t=30 dBm, G_t=G_r=8 dBi, FSPL=110 dB. Received power is…', opts: ['30 dBm', '−64 dBm (30+8+8−110)', '−110 dBm', '+46 dBm'], a: 1, why: 'Add in dB: 30+16−110=−64 dBm. Against −114 dBm noise (1 MHz) SNR=50 dB — the waterfall lab’s arithmetic.' },
    { u: 2, c: '#f0a45c', q: 'AM with μ=1.2 is…', opts: ['More efficient, fine', 'Overmodulated: envelope clips through zero, undistorted detection impossible', 'Pure SSB', 'FM-like'], a: 1, why: 'Envelope [1+μm] crosses zero ⇒ diode detector output distorts. Efficiency μ²/(2+μ²) is meaningless past μ=1 (AM lab fold).' },
    { u: 3, c: '#7dd3e0', q: 'BPSK vs QPSK at same E_b/N_0 (Gray coded): bit error rates are…', opts: ['QPSK 3 dB worse', 'Essentially equal; QPSK doubles bits/symbol', 'QPSK immune to noise', 'BPSK 2× worse'], a: 1, why: 'Per-bit distance identical: P_b=Q(√(2E_b/N₀)) both. 16-QAM is the one paying ~4 dB (constellation lab).' },
    { u: 4, c: '#b49ae0', q: 'Processing gain of a DSSS system spreading 10 kb/s to 1.2288 Mcps (IS-95) is about…', opts: ['1 dB', '≈21 dB (10log₁₀(122.88))', '122 dB', '0 dB'], a: 1, why: 'G_p=R_c/R_b=122.88 ⇒ 10log₁₀≈20.9 dB jammer tolerance. The chips/slider lab computes the same ratio live.' },
    { u: 5, c: '#7de0a3', q: 'Hamming(7,4) syndrome reads 101 binary (=5). The error is in…', opts: ['Bit 1', 'Parity checking impossible → discard', 'Bit 5 (syndrome value = position)', 'Data all flipped'], a: 2, why: 'Syndrome bits are the parity-failure pattern whose binary value is the error address: 101₂=5 ⇒ flip bit 5 to heal (lab, slider to 5).' },
    { u: 6, c: '#f08a5c', q: 'Doubling both Nt and Nr from 2×2 to 4×4 (rich scattering, same total SNR) roughly…', opts: ['Keeps capacity (log law)', 'Doubles capacity (streams 2→4)', 'Quadruples + antenna gain each', 'Halves it (power split)'], a: 1, why: 'Capacity ∝ min(Nt,Nr) streams: 2→4 doubles pre-log factor (power-split-in-log is secondary) — the MIMO lab’s bars.' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#f08ac0';
  function Q(x) {
    // Abramowitz-Stegun erfc-based Q
    function erf(z) { var s = Math.sign(z); z = Math.abs(z); var t = 1 / (1 + 0.3275911 * z); var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.453152027 * 0) * t + 0) * t + 0) * t; return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z)); }
    return 0.5 * Math.max(0, 1 - erf(x / Math.SQRT2));
  }

  /* ---------- HERO: constellation ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    var pts = [];
    var seed = 11;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    for (var i = 0; i < 260; i++) pts.push({ s: i % 4, dx: (rnd() + rnd() + rnd() - 1.5) * 0.55, dy: (rnd() + rnd() + rnd() - 1.5) * 0.55, ph: rnd() * 6.28 });
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      var ax = L.axes(g, { l: 30, r: 14, t: 22, b: 28 }, -2, 2, -2, 2);
      g.c.strokeStyle = 'rgba(243,237,228,0.18)';
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(0)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(0)); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(ax.X(0), ax.m.t); g.c.lineTo(ax.X(0), ax.m.t + ax.ph); g.c.stroke();
      var cents = [[0.9, 0.9], [0.9, -0.9], [-0.9, 0.9], [-0.9, -0.9]];
      pts.forEach(function (p) {
        var c = cents[p.s];
        var wob = 0.04 * Math.sin(t * 2 + p.ph);
        g.c.fillStyle = 'rgba(240,138,192,0.55)';
        g.c.beginPath(); g.c.arc(ax.X(c[0] + p.dx + wob), ax.Y(c[1] + p.dy), 2.1, 0, Math.PI * 2); g.c.fill();
      });
      cents.forEach(function (c, i) {
        g.c.fillStyle = ACC; g.c.beginPath(); g.c.arc(ax.X(c[0]), ax.Y(c[1]), 5, 0, Math.PI * 2); g.c.fill();
        g.c.strokeStyle = ACC; g.c.strokeRect(ax.X(c[0]) - 34, ax.Y(c[1]) - 34, 68, 68);
      });
      L.label(g.c, 'I →', ax.m.l + ax.pw - 26, ax.Y(0) - 8, C.mut);
      L.label(g.c, 'Q ↑', ax.X(0) + 6, ax.m.t + 12, C.mut);
      L.label(g.c, 'decision boxes (QPSK)', ax.m.l + 2, ax.m.t + 12, C.mut);
    });
  });

  /* ---------- U1: link budget ---------- */
  L.safe('u1-link', function () {
    var cv = $('u1Cv'); if (!cv) return;
    function draw() {
      var Pt = L.val('lbPt', 30), Rkm = L.val('lbDist', 2), fGHz = L.val('lbFreq', 2.4);
      var lam = 3e8 / (fGHz * 1e9);
      var fspl = 20 * Math.log10(4 * Math.PI * Rkm * 1000 / lam);
      var Pr = Pt + 8 + 8 - fspl;
      var noise = -174 + 10 * Math.log10(1e6) + 5; // -114+NF5 approx label
      var snr = Pr - noise;
      var g = L.ctxOf(cv); if (!g) return;
      var bars = [
        { lab: 'P_t', v: Pt, c: C.amber },
        { lab: '+G_t', v: Pt + 8, c: C.amber },
        { lab: '−FSPL', v: Pt + 8 - fspl, c: C.red },
        { lab: 'P_r (+G_r)', v: Pr, c: ACC },
        { lab: 'noise flr', v: noise, c: C.cyan }
      ];
      var ax = L.axes(g, { l: 90, r: 16, t: 20, b: 34 }, -140, 60, 0, 10);
      bars.forEach(function (b, i) {
        var y = 26 + i * ((g.H - 70) / bars.length);
        var hh = (g.H - 70) / bars.length - 14;
        var xval = ax.X(L.clamp(b.v, -140, 60));
        g.c.fillStyle = b.c; g.c.globalAlpha = 0.85;
        g.c.fillRect(ax.X(-140), y, Math.max(3, xval - ax.X(-140)), hh);
        g.c.globalAlpha = 1;
        L.label(g.c, b.lab, 8, y + hh / 2 + 4, b.c, 'left', 11);
        L.label(g.c, L.fmt(b.v, 0) + ' dBm', xval + 6, y + hh / 2 + 4, b.c, 'left', 11);
      });
      L.label(g.c, 'dBm waterfall — FSPL dominates', 12, g.H - 10, C.mut);
      L.setText('lbFspl', L.fmt(fspl, 0) + ' dB');
      L.setText('lbPr', L.fmt(Pr, 0) + ' dBm');
      L.setText('lbNoise', L.fmt(noise, 0) + ' dBm');
      L.setText('lbSnr', L.fmt(snr, 0) + ' dB');
    }
    L.bindRange('lbPt', 'lbPtVal', function (v) { return Math.round(v) + ' dBm'; }, draw);
    L.bindRange('lbDist', 'lbDistVal', function (v) { return L.fmt(v, 1) + ' km'; }, draw);
    L.bindRange('lbFreq', 'lbFreqVal', function (v) { return L.fmt(v, 1) + ' GHz'; }, draw);
  });

  /* ---------- U1: kTB ---------- */
  L.safe('u1-ktb', function () {
    var cv = $('u1bCv'); if (!cv) return;
    function draw() {
      var B = L.val('nfB', 1) * 1e6, T = L.val('nfT', 290);
      var k = 1.380649e-23;
      var Nw = k * T * B;
      var Ndbm = 10 * Math.log10(Nw / 1e-3);
      var psd = 10 * Math.log10(k * T / 1e-3);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 52, r: 14, t: 16, b: 26 }, 0, 2, -190, -160);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4;
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(psd)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(psd)); g.c.stroke();
      var bwFrac = Math.min(1, Math.log10(B) / 8);
      g.c.fillStyle = 'rgba(240,138,192,0.3)';
      g.c.fillRect(ax.m.l, ax.Y(psd), ax.pw * bwFrac, ax.Y(-190) - ax.Y(psd));
      L.label(g.c, 'PSD = kT = ' + L.fmt(psd, 1) + ' dBm/Hz (flat)', ax.m.l + 2, ax.m.t + 12, ACC);
      L.label(g.c, 'channel B shaded', ax.m.l + ax.pw * bwFrac / 2 - 50, ax.Y(psd) + 16, ACC);
      L.label(g.c, 'f → (log)', ax.m.l + ax.pw - 50, g.H - 8, C.mut);
      L.setText('nfPow', L.fmt(Ndbm, 1) + ' dBm');
      L.setText('nfPsd', L.fmt(psd, 1) + ' dBm/Hz');
    }
    L.bindRange('nfB', 'nfBVal', function (v) { return L.fmt(v, 0) + ' MHz'; }, draw);
    L.bindRange('nfT', 'nfTVal', function (v) { return Math.round(v) + ' K'; }, draw);
  });

  /* ---------- U2: AM ---------- */
  L.safe('u2-am', function () {
    var cv = $('u2Cv'); if (!cv) return;
    function draw() {
      var mu = L.val('amMu', 0.7);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 6, -2.6, 2.6);
      function m(t) { return Math.sin(t * 2.2); }
      L.trace(g, ax, function (t) { return (1 + mu * m(t)) * Math.cos(t * 16); }, 0, 6, ACC, 1.8, 420);
      g.c.strokeStyle = C.amber; g.c.lineWidth = 1.8; g.c.setLineDash([5, 4]);
      g.c.beginPath();
      for (var i = 0; i <= 200; i++) { var t = 6 * i / 200; var px = ax.X(t), py = ax.Y(1 + mu * m(t)); if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py); }
      g.c.stroke();
      g.c.beginPath();
      for (var j = 0; j <= 200; j++) { var t2 = 6 * j / 200; var px2 = ax.X(t2), py2 = ax.Y(-(1 + mu * m(t2))); if (j === 0) g.c.moveTo(px2, py2); else g.c.lineTo(px2, py2); }
      g.c.stroke();
      g.c.setLineDash([]);
      L.setText('amEff', Math.round(100 * mu * mu / (2 + mu * mu)) + '%');
      L.setText('amCarr', Math.round(100 * 2 / (2 + mu * mu)) + '%');
      L.setText('amOver', mu > 1 ? 'YES ✕ distorted' : 'no ✓ envelope OK');
      L.label(g.c, 's(t) pink · envelope amber dashed · m(t) 5 kHz', ax.m.l + 2, ax.m.t + 12, C.mut);
    }
    L.bindRange('amMu', 'amMuVal', function (v) { return L.fmt(v, 2); }, draw);
  });

  /* ---------- U2: FM ---------- */
  L.safe('u2-fm', function () {
    var cv = $('u2bCv'); if (!cv) return;
    function draw() {
      var dev = L.val('fmDev', 15);
      var fm = 5;
      var beta = dev / fm;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 6, -1.4, 1.4);
      // instantaneous freq deviation trace
      L.trace(g, ax, function (t) { return Math.sin(t * 2.2) * 0.9; }, 0, 6, C.amber, 1.6, 200);
      // FM wave: phase integral
      g.c.strokeStyle = ACC; g.c.lineWidth = 2; g.c.beginPath();
      var ph = 0, prevT = 0;
      for (var i = 0; i <= 400; i++) {
        var t = 6 * i / 400;
        var inst = 1 + (dev / 40) * Math.sin(t * 2.2);
        ph += 2 * Math.PI * inst * ((t - prevT) * 5);
        prevT = t;
        var px = ax.X(t), py = ax.Y(Math.cos(ph) * 0.85);
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      var bw = 2 * (dev + fm);
      L.setText('fmBeta', L.fmt(beta, 1));
      L.setText('fmBw', bw + ' kHz');
      L.setText('fmRegime', beta < 1 ? 'Narrowband FM' : (beta < 5 ? 'Wideband FM' : 'Very wideband'));
      L.setText('fmVs', L.fmt(bw / 10, 1) + '× BW');
      L.label(g.c, 'FM carrier pink · instantaneous freq deviation amber', ax.m.l + 2, ax.m.t + 12, C.mut);
    }
    L.bindRange('fmDev', 'fmDevVal', function (v) { return Math.round(v) + ' kHz'; }, draw);
  });

  /* ---------- U3: constellation & BER ---------- */
  L.safe('u3-const', function () {
    var cv = $('u3Cv'); if (!cv) return;
    var mod = 'bpsk';
    var seed = 99;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    function gauss() { return L.gauss(); }
    function draw() {
      var ebDb = L.val('modEb', 8);
      var eb = Math.pow(10, ebDb / 10);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 16, t: 20, b: 28 }, -2.4, 2.4, -2.4, 2.4);
      var cents = [];
      var bitsSym = 1;
      if (mod === 'bpsk') { cents = [[1.3, 0], [-1.3, 0]]; bitsSym = 1; }
      else if (mod === 'qpsk') { cents = [[0.92, 0.92], [0.92, -0.92], [-0.92, 0.92], [-0.92, -0.92]]; bitsSym = 2; }
      else {
        bitsSym = 4;
        [-1.5, -0.5, 0.5, 1.5].forEach(function (x) { [-1.5, -0.5, 0.5, 1.5].forEach(function (y) { cents.push([x * 0.75, y * 0.75]); }); });
      }
      var Es = cents.reduce(function (a, c) { return a + c[0] * c[0] + c[1] * c[1]; }, 0) / cents.length;
      var sigma = Math.sqrt(Es / (2 * bitsSym * eb)); // per-dim noise std given Es/N0 relation approx
      sigma = Math.min(0.85, sigma);
      // decision grid faint
      g.c.strokeStyle = 'rgba(243,237,228,0.15)';
      cents.forEach(function (c) {
        var w = mod === '16qam' ? 0.37 : 0.63;
        g.c.strokeRect(ax.X(c[0] - w), ax.Y(c[1] + w), ax.X(c[0] + w) - ax.X(c[0] - w), ax.Y(c[1] - w) - ax.Y(c[1] + w));
      });
      seed = 99;
      var N = 240;
      for (var i = 0; i < N; i++) {
        var c = cents[i % cents.length];
        var x = c[0] + sigma * gauss(), y = c[1] + sigma * gauss();
        g.c.fillStyle = 'rgba(240,138,192,0.5)';
        g.c.beginPath(); g.c.arc(ax.X(x), ax.Y(y), 1.9, 0, Math.PI * 2); g.c.fill();
      }
      cents.forEach(function (c) { L.dot(g, ax.X(c[0]), ax.Y(c[1]), 4, C.amber); });
      L.label(g.c, 'I →', ax.m.l + ax.pw - 26, ax.Y(0) - 8, C.mut);
      L.label(g.c, 'scatter approx @ ' + L.fmt(ebDb, 1) + ' dB — redrawn per slider', ax.m.l + 2, ax.m.t + 12, C.mut);
      var pb;
      if (mod === '16qam') pb = 0.75 * Q(Math.sqrt(0.8 * eb));
      else pb = Q(Math.sqrt(2 * eb));
      L.setText('modRate', bitsSym + ' bit/sym');
      L.setText('modPb', pb <= 0 ? '<10⁻⁹' : (pb < 0.001 ? pb.toExponential(1) : L.fmt(pb, 4)));
      L.setText('modPs', pb <= 0 ? '≈0' : L.fmt(Math.min(0.99, bitsSym * pb), 3));
      L.setText('modEff', bitsSym + ' b/s/Hz*');
    }
    L.seg('data-mod', function (v) { mod = v; draw(); });
    L.bindRange('modEb', 'modEbVal', function (v) { return L.fmt(v, 1) + ' dB'; }, draw);
  });

  /* ---------- U3: eye diagram ---------- */
  L.safe('u3-eye', function () {
    var cv = $('u3bCv'); if (!cv) return;
    function rc(t, beta) {
      if (Math.abs(t) < 1e-9) return 1;
      if (Math.abs(Math.abs(t) - 1 / (2 * beta)) < 1e-9 && beta > 0) return (Math.PI / 4) * Math.sin(Math.PI / beta) / (Math.PI / beta);
      var num = Math.sin(Math.PI * t) * Math.cos(Math.PI * beta * t);
      var den = Math.PI * t * (1 - Math.pow(2 * beta * t, 2));
      return num / den;
    }
    function draw() {
      var beta = L.val('eyeBeta', 0.5);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, -1.5, 1.5, -1.5, 1.5);
      var seed = 5;
      function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
      for (var s = 0; s < 26; s++) {
        var syms = [];
        for (var k = -2; k <= 2; k++) syms.push(rnd() > 0.5 ? 1 : -1);
        g.c.strokeStyle = 'rgba(240,138,192,0.4)'; g.c.lineWidth = 1.3; g.c.beginPath();
        for (var i = 0; i <= 120; i++) {
          var t = -1.5 + 3 * i / 120;
          var v = 0;
          for (var kk = 0; kk < syms.length; kk++) v += syms[kk] * rc(t - (kk - 2), beta);
          var px = ax.X(t), py = ax.Y(L.clamp(v, -1.5, 1.5));
          if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        }
        g.c.stroke();
      }
      g.c.strokeStyle = 'rgba(243,237,228,0.4)';
      g.c.beginPath(); g.c.moveTo(ax.X(0), ax.m.t); g.c.lineTo(ax.X(0), ax.m.t + ax.ph); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(0)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(0)); g.c.stroke();
      L.label(g.c, 'eye @ sampling instant (centre)', ax.m.l + 2, ax.m.t + 12, C.mut);
      var open = beta < 0.05 ? 'closed-ish (sinc tails)' : (beta > 0.9 ? 'wide open' : 'moderate');
      L.setText('eyeOpen', open);
      L.setText('eyeExc', Math.round(beta * 100) + '%');
    }
    L.bindRange('eyeBeta', 'eyeBetaVal', function (v) { return L.fmt(v, 2); }, draw);
  });

  /* ---------- U4: FDM/TDMA ---------- */
  L.safe('u4-ma', function () {
    var cv = $('u4Cv'); if (!cv) return;
    var mode = 'fdm';
    function draw() {
      var guard = L.val('maGuard', 15) / 100;
      var g = L.ctxOf(cv); if (!g) return;
      var cols = [C.cyan, C.pink, ACC, C.green];
      if (mode === 'fdm') {
        var ax = L.axes(g, { l: 30, r: 16, t: 34, b: 30 }, 0, 4, 0, 1.2);
        var slotW = 1 / (1 + guard);
        for (var i = 0; i < 4; i++) {
          var x0 = i * (slotW + guard / 4 * 0 + (1 - 4 * slotW) / 3) ;
          var xa = ax.X(i * 1.0), xb = ax.X(i * 1.0 + slotW * 0.96);
          g.c.fillStyle = cols[i]; g.c.globalAlpha = 0.85;
          g.c.fillRect(xa, ax.Y(0.85), Math.max(4, xb - xa), ax.Y(0.15) - ax.Y(0.85));
          g.c.globalAlpha = 1;
          L.label(g.c, 'U' + (i + 1), (xa + xb) / 2, ax.Y(0.15) - 8, cols[i], 'center', 11);
        }
        L.label(g.c, 'frequency → (guard gaps between slices)', ax.m.l + 2, g.H - 8, C.mut);
      } else {
        var ax2 = L.axes(g, { l: 30, r: 16, t: 34, b: 30 }, 0, 4, 0, 1.2);
        var slotT = 1 / (1 + guard);
        for (var j = 0; j < 4; j++) {
          var xa2 = ax2.X(j * 1.0 + j * guard * 0.06), xb2 = ax2.X(j * 1.0 + slotT * 0.94);
          g.c.fillStyle = cols[j]; g.c.globalAlpha = 0.85;
          g.c.fillRect(xa2, ax2.Y(0.85), Math.max(4, xb2 - xa2), ax2.Y(0.15) - ax2.Y(0.85));
          g.c.globalAlpha = 1;
          L.label(g.c, 'U' + (j + 1), (xa2 + xb2) / 2, ax2.Y(0.15) - 8, cols[j], 'center', 11);
        }
        L.label(g.c, 'frame time → (guard times between slots)', ax.m.l + 2, g.H - 8, C.mut);
      }
      var eff = Math.round(100 * (1 - guard));
      L.setText('maEff', eff + '%');
      L.setText('maRate', 'total × ' + (1 - guard).toFixed(2));
      L.setText('maSync', mode === 'fdm' ? 'guard bands (filters)' : 'frame sync + guard times');
    }
    L.seg('data-ma', function (v) { mode = v; draw(); });
    L.bindRange('maGuard', 'maGuardVal', function (v) { return Math.round(v) + '%'; }, draw);
  });

  /* ---------- U4: DSSS ---------- */
  L.safe('u4-ss', function () {
    var cv = $('u4bCv'); if (!cv) return;
    function draw() {
      var nchips = Math.round(L.val('ssChips', 31));
      var g = L.ctxOf(cv); if (!g) return;
      var code = [];
      var s = 12345;
      function rnd() { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }
      for (var i = 0; i < nchips; i++) code.push(rnd() > 0.5 ? 1 : -1);
      var dataBit = 1;
      var ax = L.axes(g, { l: 44, r: 14, t: 20, b: 30 }, 0, nchips, -1.5, 1.5);
      var bw = ax.pw / nchips;
      code.forEach(function (c2, i) {
        var v = dataBit * c2;
        g.c.fillStyle = v > 0 ? ACC : 'rgba(243,237,228,0.15)';
        g.c.fillRect(ax.m.l + i * bw + 0.5, v > 0 ? ax.Y(1) : ax.Y(0), Math.max(1, bw - 1), ax.Y(0) - ax.Y(1) > 0 ? (ax.Y(-1) - ax.Y(1)) * (v > 0 ? 0.5 : 0.5) : 10);
      });
      L.label(g.c, 'data bit × PN chips (one bit period)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, 'despread: multiply by same code → coherent sum = gain', ax.m.l + 2, g.H - 8, C.mut);
      var Gp = 10 * Math.log10(nchips);
      L.setText('ssGain', L.fmt(Gp, 1) + ' dB (×' + nchips + ')');
      L.setText('ssJam', '≈ ' + L.fmt(Gp, 0) + ' dB J/S');
    }
    L.bindRange('ssChips', 'ssChipsVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U5: Shannon capacity ---------- */
  L.safe('u5-cap', function () {
    var cv = $('u5Cv'); if (!cv) return;
    function draw() {
      var B = L.val('capB', 5), snrDb = L.val('capSnr', 10);
      var snr = Math.pow(10, snrDb / 10);
      var C = B * Math.log2(1 + snr);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 52, r: 14, t: 16, b: 26 }, 0, 20, 0, 140);
      [0, 10, 20].forEach(function (sd, idx2) {
        var s2 = Math.pow(10, sd / 10);
        g.c.strokeStyle = idx2 === 1 ? ACC : 'rgba(243,237,228,0.3)';
        g.c.lineWidth = idx2 === 1 ? 2.4 : 1.2;
        g.c.beginPath();
        for (var i = 0; i <= 160; i++) {
          var bb = 20 * i / 160;
          var cc = bb * Math.log2(1 + s2);
          var px = ax.X(bb), py = ax.Y(Math.min(140, cc));
          if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        }
        g.c.stroke();
        L.label(g.c, sd + 'dB', ax.X(20) - 30, ax.Y(Math.min(140, 20 * Math.log2(1 + s2))) - 4, idx2 === 1 ? ACC : C.mut);
      });
      L.dot(g, ax.X(B), ax.Y(Math.min(140, C)), 4.5, C.amber);
      L.label(g.c, 'C (Mbps) vs B (MHz)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('capC', L.fmt(C, 1) + ' Mbps');
      L.setText('capEff', L.fmt(Math.log2(1 + snr), 2) + ' b/s/Hz');
      L.setText('capVerdict', Math.log2(1 + snr) > 6 ? 'high-order QAM territory' : (Math.log2(1 + snr) > 3 ? '16/64-QAM land' : 'robust low-order land'));
    }
    L.bindRange('capB', 'capBVal', function (v) { return L.fmt(v, 1) + ' MHz'; }, draw);
    L.bindRange('capSnr', 'capSnrVal', function (v) { return Math.round(v) + ' dB'; }, draw);
  });

  /* ---------- U5: Hamming(7,4) ---------- */
  L.safe('u5-hamming', function () {
    var cv = $('u5bCv'); if (!cv) return;
    var data = [0, 0, 0, 0];
    function encode(d) {
      var c = new Array(8).fill(0); // 1-indexed positions 1..7
      c[3] = d[0]; c[5] = d[1]; c[6] = d[2]; c[7] = d[3];
      function par(positions) { var p = 0; positions.forEach(function (pp) { p ^= c[pp]; }); return p; }
      c[1] = par([3, 5, 7]);
      c[2] = par([3, 6, 7]);
      c[4] = par([5, 6, 7]);
      return c;
    }
    function draw() {
      var flip = Math.round(L.val('hamFlip', 0));
      var code = encode(data);
      var rx = code.slice();
      if (flip >= 1 && flip <= 7) rx[flip] ^= 1;
      // syndrome
      function parR(positions) { var p = 0; positions.forEach(function (pp) { p ^= rx[pp]; }); return p; }
      var s1 = parR([1, 3, 5, 7]), s2 = parR([2, 3, 6, 7]), s4 = parR([4, 5, 6, 7]);
      var syn = s1 + 2 * s2 + 4 * s4;
      var dec = rx.slice();
      if (syn >= 1 && syn <= 7) dec[syn] ^= 1;
      var decodedData = [dec[3], dec[5], dec[6], dec[7]];
      var g = L.ctxOf(cv); if (!g) return;
      var bw = (g.W - 40) / 7;
      for (var i = 1; i <= 7; i++) {
        var x = 20 + (i - 1) * bw;
        var isParity = (i === 1 || i === 2 || i === 4);
        var flipped = i === flip;
        var col = flipped ? C.red : (isParity ? C.amber : ACC);
        g.c.fillStyle = col; g.c.globalAlpha = flipped ? 0.95 : 0.8;
        g.c.beginPath(); g.c.roundRect(x + 2, 30, bw - 4, 46, 6); g.c.fill(); g.c.globalAlpha = 1;
        L.label(g.c, String(rx[i]), x + bw / 2, 56, '#10141b', 'center', 16);
        L.label(g.c, (isParity ? 'p' : 'd') + i, x + bw / 2, 92, col, 'center', 11);
        if (flipped) L.label(g.c, '✕ flipped', x + bw / 2, 16, C.red, 'center', 10);
      }
      L.label(g.c, 'received codeword (amber = parity p1 p2 p4 · green = data)', 20, 110, C.mut);
      L.setText('hamFlipVal', flip === 0 ? 'none' : 'bit ' + flip);
      L.setText('hamSyn', (s4 + '' + s2 + '' + s1) + (syn ? ' → bit ' + syn : ' ✓ clean'));
      var ok = decodedData.join('') === data.join('');
      L.setText('hamDec', decodedData.join('') + (ok ? ' ✓ recovered' : ' ✕ WRONG'));
    }
    ['hamD1', 'hamD2', 'hamD3', 'hamD4'].forEach(function (id, idx) {
      L.on(id, 'click', function () {
        data[idx] ^= 1;
        this.classList.toggle('is-on', !!data[idx]);
        this.setAttribute('aria-pressed', String(!!data[idx]));
        this.textContent = 'd' + (idx + 1) + '=' + data[idx];
        draw();
      });
    });
    L.bindRange('hamFlip', 'hamFlipVal', function (v) { return 'bit ' + Math.round(v); }, draw);
  });

  /* ---------- U6: OFDM ---------- */
  L.safe('u6-ofdm', function () {
    var cv = $('u6Cv'); if (!cv) return;
    var Nsc = 4;
    var seed = 3;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    function draw() {
      var cpFrac = L.val('ofdmCp', 25) / 100;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 18, b: 28 }, 0, 1.35, -2.4, 2.4);
      var syms = [];
      for (var k = 0; k < Nsc; k++) syms.push({ re: rnd() * 2 - 1, im: rnd() * 2 - 1 });
      function wave(u) {
        // u in [0,1] symbol body (without CP)
        var s = 0;
        syms.forEach(function (s2, kk) {
          s += s2.re * Math.cos(2 * Math.PI * (kk + 1) * u) - s2.im * Math.sin(2 * Math.PI * (kk + 1) * u);
        });
        return s / Nsc * 1.6;
      }
      // CP region: copy of tail
      var cpLen = cpFrac;
      g.c.fillStyle = 'rgba(240,164,92,0.13)';
      g.c.fillRect(ax.X(0), ax.m.t, ax.X(cpLen / (1 + cpLen)) - ax.X(0), ax.ph);
      L.label(g.c, 'CP', ax.X(cpLen / (2 * (1 + cpLen))), ax.m.t + 12, C.amber, 'center', 10);
      L.label(g.c, 'symbol body', ax.X((cpLen + 0.5) / (1 + cpLen)), ax.m.t + 12, ACC, 'center', 10);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.2; g.c.beginPath();
      for (var i = 0; i <= 320; i++) {
        var fr = i / 320;
        var uBody = fr < cpLen / (1 + cpLen) ? 1 - cpFrac + fr * (1) / (cpLen / (1 + cpLen)) * cpFrac : (fr - cpLen / (1 + cpLen)) / (1 - cpLen / (1 + cpLen));
        uBody = L.clamp(uBody, 0, 1);
        var px = ax.X(1.25 * fr), py = ax.Y(L.clamp(wave(uBody), -2.4, 2.4));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      L.label(g.c, 'time-domain OFDM symbol (IFFT sum)', ax.m.l + 2, ax.m.t + 26, C.mut);
      L.setText('ofdmSym', '∝ ' + Nsc + '× longer');
      L.setText('ofdmOver', Math.round(cpFrac * 100) + '% overhead');
      L.setText('ofdmIsi', cpFrac >= 0.2 ? 'CP ≥ delay spread ✓' : 'CP < spread ✕ ISI');
    }
    L.seg('data-ofdm', function (v) { Nsc = +v; seed = 3; draw(); });
    L.bindRange('ofdmCp', 'ofdmCpVal', function (v) { return Math.round(v) + '%'; }, draw);
  });

  /* ---------- U6: MIMO ---------- */
  L.safe('u6-mimo', function () {
    var cv = $('u6bCv'); if (!cv) return;
    function cap(Nt, Nr, snrLin) {
      var m = Math.min(Nt, Nr);
      return m * Math.log2(1 + snrLin / Nt);
    }
    function draw() {
      var Nt = Math.round(L.val('mimoNt', 2)), Nr = Math.round(L.val('mimoNr', 2)), snrDb = L.val('mimoSnr', 10);
      var snr = Math.pow(10, snrDb / 10);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 46, r: 14, t: 18, b: 28 }, 1, 4, 0, 30);
      var cols = [C.cyan, ACC, C.pink, C.amber];
      for (var nt = 1; nt <= 4; nt++) {
        g.c.strokeStyle = cols[nt - 1]; g.c.lineWidth = nt === Nt ? 2.8 : 1.3;
        g.c.beginPath();
        for (var i = 0; i <= 160; i++) {
          var nr = 1 + 3 * i / 160;
          var cc = cap(nt, nr, snr);
          var px = ax.X(nr), py = ax.Y(L.clamp(cc, 0, 30));
          if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        }
        g.c.stroke();
      }
      L.dot(g, ax.X(Nr), ax.Y(L.clamp(cap(Nt, Nr, snr), 0, 30)), 4.5, C.amber);
      L.label(g.c, 'C/B (b/s/Hz) vs N_r — curves per N_t', ax.m.l + 2, ax.m.t + 12, C.mut);
      [1, 2, 3, 4].forEach(function (nt2, i2) { L.label(g.c, 'Nt=' + nt2, ax.m.l + 8 + i2 * 62, ax.m.t + 26, cols[i2]); });
      var streams = Math.min(Nt, Nr);
      var cNow = cap(Nt, Nr, snr), cSiso = cap(1, 1, snr);
      L.setText('mimoStreams', String(streams));
      L.setText('mimoCap', L.fmt(cNow, 2) + ' b/s/Hz');
      L.setText('mimoVs', L.fmt(cNow / cSiso, 1) + '× SISO');
    }
    L.bindRange('mimoNt', 'mimoNtVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('mimoNr', 'mimoNrVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('mimoSnr', 'mimoSnrVal', function (v) { return Math.round(v) + ' dB'; }, draw);
  });
})();
