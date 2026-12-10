/**
 * Electronic Devices & Circuits: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'devices-done-v1', short: 'Devices', unitWord: 'Unit',
  unitNames: ['Semiconductor Physics', 'Diodes & Rectifiers', 'Bipolar Junction Transistor', 'MOSFET', 'Amplifier Biasing & Frequency Response', 'Op-Amps, Feedback & Oscillators'],
  hours: [10, 9, 10, 10, 9, 8],
  topics: {
    1: [
      ['Energy bands in solids', 'Bands are allowed energy ranges; the gap between valence and conduction bands classifies materials: conductors overlap, semiconductors have a small gap (Si 1.1 eV), insulators a huge one.', 'Eg: Si 1.1 · Ge 0.66 eV'],
      ['Intrinsic carriers and nᵢ', 'Thermal excitation creates equal electrons and holes: n=p=nᵢ. nᵢ ∝ T^{3/2}e^{−Eg/2kT} — Si ≈1.5×10¹⁰/cm³ at 300 K, doubling every ~10 K (lab).', 'nᵢ ∝ T^1.5 e^{−Eg/2kT}'],
      ['Electrons and holes', 'Electrons in conduction band carry −q current; missing valence electrons (holes) act as +q carriers moving oppositely. Both contribute: J = q(μ_n n + μ_p p)E.', 'J = q(nμ_n + pμ_p)E'],
      ['Fermi level', 'The energy where occupancy = 50%: intrinsic sits mid-gap; doping pulls it toward the majority band. E_F shifts are read off mass-action: n = nᵢe^{(E_F−E_i)/kT}.', 'F_50% point'],
      ['Doping: n-type and p-type', 'Group-V donors (P, As) add electrons; group-III acceptors (B) add holes. Doping sets majority concentration ~10¹⁵–10¹⁹/cm³ with resistivity controlled over decades — semiconductors’ defining trick.', 'n ≈ N_D · p ≈ N_A'],
      ['Mass-action law', 'n·p = nᵢ² in equilibrium regardless of doping: raise n by doping and p collapses reciprocally. The law behind every junction estimate.', 'np = nᵢ²'],
      ['Drift and diffusion currents', 'Concentration gradients diffuse carriers (J=qD·dn/dx); electric fields drift them (J=qμnE). Einstein relation D/μ = V_T links the two — junctions run on diffusion.', 'D/μ = kT/q'],
      ['Mobility and resistivity', 'ρ = 1/[q(nμ_n+pμ_p)] — 0.1–100 Ω·cm for doped Si vs 10²³ for insulators. Mobility falls with doping (ionised-impurity scattering): more carriers, each slower.', 'ρ = 1/qΣμn'],
      ['Generation and recombination', 'Pairs are generated thermally/optically and recombine after a lifetime τ. Excess carriers Δn decay Δn₀e^{−t/τ} — photodiodes, solar cells and BJT base transit all live here.', 'Δn = Δn₀e^{−t/τ}'],
      ['Hall effect', 'Current + perpendicular B field ⇒ transverse Hall voltage ∝ carrier type and density. The standard lab measurement of n, p and mobility sign (Embedded sensors derive from it too).', 'V_H = IB/(nqt)'],
      ['P–N junction formation', 'Diffusion across the junction leaves ionised dopants: a depletion region with built-in field. Equilibrium V_bi = V_T·ln(N_A N_D/nᵢ²) ≈ 0.7–0.9 V in Si.', 'V_bi ≈ 0.8 V (Si)'],
      ['Depletion width', 'W = √[2ε(V_bi−V)/q · (1/N_A+1/N_D)]: reverse bias widens W (varactor principle), forward shrinks it. W sets junction capacitance C_j ∝ 1/√(V_bi−V).', 'W ∝ √(V_bi−V)'],
      ['Forward and reverse bias', 'Forward (P positive) lowers the barrier: majority carriers flood across (exponential current). Reverse raises it: only minority leakage (I_s) flows until breakdown.', 'fwd barrier ↓ · rev ↑'],
      ['Junction capacitances', 'Depletion capacitance C_j (bias-dependent) plus diffusion capacitance C_d = τ_T·g_m (charge storage in forward conduction). Both limit switching speed — varactors exploit C_j.', 'C_j + τ_T·I/V_T'],
      ['Breakdown mechanisms', 'Zener (tunnelling, <~5 V, negative tempco) vs avalanche (impact ionisation, >~6 V, positive tempco); ~5.5 V ≈ zero tempco reference. Exceeding ratings destroys junctions thermally.', 'Zener <5V · avalanche >6V']
    ],
    2: [
      ['Ideal diode model', 'Open circuit for V<0, short for V≥0 (0.7 V step in practice). The piecewise-linear model (knee + bulk resistance) solves rectifier/regulator problems by inspection.', '0.7 V + r_B'],
      ['Shockley equation', 'I = I_s(e^{V/ηV_T}−1), η≈1 (Si) to 2 (Ge/recombination). One decade of current per ~60 mV at 300 K — the lab’s straight line on log paper.', 'I_s(e^{V/ηV_T}−1)'],
      ['Temperature dependence', 'I_s doubles every ~10 K; at fixed current V_f falls ≈2 mV/K — the basis of diode temperature sensors and the trap in precision biasing.', '≈ −2 mV/K'],
      ['Dynamic resistance', 'Small-signal r_d = ηV_T/I (26 Ω at 1 mA): the local slope of the I–V curve. All small-signal analysis is “replace curve by its tangent”.', 'r_d = ηV_T/I'],
      ['Zener diode and regulation', 'Operated in reverse breakdown at a sharp knee: V_z holds nearly constant over decades of current. Shunt regulators: series R drops excess, Zener absorbs it.', 'V_z const in breakdown'],
      ['Varactor diode', 'Reverse-biased junction whose C_j(V) ∝ 1/√(V_bi+V_R) tunes resonators electronically — voltage-controlled oscillators and old TV tuners.', 'C ∝ 1/√(V_bi+V)'],
      ['LED: light from recombination', 'Forward injection recombines e–h pairs emitting photons hν≈E_g (colour = bandgap: GaAs IR, InGaN blue→white). Efficiency and Vf (1.8–3.2 V by colour) set lighting design.', 'hν = E_g'],
      ['Photodiode', 'Reverse-biased: light-generated carriers make photocurrent ∝ intensity. Fast PIN versions read fibre bits (Comms) and ambient light (Embedded).', 'I_ph ∝ light'],
      ['Tunnel diode', 'Heavily doped junction: quantum tunnelling gives N-shaped I–V with negative-resistance region — oscillators and ultra-fast switching (historical, niche now).', 'negative R region'],
      ['Half-wave rectifier', 'One diode per cycle: V_dc=V_p/π≈0.318V_p, ripple at input frequency, big transformer/capacitor penalty. Teaching baseline and cheap trickle chargers.', 'V_dc = V_p/π'],
      ['Full-wave and bridge rectifiers', 'Centre-tap or bridge folds both halves: V_dc=2V_p/π, ripple at 2f (lab). Bridge needs 4 diodes, no centre-tap transformer; PIV=V_p.', 'V_dc = 2V_p/π'],
      ['RC filter (capacitor-input filter)', 'Capacitor holds the peak, droops between humps: ripple V_r≈I_dc/(f_ripple·C). Size C for acceptable ripple — the first stage of every linear supply.', 'V_r ≈ I/(fC)'],
      ['Clipping and clamping circuits', 'Diode + bias slices waveforms (clipper) or shifts DC level (clamper: capacitor + diode restores peaks). Video/API protection and level shifting are clamper jobs.', 'slice / shift DC'],
      ['Diode datasheet reading', 'I_F(avg), V_RRM (PIV rating with margin), I_FSM (surge), t_rr (reverse recovery — switching loss), P_D. Derating for temperature closes the loop to Unit 1.', 'ratings + derating']
    ],
    3: [
      ['BJT structure and operation', 'NPN: emitter injects electrons, thin base passes >95% to the collector, base current replenishes. PNP mirrors with holes. The middle layer’s thinness IS the transistor gain.', 'α = I_C/I_E ≈ 0.99'],
      ['Current relations', 'I_E = I_C+I_B and I_C = βI_B (β=50–300 typical at a bias point, falling at high current). Two relations define a third: given any two currents, the third follows.', 'β = I_C/I_B'],
      ['Modes of operation', 'Active (BE fwd, BC rev: amplifier), saturation (both fwd: switch ON), cutoff (both rev: switch OFF), reverse-active (rare). Region = junction biases — check both junctions first, always.', 'BE/BC bias table'],
      ['Output characteristics', 'I_C vs V_CE families spaced by I_B: flat active plateaus (Early slope), saturation knee at low V_CE. Q sits at load-line intersection (lab).', 'families of curves'],
      ['Early effect', 'Base widening/narrowing with V_CE modulates effective base width → I_C tilts with V_CE: slope conductance 1/r_o, r_o=V_A/I_C (V_A≈50–150 V).', 'r_o = V_A/I_C'],
      ['Input characteristics', 'I_B vs V_BE: a diode curve shifted by V_CE (Early again). V_BE≈0.7 V at mA currents, tempco −2 mV/K like any Si junction.', 'diode-like + Early'],
      ['Ebers–Moll / transport model', 'I_C = I_S e^{V_BE/V_T}(1−V_CE/V_A): one exponential rules amplification, switch saturation and the input curves alike.', 'I_C = I_S e^{V_BE/V_T}'],
      ['Hybrid-π small-signal model', 'r_π=β/g_m between base-emitter, g_m·v_be current source collector-emitter, r_o across collector. g_m=I_C/V_T. THE design model for CE/CB/CC stages.', 'g_m, r_π, r_o'],
      ['Common-emitter stage', 'Inverting voltage gain −g_m(R_C‖R_L) (−50…−200 typical), moderate input resistance r_π+(β+1)R_E. The default gain stage; emitter resistor trades gain for linearity/stability.', 'A_v = −g_m R_C'],
      ['Common-base stage', 'Input at emitter: gain +g_mR_C (non-inverting), low input resistance 1/g_m, wide bandwidth. RF LNAs and cascodes (CE on CB) use it.', 'A_v = +g_m R_C'],
      ['Common-collector (emitter follower)', 'Output at emitter: gain ≈+1, huge input R, tiny output R≈R_E‖(r_e+R_src/(β+1)). Impedance buffer between stages — never voltage gain, always current.', 'A_v ≈ +1 (buffer)'],
      ['Cascode (CE–CB pair)', 'CE drives CB: high gain of CE with CB’s bandwidth and reverse isolation — the classic RF/low-noise choice, Miller effect suppressed.', 'gain of CE, BW of CB'],
      ['Differential pair (BJT)', 'Two matched BJTs share a tail current: steers current by ΔV_BE; differential gain g_mR_C, common-mode rejection by tail impedance. The op-amp’s front end (Unit 6).', 'ΔI_C = I_EE·tanh(v_d/2V_T)'],
      ['Biasing and bias stability', 'Voltage-divider + emitter resistor: I_C set by (V_B−0.7)/R_E, β-independent to first order. Stability factor S≈(1+R_B/R_E) <10 keeps Q put across β spread and temperature.', 'S ≈ 1 + R_B/R_E'],
      ['High-frequency limits', 'Junction capacitances + transit time ⇒ f_T (unity-gain frequency, 100 MHz–10s GHz by device) and f_β=f_T/β. Gain×frequency stays ~f_T — the device-account version of gain–bandwidth.', 'f_T ≈ const product']
    ],
    4: [
      ['MOS capacitor and inversion', 'Gate oxide on p-type: accumulation → depletion → inversion as V_GS rises past V_th. The inversion layer is the channel — a sheet of electrons the gate summons and controls.', 'flat→depl→invert'],
      ['Threshold voltage V_th', 'V_th = V_FB + 2φ_F + γ√(2φ_F+V_SB): workfunction + surface potential + body term. Sets the digital noise margins and analogue overdrive budgets in everything downstream.', 'V_th ≈ 0.3–0.7 V'],
      ['k and transconductance parameter', 'k = μC_ox(W/L): geometry you choose (W/L) times process you inherit (μC_ox). Doubling W/L doubles current at fixed voltages — sizing is design.', 'k = μC_ox·W/L'],
      ['Triode region', 'V_DS<V_ov: I_D = k[V_ovV_DS − V²_DS/2]. The channel is a voltage-controlled resistor (pass-transistor logic, analogue switches).', 'resistive region'],
      ['Saturation (pinch-off)', 'V_DS≥V_ov: I_D=(k/2)V_ov²(1+λV_DS): current source for amplifiers, with output resistance 1/(λI_D). Lab: parabola boundary.', 'I_D = (k/2)V_ov²'],
      ['MOSFET configurations', 'Common-source (gain −g_mR_D), common-gate, source follower (+1 buffer) mirror the BJT trio with infinite gate resistance and body-effect extras.', 'CS/CG/SF'],
      ['Small-signal parameters', 'g_m = kV_ov = 2I_D/V_ov, r_o = 1/(λI_D), body transconductance g_mb when bulk≠source. Design equations parallel BJT with square-law flavour.', 'g_m = 2I_D/V_ov'],
      ['Body effect', 'V_SB>0 raises V_th (γ term): source followers lose gain, stacked devices shift levels. Discrete parts tie bulk to source — early integrated circuits tied to rail and paid for it.', 'V_th(V_SB)'],
      ['Subthreshold conduction', 'Below V_th current flows exponentially (diffusion over the barrier): slope S≈60–100 mV/decade. “Off” isn’t off: leakage budgets in VLSI and battery life in Embedded.', 'S ≈ 60–90 mV/dec'],
      ['Channel-length modulation', 'λ term: saturation curves tilt up, r_o finite. Circuit consequence: cascodes raise output resistance; mirrors need cascoding for accuracy (analogue ICs).', 'I_D(1+λV_DS)'],
      ['MOSFET as switch (CMOS)', 'NMOS passes good 0s, PMOS good 1s; in parallel/series in inverter wells they make zero-static-power logic (VLSI Unit 2). On-resistance ∝ 1/(V_GS−V_th) sizes speed.', 'R_on ∝ 1/V_ov'],
      ['Scaling and short-channel effects', 'Short channels: velocity saturation (I_D ∝ V_ov not V_ov²), DIBL (V_th shrinks with V_DS), output resistance falls. Modern compact models replace the square law — trends taught by the lab’s curves bending.', 'V_sat era'],
      ['NMOS vs PMOS', 'Electrons mobilise ~2–3× faster than holes: PMOS needs ~2× width for equal drive (inverter sizing, VLSI). Thresholds symmetric magnitudes, polarities opposite.', 'μ_n ≈ 2.5 μ_p'],
      ['Capacitances C_gs, C_gd, C_db', 'Gate overlaps + Miller multiplication (C_gd×gain at input) set f_H of CS stages (Unit 5). Miller effect is the dominant high-frequency fence in most MOSFET amps.', 'Miller: C(1+|A_v|)'],
      ['Power MOSFETs', 'Thick-oxide vertical devices switch amps at 100s of volts (R_DS(on) mΩ, gate charge Q_g). SMPS, motor drives (Embedded) — the MOSFET leaves the signal world here.', 'R_DS(on), Q_g']
    ],
    5: [
      ['Load line and Q-point', 'DC line V_CC=I_CR_C+V_CE intersects I_B curve at Q. Signal swings along the AC load line (R_C‖R_L) through Q. Centre Q for maximum undistorted swing.', 'DC line → AC line'],
      ['Cutoff and saturation clipping', 'Swing hitting either load-line end flattens: cutoff (bottom) vs saturation (top) asymmetry reveals bias error instantly on a scope photo — the lab’s verdicts.', 'clip at ends'],
      ['Voltage-divider bias', 'R1/R2 set V_B≈V_CC·R2/(R1+R2) if divider current ≫ I_B; R_E stabilises. Design: choose I_CQ, V_CEQ mid-supply, R_E for stability vs headroom.', 'V_B divider + R_E'],
      ['Emitter resistor degeneration', 'Unbypassed R_E: gain →−R_C/R_E (set by ratio, precise), linearity and bandwidth up, gain down. Bypassed (with C_E): full g_mR_C gain but f_L rises from C_E impedance.', 'A_v→−R_C/R_E'],
      ['Stability factor and thermal runaway', 'S=dI_C/dI_CO≈1+R_B′/R_E; high S ⇒ collector current walks with temperature ⇒ more heat ⇒ runaway. Emitter degeneration + divider stiffness (S<10) prevent it.', 'S < 10 rule'],
      ['CE small-signal gain', 'A_v=−g_m(R_C‖R_L)·[R_E/(R_E+1/g_m) unbypassed factor]: numbers from g_m (Unit 3) plugged into the bias point — design = choose Q and resistors to hit gain with swing headroom.', '−g_m(R_C‖R_L)'],
      ['Input and output resistance', 'R_in=r_π+(β+1)(R_E‖R_L′), R_out=R_C‖r_o. Loading between stages: previous stage sees R_in as its load — cascaded gains multiply only with loading accounted.', 'stage interfaces'],
      ['Multistage amplification', 'Direct/RC/transformer coupling chains gain blocks; total gain = product, bandwidth shrinks (f_H of cascaded stages), DC levels must be re-biased or AC-coupled between stages.', 'gains multiply'],
      ['Low-frequency response', 'Coupling/bypass caps: each contributes a high-pass pole f_L=1/(2πRC_eq). Below f_L gain falls 20 dB/dec per cap and phase leads — audio 20 Hz fence lives here (lab).', '−20 dB/dec below f_L'],
      ['High-frequency response', 'Junction/load caps form low-pass poles; Miller C_gd/C_μ at input dominates CE/CS. f_H=1/(2πR_eqC_eq); above it −20 dB/dec and phase lag (lab).', '−20 dB/dec above f_H'],
      ['Gain–bandwidth product', 'For a compensated amplifier A_mid×BW = GBP (constant): trade gain for bandwidth on one hyperbola. Op-amp GBP (Unit 6) is the chip version.', 'A×BW = const'],
      ['Distortion mechanisms', 'Q off-centre (clip), exponential curvature (crossover/harmonic), slewing (large-signal C·dV/dt demand): THD readings diagnose which — harmonic analysis from Signals Unit 3.', 'THD diagnosis'],
      ['Differential amplifier stage', 'Subtracts inputs, rejects common mode by CMRR = A_d/A_cm (tail impedance). First stage of every op-amp; single-ended vs differential output variants trade swing for simplicity.', 'CMRR = A_d/A_cm'],
      ['Power amplifier classes (concept)', 'Class A (always conducting, ≤50%), B (half-cycle, theoretical 78%), AB (small idle bias: hi-fi standard), D (switching ~90%+: modern audio/car amps). Efficiency vs distortion is the axis.', 'A · AB · B · D']
    ],
    6: [
      ['The ideal op-amp', 'Infinite gain/bandwidth, zero offsets: virtual short (V+=V− in linear operation) and zero input currents. Golden rules solve 90% of circuits in two lines.', 'V+ = V− · I+ = I− = 0'],
      ['Inverting configuration', 'A_v=−R_f/R_1, V− is virtual earth. Summing amps stack inputs through resistors; current-to-voltage (transimpedance) reads photodiodes.', 'A_v = −R_f/R_1'],
      ['Non-inverting configuration', 'A_v=1+R_f/R_1, input at high-Z +. Voltage followers (buffer) are the R_f=0 case — impedance bridges everywhere (lab).', 'A_v = 1+R_f/R_1'],
      ['Differential and instrumentation amps', 'Three-op-amp/one-chip INA: difference gain set by one resistor, CMRR 90–120 dB. Bridge sensors (strain, thermocouple) amplified without drowning in common-mode.', 'CMRR 100 dB+'],
      ['Integrator and differentiator', 'C in feedback: V_o=−(1/RC)∫V_in (Σ integrators, servo loops); swapped: differentiator (noisy — practical versions band-limit). Analog computation’s two verbs.', '∫ and d/dt'],
      ['Comparators and Schmitt trigger', 'Open-loop op-amp = comparator; positive feedback (Schmitt) adds hysteresis window ±βV_sat killing chatter on noisy crossings — thermostats, debounce, ADC preludes.', 'hysteresis window'],
      ['Real op-amp non-idealities', 'Finite GBW, slew rate SR (V/µs: undistorted f_max=SR/2πV_p), input offset mV, bias currents pA–µA, saturation ±(rail−1.5 V). Datasheet reading = checking which idealisation breaks first.', 'SR, GBW, V_os'],
      ['Active filters', 'Op-amp + RC in Sallen–Key/Multiple-feedback topologies realise Butterworth/Chebyshev responses (DSP designs IIR digitally; analogue still rules the anti-alias front end).', 'Sallen–Key LPF'],
      ['Negative feedback benefits', 'Gain accuracy (loop gain), bandwidth ×(1+loop gain), distortion ÷(1+loop gain), impedances transformed. The price: stability — phase margin (Control subject) guards it.', 'gain↓× errors↓'],
      ['555 timer astable/monostable', 'Two comparators + latch + discharge transistor: astable f=1.44/((R_A+2R_B)C), monostable one-shot T=1.1RC. Blinkers, PWM seedlings, debounce — the little chip that clocks hobbyists’ first projects.', 'f = 1.44/((R_A+2R_B)C)'],
      ['Barkhausen criterion', 'Oscillation sustains iff loop gain |Aβ|=1 at total phase 360° (0° mod 2π). >1 starts, nonlinearity trims to =1 (lab envelope).', '|Aβ|=1, ∠=2πn'],
      ['RC oscillators (Wien, phase-shift)', 'Wien bridge: f=1/(2πRC) with R1=2R2 gain condition — ultra-low distortion sine sources. Phase-shift networks (3×RC) teach phase accumulation plainly.', 'f = 1/2πRC'],
      ['LC oscillators (Hartley, Colpitts, crystal)', 'Tank LC sets f=1/(2π√LC); tapped inductors (Hartley) or capacitors (Colpitts). Quartz crystal’s mechanical Q (≈10⁵) pins frequency to ppm — the clock in every Embedded system.', 'Q_crystal ≈ 10⁵']
    ]
  },
  quiz: [
    { u: 1, c: '#f08ac0', q: 'Depletion width of an abrupt Si junction (N_A=N_D=10¹⁷/cm³, V=0) is roughly…', opts: ['10 nm', '0.1 µm (≈ √(2ε·0.8/q·(2/10²³)) m)', '10 µm', '1 mm'], a: 1, why: 'W=√[2ε(V_bi)/q·(1/N_A+1/N_D)] ≈ 0.13 µm at 10¹⁷ doping — narrow because heavy doping squeezes the space-charge region. The junction lab’s W readout uses this formula.' },
    { u: 2, c: '#f0a45c', q: 'A diode’s forward voltage at fixed 1 mA falls with temperature by about…', opts: ['+2 mV/K', '−2 mV/K', '−60 mV/K', '0'], a: 1, why: 'I_s doubles every ~10 K, so V_f at fixed I drops ≈2 mV/K — exploited in temperature sensors, feared in bias circuits (Shockley lab).' },
    { u: 3, c: '#7dd3e0', q: 'In active mode, collector current of a BJT is set mainly by…', opts: ['V_CE', 'I_B (I_C=βI_B), nearly independent of V_CE', 'R_C alone', 'Supply voltage alone'], a: 1, why: 'Flat output-characteristic plateaus: I_C≈βI_B until saturation knee. The load-line lab shows Q sliding along the chosen curve, not setting its height.' },
    { u: 4, c: '#b49ae0', q: 'A MOSFET with V_GS<V_th but V_DS large still passes…', opts: ['Full saturation current', 'Zero current — ideal', 'Exponentially small subthreshold leakage', 'Gate current'], a: 2, why: 'Subthreshold diffusion current ~60–90 mV/decade — the leakage that dominates modern standby power (transfer-curve lab).' },
    { u: 5, c: '#7de0a3', q: 'A CE stage clips the positive humps of output. Q is biased…', opts: ['At cutoff', 'Near saturation (V_CEQ too small)', 'Perfectly centred', 'In triode (MOSFET)'], a: 1, why: 'Positive output swing drives toward saturation; if Q sits near the knee it flattens ascending peaks. The bias lab’s R_C slider demonstrates both clip directions.' },
    { u: 6, c: '#f08a5c', q: 'Loop gain |Aβ| = 0.9 at the oscillation frequency (360° phase). The circuit…', opts: ['Oscillates steadily', 'Amplitude decays 10% per round-trip — dies out', 'Explodes', 'Produces square waves'], a: 1, why: 'Barkhausen needs exactly 1 to sustain; <1 loses energy each cycle (oscillator lab envelope). >1 grows until nonlinearity trims it to 1.' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#f08ac0';
  var VT = 0.02585;

  /* ---------- HERO: sweeping operating point ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      var ax = L.axes(g, { l: 42, r: 16, t: 18, b: 28 }, 0, 4, 0, 12);
      // diode exponential faint
      L.trace(g, ax, function (v) { return Math.min(11, 0.002 * Math.exp(v / 0.09)); }, 0, 4, 'rgba(125,211,224,0.4)', 1.6, 220);
      // BJT-like saturating families
      [18, 36, 54].forEach(function (ib, fi) {
        L.trace(g, ax, function (v) { return (ib / 5) * (1 - Math.exp(-v / 0.7)) * 0.32; }, 0, 4, fi === 1 ? ACC : 'rgba(240,138,192,0.4)', fi === 1 ? 2.4 : 1.4, 140);
      });
      var ph = (Math.sin(t * 0.5) + 1) / 2;
      var vx = 0.4 + ph * 3.2;
      var vy = Math.min(11, 0.002 * Math.exp(vx / 0.09));
      g.c.strokeStyle = C.amber; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(vx), ax.m.t); g.c.lineTo(ax.X(vx), ax.Y(0)); g.c.stroke(); g.c.setLineDash([]);
      L.dot(g, ax.X(vx), ax.Y(vy), 4.5, C.amber);
      L.label(g.c, 'exp diode (cyan) · I_C families (pink)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, 'V = ' + L.fmt(vx, 2) + ' V · I = ' + (vy >= 9.95 ? '≫' : L.fmt(vy, 2)) + ' mA', ax.X(vx) + 8, ax.Y(vy) - 10, C.amber);
      L.label(g.c, 'V →', ax.m.l + ax.pw - 24, g.H - 8, C.mut);
      L.label(g.c, 'I', ax.m.l - 8, ax.m.t + 12, C.mut);
    });
  });

  /* ---------- U1: ni vs T ---------- */
  L.safe('u1-ni', function () {
    var cv = $('u1Cv'); if (!cv) return;
    function ni(T, Eg0, n0) {
      // anchored: ni(300K)=n0 for Si 1.5e10, Ge 2.4e13; Eg(T) approx linear shrink
      var Eg = Eg0 - 0.00027 * (T - 300);
      var k = 8.617e-5;
      return n0 * Math.pow(T / 300, 1.5) * Math.exp(-Eg / (2 * k * T) + Eg0 / (2 * k * 300));
    }
    function draw() {
      var T = L.val('u1Temp', 300);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 52, r: 14, t: 16, b: 26 }, 200, 600, 8, 19);
      function logNi(Tv, Eg0, n0) { return Math.log10(Math.max(1, ni(Tv, Eg0, n0))); }
      L.trace(g, ax, function (Tv) { return logNi(Tv, 1.12, 1.5e10); }, 200, 600, ACC, 2.4, 200);
      L.trace(g, ax, function (Tv) { return logNi(Tv, 0.66, 2.4e13); }, 200, 600, C.cyan, 2, 200);
      L.dot(g, ax.X(T), ax.Y(logNi(T, 1.12, 1.5e10)), 4.5, ACC);
      L.dot(g, ax.X(T), ax.Y(logNi(T, 0.66, 2.4e13)), 4.5, C.cyan);
      L.label(g.c, 'log₁₀ nᵢ (cm⁻³) — Si pink · Ge cyan', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, 'T = ' + Math.round(T) + ' K', ax.X(T) - 20, ax.m.t + 26, ACC);
      L.setText('u1NiSi', L.fmtE(ni(T, 1.12, 1.5e10)));
      L.setText('u1NiGe', L.fmtE(ni(T, 0.66, 2.4e13)));
      L.setText('u1Eg', L.fmt(1.12 - 0.00027 * (T - 300), 2) + ' eV');
      var nis = ni(T, 1.12, 1.5e10);
      L.setText('u1Regime', nis > 1e14 ? 'intrinsic!' : (nis > 1e12 ? 'leaky' : 'extrinsic OK'));
    }
    L.bindRange('u1Temp', 'u1TempVal', function (v) { return Math.round(v) + ' K'; }, draw);
  });

  /* ---------- U1: junction energetics ---------- */
  L.safe('u1-junction', function () {
    var cv = $('u1bCv'); if (!cv) return;
    function draw() {
      var Na = Math.pow(10, L.val('u1Na', 17)), Nd = Math.pow(10, L.val('u1Nd', 17));
      var ni = 1.5e10, VT = 0.02585;
      var Vbi = VT * Math.log(Na * Nd / (ni * ni));
      var eps = 11.7 * 8.854e-14; // F/cm
      var q = 1.602e-19;
      var Wcm = Math.sqrt(2 * eps * Vbi / q * (1 / Na + 1 / Nd));
      var Wum = Wcm * 1e4;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 30, r: 14, t: 22, b: 26 }, -3, 3, -1.6, 1.6);
      var xE = 0.7; // depletion half-extent visual, shrinks with doping
      var wVis = L.clamp(1.1 / Math.sqrt((Na * Nd) ** 0.25 / 1e17 + 0.25), 0.25, 1.4);
      function band(t, off) {
        var s = 0.5 * (1 + Math.tanh(t / Math.max(0.12, wVis / 2)));
        return off + (t < -wVis ? Vbi / 2 : (t > wVis ? -Vbi / 2 : Vbi / 2 * (1 - 2 * (t + wVis) / (2 * wVis))));
      }
      L.trace(g, ax, function (t) { return band(t, 0.45); }, -3, 3, C.cyan, 2.2, 240);
      L.trace(g, ax, function (t) { return band(t, -0.45); }, -3, 3, ACC, 2.2, 240);
      L.label(g.c, 'E_C', ax.m.l + 4, ax.Y(band(-3, 0.45)) - 6, C.cyan);
      L.label(g.c, 'E_V', ax.m.l + 4, ax.Y(band(-3, -0.45)) + 16, ACC);
      L.label(g.c, 'P-side (acceptors)', ax.m.l + 4, g.H - 26, C.cyan);
      L.label(g.c, 'N-side (donors)', ax.m.l + ax.pw - 110, g.H - 26, C.amber);
      g.c.strokeStyle = 'rgba(240,164,92,0.6)'; g.c.setLineDash([3, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(-wVis), ax.m.t); g.c.lineTo(ax.X(-wVis), ax.m.t + ax.ph); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(ax.X(wVis), ax.m.t); g.c.lineTo(ax.X(wVis), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'depletion', ax.X(0), ax.m.t + 12, C.amber, 'center');
      L.setText('u1Vbi', L.fmt(Vbi, 2) + ' V');
      L.setText('u1W', L.fmt(Wum, 2) + ' µm');
    }
    function p10(v) { return '10' + sup(Math.round(v * 2) / 2) + ' /cm³'; }
    function sup(x) {
      var map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '.': '·' };
      return String(x).split('').map(function (c) { return map[c] || c; }).join('');
    }
    L.bindRange('u1Na', 'u1NaVal', p10, draw);
    L.bindRange('u1Nd', 'u1NdVal', p10, draw);
  });

  /* ---------- U2: Shockley ---------- */
  L.safe('u2-shockley', function () {
    var cv = $('u2Cv'); if (!cv) return;
    function draw() {
      var Is = Math.pow(10, L.val('u2Is', -14));
      var T = L.val('u2Temp', 300);
      var Vt = 8.617e-5 * T;
      function I(V) { return Is * (Math.exp(V / Vt) - 1); }
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 52, r: 14, t: 16, b: 26 }, -0.4, 1.0, -15, 0.5);
      // log10(|I|) positive branch
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      for (var i = 0; i <= 260; i++) {
        var v = i / 260;
        var li = Math.log10(Math.max(1e-16, Math.abs(I(v))));
        var px = ax.X(v), py = ax.Y(L.clamp(li, -15, 0.5));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      var Vf = Vt * Math.log(1e-3 / Is + 1);
      L.dot(g, ax.X(Vf), ax.Y(-3), 4.5, C.amber);
      L.label(g.c, '1 mA @ ' + L.fmt(Vf, 2) + ' V', ax.X(Vf) + 8, ax.Y(-3) + 4, C.amber);
      L.label(g.c, 'log₁₀|I| (I in A) vs V — straight line = exponential', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u2Vf', L.fmt(Vf, 2) + ' V');
      L.setText('u2Slope', L.fmt(2.303 * Vt * 1000, 0) + ' mV');
      L.setText('u2Rd', L.fmt(Vt / 1e-3, 1) + ' Ω');
      L.setText('u2Tc', '≈ −2 mV/K');
    }
    L.bindRange('u2Is', 'u2IsVal', function (v) { return '10' + supI(Math.round(v)) + ' A'; }, draw);
    L.bindRange('u2Temp', 'u2TempVal', function (v) { return Math.round(v) + ' K'; }, draw);
    function supI(x) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(x).split('').map(function (c) { return m[c] || c; }).join(''); }
  });

  /* ---------- U2: rectifiers ---------- */
  L.safe('u2-rect', function () {
    var cv = $('u2bCv'); if (!cv) return;
    var mode = 'half';
    function draw() {
      var Vp = L.val('rectVp', 12);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 42, r: 14, t: 16, b: 26 }, 0, 8, -Vp * 1.25, Vp * 1.25);
      L.trace(g, ax, function (t) { return Vp * Math.sin(t * Math.PI); }, 0, 8, 'rgba(243,237,228,0.4)', 1.6, 300);
      var drop = mode === 'bridge' ? 1.4 : 0.7;
      function out(t) {
        var v = Vp * Math.sin(t * Math.PI);
        if (mode === 'half') return v > drop ? v - drop : 0;
        return Math.abs(v) > drop ? Math.abs(v) - drop : 0;
      }
      L.trace(g, ax, out, 0, 8, ACC, 2.6, 340);
      L.label(g.c, 'input grey · output pink', ax.m.l + 2, ax.m.t + 12, C.mut);
      var sampler = [];
      for (var i = 0; i < 800; i++) sampler.push(out(8 * i / 800));
      var dc = sampler.reduce(function (a, b) { return a + b; }, 0) / sampler.length;
      var rms = Math.sqrt(sampler.reduce(function (a, b) { return a + b * b; }, 0) / sampler.length);
      L.setText('rectVdc', L.fmt(dc, 1) + ' V');
      L.setText('rectVrms', L.fmt(rms, 1) + ' V');
      L.setText('rectRip', mode === 'half' ? '50 Hz' : '100 Hz');
      L.setText('rectDrop', L.fmt(drop, 1) + ' V');
    }
    L.seg('data-rect', function (v) { mode = v; draw(); });
    L.bindRange('rectVp', 'rectVpVal', function (v) { return L.fmt(v, 0) + ' V'; }, draw);
  });

  /* ---------- U3: output characteristics ---------- */
  L.safe('u3-out', function () {
    var cv = $('u3Cv'); if (!cv) return;
    var beta = 100, Vcc = 12;
    function draw() {
      var Ib = L.val('u3Ib', 40);
      var RcK = L.val('u3Rc', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0, 12, 0, 12);
      [20, 40, 60, 80, 100].forEach(function (ib) {
        var hot = Math.abs(ib - Ib) < 3;
        L.trace(g, ax, function (v) {
          var icSat = beta * ib / 1000 * 1.0; // mA
          return Math.min(icSat, Math.max(0, (v - 0.25) * icSat / 0.6)) * (1 + v * 0.004);
        }, 0, 12, hot ? ACC : 'rgba(125,211,224,0.4)', hot ? 2.6 : 1.3, 160);
      });
      var IcA = beta * Ib / 1000;
      // load line
      g.c.strokeStyle = C.amber; g.c.lineWidth = 2; g.c.setLineDash([5, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(0), ax.Y(Math.min(11.8, Vcc / RcK))); g.c.lineTo(ax.X(Vcc), ax.Y(0)); g.c.stroke(); g.c.setLineDash([]);
      var VceQ = Math.max(0.3, Vcc - IcA * RcK);
      var IcQ = IcA;
      if (Vcc - IcA * RcK < 0.3) { VceQ = 0.3; IcQ = (Vcc - 0.3) / RcK; }
      L.dot(g, ax.X(VceQ), ax.Y(IcQ), 5, C.amber);
      L.label(g.c, 'Q', ax.X(VceQ) + 8, ax.Y(IcQ) - 8, C.amber, 'left', 12);
      L.label(g.c, 'I_C vs V_CE (mA) · load line amber dashed', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u3Ic', L.fmt(IcQ, 2) + ' mA');
      L.setText('u3Vce', L.fmt(VceQ, 2) + ' V');
      L.setText('u3Region', VceQ < 0.6 ? 'Saturation' : 'Active ✓');
      L.setText('u3Beta', String(beta));
    }
    L.bindRange('u3Ib', 'u3IbVal', function (v) { return Math.round(v) + ' µA'; }, draw);
    L.bindRange('u3Rc', 'u3RcVal', function (v) { return L.fmt(v, 2) + ' kΩ'; }, draw);
  });

  /* ---------- U3: input char + hybrid pi ---------- */
  L.safe('u3-in', function () {
    var cv = $('u3bCv'); if (!cv) return;
    var beta = 100, VA = 100;
    function draw() {
      var Ic = L.val('u3IcQ', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0.4, 1.0, 0, 60);
      [0, 5, 10].forEach(function (vce, idx) {
        var kk = idx === 1 ? C.amber : C.cyan;
        g.c.strokeStyle = kk; g.c.lineWidth = idx === 1 ? 2 : 1.3; g.c.beginPath();
        for (var i = 0; i <= 160; i++) {
          var v = 0.4 + 0.6 * i / 160;
          var ib = Math.exp((v - 0.72) / VT) * (Ic / beta) * Math.exp(-(v - 0.72) / VT + (v - 0.72) / VT) ;
          ib = (Ic * 1000 / beta) * Math.exp((v - 0.72) / VT) / Math.exp((0.72 - 0.72) / VT) * 0.001;
          ib = (Ic / beta) * Math.pow(10, (v - 0.72) / 0.06) * (1 + vce * 0.0004);
          var px = ax.X(v), py = ax.Y(L.clamp(ib * 1000, 0, 60));
          if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        }
        g.c.stroke();
      });
      L.label(g.c, 'I_B (µA) vs V_BE — diode curve, Early-shifted', ax.m.l + 2, ax.m.t + 12, C.mut);
      var gm = Ic / 1000 / VT;
      var rpi = beta / gm;
      var ro = VA / (Ic / 1000);
      L.setText('u3Gm', L.fmt(gm * 1000, 0) + ' mS');
      L.setText('u3Rpi', L.fmt(rpi / 1000, 1) + ' kΩ');
      L.setText('u3Ro', L.fmt(ro / 1000, 0) + ' kΩ');
      var gain = gm * Math.min(2000, Math.min(ro, 2000));
      L.setText('u3Gain', '≈ −' + L.fmt(Math.min(400, gain), 0));
    }
    L.bindRange('u3IcQ', 'u3IcQVal', function (v) { return L.fmt(v, 1) + ' mA'; }, draw);
  });

  /* ---------- U4: drain characteristics ---------- */
  L.safe('u4-drain', function () {
    var cv = $('u4Cv'); if (!cv) return;
    var k = 0.5; // mA/V^2 (k/2 in sat formula: use Id_sat = 0.5*k*Vov^2)
    function draw() {
      var Vgs = L.val('u4Vgs', 2.5), Vth = L.val('u4Vth', 0.8);
      var Vov = Math.max(0, Vgs - Vth);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0, 5, 0, 6);
      function Id(vds, vov) {
        if (vov <= 0) return 0;
        if (vds < vov) return k * (vov * vds - vds * vds / 2);
        return 0.5 * k * vov * vov * (1 + 0.01 * vds);
      }
      [0.4, 0.9, 1.4, 1.9].forEach(function (vovF) {
        var vov = Math.max(0.01, vovF);
        var hot = Math.abs(vovF - Vov) < 0.26;
        L.trace(g, ax, function (v) { return Id(v, vov); }, 0, 5, hot ? ACC : 'rgba(180,154,224,0.45)', hot ? 2.6 : 1.4, 180);
        L.label(g.c, 'Vov=' + vovF, ax.m.l + ax.pw - 52, ax.Y(Id(5, vov)) + 3, hot ? ACC : C.mut);
      });
      // saturation boundary parabola (Vds=Vov curve): parametric points
      g.c.strokeStyle = C.amber; g.c.setLineDash([4, 4]); g.c.lineWidth = 1.6; g.c.beginPath();
      for (var i = 0; i <= 80; i++) {
        var vov2 = 4 * i / 80;
        var px = ax.X(vov2), py = ax.Y(Id(vov2, vov2));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'pinch-off boundary (dashed)', ax.m.l + 60, ax.m.t + 26, C.amber);
      var Id2 = Id(2, Vov);
      L.dot(g, ax.X(2), ax.Y(Id2), 4.5, C.amber);
      L.label(g.c, 'probe V_DS=2V', ax.X(2) + 6, ax.Y(Id2) - 8, C.amber);
      L.label(g.c, 'I_D (mA) vs V_DS (V)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u4Region', Vov <= 0 ? 'OFF' : (2 < Vov ? 'Triode' : 'Saturation'));
      L.setText('u4Idsat', '½kVov² = ' + L.fmt(0.5 * k * Vov * Vov, 2) + ' mA');
      L.setText('u4Gm', Vov > 0 ? L.fmt(k * Vov, 2) + ' mS' : '0');
      L.setText('u4Vov', L.fmt(Vov, 1) + ' V');
    }
    L.bindRange('u4Vgs', 'u4VgsVal', function (v) { return L.fmt(v, 1) + ' V'; }, draw);
    L.bindRange('u4Vth', 'u4VthVal', function (v) { return L.fmt(v, 1) + ' V'; }, draw);
  });

  /* ---------- U4: transfer curve ---------- */
  L.safe('u4-transfer', function () {
    var cv = $('u4bCv'); if (!cv) return;
    function draw() {
      var k = L.val('u4k', 0.4);
      var Vth = 0.8;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0, 3.5, 0, 3);
      function Id(vgs) {
        if (vgs < Vth - 0.25) return Math.pow(10, -4 + (vgs - (Vth - 0.25)) / 0.07);
        if (vgs < Vth) return Math.pow(10, -1.5) * Math.exp((vgs - Vth) / 0.06);
        return 0.5 * k * Math.pow(vgs - Vth, 2) + 0.01;
      }
      L.trace(g, ax, Id, 0, 3.5, ACC, 2.6, 260);
      g.c.strokeStyle = C.amber; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(Vth), ax.m.t); g.c.lineTo(ax.X(Vth), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'V_th', ax.X(Vth) + 5, ax.m.t + 12, C.amber);
      L.label(g.c, 'subthreshold (exp) | square law', ax.m.l + 2, ax.m.t + 12, C.mut);
      var atPoint = 0.5 * k * Math.pow(2 * Vth - Vth, 2);
      var gm = k * Vth;
      L.setText('u4IdVal', L.fmt(atPoint, 2) + ' mA');
      L.setText('u4Eff', L.fmt(gm / Math.max(0.001, atPoint) , 2) + ' /V');
    }
    L.bindRange('u4k', 'u4kVal', function (v) { return L.fmt(v, 2) + ' mA/V²'; }, draw);
  });

  /* ---------- U5: CE bias / clipping ---------- */
  L.safe('u5-bias', function () {
    var cv = $('u5Cv'); if (!cv) return;
    var beta = 100, Vcc = 12, IbQ = 40e-6;
    function draw() {
      var RcK = L.val('u5Rc', 2);
      var dIb = L.val('u5Vin', 20);
      var IcQ = beta * IbQ * 1000; // mA
      var VceQ = Vcc - IcQ * RcK;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0, 12, 0, 13);
      [20, 40, 60, 80].forEach(function (ib) {
        var hot = ib === 40;
        L.trace(g, ax, function (v) {
          var ic = beta * ib / 1000;
          return Math.min(ic, Math.max(0, (v - 0.3) * ic / 0.7)) * (1 + v * 0.004);
        }, 0, 12, hot ? ACC : 'rgba(125,211,224,0.4)', hot ? 2.4 : 1.3, 160);
      });
      g.c.strokeStyle = C.amber; g.c.lineWidth = 2; g.c.setLineDash([5, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(0), ax.Y(Math.min(12.5, Vcc / RcK))); g.c.lineTo(ax.X(Vcc), ax.Y(0)); g.c.stroke(); g.c.setLineDash([]);
      // signal swing along load line
      var dIc = beta * dIb / 1000;
      var icHi = IcQ + dIc, icLo = Math.max(0, IcQ - dIc);
      var vHi = Vcc - icLo * RcK, vLo = Math.max(0.3, Vcc - icHi * RcK);
      var clippedHi = icLo < 0.01, clippedLo = (Vcc - icHi * RcK) < 0.3;
      g.c.strokeStyle = C.pink; g.c.lineWidth = 4;
      g.c.beginPath();
      g.c.moveTo(ax.X(L.clamp(vLo, 0, 12)), ax.Y(Math.min(12.5, icHi)));
      g.c.lineTo(ax.X(L.clamp(Math.max(vLo, vHi), 0, 12)), ax.Y(L.clamp(icLo, 0, 12.5)));
      g.c.stroke();
      L.dot(g, ax.X(L.clamp(VceQ, 0, 12)), ax.Y(L.clamp(IcQ, 0, 12.5)), 5, C.amber);
      L.label(g.c, 'signal swing (pink) along AC load line', ax.m.l + 2, ax.m.t + 12, C.mut);
      var swing = Math.abs(vHi - vLo);
      L.setText('u5Ic', L.fmt(IcQ, 1) + ' mA');
      L.setText('u5Vce', L.fmt(VceQ, 1) + ' V');
      L.setText('u5Swing', L.fmt(swing, 1) + ' V p-p');
      L.setText('u5Verdict', (clippedHi || clippedLo) ? ((VceQ < 2.5) ? 'Saturation clipping' : 'Cutoff clipping') : 'Linear ✓');
    }
    L.bindRange('u5Rc', 'u5RcVal', function (v) { return L.fmt(v, 2) + ' kΩ'; }, draw);
    L.bindRange('u5Vin', 'u5VinVal', function (v) { return Math.round(v) + ' µA'; }, draw);
  });

  /* ---------- U5: bandwidth ---------- */
  L.safe('u5-bw', function () {
    var cv = $('u4bCv2'); if (!cv) return;
    function draw() {
      var C1 = L.val('u5C1', 10);
      var CL = L.val('u5CL', 50);
      var fL = 1 / (2 * Math.PI * 10000 * C1 * 1e-6);
      var fH = 1 / (2 * Math.PI * 2000 * CL * 1e-12);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 48, r: 14, t: 16, b: 26 }, 0, 7, -90, 10);
      function gainDb(logf) {
        var f = Math.pow(10, logf);
        var lo = 1 / Math.sqrt(1 + Math.pow(fL / f, 2));
        var hi = 1 / Math.sqrt(1 + Math.pow(f / fH, 2));
        return 20 * Math.log10(Math.max(1e-4, lo * hi)) - 40;
      }
      L.trace(g, ax, gainDb, 0, 7, ACC, 2.6, 260);
      [Math.log10(fL), Math.log10(fH)].forEach(function (lf) {
        if (lf > 0 && lf < 7) {
          g.c.strokeStyle = C.amber; g.c.setLineDash([4, 4]);
          g.c.beginPath(); g.c.moveTo(ax.X(lf), ax.m.t); g.c.lineTo(ax.X(lf), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
        }
      });
      L.label(g.c, '|Aᵥ| dB vs log f  (corners dashed)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, 'f_L', ax.X(Math.log10(Math.max(1, fL))) - 8, ax.m.t + ax.ph - 4, C.amber);
      L.label(g.c, 'f_H', ax.X(Math.min(7, Math.log10(Math.max(10, fH)))) - 8, ax.m.t + ax.ph - 4, C.amber);
      L.setText('u5FL', L.fmt(fL, fL < 10 ? 1 : 0) + ' Hz');
      L.setText('u5FH', fH >= 1e6 ? L.fmt(fH / 1e6, 2) + ' MHz' : Math.round(fH) + ' Hz');
      L.setText('u5Gain', '−40 dB (×100)');
    }
    L.bindRange('u5C1', 'u5C1Val', function (v) { return L.fmt(v, 0) + ' µF'; }, draw);
    L.bindRange('u5CL', 'u5CLVal', function (v) { return Math.round(v) + ' pF'; }, draw);
  });

  /* ---------- U6: non-inverting op-amp ---------- */
  L.safe('u6-opamp', function () {
    var cv = $('u6Cv'); if (!cv) return;
    function draw() {
      var R1 = L.val('u6R1', 1), Rf = L.val('u6Rf', 9);
      var A = 1 + Rf / R1;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0, 6, -16, 16);
      L.trace(g, ax, function (t) { return 1.2 * Math.sin(t * 2.2); }, 0, 6, C.cyan, 2, 260);
      L.trace(g, ax, function (t) { return L.clamp(A * 1.2 * Math.sin(t * 2.2), -13, 13); }, 0, 6, ACC, 2.6, 300);
      g.c.strokeStyle = 'rgba(224,122,106,0.55)'; g.c.setLineDash([4, 4]);
      [13, -13].forEach(function (v) {
        g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(v)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(v)); g.c.stroke();
      });
      g.c.setLineDash([]);
      L.label(g.c, 'rails ±13 V dashed', ax.m.l + ax.pw - 120, ax.Y(13) - 6, '#f0937d');
      L.label(g.c, 'input cyan · output pink', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u6Gain', '×' + L.fmt(A, 1));
      var pk = A * 1.2;
      L.setText('u6Vout', L.fmt(Math.min(pk, 13), 1) + ' V pk');
      L.setText('u6Clip', pk > 13 ? 'YES — clipped' : 'no');
    }
    L.bindRange('u6R1', 'u6R1Val', function (v) { return L.fmt(v, 1) + ' kΩ'; }, draw);
    L.bindRange('u6Rf', 'u6RfVal', function (v) { return L.fmt(v, 1) + ' kΩ'; }, draw);
  });

  /* ---------- U6: Barkhausen ---------- */
  L.safe('u6-bark', function () {
    var cv = $('u6bCv'); if (!cv) return;
    function draw() {
      var loop = L.val('u6Loop', 1.05);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 10, -5, 5);
      function env(t) {
        var e = Math.pow(loop, t * 2.2);
        if (loop > 1) e = 3.2 * (e / (e + 2.2)); // saturating growth
        else e = 2.2 * e;
        return e;
      }
      L.trace(g, ax, function (t) { return env(t) * Math.sin(t * 14); }, 0, 10, ACC, 2.4, 320);
      L.trace(g, ax, function (t) { return -env(t) * Math.sin(t * 14); }, 0, 10, 'rgba(240,138,192,0.35)', 1.4, 320);
      L.label(g.c, 'amplitude envelope ∝ |Aβ|^(cycles)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u6Env', loop < 0.99 ? 'Decays — dies out' : (loop > 1.01 ? 'Grows → saturates steady' : 'Sustains (marginal)'));
      L.setText('u6Law', 'A(t) ∝ ' + L.fmt(loop, 2) + '^(t/T)');
    }
    L.bindRange('u6Loop', 'u6LoopVal', function (v) { return L.fmt(v, 2); }, draw);
  });
})();
