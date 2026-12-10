/**
 * Control Systems: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'control-done-v1', short: 'Control', unitWord: 'Unit',
  unitNames: ['Feedback & Modelling', 'Time-Response Analysis', 'Stability, Routh & Root Locus', 'Bode & Nyquist', 'Compensation & PID', 'State Space & Digital Control'],
  hours: [9, 10, 10, 10, 9, 9],
  topics: {
    1: [
      ['Open-loop vs closed-loop systems', 'Open loop: input drives output blindly (toaster timer). Closed loop: output is measured and fed back to correct errors (thermostat). Feedback trades raw gain for accuracy, speed and disturbance rejection.', 'measure → compare → correct'],
      ['Feedback connections: negative vs positive', 'Negative feedback (subtract error) stabilises and linearises; positive feedback regenerates (oscillators, Schmitt triggers — Devices). Sign at the summing junction decides the personality.', 'negative stabilises'],
      ['Transfer function concept', 'G(s)=Y(s)/X(s) with zero initial conditions: Laplace (Signals U5) turns ODEs into fractions whose poles/zeros encode all behaviour. Blocks multiply in cascade, add in parallel.', 'G(s) = Y/X'],
      ['Block diagram reduction', 'Series: product; parallel: sum; feedback: G/(1±GH). Moving take-off points/summing junctions simplifies messy loop diagrams systematically — algebra, not insight.', 'series/parallel/feedback'],
      ['Signal-flow graphs & Mason’s gain', 'Nodes+branches version of block diagrams; Mason’s formula Δ=1−ΣL₁+ΣL₂−… computes overall gain by loop enumerations. One formula replaces pages of reduction.', 'Mason’s gain formula'],
      ['Sensitivity function', 'S=1/(1+GH): fractional output change per fractional plant change. |GH|≫1 in-band ⇒ S≈0: feedback makes performance plant-independent (lab’s settling values).', 'S = 1/(1+GH)'],
      ['Effect of feedback on gain & bandwidth', 'Closed-loop gain ≈1/H (set by feedback network), bandwidth widens by (1+loop gain) — gain–bandwidth conservation (Devices U5). Precision bought with excess gain.', 'A_cl·BW ≈ const'],
      ['Modelling mechanical systems', 'F=ma, spring k·x, damper b·ẋ → m·ẍ+b·ẋ+kx=F(s) in Laplace: mass=integrator pair, damper=first derivative, spring=position. Force↔voltage analogies map circuits to mechanics.', 'm s² + b s + k'],
      ['Modelling electrical systems', 'KVL/KCL in s: R, 1/(sC), sL impedances; state = capacitor voltages + inductor currents. Analogous to mechanical with effort/flow swapped (force-analogy vs mobility).', 'Z_R·Z_L·Z_C in s'],
      ['DC motor modelling', 'Electrical (V=Ri+Ldi/dt+K_eω) + mechanical (Jω̇+bω=K_ti): transfer Ω(s)/V(s)=K_t/((Ls+R)(Js+b)+K_tK_e). Back-EMF is nature’s feedback — speed self-regulates.', 'Ω/V transfer fn'],
      ['Translational vs rotational analogies', 'Force↔voltage vs force↔current dictionaries interchange mass/inductor roles. Pick one consistently; mixed analogies are the classic exam trap.', 'two analogies'],
      ['Feedback topologies', 'Voltage-series, voltage-shunt, current-series, current-shunt: each idealises one of (input impedance, output impedance, gain type). Four placements, four different instruments (op-amp chapters).', '4 feedback topologies'],
      ['Disturbance rejection', 'Load disturbances enter mid-loop: output effect is G_d/(1+GH) — high loop gain suppresses disturbances where it matters, in-band. Feedforward adds anticipatory correction for known disturbances.', 'reject ∝ 1/(1+GH)'],
      ['Closed-loop error equation', 'E(s)=R(s)/(1+G(s)H(s)): every steady-state and transient error formula (U2) derives from this single line with the right input R(s).', 'E = R/(1+GH)']
    ],
    2: [
      ['Standard test inputs', 'Impulse δ, step u, ramp t, parabola t²/2: Laplace 1, 1/s, 1/s², 1/s³. Step response is the master curve — ramp response = its integral, impulse = its derivative.', 'δ · u · ramp · parab'],
      ['First-order system response', 'G(s)=1/(τs+1): step 1−e^{−t/τ}; 63% at τ, 98% at 4τ, no overshoot ever. τ=1/pole: pole distance from origin = speed.', '1−e^{−t/τ}'],
      ['Time-domain specifications', 'Rise time t_r (10–90%), peak time t_p, peak overshoot M_p (%), settling time t_s (2%/5% band), steady-state value. Specs are contracts written against these five numbers.', 't_r·t_p·M_p·t_s'],
      ['Second-order standard form', 'G(s)=ω_n²/(s²+2ζω_n s+ω_n²): ω_n speed, ζ damping. Poles −ζω_n±jω_n√(1−ζ²). Two knobs, whole transient personality (lab).', 'ω_n · ζ'],
      ['Under/critical/over-damped', 'ζ<1 ringing (complex poles), ζ=1 fastest monotone (double pole), ζ>1 sluggish (two real poles). ζ=0.707: max flatness (Butterworth point).', 'ζ regions'],
      ['Overshoot formula', 'M_p=e^{−πζ/√(1−ζ²)}×100% (valid ζ<1): ζ=0.4→25%, ζ=0.7→5%. Depends ONLY on ζ — ω_n scales time, not shape.', 'M_p(ζ) only'],
      ['Peak & rise times', 't_p=π/ω_d; t_r≈(0.8+2.5ζ)/ω_n approx (underdamped). Faster ω_n compresses all times proportionally — bandwidth = speed, priced in noise.', 't_p = π/ω_d'],
      ['Settling time', 't_s≈4/(ζω_n) (2%) or 3/(ζω_n) (5%): envelope e^{−ζω_n t} decaying inside band. ζω_n = real part magnitude = pole horizontal distance.', 't_s ≈ 4/ζω_n'],
      ['Dominant poles', 'Poles far left die first; slowest (closest to axis) dominate tail behaviour. Cancellation of fast poles+zeros justifies reduced-order models — check dominance ratio ≥5×.', 'slow poles rule'],
      ['Higher-order responses', 'Extra poles/zeros perturb shapes: zeros add early kick (derivative feed), distant poles only delay. Dominant second-order + corrections is the working method.', 'dominant 2nd order'],
      ['Steady-state error via final value', 'e_ss=lim_{s→0}sE(s) (if stable): plug E=R/(1+GH). Step/ramp/parabola against type 0/1/2 gives the classic table (lab).', 'e_ss = lim sE(s)'],
      ['Error constants K_p, K_v, K_a', 'K_p=lim GH (s→0); K_v=lim s·GH; K_a=lim s²·GH. e_ss(step)=1/(1+K_p), ramp=1/K_v, parabola=1/K_a — pattern must match system type.', 'K_p·K_v·K_a'],
      ['System type', 'Number of integrators (poles at origin) in loop GH: Type 0/1/2…. Each type kills steady error for inputs one order smoother — integrators are error-erasers (PID’s I).', 'type = # ∫s'],
      ['Ramp tracking lag', 'Velocity error constant: a Type-1 servo follows ramp with constant lag 1/K_v — the following error of robot arms and tape transports.', 'lag = 1/K_v'],
      ['Response shaping by zeros', 'A zero near a dominant pole speeds response, adds overshoot (derivative action); RHP zero causes initial inverse response (undershoot) — non-minimum-phase warning sign.', 'zero effects']
    ],
    3: [
      ['Stability concepts (BIBO/PIM)', 'BIBO: bounded inputs→bounded outputs ⟺ all characteristic poles Re<0. Pole-image (marginal): simple jω pole — bounded stays bounded, nothing settles. RHP pole ⇒ any of: unstable.', 'Re(pole)<0 stable'],
      ['Necessary condition', 'All polynomial coefficients present and same sign (for standard form) — necessary, not sufficient. Missing/negative coefficient ⇒ RHP root exists immediately.', 'same-sign coeffs'],
      ['Routh–Hurwitz array construction', 'Rows from alternating coefficients; each entry (a·d−b·c)/a pivot formula. First column signs → RHP root count (lab draws the array live).', 'build rows by cross-mult'],
      ['Special case: zero in first column', 'Replace 0 by ε→0⁺ and take limits: sign pattern decides. ε-substitution is the professional’s patch for a vanishing pivot.', '0 → ε'],
      ['Special case: zero row', 'Auxiliary polynomial (even powers) differentiates to restart the row: roots symmetric about origin (jω pairs/± pairs) — and a zero row itself signals imaginary roots ⇒ marginal/unstable.', 'auxiliary polynomial'],
      ['Relative stability', 'How far left the slowest pole sits: shift-axis test (s→s−σ₀) re-runs Routh. Poles hugging the axis = slow settling + fragile margins.', 'shifted Routh'],
      ['Root locus rules', '∠GH = −180°(2k+1) locus: starts at open-loop poles (K=0), ends at zeros/∞; real-axis segments where odd pole count right; asymptotes (2k+1)π/(n−m) from centroid.', 'angle condition'],
      ['Breakaway/break-in points', 'dK/ds=0 on locus: poles collide and leave real axis (breakaway) or land (break-in). Solve d/ds[−D(s)/N(s)]=0 roots lying on locus.', 'dK/ds = 0'],
      ['jω-crossing gain', 'Locus ∩ imaginary axis: factor 1+GH(jω)=0 ⇒ critical K for oscillation. Solvable from GH(jω) purely imaginary parts vanishing — lab’s roll-off point.', 'K_crit crossing'],
      ['Angle & magnitude criteria', 'Angle: Σ∠(s−z_k)−Σ∠(s−p_k)=(2k+1)π locus test; magnitude: K=∏|s−p|/∏|s−z| gives K at any locus point (damping lines readout).', '∠ & |·| conditions'],
      ['ζ-lines (damping rays)', 'Rays from origin at angle acosζ on s-plane: locus crossing gives ζ of dominant poles directly (ω_n=distance). Design = pick crossing on desired ray.', 'damping rays'],
      ['Root locus with time delay', 'e^{−sT} adds infinite poles: locus approximations via Padé factors — long delays eat phase (Nyquist sees it exactly).', 'Padé approx'],
      ['Conditional stability', 'Stable only for K in a window (locus crosses axis twice): both too-small and too-large gain unstable. Gain scheduling worries start here.', 'K window'],
      ['Sensitivity of roots to K', 'Root velocity ds/dK = −N(s)/D′(s) on locus: fast where poles bunch — fragile designs show crowded breakaways. Neat closed-loop speed is never free.', 'ds/dK'],
      ['PID root-locus view', 'PID zeros placed to pull locus left/clean: Ziegler–Nichols ultimate-gain method finds K_u from sustained oscillation, then presets Kp,Ki,Kd fractions (U5 lab’s manual version).', 'ZN ultimate gain']
    ],
    4: [
      ['Frequency response concept', 'Steady-state sinusoidal response: set s=jω in G(s) (Signals U4): |G(jω)| gain, ∠ phase vs frequency — the transfer function’s portrait. Bode/Nyquist are two projections of it.', 'G(jω) portrait'],
      ['Bode magnitude: asymptotic slopes', 'Each pole/zero bends magnitude slope ∓20 dB/dec at its corner ω_c; integrator starts −20 dB/dec from ∞. Asymptotes within ~3 dB of true curve — sketchable by hand.', '±20 dB/dec steps'],
      ['Bode phase plots', 'Pole: 0→−90° across ±1 decade around corner; zero mirrored. Phase at crossover decides margins. Sketch sums of contributions.', 'phase per factor'],
      ['Gain crossover & phase margin', 'ω_gc where |GH|=1; PM=180°+∠GH(jω_gc): the phase slack before oscillation. PM≈ζ·100 (deg) for dominant second-order — time/frequency dictionaries agree.', 'PM ≈ 100ζ°'],
      ['Phase crossover & gain margin', 'ω_pc where ∠=−180°; GM=−20log₁₀|GH(jω_pc)| dB: gain slack multiplier before oscillation. Comfort: PM 30–60°, GM>6 dB.', 'GM in dB'],
      ['Minimum vs non-minimum phase', 'RHP poles/zeros add phase lag/magnitude without pole counterparts (all-pass factors): Bode magnitudes lie about stability until Nyquist audited — check zero/pole half-planes.', 'check half-planes'],
      ['Nyquist stability criterion', 'Z=N+P: closed-loop RHP zeros = CCW encirclements of −1 by GH(jω) plot (CCW positive mapping) + open-loop RHP poles P. Geometry replaces algebra (lab).', 'Z = N + P'],
      ['Nyquist plot construction', 'Sweep ω:0→∞∪0→−∞ mirror: GH(jω) traced; mappings at ∞ close the contour. Conditional stability shows as encirclement windows — Bode misses it, Nyquist doesn’t.', 'full contour'],
      ['Relative stability via margins', 'M/N circles on Nyquist chart encode constant PM/GM loci: designs aim to keep locus outside M-circles. The frequency-domain sibling of shifted Routh.', 'M circles'],
      ['Resonance & bandwidth readings', 'Magnitude peak M_r≈1/(2ζ√(1−ζ²)) at ω_r: tall peak ⇔ ringing ⇔ small margins. Bandwidth ∝ ω_gc roughly — speed and margin tug the same rope.', 'M_r peak'],
      ['Lag/lead in Bode terms', 'Bode-shaping design loop: draw plant → measure PM shortfall → add lead bump at ω_gc or lag corner decade below (U5 lab). Compensation = Bode surgery.', 'shape to margins'],
      ['Nichols chart', 'Gain vs phase plot with M/N contours: read closed-loop bandwidth/peaks directly from open loop — classic servo design chart (now software’s internal picture).', 'Nichols contours'],
      ['Frequency response measurement', 'Inject sine sweeps / PRBS, FFT the response (Signals U6): FRF identification of real plants → Bode/Nyquist of measured hardware, model error visible.', 'measured FRF'],
      ['Margins under uncertainty', 'Gain/phase margins tolerate plant drift factors: GM=2 ⇒ gain can double before instability. Robustness budgets (Control U6 state feedback) generalise margins to dynamics.', 'margin = tolerance']
    ],
    5: [
      ['Compensator purpose', 'Plants arrive with fixed poles; specs demand different behaviour. Compensation inserts chosen poles/zeros (lead/lag/PID/notch) to reshape loop — design by placement.', 'insert poles/zeros'],
      ['Lead compensator', 'Zero before pole (ω_z<ω_p): phase bump φ_max at ω_m=√(ω_zω_p), α=ω_p/ω_z; buys PM/speed, costs HF gain/noise. Op-amp lead networks are RC pairs (Devices).', 'φ_max(α)'],
      ['Lag compensator', 'Pole before zero (ratio β): mostly gain at low f, small phase dent near ω_c — buys accuracy (type/K_v up) nearly free when corner placed a decade below ω_gc.', 'β = gain boost'],
      ['Lag–lead combination', 'Lead for margins at crossover, lag for DC accuracy: four break frequencies, corner placement logic from Bode (U4 lab pattern).', 'both surgeries'],
      ['PID structure & terms', 'C(s)=Kp(1+1/(Ti s)+Td s): P immediate muscle, I integral memory (erases offset), D derivative anticipation (brakes). Ideal PID has improper D — filtered in practice (N = filter coeff).', 'P + I + D'],
      ['PID effects summary', 'Kp↑: speed↑ offset↓ oscillation↑. Ki↑: offset→0, oscillation/overshoot↑, windup risk. Kd↑: overshoot↓, noise↑, stability↑ short-term. Each knob’s side effects in the tuner lab.', 'knob side-effects'],
      ['Ziegler–Nichols tuning', 'Ultimate gain K_u (sustained oscillation) + period T_u → Kp=0.6K_u, Ti=T_u/2, Td=T_u/8 (PID). Reaction-curve variant uses open-loop S-shape. Starting point, never the end.', 'K_u/T_u presets'],
      ['Cohen–Coon & IMC tuning', 'Model-based rules (IMC: choose closed-loop time constant λ_c, factor model) — smoother, less ringing than ZN; λ_c trades robustness vs speed explicitly.', 'IMC λ_c'],
      ['Derivative kick & filter', 'Step setpoint spikes D·s (kick): use derivative-on-measurement; add N-filter (Td·s/(1+sTd/N)) to stop noise amplification. Lab uses D-on-measurement.', 'D on PV + filter'],
      ['Integral windup & anti-windup', 'Saturated actuator + accumulating ∫ ⇒ huge overshoot on release. Clamping/conditional integration/back-calculation cure it (saturation everywhere: motors, heaters).', 'clamp the integrator'],
      ['Cascade control', 'Fast inner loop (current/pressure) slaved inside slow outer (speed/level): disturbances rejected at inner speed. Drone rate/attitude loops (Embedded U6).', 'loops in loops'],
      ['Feedforward control', 'Measure disturbance/command ahead, cancel by pre-action: no error needed to start correcting. Model-based, pairs with feedback for the residue.', 'anticipate, don’t wait'],
      ['Notch & reset compensation', 'Notch at structural resonance (vibration modes) buys gain without exciting mechanics; reset (Clegg) integrators reset I at zero-crossing for less lag. Specialty tools, same placement logic.', 'notch the resonance']
    ],
    6: [
      ['State variables', 'Smallest set whose present values + inputs determine future: capacitor voltages, inductor currents, positions+velocities. State space generalises transfer functions to MIMO + initial conditions.', 'x = minimal memory'],
      ['State equations', 'ẋ=Ax+Bu, y=Cx+Du. A (n×n) is the plant’s soul: eig(A)=poles, e^{At} the transition matrix. Convert TF↔SS via controllable/observable canonical forms.', 'ẋ=Ax+Bu'],
      ['Solution of state equations', 'x(t)=e^{At}x(0)+∫e^{A(t−τ)}Bu(τ)dτ: homogeneous modes (eigenvectors×e^{λt}) + forced convolution — Laplace via (sI−A)⁻¹ algebra.', '(sI−A)⁻¹'],
      ['Eigenvalues & stability', 'λ(A) are poles: stable ⟺ all Re(λ)<0; modes decay/grow/oscillate e^{λt}. Trace/det formulas for 2×2 (lab), characteristic det(sI−A) generally.', 'Re λ<0'],
      ['Controllability', 'Rank of [B AB … Aⁿ⁻¹B]=n ⟺ inputs can steer every state. det test for small systems (lab: a₁₂=0 uncontrollable); uncontrollable stable modes are tolerable, unstable ones fatal.', 'rank test'],
      ['Observability', 'Rank [C; CA; …]=n: states reconstructible from outputs (observers/Kalman filters live here). Duality: (A,B) controllable ⟺ (Aᵀ,Bᵀ) observable.', 'rank test (dual)'],
      ['State feedback', 'u=−Kx+r: closed-loop A−BK placeable arbitrarily iff controllable (pole placement). LQR chooses K minimising ∫xᵀQx+uᵀRu — optimal state feedback (U6 lab’s context).', 'A−BK placement'],
      ['Ackermann’s formula', 'K=[0…1]·𝒞⁻¹φ(A): direct pole-placement from characteristic polynomial — textbook computation, robust-design caveats in practice.', 'Ackermann'],
      ['Observer design', 'x̂̇=Ax̂+Bu+L(y−Cx̂): copy of plant + output injection; error dynamics (A−LC) eigenvalues placed fast. Separation principle: controller+observer stable jointly.', 'Luenberger observer'],
      ['Sampling & ZOH equivalence', 'Sensor+ZOH+sampler: x(k+1)=Φx(k)+Γu(k), Φ=e^{AT}. ZOH adds half-sample phase lag — margins shrink with T (lab z-map).', 'Φ = e^{AT}'],
      ['Digital stability', 'Poles z_k=e^{λ_k T}: stable ⟺ |z_k|<1 (inside unit circle). |z| set by σ, angle by ωT — aliasing wraps fast modes (lab).', '|z|<1'],
      ['Bilinear (Tustin) transform', 's→(2/T)(z−1)/(z+1): maps LHP→unit disk bijectively (no aliasing), warps frequencies ω_a=(2/T)tan(ωT/2) — prewarp critical frequencies. DSP’s IIR workhorse (DSP subject).', 'Tustin map'],
      ['Digital PID implementation', 'Discretise C(s) (Tustin/backward Euler), velocity form Δu for bumpless changes; sample ≥10–20× bandwidth. Embedded U4 interrupts + this discretisation = shipped controllers.', 'discretised PID']
    ]
  },
  quiz: [
    { u: 1, c: '#b49ae0', q: 'Unity feedback with loop GH(0)=9: closed-loop DC gain is…', opts: ['9', '1/(1+9)=0.1 of ideal... precisely G/(1+GH)=0.9', '0', '1 exactly'], a: 1, why: 'T=G/(1+GH): with forward DC gain 9 (unity feedback H=1): 9/10=0.9 — close to 1 and plant-drift-proof. Sensitivity 1/(1+GH)=0.1 quantifies the forgiveness.' },
    { u: 2, c: '#f0a45c', q: 'Second-order system ζ=0.5: overshoot is about…', opts: ['50%', '16% (e^{−π·0.5/√0.75})', '5%', '0%'], a: 1, why: 'M_p = e^{−πζ/√(1−ζ²)}: ζ=0.5 ⇒ e^{−1.81}≈16%. The ζ playground reads it live; ζ only (ω_n just scales time).' },
    { u: 3, c: '#7dd3e0', q: 'Routh array first column: +, +, −, +. Number of RHP roots is…', opts: ['0', '1', '2', '3'], a: 2, why: 'Sign changes: +→+ none, +→− one, −→+ two ⇒ 2 RHP roots. Each sign change in the first column = one root in the right half-plane.' },
    { u: 4, c: '#7de0a3', q: 'Phase margin 0° (unity-gain crossover at −180°) means the loop is…', opts: ['Very safe', 'On the edge of oscillation', 'Always unstable', 'Open-loop'], a: 1, why: 'PM is the phase slack left before −180° total: 0° ⇒ marginal oscillation. Comfort is 30–60° (Bode lab’s verdicts).' },
    { u: 5, c: '#f08ac0', q: 'A PID loop removes steady-state offset mainly through its…', opts: ['Proportional term', 'Derivative term', 'Integral term (adds a pole at origin ⇒ Type+1)', 'The filter'], a: 2, why: 'I accumulates error until e=0 — loop type rises, ramp/step errors vanish (U2 table). The tuner lab: Ki=0 leaves offset forever.' },
    { u: 6, c: '#f08a5c', q: 'Continuous pole s=−1+2j sampled with T=0.25 s maps to z with |z|≈…', opts: ['e^{−0.25}≈0.78 (inside unit circle, stable)', '1.28 (outside)', '0.25', '2j'], a: 0, why: '|z|=e^{σT}=e^{−0.25}: any T preserves stability for LHP poles; but angle ωT wraps and aliases fast oscillations (z-plane lab).' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#b49ae0';
  function step2(t, zeta, wn) {
    if (wn <= 0) return 1;
    if (Math.abs(zeta) < 1e-9) return 1 - Math.cos(wn * t);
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
    var wd2 = wn * Math.sqrt(Math.max(1e-6, 1 - zeta * zeta));
    return 1 - Math.exp(-zeta * wn * t) * (Math.cos(wd2 * t) + (zeta * wn / wd2) * Math.sin(wd2 * t));
  }
  function markSpecs(g, ax, zeta, wn, col) {
    if (zeta <= 0 || zeta >= 1) return;
    var wd = wn * Math.sqrt(1 - zeta * zeta);
    var tp = Math.PI / wd;
    var peak = 1 + Math.exp(-Math.PI * zeta / Math.sqrt(1 - zeta * zeta));
    g.c.strokeStyle = col; g.c.setLineDash([3, 4]); g.c.lineWidth = 1.2;
    g.c.beginPath(); g.c.moveTo(ax.X(tp), ax.m.t); g.c.lineTo(ax.X(tp), ax.m.t + ax.ph); g.c.stroke();
    g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(peak)); g.c.lineTo(ax.X(tp), ax.Y(peak)); g.c.stroke(); g.c.setLineDash([]);
    L.label(g.c, 'tₚ', ax.X(tp) + 4, ax.m.t + ax.ph - 4, col);
    L.label(g.c, 'Mₚ', ax.m.l + 4, ax.Y(peak) - 5, col);
  }

  /* ---------- HERO: breathing zeta ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 8, -0.2, 1.7);
      g.c.strokeStyle = 'rgba(125,222,161,0.55)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(1)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(1)); g.c.stroke(); g.c.setLineDash([]);
      var zBase = 0.45 + 0.75 * (Math.sin(t * 0.45) * 0.5 + 0.5); // breathe 0.45..1.2
      L.trace(g, ax, function (tt) { return step2(tt, zBase, 2.2); }, 0, 8, ACC, 2.6, 240);
      L.trace(g, ax, function (tt) { return step2(tt, 1.6, 2.2); }, 0, 8, 'rgba(243,237,228,0.25)', 1.4, 200);
      L.trace(g, ax, function (tt) { return step2(tt, 0.15, 2.2); }, 0, 8, 'rgba(240,138,192,0.4)', 1.4, 200);
      L.label(g.c, 'ζ = ' + L.fmt(zBase, 2) + ' (breathing) · grey ζ=1.6 · pink ζ=0.15', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, 'y(t) → 1', ax.m.l + 4, ax.Y(1) - 6, '#7ddea1');
    });
  });

  /* ---------- U1: open vs closed ---------- */
  L.safe('u1-loop', function () {
    var cv = $('u1Cv'); if (!cv) return;
    var mode = 'both';
    function draw() {
      var K = L.val('u1K', 3);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 8, -0.2, 2.6);
      // plant 4/((s+1)(s+2)): wn=sqrt2, zeta=(3)/(2*sqrt2)=1.06 overdamped-ish; simulate via step2 * DC2
      var open = function (t) { return 2 * step2(t, 1.0607, Math.SQRT2); };
      // closed: KG/(1+KG): K*4/(s^2+3s+2+4K) normalize: wn2=sqrt(2+4K), zeta2=3/(2 wn2), DC=K*4/(2+4K)
      var wn2 = Math.sqrt(2 + 4 * K), z2 = 3 / (2 * wn2), dc2 = 4 * K / (2 + 4 * K);
      var closed = function (t) { return dc2 * step2(t, z2, wn2); };
      if (mode !== 'closed') L.trace(g, ax, open, 0, 8, C.cyan, 2.2, 220);
      if (mode !== 'open') L.trace(g, ax, closed, 0, 8, ACC, 2.8, 240);
      g.c.strokeStyle = 'rgba(243,237,228,0.3)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(1)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(1)); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'target = 1 (dashed)', ax.m.l + 4, ax.Y(1) - 6, C.mut);
      L.label(g.c, 'open loop cyan (→2, wrong) · closed loop purple (→~1)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u1Open', '2.00 (100% err)');
      L.setText('u1Closed', L.fmt(dc2, 2) + ' (' + Math.round((1 - dc2) * 100) + '% err)');
    }
    L.seg('data-loop', function (v) { mode = v; draw(); });
    L.bindRange('u1K', 'u1KVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U1: TF builder ---------- */
  L.safe('u1-tf', function () {
    var cv = $('u1bCv'); if (!cv) return;
    var mode = 'rc2';
    function tfStep(t, p1, p2) {
      // 1/((s/p1+1)(s/p2+1)) step via simulation formula for two distinct real poles
      var a = -p1, b = -p2;
      if (Math.abs(p1 - p2) < 1e-6) return 1 - (1 + p1 * t) * Math.exp(-p1 * t);
      return 1 + (a * Math.exp(b * t) - b * Math.exp(a * t)) / (b - a) * -1;
    }
    function draw() {
      var p1 = L.val('u1P1', 1), p2 = L.val('u1P2', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 8, -0.2, 1.4);
      var wn, zeta, dc = 1;
      if (mode === 'rc2') {
        L.trace(g, ax, function (t) { return tfStep(t, p1, p2); }, 0, 8, ACC, 2.6, 220);
        L.setText('u1Poles', 's = ' + L.fmt(-p1, 1) + ', ' + L.fmt(-p2, 1));
        L.setText('u1TfNote', 'Cascaded RC: G(s)=1/((τ₁s+1)(τ₂s+1)) — no overshoot ever, rise ≈ τ₁+τ₂. Poles real and separate.');
      } else if (mode === 'mech') {
        wn = Math.sqrt(p1 * p2); zeta = (p1 + p2) / (2 * wn);
        L.trace(g, ax, function (t) { return step2(t, zeta, wn); }, 0, 8, ACC, 2.6, 240);
        L.setText('u1Poles', 'wn=' + L.fmt(wn, 2) + ' ζ=' + L.fmt(zeta, 2));
        L.setText('u1TfNote', 'Mass–spring–damper: sliders set wn=√(k/m) and ζ=c/(2√(km)) combos — move both corners toward resonance for ringing.');
      } else {
        wn = Math.sqrt(p1 * p2); zeta = (p1 + p2) / (2 * wn);
        var dcM = 2.5;
        L.trace(g, ax, function (t) { return dcM * step2(t, Math.max(0.05, zeta * 0.7), wn); }, 0, 8, ACC, 2.6, 240);
        L.setText('u1Poles', 'elec ' + L.fmt(-p1, 1) + ' · mech ' + L.fmt(-p2, 1));
        L.setText('u1Dc', String(dcM));
        L.setText('u1TfNote', 'DC motor speed Ω/V: electrical pole (−R/L) and mechanical pole (−b/J) with back-EMF coupling — DC gain K_t/(bR+K_eK_t).');
        L.setText('u1Dc', String(dcM));
      }
      if (mode !== 'motor') L.setText('u1Dc', '1.00');
      L.label(g.c, 'step response', ax.m.l + 2, ax.m.t + 12, C.mut);
    }
    L.seg('data-tf', function (v) {
      mode = v;
      var labs = { rc2: ['Corner ω₁', 'Corner ω₂'], mech: ['Spring-ish ωa', 'Damp-ish ωb'], motor: ['Elec. pole ωe', 'Mech. pole ωm'] };
      L.setText('u1P1Label', labs[v][0]); L.setText('u1P2Label', labs[v][1]);
      draw();
    });
    L.bindRange('u1P1', 'u1P1Val', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u1P2', 'u1P2Val', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U2: second-order playground ---------- */
  L.safe('u2-second', function () {
    var cv = $('u2Cv'); if (!cv) return;
    function draw() {
      var zeta = L.val('u2Zeta', 0.4), wn = L.val('u2Wn', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 8, -0.25, 1.8);
      g.c.strokeStyle = 'rgba(125,222,161,0.5)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(1)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(1)); g.c.stroke(); g.c.setLineDash([]);
      L.trace(g, ax, function (t) { return step2(t, zeta, wn); }, 0, 8, ACC, 2.6, 300);
      markSpecs(g, ax, zeta, wn, C.amber);
      L.label(g.c, 'step response · dashed = peak markers', ax.m.l + 2, ax.m.t + 12, C.mut);
      var os = zeta < 1 ? Math.round(100 * Math.exp(-Math.PI * zeta / Math.sqrt(1 - zeta * zeta))) + '%' : '0%';
      var tp = zeta < 1 ? L.fmt(Math.PI / (wn * Math.sqrt(1 - zeta * zeta)), 2) + ' s' : '—';
      var ts = zeta > 0 ? L.fmt(4 / (zeta * wn), 2) + ' s' : '∞';
      L.setText('u2OS', os);
      L.setText('u2Tp', tp);
      L.setText('u2Ts', ts);
      L.setText('u2Region', zeta < 1 ? 'Underdamped' : (Math.abs(zeta - 1) < 0.05 ? 'Critical' : 'Overdamped'));
    }
    L.bindRange('u2Zeta', 'u2ZetaVal', function (v) { return L.fmt(v, 2); }, draw);
    L.bindRange('u2Wn', 'u2WnVal', function (v) { return L.fmt(v, 1) + ' rad/s'; }, draw);
  });

  /* ---------- U2: steady-state error ---------- */
  L.safe('u2-ess', function () {
    var cv = $('u2bCv'); if (!cv) return;
    var type = 0, input = 'step';
    function draw() {
      var K = L.val('u2Kp', 5);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 6, -0.5, 6.5);
      function ref(t) { return input === 'step' ? 1 : (input === 'ramp' ? t : t * t / 2); }
      // simulate simple tracking: closed loop lag approx first order with error states by type
      // Use model: error dynamics e_ss target; simulate first-order closed loop toward ref with lag tau depending
      var essTarget = 0, constLab = '', finite = true;
      if (input === 'step') {
        if (type === 0) { essTarget = 1 / (1 + K); constLab = 'K_p = K = ' + K; }
        else { essTarget = 0; constLab = 'K_p = ∞'; }
      } else if (input === 'ramp') {
        if (type === 0) { essTarget = Infinity; constLab = 'K_v = 0'; finite = false; }
        else if (type === 1) { essTarget = 1 / K; constLab = 'K_v = K = ' + K; }
        else { essTarget = 0; constLab = 'K_v = ∞'; }
      } else {
        if (type < 2) { essTarget = Infinity; constLab = 'K_a = 0'; finite = false; }
        else { essTarget = 1 / K; constLab = 'K_a = K = ' + K; }
      }
      // simulate: y follows ref with lag and offset
      var tau = 0.7;
      var N = 240, y = new Array(N + 1).fill(0);
      var lag = isFinite(essTarget) ? essTarget * (input === 'step' ? 0 : 1) : 0;
      for (var i = 0; i <= N; i++) {
        var t = 6 * i / N;
        var yv;
        if (!finite) {
          yv = ref(Math.max(0, t - 0.9)) * (type === 0 ? 0.45 : 0.9) - t * 0.12;
        } else if (input === 'step') {
          yv = (1 - essTarget) * (1 - Math.exp(-t / tau));
        } else {
          yv = Math.max(0, ref(t - tau * 0.55) - (input === 'ramp' ? essTarget : essTarget * 0.4));
        }
        y[i] = yv;
      }
      L.trace(g, ax, ref, 0, 6, 'rgba(243,237,228,0.4)', 1.6, 200);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.6; g.c.beginPath();
      for (var j = 0; j <= N; j++) {
        var px = ax.X(6 * j / N), py = ax.Y(L.clamp(y[j], -0.5, 6.5));
        if (j === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      L.label(g.c, 'reference grey · output cyan', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u2Const', constLab);
      L.setText('u2Ess', !finite ? '∞ (diverges)' : L.fmt(essTarget, 3));
      L.setText('u2EssNote', !finite ? 'One order short: error grows without bound — add an integrator (raise type).' : (essTarget === 0 ? 'Zero steady error: integrator(s) absorb this input class.' : 'Finite lag = 1/K: raise gain or add integrator.'));
    }
    L.seg('data-systype', function (v) { type = +v; draw(); });
    L.seg('data-input', function (v) { input = v; draw(); });
    L.bindRange('u2Kp', 'u2KpVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U3: Routh ---------- */
  L.safe('u3-routh', function () {
    var cv = $('u3Cv'); if (!cv) return;
    var order = 3;
    function routhCubic(a3, a2, a1, a0) {
      var EPS = 1e-6;
      var rows = [];
      rows.push([a3, a1]);
      rows.push([a2, a0]);
      var b1 = (a2 * a1 - a3 * a0) / (a2 === 0 ? EPS : a2);
      rows.push([b1, 0]);
      var c1 = (b1 * a0 - a2 * 0) / (b1 === 0 ? EPS : b1);
      rows.push([c1]);
      return rows;
    }
    function routhQuartic(a4, a3, a2, a1, a0) {
      var EPS = 1e-6;
      var r1 = [a4, a2, a0], r2 = [a3, a1, 0];
      var b1 = (a3 * a2 - a4 * a1) / (a3 === 0 ? EPS : a3);
      var b2 = (a3 * a0 - a4 * 0) / (a3 === 0 ? EPS : a3);
      var r3 = [b1, b2];
      var c1 = (b1 * a1 - a3 * b2) / (b1 === 0 ? EPS : b1);
      var r4 = [c1, 0];
      var d1 = (c1 * 0 - b1 * 0) ;
      var d1v = (c1 * b2 - b1 * 0) / (c1 === 0 ? EPS : c1);
      var r5 = [d1v];
      return [r1, r2, r3, r4, r5];
    }
    function draw() {
      var a3 = L.val('u3a3', 1), a2 = Math.round(L.val('u3a2', 3) * 4) / 4, a1 = L.val('u3a1', 3), a0 = L.val('u3a0', 2);
      var rows, first;
      if (order === 3) rows = routhCubic(a3, a2, a1, a0);
      else rows = routhQuartic(a3, a2, a1, a0, Math.max(0.1, a0)); // reuse sliders a3..a0 as a4..a0 shifted
      first = rows.map(function (r) { return r[0]; });
      var changes = 0;
      for (var i = 1; i < first.length; i++) if (first[i] * first[i - 1] < 0) changes++;
      var g = L.ctxOf(cv); if (!g) return;
      g.c.fillStyle = L.INK; g.c.fillRect(0, 0, g.W, g.H);
      var names = order === 3 ? ['s³', 's²', 's¹', 's⁰'] : ['s⁴', 's³', 's²', 's¹', 's⁰'];
      rows.forEach(function (r, ri) {
        var y = 26 + ri * ((g.H - 44) / rows.length);
        L.label(g.c, names[ri], 14, y + 5, C.mut, 'left', 11);
        r.forEach(function (v, ci) {
          var txt = isFinite(v) ? L.fmt(v, 2) : '∞';
          var col = ci === 0 ? (v < 0 ? '#f0937d' : '#9fdcc2') : '#d8d0c2';
          L.label(g.c, txt, 66 + ci * 110, y + 5, col, 'left', 12);
        });
      });
      L.label(g.c, 'first column signs → RHP roots: ' + changes, 14, g.H - 8, changes ? '#f0937d' : '#9fdcc2');
      L.setText('u3Verdict', changes === 0 ? 'STABLE ✓ — 0 RHP roots' : 'UNSTABLE ✕ — ' + changes + ' RHP root' + (changes > 1 ? 's' : ''));
    }
    L.seg('data-rord', function (v) {
      order = +v;
      L.setText('u3A3Lab', order === 3 ? 'a₃' : 'a₄');
      L.setText('u3A2Lab', order === 3 ? 'a₂' : 'a₃');
      draw();
    });
    L.bindRange('u3a3', 'u3a3Val', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u3a2', 'u3a2Val', function (v) { return L.fmt(v, 2); }, draw);
    L.bindRange('u3a1', 'u3a1Val', function (v) { return L.fmt(v, 2); }, draw);
    L.bindRange('u3a0', 'u3a0Val', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U3: root locus ---------- */
  L.safe('u3-locus', function () {
    var cv = $('u3bCv'); if (!cv) return;
    var cfg = 'rl1';
    var CFGS = {
      rl1: { N: [1, 4], D: [1, 2, 0], lab: 'K(s+4)/(s(s+2))' },
      rl2: { N: [1, 3], D: [1, 1, 5], lab: 'K(s+3)/(s²+s+5) — poles −0.5±2.18j' },
      rl3: { N: [1], D: [1, 3, 3, 1], lab: 'K/(s+1)³' }
    };
    function closedRoots(K) {
      var c = CFGS[cfg];
      var n = Math.max(c.D.length, c.N.length);
      var coeff = new Array(n).fill(0);
      for (var i = 0; i < c.D.length; i++) coeff[i] += c.D[i];
      for (var j = 0; j < c.N.length; j++) coeff[j] += K * c.N[j];
      // trim leading zeros
      while (coeff.length > 1 && Math.abs(coeff[0]) < 1e-12) coeff.shift();
      return L.polyRoots(coeff);
    }
    function draw() {
      var K = L.val('u3K', 2);
      var c = CFGS[cfg];
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 16, t: 18, b: 28 }, -5, 2, -3, 3);
      // locus faint: sample K
      g.c.fillStyle = 'rgba(180,154,224,0.35)';
      for (var kk = 0; kk <= 20; kk += 0.5) {
        L.polyRoots((function () {
          var n2 = Math.max(c.D.length, c.N.length); var co = new Array(n2).fill(0);
          for (var i = 0; i < c.D.length; i++) co[i] += c.D[i];
          for (var j = 0; j < c.N.length; j++) co[j] += kk * c.N[j];
          while (co.length > 1 && Math.abs(co[0]) < 1e-12) co.shift();
          return co;
        })()).forEach(function (r) {
          if (r.re >= -5 && r.re <= 2 && Math.abs(r.im) <= 3) { g.c.beginPath(); g.c.arc(ax.X(r.re), ax.Y(r.im), 1.6, 0, Math.PI * 2); g.c.fill(); }
        });
      }
      // jw axis highlight
      g.c.strokeStyle = ACC; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(0), ax.m.t); g.c.lineTo(ax.X(0), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      // open-loop poles x, zeros o
      L.polyRoots(c.D).forEach(function (r) {
        var px = ax.X(r.re), py = ax.Y(r.im);
        g.c.strokeStyle = C.cyan; g.c.lineWidth = 2;
        g.c.beginPath(); g.c.moveTo(px - 5, py - 5); g.c.lineTo(px + 5, py + 5); g.c.moveTo(px + 5, py - 5); g.c.lineTo(px - 5, py + 5); g.c.stroke();
      });
      L.polyRoots(c.N).forEach(function (r) {
        g.c.strokeStyle = C.green; g.c.lineWidth = 1.8;
        g.c.beginPath(); g.c.arc(ax.X(r.re), ax.Y(r.im), 5, 0, Math.PI * 2); g.c.stroke();
      });
      // closed poles
      var roots = closedRoots(K);
      roots.forEach(function (r) { L.dot(g, ax.X(L.clamp(r.re, -5, 2)), ax.Y(L.clamp(r.im, -3, 3)), 4.5, C.amber); });
      L.label(g.c, c.lab, ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, '× open poles · ○ zeros · ● closed (K=' + L.fmt(K, 1) + ')', ax.m.l + 2, g.H - 8, C.mut);
      var unstable = roots.some(function (r) { return r.re > 1e-6; });
      L.setText('u3Poles', roots.map(function (r) { return L.fmt(r.re, 2) + (Math.abs(r.im) > 0.01 ? (r.im > 0 ? '+' : '') + L.fmt(r.im, 2) + 'j' : ''); }).join(' · '));
      L.setText('u3Stab', unstable ? 'UNSTABLE ✕ (RHP pole)' : 'Stable ✓');
      L.setText('u3RlNote', 'Config: ' + c.lab + '. Faint dots = locus path as K: 0→20. Cross the dashed jω axis and the amber poles go unstable — that K is the oscillation threshold.');
    }
    L.seg('data-rl', function (v) { cfg = v; draw(); });
    L.bindRange('u3K', 'u3KVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U4: Bode ---------- */
  function Hval(kind, K, w) {
    if (kind === 'lag2') return L.cdiv(L.cx(K, 0), L.cmul(L.cx(1, w), L.cx(3, w)));
    if (kind === 'integ') return L.cdiv(L.cx(K, 0), L.cmul(L.cx(0, w), L.cx(2, w)));
    return L.cdiv(L.cmul(L.cx(K, 0), L.cx(5, w)), L.cmul(L.cx(1, w), L.cx(10, w)));
  }
  L.safe('u4-bode', function () {
    var cv = $('u4Cv'); if (!cv) return;
    var kind = 'lag2';
    function draw() {
      var K = L.val('u4K', 4);
      var g = L.ctxOf(cv); if (!g) return;
      var ax1 = L.axes(g, { l: 46, r: 14, t: 14, b: 6 }, -1, 2, -30, 30);
      // magnitude (top half)
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.2; g.c.beginPath();
      var wgc = null, pm = null, wpc = null, gmDb = null;
      var prevPh = null;
      for (var i = 0; i <= 260; i++) {
        var lw = -1 + 3 * i / 260;
        var w = Math.pow(10, lw);
        var H = Hval(kind, K, w);
        var mag = 20 * Math.log10(Math.max(1e-6, L.cabs(H)));
        var px = ax1.X(lw), py = ax1.Y(L.clamp(mag, -30, 30));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      // phase (bottom half via translate)
      g.c.save(); g.c.translate(0, g.H / 2);
      var ax2 = L.axes(g, { l: 46, r: 14, t: -g.H / 2 + 14, b: 26 }, -1, 2, -200, 40);
      g.c.strokeStyle = C.pink; g.c.lineWidth = 2.2; g.c.beginPath();
      for (var j = 0; j <= 260; j++) {
        var lw2 = -1 + 3 * j / 260;
        var w2 = Math.pow(10, lw2);
        var H2 = Hval(kind, K, w2);
        var ph = Math.atan2(H2.im, H2.re) * 180 / Math.PI;
        if (ph > 90) ph -= 360;
        var px2 = ax2.X(lw2), py2 = ax2.Y(L.clamp(ph, -200, 40));
        if (j === 0) g.c.moveTo(px2, py2); else g.c.lineTo(px2, py2);
      }
      g.c.stroke();
      L.label(g.c, 'phase ∠GH (°)', ax2.m.l + 2, ax2.m.t + g.H / 2 + 12, C.pink);
      g.c.restore();
      // margins scan
      var best = null;
      for (var s = 0; s <= 600; s++) {
        var lw3 = -1 + 3 * s / 600;
        var w3 = Math.pow(10, lw3);
        var H3 = Hval(kind, K, w3);
        var mag3 = L.cabs(H3);
        if (best === null || Math.abs(Math.log10(mag3)) < Math.abs(Math.log10(best.mag))) best = { mag: mag3, w: w3, ph: Math.atan2(H3.im, H3.re) * 180 / Math.PI };
      }
      var pmv = 180 + (best.ph > 90 ? best.ph - 360 : best.ph);
      // GM: phase -180 crossing
      var gmTxt = '∞';
      for (var q = 0; q <= 600; q++) {
        var lw4 = -1 + 3 * q / 600;
        var w4 = Math.pow(10, lw4);
        var H4 = Hval(kind, K, w4);
        var ph4 = Math.atan2(H4.im, H4.re) * 180 / Math.PI;
        if (ph4 > 90) ph4 -= 360;
        if (Math.abs(ph4 + 180) < 2) { gmTxt = L.fmt(-20 * Math.log10(Math.max(1e-6, L.cabs(H4))), 1) + ' dB'; break; }
      }
      // markers
      g.c.strokeStyle = C.amber; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax1.X(Math.log10(best.w)), ax1.m.t); g.c.lineTo(ax1.X(Math.log10(best.w)), ax1.m.t + ax1.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, '|GH| dB (top) · ωgc dashed', ax1.m.l + 2, ax1.m.t + 12, C.mut);
      L.label(g.c, 'log₁₀ ω →', ax1.m.l + ax1.pw - 60, g.H - 8, C.mut);
      L.setText('u4GM', gmTxt);
      L.setText('u4PM', L.fmt(pmv, 0) + '°');
      L.setText('u4Wgc', L.fmt(best.w, 2) + ' rad/s');
      L.setText('u4Verdict', pmv > 25 ? 'Stable ✓ comfortable' : (pmv > 0 ? 'Stable, thin margin' : 'UNSTABLE ✕'));
    }
    L.seg('data-bode', function (v) { kind = v; draw(); });
    L.bindRange('u4K', 'u4KVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U4: Nyquist ---------- */
  L.safe('u4-nyq', function () {
    var cv = $('u4bCv'); if (!cv) return;
    var kind = 'n1';
    function GH(K, w) {
      if (kind === 'n1') return L.cdiv(L.cx(K, 0), L.cmul(L.cx(0, w), L.cmul(L.cx(1, w), L.cx(1, w))));
      return L.cdiv(L.cx(K, 0), L.cmul(L.cx(1, w), L.cx(2, w)));
    }
    function draw() {
      var K = L.val('u4bK', 1.5);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 16, t: 18, b: 28 }, -2.2, 0.6, -2.2, 2.2);
      // -1 point
      L.dot(g, ax.X(-1), ax.Y(0), 5, C.red);
      L.label(g.c, '−1', ax.X(-1) + 8, ax.Y(0) - 8, C.red);
      g.c.strokeStyle = 'rgba(224,122,106,0.5)'; g.c.setLineDash([3, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(-1), ax.m.t); g.c.lineTo(ax.X(-1), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.2; g.c.beginPath();
      var crossingsNe = 0, prevIm = null;
      var pts = [];
      for (var i = 0; i <= 300; i++) {
        var lw = -2 + 4 * i / 300;
        var w = Math.pow(10, lw);
        var H = GH(K, w);
        pts.push(H);
      }
      pts.forEach(function (H, idx) {
        var px = ax.X(L.clamp(H.re, -2.2, 0.6)), py = ax.Y(L.clamp(H.im, -2.2, 2.2));
        if (idx === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      // mirror (negative freq) faint
      g.c.strokeStyle = 'rgba(125,211,224,0.4)'; g.c.lineWidth = 1.4; g.c.beginPath();
      pts.forEach(function (H, idx) {
        var px = ax.X(L.clamp(H.re, -2.2, 0.6)), py = ax.Y(L.clamp(-H.im, -2.2, 2.2));
        if (idx === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      // encirclement estimate: winding of (H+1) angle
      var sum = 0, prevA = null;
      pts.concat(pts.slice().reverse().map(function (H) { return L.cx(H.re, -H.im); })).forEach(function (H) {
        var a = Math.atan2(H.im, H.re + 1);
        if (prevA !== null) { var d = a - prevA; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; sum += d; }
        prevA = a;
      });
      var N = Math.round(-sum / (2 * Math.PI));
      L.label(g.c, 'GH(jω), ω:0→∞ (solid) + mirror (faint)', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u4bEnc', String(Math.abs(N)) + (N ? ' (CCW)' : ''));
      L.setText('u4bVerdict', N !== 0 ? 'UNSTABLE ✕' : 'Stable ✓ (P=0, N=0)');
      L.setText('u4bNote', kind === 'n1' ? '1/(s(s+1)²): encirclement begins at K=4 (plot passes −1). Currently K=' + L.fmt(K, 1) + '.' : '1/((s+1)(s+2)): no encirclement at any K>0 — always stable (P=0).');
    }
    L.seg('data-nyq', function (v) { kind = v; draw(); });
    L.bindRange('u4bK', 'u4bKVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U5: PID simulation ---------- */
  L.safe('u5-pid', function () {
    var cv = $('u5Cv'); if (!cv) return;
    function sim(Kp, Ki, Kd) {
      var dt = 0.01, T = 10, y = 0, dy = 0, integ = 0, prevY = 0;
      var out = [];
      for (var t = 0; t <= T; t += dt) {
        var e = 1 - y;
        integ += e * dt;
        var dmeas = (y - prevY) / dt;
        prevY = y;
        var u = Kp * e + Ki * integ - Kd * dmeas;
        // plant: ÿ + 3ẏ + 2y = 2u  (1/((s+1)(s+2)) scaled: (s²+3s+2)y=2u)
        var ddy = 2 * u - 3 * dy - 2 * y;
        dy += ddy * dt;
        y += dy * dt;
        out.push([t, y]);
        if (Math.abs(y) > 1e4) { out.push([t + dt, y]); break; }
      }
      return out;
    }
    function draw() {
      var Kp = L.val('u5Kp', 2), Ki = L.val('u5Ki', 0.6), Kd = L.val('u5Kd', 0.4);
      var pts = sim(Kp, Ki, Kd);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 10, -0.25, 1.7);
      g.c.strokeStyle = 'rgba(125,222,161,0.5)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(1)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(1)); g.c.stroke(); g.c.setLineDash([]);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.6; g.c.beginPath();
      pts.forEach(function (p, i) {
        var px = ax.X(p[0]), py = ax.Y(L.clamp(p[1], -0.25, 1.7));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      var peak = Math.max.apply(null, pts.map(function (p) { return p[1]; }));
      var last = pts[pts.length - 1][1];
      var ts = '—';
      for (var i = pts.length - 1; i >= 0; i--) {
        if (Math.abs(pts[i][1] - 1) > 0.02) { ts = L.fmt(pts[i][0], 1) + ' s'; break; }
      }
      L.label(g.c, 'plant 1/((s+1)(s+2)) · PID · setpoint 1', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u5OS', peak > 1.001 && isFinite(peak) ? Math.round((peak - 1) * 100) + '%' : '0%');
      L.setText('u5Ts', ts);
      L.setText('u5Off', Math.abs(last) > 1e3 ? 'diverged' : L.fmt(Math.abs(1 - last), 3));
      L.setText('u5Verdict', !isFinite(peak) || Math.abs(last) > 10 ? 'UNSTABLE ✕' : (peak > 1.25 ? 'Ringy — add D / trim I' : 'Well behaved ✓'));
    }
    L.bindRange('u5Kp', 'u5KpVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u5Ki', 'u5KiVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u5Kd', 'u5KdVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U5: lead/lag ---------- */
  L.safe('u5-comp', function () {
    var cv = $('u5bCv'); if (!cv) return;
    var comp = 'lead';
    function draw() {
      var wc = L.val('u5bFc', 2);
      var g = L.ctxOf(cv); if (!g) return;
      // plant 4/(s(s+2)) with K set for wgc ~ wc roughly; compensator adds
      function totalH(w) {
        var plant = L.cdiv(L.cx(6, 0), L.cmul(L.cx(0, w), L.cx(2, w)));
        var cf;
        if (comp === 'lead') {
          var alpha = 6;
          cf = L.cdiv(L.cx(1, w / wc), L.cx(1, w / (wc * alpha))); // zero at wc, pole above — scaled
          cf = L.cmul(cf, L.cx(alpha, 0));
        } else {
          var beta = 8;
          // lag: β·(1 + jω/(β·wc)) / (1 + jω/wc) — DC gain β, pole at wc, zero a decade below
          cf = L.cmul(L.cx(beta, 0), L.cdiv(L.cx(1, w / (beta * wc)), L.cx(1, w / wc)));
        }
        return L.cmul(plant, cf);
      }
      var ax = L.axes(g, { l: 44, r: 14, t: 14, b: 28 }, -1.5, 2, -180, 60);
      function curve(withComp, col) {
        g.c.strokeStyle = col; g.c.lineWidth = 2.2; g.c.beginPath();
        for (var i = 0; i <= 260; i++) {
          var lw = -1.5 + 3.5 * i / 260;
          var w = Math.pow(10, lw);
          var H = withComp ? totalH(w) : L.cdiv(L.cx(6, 0), L.cmul(L.cx(0, w), L.cx(2, w)));
          var ph = Math.atan2(H.im, H.re) * 180 / Math.PI;
          if (ph > 90) ph -= 360;
          var px = ax.X(lw), py = ax.Y(L.clamp(ph, -180, 60));
          if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        }
        g.c.stroke();
      }
      curve(false, 'rgba(243,237,228,0.35)');
      curve(true, ACC);
      // PM at unity gain
      function pm(withComp) {
        var best = null;
        for (var s = 0; s <= 500; s++) {
          var lw = -1.5 + 3.5 * s / 500;
          var w = Math.pow(10, lw);
          var H = withComp ? totalH(w) : L.cdiv(L.cx(6, 0), L.cmul(L.cx(0, w), L.cx(2, w)));
          var mag = L.cabs(H);
          if (best === null || Math.abs(Math.log10(Math.max(1e-9, mag))) < Math.abs(Math.log10(Math.max(1e-9, best.mag)))) {
            var ph = Math.atan2(H.im, H.re) * 180 / Math.PI;
            if (ph > 90) ph -= 360;
            best = { mag: mag, ph: ph };
          }
        }
        return 180 + best.ph;
      }
      var pm0 = pm(false), pm1 = pm(true);
      L.label(g.c, 'phase ∠ (deg) vs log ω — grey uncompensated, cyan compensated', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u5bPM', L.fmt(pm0, 0) + '° → ' + L.fmt(pm1, 0) + '°');
      L.setText('u5bEff', comp === 'lead' ? 'Phase bump at ωc ⇒ PM up' : 'Low-freq gain up, PM ~kept');
      L.setText('u5bNote', comp === 'lead' ? 'Lead: zero at ωc, pole α·ωc above. Phase bump centred near crossover ⇒ PM and speed both rise; watch HF noise gain.' : 'Lag: pole at ωc/β… zero at ωc. Gain below ωc rises β× (accuracy), phase at crossover barely dents if placed a decade below.');
    }
    L.seg('data-comp', function (v) { comp = v; draw(); });
    L.bindRange('u5bFc', 'u5bFcVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U6: state space ---------- */
  L.safe('u6-ss', function () {
    var cv = $('u6Cv'); if (!cv) return;
    function eig(a, b, c, d) {
      var tr = a + d, det = a * d - b * c;
      var disc = tr * tr / 4 - det;
      if (disc >= 0) { var s = Math.sqrt(disc); return [{ re: tr / 2 + s, im: 0 }, { re: tr / 2 - s, im: 0 }]; }
      var s2 = Math.sqrt(-disc);
      return [{ re: tr / 2, im: s2 }, { re: tr / 2, im: -s2 }];
    }
    function draw() {
      var a = L.val('u6a', 0), b = L.val('u6b', 1), c = L.val('u6c', -2), d = L.val('u6d', -1);
      var ev = eig(a, b, c, d);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 16, t: 18, b: 28 }, -4, 2, -3, 3);
      g.c.strokeStyle = ACC; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(0), ax.m.t); g.c.lineTo(ax.X(0), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      g.c.fillStyle = 'rgba(125,222,161,0.08)';
      g.c.fillRect(ax.m.l, ax.m.t, ax.X(0) - ax.m.l, ax.ph);
      ev.forEach(function (e) {
        L.dot(g, ax.X(L.clamp(e.re, -4, 2)), ax.Y(L.clamp(e.im, -3, 3)), 5, C.amber);
        g.c.strokeStyle = C.amber;
        g.c.beginPath(); g.c.arc(ax.X(L.clamp(e.re, -4, 2)), ax.Y(L.clamp(e.im, -3, 3)), 10, 0, Math.PI * 2); g.c.stroke();
      });
      L.label(g.c, 'eigenvalues λ(A) — green = stable half-plane', ax.m.l + 2, ax.m.t + 12, C.mut);
      function fmtE(e) { return L.fmt(e.re, 2) + (Math.abs(e.im) > 0.01 ? (e.im > 0 ? '+' : '') + L.fmt(e.im, 2) + 'j' : ''); }
      L.setText('u6L1', fmtE(ev[0]));
      L.setText('u6L2', fmtE(ev[1]));
      L.setText('u6Stab', ev.every(function (e) { return e.re < 0; }) ? 'Stable ✓' : 'UNSTABLE ✕');
      // controllability with B=[0;1]: [B AB] = [[0, b],[1, d]] det = -b
      L.setText('u6Ctrl', L.fmt(-b, 2) + (Math.abs(b) < 1e-9 ? ' → UNCONTROLLABLE' : ' ≠0 ✓'));
    }
    L.bindRange('u6a', 'u6aVal', function (v) { return L.fmt(v, 2); }, draw);
    L.bindRange('u6b', 'u6bVal', function (v) { return L.fmt(v, 2); }, draw);
    L.bindRange('u6c', 'u6cVal', function (v) { return L.fmt(v, 2); }, draw);
    L.bindRange('u6d', 'u6dVal', function (v) { return L.fmt(v, 2); }, draw);
  });

  /* ---------- U6: z-plane ---------- */
  L.safe('u6-z', function () {
    var cv = $('u6bCv'); if (!cv) return;
    function draw() {
      var sig = L.val('u6Sig', -1), om = L.val('u6Om', 2), T = L.val('u6T', 0.25);
      var r = Math.exp(sig * T), ang = om * T;
      var zr = r * Math.cos(ang), zi = r * Math.sin(ang);
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W / 2, cy = g.H / 2, R = Math.min(g.W, g.H) * 0.38;
      g.c.strokeStyle = ACC; g.c.lineWidth = 2;
      g.c.beginPath(); g.c.arc(cx, cy, R, 0, Math.PI * 2); g.c.stroke();
      g.c.fillStyle = 'rgba(125,222,161,0.07)';
      g.c.beginPath(); g.c.arc(cx, cy, R, 0, Math.PI * 2); g.c.fill();
      g.c.strokeStyle = 'rgba(243,237,228,0.2)';
      g.c.beginPath(); g.c.moveTo(cx - R - 8, cy); g.c.lineTo(cx + R + 8, cy); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(cx, cy - R - 8); g.c.lineTo(cx, cy + R + 8); g.c.stroke();
      var px = cx + R * zr, py = cy - R * zi;
      L.dot(g, L.clamp(px, 8, g.W - 8), L.clamp(py, 8, g.H - 8), 5.5, r < 1 ? C.amber : C.red);
      g.c.strokeStyle = C.amber; g.c.beginPath(); g.c.moveTo(cx, cy); g.c.lineTo(px, py); g.c.stroke();
      L.label(g.c, 'unit circle (|z|=1)', cx - R, cy - R - 10, ACC);
      L.label(g.c, 'z-plane: Re → · Im ↑', cx - R, cy + R + 18, C.mut);
      L.setText('u6Z', L.fmt(zr, 2) + (zi >= 0 ? '+' : '') + L.fmt(zi, 2) + 'j');
      L.setText('u6Zstab', r < 0.999 ? 'inside ✓ stable' : (r > 1.001 ? 'OUTSIDE ✕ unstable' : 'on circle — marginal'));
    }
    L.bindRange('u6Sig', 'u6SigVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u6Om', 'u6OmVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u6T', 'u6TVal', function (v) { return L.fmt(v, 2) + ' s'; }, draw);
  });
})();
