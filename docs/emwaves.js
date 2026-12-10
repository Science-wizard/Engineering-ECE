/**
 * EM Waves & Antennas: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'emwaves-done-v1', short: 'EM Waves', unitWord: 'Unit',
  unitNames: ['Maxwell & Static Fields', 'Uniform Plane Waves', 'Reflection, Refraction & Skin Effect', 'Transmission Lines', 'Waveguides', 'Antennas & Radiation'],
  hours: [10, 10, 10, 10, 9, 9],
  topics: {
    1: [
      ['Coulomb’s law and electric field', 'E of a point charge: Q/(4πε₀r²) radially outward, force F=qE on test charges. Superposition of many charges is linear algebra: add the vectors.', 'E = Q/(4πε₀r²) r̂'],
      ['Electric flux and Gauss’s law', '∮E·dS = Q_enc/ε₀: flux depends only on enclosed charge, not surface shape. Symmetric problems (spheres, lines, planes) fall out in one line — the lab’s flux readout.', '∮E·dS = Q/ε₀'],
      ['Electric potential', 'V=−∫E·dl; equipotentials are perpendicular to E. Conservative field ⇒ ∇×E=0 statically, so ∮E·dl=0 — the static special case Faraday generalises.', 'V = −∫E·dl'],
      ['Biot–Savart and Ampère’s circuital law', 'Currents make magnetic fields: ∮H·dl = I_enc. Infinite wire: B=μ₀I/2πr azimuthal. Ampère (without Maxwell’s term) fails for charging capacitors — the crack his term seals.', '∮H·dl = I_enc'],
      ['Magnetic flux and Gauss for B', '∮B·dS = 0 always: field lines close on themselves, no magnetic monopoles found to pin the equality. Flux linkage Φ=∫B·dS drives transformers and motors.', '∮B·dS = 0'],
      ['Faraday’s law of induction', '∮E·dl = −dΦ_B/dt: changing flux circulates E. Transformer EMF, generators, induction heating — and half of wave propagation (lab).', 'ℰ = −dΦ/dt'],
      ['Displacement current (Maxwell’s term)', '∂D/∂t acts as current in Ampère’s law: between capacitor plates (no conduction J) the magnetic field still circles, as if current flowed. This term makes waves self-sustaining.', '∇×H = J + ∂D/∂t'],
      ['Maxwell’s equations (differential form)', '∇·D=ρ, ∇·B=0, ∇×E=−∂B/∂t, ∇×H=J+∂D/∂t. In free space the curls couple E↔B into waves at c=1/√(ε₀μ₀)≈3×10⁸ m/s — derived, not assumed.', 'the four curls/divs'],
      ['Constitutive relations', 'D=εE, B=μH, J=σE bind fields to materials. ε, μ, σ classify media (dielectric/conductor/magnetic) and set every wave parameter in Units 2–3.', 'D=εE · B=μH · J=σE'],
      ['Boundary conditions (interface rules)', 'Tangential E continuous, normal D jumps by surface charge, tangential H jumps by surface current, normal B continuous. Fresnel reflection (U3) is these four, applied.', 'E_t · D_n · H_t · B_n rules'],
      ['Poisson and Laplace equations', 'Statics reduces to ∇²V=−ρ/ε (Poisson) or ∇²V=0 (Laplace, charge-free) with boundary conditions. Capacitance problems are Laplace problems in disguise — conformal mapping (CVTT) solves the hard shapes.', '∇²V = −ρ/ε'],
      ['Method of images', 'Replace a grounded conductor plane by a mirrored charge: field in the half-space is exact, boundary condition automatic. Classic exam and ESD-design tool.', 'mirror charge trick'],
      ['Inductance and capacitance energy', 'U_E=½∫D·E dV, U_B=½∫B·H dV. Antenna Q, resonator energy and colleague “stored vs radiated” splits all start here.', '½∫E·D · ½∫H·B'],
      ['Lorentz force', 'F=q(E+v×B): the force every antenna current and particle accelerator trades in; power-splitting between E (work) and B (steering only) explains motors vs cyclotrons.', 'F = q(E+v×B)'],
      ['Retarded potentials (preview)', 'Fields now depend on sources at earlier time (t−r/c): waves are statics with delay. Antennas (U6) live entirely in this regime.', 't − r/c']
    ],
    2: [
      ['Wave equation', 'From Maxwell in source-free uniform media: ∇²E=με·∂²E/∂t². Plane-wave solutions E₀e^{j(ωt−kz)} with k=ω√(με) fall out immediately.', '∇²E = με ∂²E/∂t²'],
      ['Uniform plane wave form', 'E=E₀cos(ωt−kz)â_x, H=(E₀/η)cos(ωt−kz)â_y: transverse, in phase (lossless), E⊥H⊥k̂. The lab animates exactly this pair.', 'E ⟂ H ⟂ k'],
      ['Phase and group velocity', 'v_p=ω/β=1/√(με) (phase fronts), v_g=dω/dβ (envelope, energy/information in dispersive media). Dielectrics slow both by √ε_r; waveguides split them (U5).', 'v_p · v_g'],
      ['Intrinsic impedance η', 'η=√(μ/ε): ratio E/H of the wave — 377 Ω free space, 188 Ω in ε_r=4 dielectric, milliohms in good conductors. Boundary reflection (U3) is η ratios.', 'η₀ ≈ 377 Ω'],
      ['Wavelength and frequency', 'λ=2π/β=v_p/f: media shrink λ (dielectric) independently of f. Antenna sizes (U6) are fractions of λ in situ, not in air.', 'λ = v_p/f'],
      ['Poynting vector', 'S=E×H (W/m² instantaneous), ⟨S⟩=|E₀|²/2η time-averaged: power flow direction and density. Link budgets and heating calculations speak S.', 'S = E×H'],
      ['Lossy media: α and β', 'σ>0 ⇒ k=α+jβ complex: E=E₀e^{−αz}cos(ωt−βz). α attenuates (Np/m), β still sets λ=2π/β. The lossy lab mode shows both.', 'k = α + jβ'],
      ['Good-dielectric approximation', 'σ/(ωε)≪1: α≈(σ/2)√(μ/ε), β≈ω√(με)(1+…). Cable/dielectric losses priced without complex square roots.', 'α ≈ ση/2'],
      ['Good-conductor limit', 'σ/(ωε)≫1: α≈β≈√(ωμσ/2)=1/δ, η≈(1+j)/σδ tiny and 45°-phased (E leads H). Skin effect (U3) and shield design live here.', 'η ≈ (1+j)R_s'],
      ['Polarisation basics', 'Path of E-tip at fixed z: linear (δ=0/180), circular (equal amps, ±90°), elliptical (general). Orthogonal polarisations don’t couple — satellite TV exploits both on one dish.', 'E-tip path'],
      ['Circular polarisation & handedness', 'RHCP rotates clockwise looking along −k (IEEE): GPS pays for it because reflections preserve handedness frames differently, multipath rejects. The pol lab’s δ sign.', 'RHCP/LHCP'],
      ['Polarisation mismatch', 'Coupling ∝ cos²(orientation angle) linear-linear; circular receives linear at −3 dB regardless of rotation. Antenna matching (U6) includes this factor silently.', 'PLF = cos²ψ'],
      ['Plane wave spectrum concept', 'Any wave = superposition of plane waves (Fourier): near-fields, beams and diffraction are spectrum integrals. Antenna pattern theory (U6) is this, applied.', 'superpose planes'],
      ['Standing waves (two counter-propagating)', 'E_fwd+E_rev: envelope with nodes every λ/2 — the transmission-line VSWR picture (U4) before wires are drawn. Shorts force E-node at the wall.', 'nodes λ/2'],
      ['Energy density and velocity of transport', 'u=½εE²+½μH²; in lossless media electric=magnetic halves, S/u=v_p: energy travels at the phase speed. Radiation fields (U6) inherit this bookkeeping.', 'S = u·v_p']
    ],
    3: [
      ['Fresnel reflection at normal incidence', 'Γ=(η₂−η₁)/(η₂+η₁), τ=2η₂/(η₂+η₁) for E. Power coefficients |Γ|² and (η₁/η₂)|τ|² sum to 1 when lossless. Lab: ε_{r2} slider sweeps both.', 'Γ · τ'],
      ['Reflection from perfect conductor', 'η₂≈0 ⇒ Γ=−1: E flips 180°, tangential E vanishes at surface, H doubles. Standing-wave nodes pinned at walls — waveguide modes (U5) are built on this.', 'Γ=−1 (PEC)'],
      ['Oblique incidence: TE/TM', 'Parallel polarisation (TM) and perpendicular (TE) reflect differently off-axis: Fresnel equations per polarisation, Snell’s law for θ_t. Optics and radar cross-sections speak this language.', 'Fresnel per pol.'],
      ['Brewster angle', 'θ_B=arctan√(ε₂μ₁/ε₁μ₂): TM reflection vanishes — polarising filters and low-loss radomes live near it (θ_B≈56° air→glass).', 'θ_B: Γ_TM=0'],
      ['Critical angle & total internal reflection', 'From dense to rare: θ>θ_c=arcsin√(ε₁/ε₂) reflects totally (fibre optics!, prism couplers). Evanescent tail decays beyond the interface', 'θ_c = asin(n₂/n₁)'],
      ['Refraction and Snell’s law', '√ε₁sinθ₁=√ε₂sinθ₂ (non-magnetic): bending toward normal entering denser media. Lens antennas and fibre numerical aperture are Snell with numbers.', 'n₁sinθ₁=n₂sinθ₂'],
      ['Skin depth', 'δ=√(2/ωμσ): fields/current decay e^{−z/δ} in conductors. Copper: 66 µm @1MHz, 2 µm @1GHz (lab). RF devices are surface devices.', 'δ ∝ 1/√f'],
      ['Surface resistance and internal inductance', 'R_s=1/(σδ)=√(ωμ/2σ) Ω/sq: conductor loss per square. Waveguide attenuation and cavity Q both price R_s (U5).', 'R_s = 1/σδ'],
      ['Good vs quasi vs non-conductor classification', 'σ/(ωε) decides: ≪1 dielectric, ~1 quasi (seawater RF), ≫1 conductor. Same Maxwell equations, three engineering regimes (lab materials).', 'σ/ωε ratio'],
      ['Evanescent waves', 'Beyond critical angle or below cutoff: field decays exponentially without propagation (α real, β=0). Tunnelled through thin barriers (frustrated TIR touchscreens).', 'decay, no travel'],
      ['Multiple reflections (thin films)', 'Interfaces a λ/4 apart reflect twice with phase relationships that can cancel (AR coatings) or add (etalons, mirrors). st Fabry–Pérot filters are controlled Γ bookkeeping.', 'λ/4 cancellation'],
      ['Polarisation on reflection', 'TE/TM Γs differ in sign/magnitude: reflected polarisation ellipse differs from incident (ellipsometry measures films this way). U2 pol lab meets U3 Fresnel.', 'Γ_TE ≠ Γ_TM'],
      ['Surface impedance boundary condition', 'Leontovich: E_t=Z_s(n̂×H) with Z_s=(1+j)R_s replaces volume conductor fields. Waveguide wall losses (U5) computed from it without meshing copper.', 'Z_s = (1+j)R_s'],
      ['Absorption and shielding basics', 'Shielding effectiveness = reflection + absorption (∝t/δ) + multiple-reflection terms. Enclosures need t≳3–5δ at the lowest frequency of concern (EMI design).', 'SE = R+A+M']
    ],
    4: [
      ['Transmission line parameters', 'Per-unit-length L′, C′ (differentials), G′, R′: Z₀=√((R′+jωL′)/(G′+jωC′))≈√(L′/C′) lossless; v_p=1/√(L′C′). Coax/microstrip geometry sets both (lab uses Z₀=50 Ω standard).', 'Z₀ · v_p'],
      ['Telegrapher’s equations', '−∂V/∂z=(R′+jωL′)I, −∂I/∂z=(G′+jωC′)V yield waves V⁺e^{−γz}+V⁻e^{+γz} with γ=α+jβ. Everything linebook derives from these two lines.', '∂V/∂z · ∂I/∂z'],
      ['Characteristic impedance', 'Z₀=√(L′/C′): 50 Ω (RF power), 75 Ω (video), 100 Ω (balanced/diff). Presenting Z_L=Z₀ absorbs all incident power — “matched” is this sentence.', 'matched load'],
      ['Reflection coefficient Γ', 'Γ(V)=(Z_L−Z₀)/(Z_L+Z₀): +1 open, −1 short, 0 matched. Γ rotates on the Smith chart with line length (lab) and transforms Z_in=Z₀(1+Γ)/(1−Γ).', 'Γ = (Z_L−Z₀)/(Z_L+Z₀)'],
      ['Input impedance transformation', 'Z_in=Z₀·(Z_L+jZ₀tanβl)/(Z₀+jZ_Ltanβl). Special cases: l=λ/2 repeats Z_L; l=λ/4 inverts (Z₀²/Z_L) — the matching transformer (Applications).', 'λ/4 inverts Z'],
      ['VSWR and standing waves', 'VSWR=(1+|Γ|)/(1−|Γ|): envelope peaks of superposed waves (lab). VSWR meters and analyser readouts quote it; power reflected fraction |Γ|².', 'VSWR=(1+|Γ|)/(1−|Γ|)'],
      ['Return loss and mismatch loss', 'RL=−20log₁₀|Γ| dB (how much bounces), ML=−10log₁₀(1−|Γ|²) dB (power not delivered). Link budgets book both (Comms).', 'RL · ML dB'],
      ['Smith chart', 'Γ-plane mapped to normalised impedance: constant-R circles, constant-X arcs, λ/8 scales around the rim. Matching = navigating to chart centre (1+j0). CVTT Ch.3: Möbius geometry drawn.', 'Γ→Z map'],
      ['Stub matching', 'Shunt/open-short stub adds pure susceptance to cancel load reactance at a chosen point; single-stub (tunable position+length) or quarter-wave transformer (fixed, narrowband).', 'cancel jX with stub'],
      ['Lossy lines: α, β, attenuation dB/m', 'α from R′/2Z₀+G′Z₀/2 (dielectric+conductor); skin effect makes R′∝√f (U3 δ again). Cable datasheets quote dB/100m at frequencies.', 'α ∝ √f (skin)'],
      ['Microstrip lines', 'PCB traces over ground plane: quasi-TEM, ε_eff between substrate and air, dispersion at high f. Z₀ by width/height ε_r (lab numbers are coax-normalised but microstrip is the PCB reality).', 'ε_eff microstrip'],
      ['Differential pairs', 'Even/odd modes, Z_diff=2Z₀(1±k): twisted pairs and LVDS; common-mode noise cancels in subtraction (Networks cabling, USB). Odd/even decomposition = Signals U1 even/odd, on wires.', 'Z_diff · CMRR'],
      ['Baluns and impedance transforming', 'Balanced↔unbalanced (coax↔dipole): λ/4 sleeves, ferrite chokes, Marchand baluns. Current baluns kill coax-shield currents that distort patterns (U6).', 'balun types'],
      ['Open/short λ/8 stubs as reactances', 'Shorted λ/8 ≈ inductor, open λ/8 ≈ capacitor at RF — bias tees, traps and filters built from line scraps. Above ~λ/20, wires ARE components.', 'wire = component'],
      ['Time-domain reflectometry (TDR)', 'Launch a step, time the Γ echoes: distance-to-fault from echo delay (v_p·t/2). Cable faults, PCB skew and connector health read like radar.', 'echo → distance']
    ],
    5: [
      ['Why waveguides?', 'Above GHz, wires radiate and loss skyrockets; hollow metal pipes guide cleanly (fraction dB/m), carry kW, and their walls need no dielectric. Radar, satellite feeds, accelerator RF.', 'pipe > wire @GHz'],
      ['Modes: TE, TM, TEM', 'TE (E_t only), TM (H_t only), TEM (both transverse): hollow single-conductor guides forbid TEM (needs two conductors) — coax keeps it. Boundary conditions sort solutions into modes.', 'TE/TM no TEM'],
      ['Rectangular guide TE₁₀', 'Dominant mode: E_y∝sin(πx/a), zero at walls x=0,a. λ_c=2a (lab). “10” = 1 half-wave across a, 0 across b.', 'TE₁₀ dominant'],
      ['Cutoff frequency', 'f_c(mn)=c/2·√((m/a)²+(n/b)²). Below f_c(mn) that mode is evanescent (U3): guides are high-pass filters by geometry.', 'f_c by mode'],
      ['Guide wavelength λ_g', 'λ_g=λ₀/√(1−(f_c/f)²) (lab): →∞ at cutoff, →λ₀ at high f. Phase velocity v_p=fλ_g>c (allowed: no energy rides at v_p), group v_g=c²/v_p<c.', 'v_p·v_g=c²'],
      ['Wave impedances Z_TE, Z_TM', 'Z_TE=η/√(1−(f_c/f)²) (>η), Z_TM=η√(1−(f_c/f)²) (<η): mode impedances set probe coupling and discontinuities. Note they vary with f unlike lines.', 'Z(f) varies'],
      ['Single-mode bandwidth', 'Operate f_c(10)<f<f_c(20)=2f_c(10) (with b=a/2, TE₀₁ coincides) → ratio ~2: waveguide bands (WR-90 X-band 8.2–12.4 ≈ 1.5×) keep margins both ends.', 'octave ×~1.5'],
      ['Attenuation in guides', 'Wall currents × R_s (U3): α_c minimum mid-band (~0.1 dB/m X-band copper). Dielectric filling adds α_d∝f·tanδ. Cavity Qs reuse the same wall-loss bookkeeping.', 'α_c mid-band min'],
      ['Power handling and breakdown', 'Peak power ∝ab·E_bd²·√(1−(f_c/f)²) (air breaks ~3 MV/m): MW radar pulses; pressurised/SF₆ guides raise it. Multipactor in vacuum gaps caps satellite guides.', 'MW peaks'],
      ['Flanges, bends and twists', 'Choke flanges (λ/4 groove) seal RF without contact; E/H-plane bends and twists route pipes. Discontinuities radiate/reflect (mode converters by design).', 'choke flange'],
      ['Circular waveguide modes', 'TE₁₁ dominant (like coax-fed), TM₀₁ for accelerators; cutoff λ_c≈1.706·2a etc. Rotary joints spin circular guides (radar antennas).', 'TE₁₁ dominant'],
      ['Dielectric waveguides & fibres', 'Solid dielectric rods/fibres guide by total internal reflection (U3 θ_c): TEM-like modes, dispersion engineering — optical fibre is this unit with glass and lasers.', 'TIR guiding'],
      ['Resonant cavities', 'Guide shorted both ends ⇒ standing modes (λ_g/2 multiples): cavity resonators, filters, accelerators. Q=ω·stored/loss — R_s again (U3).', 'guide + shorts = cavity']
    ],
    6: [
      ['Radiation from accelerated charge', 'Static fields don’t radiate; oscillating currents do — retarded potentials (U1) give far fields ∝e^{−jkr}/r from current moments. Antennas are controlled accelerated charge.', 'far field ∝ 1/r'],
      ['Hertzian (short) dipole', 'Element Idl: pattern sinθ doughnut, R_rad=80π²(l/λ)² tiny for l≪λ (hard to match, yet the theory atom for all arrays).', 'R_rad ∝ (l/λ)²'],
      ['Half-wave dipole', 'l=λ/2: doughnut D=1.64 (2.15 dBi), R_in≈73 Ω, nulls off the ends (lab). The reference antenna gain is measured against it (dBd).', 'λ/2 · 73 Ω'],
      ['Monopole over ground plane', 'λ/4 wire over perfect ground = half the dipole image: D≈3.28 (+1.5 dB over dipole), R≈36.5 Ω. Car/GPS puck antennas.', 'λ/4 · 36 Ω'],
      ['Radiation resistance', 'Power radiated bookkept as I²R_rad/2 at feed: R_rad(l) from lab (73 Ω at λ/2, ~200 Ω at λ, collapses at full-wave 0 at feed). Matching starts here.', 'R_rad(l/λ)'],
      ['Directivity, gain, efficiency', 'D=4πU_max/P_rad; G=ηD (ohmic loss); dBi/dBd references. Pattern plots (lab) are U(θ,φ) slices of this bookkeeping.', 'G = ηD'],
      ['Effective aperture', 'A_e=λ²G/4π: receiving area the antenna pretends to have — Friis formula’s other half. Big G or big λ collects more real power.', 'A_e = λ²G/4π'],
      ['Antenna arrays & array factor', 'N elements: pattern = element × array factor AF=Σe^{jψₙ}; spacing/phase steer and shape (lab: 2 elements). Phased arrays = AF with electronic β per element.', 'AF steering'],
      ['Beamwidth and sidelobes', 'HPBW≈70λ/D (aperture D), sidelobes trade taper (Taylor/Cheb Taylor windows: −30 dB vs wider main lobe). Radar/5G pattern specs quote both numbers.', 'HPBW · SLL'],
      ['Polarisation of antennas', 'Linear vertical/horizontal, circular via crossed elements or spiral: mismatch factor (U2) prices cross-pol links e.g. −3 dB circular→linear. Dual-pol MIMO uses both (Comms).', 'pol matching'],
      ['Bandwidth and Q of antennas', 'Electrically small ⇒ high Q ⇒ narrowband (Chu limit): ka≪1 caps BW×efficiency. Phone antennas fight this bound daily with matching networks.', 'Chu limit'],
      ['Friis transmission formula', 'P_r=P_tG_tG_r(λ/4πR)² (far field R≫2D²/λ): the link equation Comms sizes everything against. U2 η, U4 matches and this G chain close the budget.', 'Friis'],
      ['Antenna types survey', 'Dipole/monopole, patch (printed, low profile), horn (guide-fed), parabola (high gain reflector), helix (circular pol), Yagi-Uda (directed TV/wifi). Form follows pattern need.', 'choose by pattern'],
      ['Near-field/far-field boundary', 'Fraunhofer starts R≳2D²/λ: patterns (lab) are far-field statements; near-field probes/holography measure aperture fields to synthesise them.', '2D²/λ']
    ]
  },
  quiz: [
    { u: 1, c: '#7dd3e0', q: 'Maxwell’s displacement-current term ∂D/∂t, added to Ampère’s law, primarily enables…', opts: ['Electrostatics', 'Charging capacitors to spark', 'Self-sustaining EM waves in free space', 'Magnetic monopoles'], a: 2, why: 'Without it B would vanish between capacitor plates (no J), breaking ∇×H=J. With it, changing E makes B and vice versa — the wave bootstraps (Faraday lab).' },
    { u: 2, c: '#f0a45c', q: 'In free space η≈377 Ω. In a lossless ε_r=4 dielectric, η becomes…', opts: ['754 Ω', '188 Ω', '377 Ω unchanged', '0 Ω'], a: 1, why: 'η=√(μ/ε)=377/√ε_r=188 Ω, λ halves too. The propagation lab shows both scaling together.' },
    { u: 3, c: '#b49ae0', q: 'A wave hits a perfect conductor. Γ and phase behaviour are…', opts: ['Γ=+1, E in phase', 'Γ=−1, reflected E flipped 180°', 'Γ=0, all transmitted', 'Γ=j, elliptical'], a: 1, why: 'η₂≈0 forces tangential E→0 at the wall: E_i+E_r=0 ⇒ Γ=−1. Standing E-node pinned at surface (skin lab’s conductor limit).' },
    { u: 4, c: '#7de0a3', q: 'A matched λ/2 lossless line section (Z_L=Z₀) has input impedance…', opts: ['2Z₀', 'Z₀ (λ/2 repeats the load)', '0', '∞'], a: 1, why: 'Γ rotates 360° over λ/2 electrical (2βl=2π), returning Z_in=Z_L=Z₀. λ/4 instead inverts: Z_in=Z₀²/Z_L (Γ-rotation lab).' },
    { u: 5, c: '#f08ac0', q: 'WR-90 guide (a=22.9 mm) in TE₁₀ has cutoff f_c≈…', opts: ['3.3 GHz', '6.56 GHz', '13 GHz', '2.6 GHz'], a: 1, why: 'f_c=c/2a=3×10⁸/(2×0.0229)≈6.55 GHz — X-band guides start at 8.2 GHz, safely above (cutoff lab).' },
    { u: 6, c: '#f08a5c', q: 'A λ/2 dipole’s end-fire directions (off the wire ends) radiate…', opts: ['Maximum power', 'Nulls (sinθ=0 on axis)', 'Circular polarisation', 'Nothing can be said'], a: 1, why: 'Pattern ∝sinθ: doughnut plane broadside, nulls along the axis — the dipole pattern lab collapses the ends exactly as L→λ/2.' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#7dd3e0';
  var C0 = 3e8, ETA0 = 376.73;

  /* ---------- HERO: travelling plane wave ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      var ax = L.axes(g, { l: 16, r: 16, t: 26, b: 30 }, 0, 6, -1.3, 1.3);
      var lam = 2.2;
      function arrow(x, y, len, ang, color) {
        var x2 = x + len * Math.cos(ang), y2 = y + len * Math.sin(ang);
        g.c.strokeStyle = color; g.c.lineWidth = 2;
        g.c.beginPath(); g.c.moveTo(x, y); g.c.lineTo(x2, y2); g.c.stroke();
        var ah = 7;
        g.c.beginPath();
        g.c.moveTo(x2, y2);
        g.c.lineTo(x2 - ah * Math.cos(ang - 0.45), y2 - ah * Math.sin(ang - 0.45));
        g.c.moveTo(x2, y2);
        g.c.lineTo(x2 - ah * Math.cos(ang + 0.45), y2 - ah * Math.sin(ang + 0.45));
        g.c.stroke();
      }
      for (var i = 0; i <= 10; i++) {
        var x = i * 0.58;
        var ph = 2 * Math.PI * (x / lam - t * 0.55);
        var e = Math.cos(ph);
        var px = ax.X(x), py = ax.Y(0);
        arrow(px, py, e * 34, e >= 0 ? -Math.PI / 2 : Math.PI / 2, C.cyan);
        arrow(px, py, e * 22, e >= 0 ? 0 : Math.PI, C.pink);
      }
      L.label(g.c, 'E (cyan, vertical) ⟂ H (pink, ⟂ page-ish) ⟂ travel →', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.label(g.c, 'both flip sign together every λ/2…', ax.m.l + 2, g.H - 8, C.mut);
    });
  });

  /* ---------- U1: point charge field ---------- */
  L.safe('u1-charge', function () {
    var cv = $('u1Cv'); if (!cv) return;
    var sign = 1;
    function draw() {
      var Q = L.val('u1Q', 1);
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W / 2, cy = g.H / 2;
      var ax = L.axes(g, { l: 12, r: 12, t: 12, b: 12 }, -3, 3, -2, 2);
      // equipotential circles
      g.c.strokeStyle = 'rgba(180,154,224,0.4)'; g.c.lineWidth = 1.2;
      [0.5, 1.0, 1.5, 2.0].forEach(function (r) {
        g.c.beginPath(); g.c.arc(cx, cy, Math.abs(ax.X(r) - ax.X(0)), 0, Math.PI * 2); g.c.stroke();
      });
      // field arrows grid
      for (var gx = -2.7; gx <= 2.7; gx += 0.55) for (var gy = -1.7; gy <= 1.7; gy += 0.55) {
        var dist = Math.hypot(gx, gy);
        if (dist < 0.45) continue;
        var px = ax.X(gx), py = ax.Y(gy);
        var ang = Math.atan2(-gy, gx) + (sign > 0 ? 0 : Math.PI);
        var len = Math.min(17, 260 / (dist * dist * 40 + 4));
        var x2 = px + len * Math.cos(ang), y2 = py + len * Math.sin(ang);
        g.c.strokeStyle = 'rgba(125,211,224,0.75)'; g.c.lineWidth = 1.3;
        g.c.beginPath(); g.c.moveTo(px, py); g.c.lineTo(x2, y2); g.c.stroke();
        var ah = 4.5;
        g.c.beginPath();
        g.c.moveTo(x2, y2);
        g.c.lineTo(x2 - ah * Math.cos(ang - 0.5), y2 - ah * Math.sin(ang - 0.5));
        g.c.moveTo(x2, y2);
        g.c.lineTo(x2 - ah * Math.cos(ang + 0.5), y2 - ah * Math.sin(ang + 0.5));
        g.c.stroke();
      }
      g.c.fillStyle = sign > 0 ? C.amber : C.cyan;
      g.c.beginPath(); g.c.arc(cx, cy, 13, 0, Math.PI * 2); g.c.fill();
      L.label(g.c, sign > 0 ? '+' : '−', cx, cy + 5, '#10141b', 'center', 15);
      var r = 1.5; // probe at 1.5 units (treat unit = 1 m-ish scaled)
      var E = 9e9 * Q * 1e-6 / (r * r);
      L.setText('u1E', L.fmt(E / 1000, 1) + ' kV/m @1.5u');
      L.setText('u1Flux', L.fmt(Q * 1e-6 / 8.854e-12 / 1000, 1) + ' kV·m²/m (Q/ε₀)');
    }
    L.seg('data-charge', function (v) { sign = v === 'pos' ? 1 : -1; draw(); });
    L.bindRange('u1Q', 'u1QVal', function (v) { return L.fmt(v, 1) + ' µC'; }, draw);
  });

  /* ---------- U1: Faraday ---------- */
  L.safe('u1-faraday', function () {
    var cv = $('u1bCv'); if (!cv) return;
    function draw() {
      var rate = L.val('u1Rate', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W / 2, cy = g.H / 2;
      // B dots into/out growing
      var nD = Math.round(rate * 8);
      g.c.fillStyle = ACC;
      for (var i = 0; i < nD; i++) {
        var ang = i * 2.4, rad = 18 + (i % 5) * 17;
        var x = cx + rad * Math.cos(ang) * 1.7, y = cy + rad * Math.sin(ang);
        g.c.beginPath(); g.c.arc(x, y, rate > 3.4 ? 3.4 : 2.4, 0, Math.PI * 2); g.c.fill();
        g.c.strokeStyle = ACC; g.c.beginPath(); g.c.moveTo(x, y); g.c.lineTo(x + 5, y + 2); g.c.stroke();
      }
      // circulating E loop
      var R = 92, strength = L.clamp(rate / 5, 0, 1);
      g.c.strokeStyle = C.amber; g.c.lineWidth = 1 + 2.4 * strength;
      g.c.beginPath();
      for (var a = 0; a <= Math.PI * 2 + 0.01; a += 0.08) {
        var x2 = cx + R * Math.cos(a) * 1.7, y2 = cy + R * Math.sin(a);
        if (a === 0) g.c.moveTo(x2, y2); else g.c.lineTo(x2, y2);
      }
      g.c.stroke();
      // arrowhead on loop (direction opposes B change: B out growing => E clockwise viewed from +z... draw arrow)
      var ahAng = -0.6;
      var hx = cx + R * Math.cos(ahAng) * 1.7, hy = cy + R * Math.sin(ahAng);
      var tang = ahAng + Math.PI / 2; // CCW tangent
      g.c.strokeStyle = C.amber; g.c.lineWidth = 2.4;
      g.c.beginPath();
      g.c.moveTo(hx, hy);
      g.c.lineTo(hx - 12 * Math.cos(tang - 0.5), hy - 12 * Math.sin(tang - 0.5));
      g.c.moveTo(hx, hy);
      g.c.lineTo(hx - 12 * Math.cos(tang + 0.5), hy - 12 * Math.sin(tang + 0.5));
      g.c.stroke();
      L.label(g.c, 'B emerging (×) — grows with dB/dt', cx, 18, ACC, 'center');
      L.label(g.c, 'induced E loop (amber)', cx, g.H - 10, C.amber, 'center');
      L.setText('u1Emf', rate === 0 ? '0 (static B: no E!) ' : '−' + L.fmt(rate * 0.5, 2) + ' V (∝ rate)');
      L.setText('u1Lenz', rate > 0 ? 'opposes the growth' : 'no induction');
    }
    L.bindRange('u1Rate', 'u1RateVal', function (v) { return L.fmt(v, 2) + ' T/s'; }, draw);
  });

  /* ---------- U2: propagation ---------- */
  L.safe('u2-prop', function () {
    var cv = $('u2Cv'); if (!cv) return;
    var med = 'free';
    function params(freqGHz) {
      var f = freqGHz * 1e9;
      if (med === 'free') return { lam: C0 / f, eta: ETA0, vp: C0, alpha: 0, beta: 2 * Math.PI * f / C0 };
      if (med === 'diel') { var er = 4; return { lam: C0 / (f * 2), eta: ETA0 / 2, vp: C0 / 2, alpha: 0, beta: 2 * Math.PI * f * 2 / C0 }; }
      var er2 = 4, sig = 0.1, mu0 = 4 * Math.PI * 1e-7, eps = er2 * 8.854e-12;
      var k = Math.sqrt(Math.pow(Math.PI * f, 2) * 0 + Math.pow(2 * Math.PI * f, 2) * mu0 * eps - Math.pow(0, 2));
      var alpha = 2 * Math.PI * f * Math.sqrt(mu0 * eps / 2 * (Math.sqrt(1 + Math.pow(sig / (2 * Math.PI * f * eps), 2)) - 1));
      var beta = 2 * Math.PI * f * Math.sqrt(mu0 * eps / 2 * (Math.sqrt(1 + Math.pow(sig / (2 * Math.PI * f * eps), 2)) + 1));
      return { lam: 2 * Math.PI / beta, eta: ETA0 / 2, vp: 2 * Math.PI * f / beta, alpha: alpha, beta: beta };
    }
    function draw() {
      var fG = L.val('u2Freq', 3);
      var p = params(fG);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 0.3, -1.3, 1.3);
      L.trace(g, ax, function (z) {
        return Math.exp(-p.alpha * z) * Math.cos(2 * Math.PI * z / p.lam);
      }, 0, 0.3, ACC, 2.6, 360);
      L.label(g.c, 'E(z) snap-shot — wavelength ' + (p.lam * 1000 >= 10 ? L.fmt(p.lam * 100, 0) + ' cm' : L.fmt(p.lam * 1000, 1) + ' mm'), ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u2Lam', p.lam * 1000 >= 10 ? L.fmt(p.lam * 100, 1) + ' cm' : L.fmt(p.lam * 1000, 1) + ' mm');
      L.setText('u2Eta', L.fmt(p.eta, 0) + ' Ω');
      L.setText('u2Vp', L.fmt(p.vp / C0, 2) + ' c');
      L.setText('u2Alpha', p.alpha === 0 ? '0 ✓' : L.fmt(p.alpha, 1) + ' Np/m');
    }
    L.seg('data-med', function (v) { med = v; draw(); });
    L.bindRange('u2Freq', 'u2FreqVal', function (v) { return L.fmt(v, 1) + ' GHz'; }, draw);
  });

  /* ---------- U2: polarisation ---------- */
  L.safe('u2-pol', function () {
    var cv = $('u2bCv'); if (!cv) return;
    function draw() {
      var A = L.val('u2Ey', 0), delta = L.val('u2Ph', 0) * Math.PI / 180;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 40, t: 16, b: 26 }, -1.3, 1.3, -1.3, 1.3);
      // trace closed path
      g.c.strokeStyle = 'rgba(125,211,224,0.25)'; g.c.lineWidth = 2; g.c.beginPath();
      for (var i = 0; i <= 200; i++) {
        var th = i / 200 * Math.PI * 2;
        var x = Math.cos(th), y = A * Math.cos(th + delta);
        var px = ax.X(x), py = ax.Y(y);
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      // moving tip
      var animated = L.reduced ? 0.7 : (performance.now() / 1400) % (Math.PI * 2);
      var tx = Math.cos(animated), ty = A * Math.cos(animated + delta);
      L.trace(g, ax, function (xx) { return 0; }, -1.3, 1.3, 'rgba(0,0,0,0)', 1);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2;
      g.c.beginPath(); g.c.moveTo(ax.X(0), ax.Y(0)); g.c.lineTo(ax.X(tx), ax.Y(ty)); g.c.stroke();
      L.dot(g, ax.X(tx), ax.Y(ty), 4.5, ACC);
      L.dot(g, ax.X(tx), ax.Y(0), 3, C.pink);
      g.c.strokeStyle = C.pink; g.c.setLineDash([3, 3]);
      g.c.beginPath(); g.c.moveTo(ax.X(tx), ax.Y(0)); g.c.lineTo(ax.X(tx), ax.Y(ty)); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'E_x →', ax.m.l + ax.pw - 34, ax.Y(0) - 8, C.mut);
      L.label(g.c, 'E_y ↑', ax.X(0) + 6, ax.m.t + 14, C.mut);
      L.label(g.c, 'tip path (cyan) · instant E (solid)', ax.m.l + 2, ax.m.t + 12, C.mut);
      var pol, hand;
      if (A < 0.03) { pol = 'Linear (x̂)'; hand = '—'; }
      else if (A < 0.97 && A > 0.03 && Math.abs(Math.abs(delta) - Math.PI) < 0.02) { pol = 'Linear (tilted)'; hand = 'δ=180°'; }
      else if (Math.abs(delta) < 0.03 || Math.abs(Math.abs(delta) - Math.PI) < 0.03) { pol = 'Linear (tilted)'; hand = '—'; }
      else if (Math.abs(A - 1) < 0.06 && Math.abs(Math.abs(delta) - Math.PI / 2) < 0.06) { pol = 'Circular'; hand = delta > 0 ? 'one handedness' : 'other handedness'; }
      else { pol = 'Elliptical'; hand = delta > 0 ? 'LH-ish rotation' : 'RH-ish rotation'; }
      L.setText('u2Pol', pol);
      L.setText('u2Hand', A < 0.03 ? '—' : hand);
      // keep animating while visible
      if (!L.reduced && L.visible(cv)) requestAnimationFrame(draw);
    }
    L.bindRange('u2Ey', 'u2EyVal', function (v) { return L.fmt(v, 2); }, function () { draw(); });
    L.bindRange('u2Ph', 'u2PhVal', function (v) { return L.fmt(v, 0) + '°'; }, function () { draw(); });
    draw();
  });

  /* ---------- U3: reflection ---------- */
  L.safe('u3-refl', function () {
    var cv = $('u3Cv'); if (!cv) return;
    function draw() {
      var er2 = L.val('u3Er', 4);
      var eta1 = ETA0, eta2 = ETA0 / Math.sqrt(er2);
      var Gamma = (eta2 - eta1) / (eta2 + eta1);
      var tau = 2 * eta2 / (eta2 + eta1);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 14, t: 16, b: 26 }, -1, 1, -1.5, 1.5);
      var xsep = ax.X(0);
      // boundary
      g.c.strokeStyle = 'rgba(243,237,228,0.6)'; g.c.lineWidth = 2;
      g.c.beginPath(); g.c.moveTo(xsep, ax.m.t); g.c.lineTo(xsep, ax.m.t + ax.ph); g.c.stroke();
      L.label(g.c, 'εr1=1', ax.m.l + 4, ax.m.t + 12, C.mut);
      L.label(g.c, 'εr2=' + L.fmt(er2, 1), xsep + 8, ax.m.t + 12, C.purple);
      function wave(x0, x1, amp, k, ph, color) {
        g.c.strokeStyle = color; g.c.lineWidth = 2.2; g.c.beginPath();
        for (var i = 0; i <= 160; i++) {
          var x = x0 + (x1 - x0) * i / 160;
          var px = ax.X(x), py = ax.Y(amp * Math.cos(k * x + ph));
          if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        }
        g.c.stroke();
      }
      wave(-1, 0, 1, 9, 0, ACC); // incident
      wave(-1, 0, Gamma, 9, 0, C.pink); // reflected (same phase origin at boundary approx)
      wave(0, 1, tau, 9 * Math.sqrt(er2), 0, C.green); // transmitted shorter lambda
      L.label(g.c, 'incident ▶', ax.m.l + 2, ax.m.t + 26, ACC);
      L.label(g.c, 'reflected ◀ (Γ)', ax.m.l + 2, ax.m.t + 40, C.pink);
      var Pr = Gamma * Gamma * 100;
      var Pt = Math.max(0, 100 - Pr);
      L.setText('u3Gamma', L.fmt(Gamma, 2));
      L.setText('u3Tau', L.fmt(tau, 2));
      L.setText('u3Pr', L.fmt(Pr, 0) + '%');
      L.setText('u3Pt', L.fmt(Pt, 0) + '%');
    }
    L.bindRange('u3Er', 'u3ErVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U3: skin depth ---------- */
  L.safe('u3-skin', function () {
    var cv = $('u3bCv'); if (!cv) return;
    var MATS = {
      cu: { name: 'Cu', sigma: 5.8e7, mu: 1, c: ACC },
      al: { name: 'Al', sigma: 3.5e7, mu: 1, c: C.amber },
      sea: { name: 'Sea', sigma: 4, mu: 1, c: C.pink }
    };
    var sel = 'cu';
    function delta(f, m) {
      var mu = 4 * Math.PI * 1e-7 * m.mu;
      return Math.sqrt(2 / (2 * Math.PI * f * mu * m.sigma));
    }
    function draw() {
      var lf = L.val('u3Freq', 6);
      var f = Math.pow(10, lf);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 56, r: 14, t: 16, b: 26 }, 3, 9, -3, 5);
      function curve(m, col, wdt) {
        g.c.strokeStyle = col; g.c.lineWidth = wdt; g.c.beginPath();
        for (var i = 0; i <= 160; i++) {
          var lff = 3 + 6 * i / 160;
          var d = delta(Math.pow(10, lff), m);
          var ld = Math.log10(d * 1000); // mm
          var px = ax.X(lff), py = ax.Y(L.clamp(ld, -3, 5));
          if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
        }
        g.c.stroke();
      }
      Object.keys(MATS).forEach(function (kkey) {
        var m = MATS[kkey];
        curve(m, kkey === sel ? m.c : 'rgba(243,237,228,0.3)', kkey === sel ? 2.6 : 1.3);
      });
      var m = MATS[sel];
      var d = delta(f, m);
      L.dot(g, ax.X(lf), ax.Y(Math.log10(d * 1000)), 4.5, m.c);
      L.label(g.c, 'log f → · log δ (mm) ↑', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u3Delta', d >= 1e-3 ? L.fmt(d * 1000, 1) + ' mm' : L.fmt(d * 1e6, 1) + ' µm');
      L.setText('u3Rs', L.fmt(1 / (m.sigma * d) * 1000, 3) + ' mΩ/sq');
    }
    L.seg('data-skin', function (v) { sel = v; draw(); });
    L.bindRange('u3Freq', 'u3FreqVal', function (v) { var f = Math.pow(10, v); return f >= 1e6 ? L.fmt(f / 1e6, 1) + ' MHz' : Math.round(f / 1000) + ' kHz'; }, draw);
  });

  /* ---------- U4: Gamma rotation ---------- */
  L.safe('u4-gamma', function () {
    var cv = $('u4Cv'); if (!cv) return;
    function draw() {
      var rl = L.val('u4Rl', 1.5), xl = L.val('u4Xl', 0), len = L.val('u4Len', 45);
      var zl = { re: rl, im: xl };
      var gl = L.cdiv(L.cx(zl.re - 1, zl.im), L.cx(zl.re + 1, zl.im));
      var rot = -2 * len * Math.PI / 180;
      var gin = L.cmul(gl, L.cx(Math.cos(rot), Math.sin(rot)));
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W / 2 - 10, cy = g.H / 2 + 6, R = Math.min(g.W, g.H) * 0.36;
      // unit circle
      g.c.strokeStyle = 'rgba(243,237,228,0.35)'; g.c.lineWidth = 1.6;
      g.c.beginPath(); g.c.arc(cx, cy, R, 0, Math.PI * 2); g.c.stroke();
      g.c.strokeStyle = 'rgba(243,237,228,0.15)';
      g.c.beginPath(); g.c.moveTo(cx - R, cy); g.c.lineTo(cx + R, cy); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(cx, cy - R); g.c.lineTo(cx, cy + R); g.c.stroke();
      // arc of rotation
      var a0 = Math.atan2(-gl.im, gl.re), a1 = Math.atan2(-gin.im, gin.re);
      g.c.strokeStyle = C.amber; g.c.lineWidth = 2.2; g.c.beginPath();
      g.c.arc(cx, cy, R * L.clamp(L.cabs(gl), 0, 1), a0, a1, rot < 0);
      g.c.stroke();
      function pt(z, col, lab) {
        var px = cx + R * z.re, py = cy - R * z.im;
        L.dot(g, px, py, 5, col);
        L.label(g.c, lab, px + 10, py - 6, col);
        g.c.strokeStyle = col; g.c.lineWidth = 1.2;
        g.c.beginPath(); g.c.moveTo(cx, cy); g.c.lineTo(px, py); g.c.stroke();
      }
      pt(gl, ACC, 'ΓL');
      pt(gin, C.amber, 'Γin');
      L.label(g.c, 'Smith Γ-plane (unit circle)', cx - R, cy - R - 10, C.mut);
      L.label(g.c, 'λ/2 = full turn · λ/4 = half turn', cx - R, cy + R + 18, C.mut);
      var zin = L.cdiv(L.cx(1 + gin.re, gin.im), L.cx(1 - gin.re, -gin.im));
      var vswr = (1 + L.cabs(gl)) / Math.max(0.01, 1 - L.cabs(gl));
      L.setText('u4GL', L.fmt(gl.re, 2) + (gl.im >= 0 ? '+' : '') + L.fmt(gl.im, 2) + 'j');
      L.setText('u4GIn', L.fmt(gin.re, 2) + (gin.im >= 0 ? '+' : '') + L.fmt(gin.im, 2) + 'j');
      L.setText('u4ZIn', L.fmt(zin.re, 2) + (zin.im >= 0 ? '+' : '') + L.fmt(zin.im, 2) + 'j');
      L.setText('u4Vswr', L.fmt(vswr, 2));
    }
    L.bindRange('u4Rl', 'u4RlVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u4Xl', 'u4XlVal', function (v) { return L.fmt(v, 1); }, draw);
    L.bindRange('u4Len', 'u4LenVal', function (v) { return Math.round(v) + '°'; }, draw);
  });

  /* ---------- U4: standing wave ---------- */
  L.safe('u4-vswr', function () {
    var cv = $('u4bCv'); if (!cv) return;
    function draw() {
      var Gam = L.val('u4Gamma', 0.5);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 42, r: 14, t: 16, b: 26 }, 0, 2, -1.4, 1.4);
      function env(t, phase) { return (1 + Gam * Math.cos(4 * Math.PI * t + phase)) ; }
      g.c.strokeStyle = 'rgba(255,255,255,0.14)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(1)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(1)); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(-1)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(-1)); g.c.stroke(); g.c.setLineDash([]);
      L.trace(g, ax, function (t) { return Math.cos(4 * Math.PI * t) + Gam * Math.cos(4 * Math.PI * t); }, 0, 2, 'rgba(125,211,224,0.001)', 1);
      // envelope curves separate
      g.c.strokeStyle = ACC; g.c.lineWidth = 2; g.c.beginPath();
      for (var i = 0; i <= 200; i++) { var t = 2 * i / 200; var px = ax.X(t), py = ax.Y(1 + Gam * Math.cos(4 * Math.PI * t)); if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py); }
      g.c.stroke();
      g.c.strokeStyle = C.pink; g.c.beginPath();
      for (var j = 0; j <= 200; j++) { var t2 = 2 * j / 200; var px2 = ax.X(t2), py2 = ax.Y(-(1 + Gam * Math.cos(4 * Math.PI * t2))); if (j === 0) g.c.moveTo(px2, py2); else g.c.lineTo(px2, py2); }
      g.c.stroke();
      // actual voltage (fast oscillation) faint
      L.trace(g, ax, function (t) { return Math.cos(6 * Math.PI * t) + Gam * Math.cos(6 * Math.PI * t); }, 0, 2, 'rgba(240,164,92,0.35)', 1.3, 340);
      L.label(g.c, 'envelope (cyan/pink) · instantaneous |V| amber · load →', ax.m.l + 2, ax.m.t + 12, C.mut);
      var vswr = (1 + Gam) / Math.max(0.01, 1 - Gam);
      L.setText('u4bVswr', L.fmt(vswr, 2));
      L.setText('u4bRefl', L.fmt(Gam * Gam * 100, 0) + '%');
      L.setText('u4bRl', Gam > 0 ? L.fmt(-20 * Math.log10(Gam), 1) + ' dB' : '∞ dB');
      L.setText('u4bMl', Gam >= 0.999 ? '∞' : L.fmt(-10 * Math.log10(Math.max(0.001, 1 - Gam * Gam)), 2) + ' dB');
    }
    L.bindRange('u4Gamma', 'u4GammaVal', function (v) { return L.fmt(v, 2); }, draw);
  });

  /* ---------- U5: cutoff ---------- */
  L.safe('u5-guide', function () {
    var cv = $('u5Cv'); if (!cv) return;
    function draw() {
      var a = L.val('u5A', 22.9) / 1000;
      var fGHz = L.val('u5Freq', 10);
      var fc = C0 / (2 * a);
      var lam0 = C0 / (fGHz * 1e9);
      var lamg = fGHz * 1e9 > fc ? lam0 / Math.sqrt(1 - Math.pow(fc / (fGHz * 1e9), 2)) : Infinity;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 48, r: 14, t: 16, b: 26 }, 0, 20, 0, 70);
      // lambda_g curve (cm)
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      var started = false;
      for (var i = 0; i <= 300; i++) {
        var f = 20 * i / 300 * 1e9;
        if (f <= fc * 1.02) continue;
        var lg = (C0 / f) / Math.sqrt(1 - Math.pow(fc / f, 2)) * 100;
        if (lg > 70) continue;
        var px = ax.X(f / 1e9), py = ax.Y(lg);
        if (!started) { g.c.moveTo(px, py); started = true; } else g.c.lineTo(px, py);
      }
      g.c.stroke();
      // fc line
      g.c.strokeStyle = C.amber; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(fc / 1e9), ax.m.t); g.c.lineTo(ax.X(fc / 1e9), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'f_c = ' + L.fmt(fc / 1e9, 1) + ' GHz', ax.X(fc / 1e9) + 5, ax.m.t + 12, C.amber);
      if (isFinite(lamg)) L.dot(g, ax.X(fGHz), ax.Y(lamg * 100), 4.5, ACC);
      L.label(g.c, 'λ_g (cm) vs f (GHz) — blows up at cutoff', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('u5Fc', L.fmt(fc / 1e9, 2) + ' GHz');
      L.setText('u5Lam0', L.fmt(lam0 * 100, 1) + ' cm');
      L.setText('u5Lamg', isFinite(lamg) ? L.fmt(lamg * 100, 1) + ' cm' : '∞ (evanescent)');
      L.setText('u5Prop', fGHz * 1e9 > fc ? 'Propagates ✓' : 'Cut off ✕');
    }
    L.bindRange('u5A', 'u5AVal', function (v) { return L.fmt(v, 1) + ' mm' + (Math.abs(v - 22.9) < 0.2 ? ' (WR-90)' : ''); }, draw);
    L.bindRange('u5Freq', 'u5FreqVal', function (v) { return L.fmt(v, 1) + ' GHz'; }, draw);
  });

  /* ---------- U5: TE10 pattern ---------- */
  L.safe('u5-te10', function () {
    var cv = $('u5bCv'); if (!cv) return;
    function draw() {
      var ph = L.val('u5bPhase', 0) * Math.PI / 180;
      var a = L.val('u5A', 22.9);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 14, t: 18, b: 28 }, 0, 1, -1.3, 1.3);
      // walls
      g.c.strokeStyle = 'rgba(243,237,228,0.5)'; g.c.lineWidth = 2;
      [0, 1].forEach(function (w) {
        g.c.beginPath(); g.c.moveTo(ax.X(w), ax.m.t); g.c.lineTo(ax.X(w), ax.m.t + ax.ph); g.c.stroke();
      });
      L.label(g.c, 'wall (E=0)', ax.X(0) + 4, ax.m.t + 12, C.mut);
      L.label(g.c, 'wall (E=0)', ax.X(1) - 64, ax.m.t + 12, C.mut);
      var amp = Math.cos(ph);
      L.trace(g, ax, function (x) { return amp * Math.sin(Math.PI * x); }, 0, 1, ACC, 2.8, 200);
      // vertical E arrows at samples
      for (var i = 1; i < 10; i++) {
        var x = i / 10;
        var v = amp * Math.sin(Math.PI * x);
        var px = ax.X(x), py = ax.Y(0);
        g.c.strokeStyle = ACC; g.c.lineWidth = 1.6;
        g.c.beginPath(); g.c.moveTo(px, py); g.c.lineTo(px, py - v * 46); g.c.stroke();
        var ah = 5;
        g.c.beginPath();
        g.c.moveTo(px, py - v * 46);
        g.c.lineTo(px - ah * 0.7, py - v * 46 + (v >= 0 ? ah : -ah));
        g.c.moveTo(px, py - v * 46);
        g.c.lineTo(px + ah * 0.7, py - v * 46 + (v >= 0 ? ah : -ah));
        g.c.stroke();
      }
      L.label(g.c, 'E_y across width a (phase ' + Math.round(ph * 180 / Math.PI) + '°)', ax.m.l + 2, g.H - 8, C.mut);
      L.setText('u5bLamc', L.fmt(2 * a, 1) + ' mm');
    }
    L.bindRange('u5bPhase', 'u5bPhaseVal', function (v) { return Math.round(v) + '°'; }, draw);
    // keep a synced when main slider changes: rebind draw on u5A too
    var mainA = $('u5A');
    if (mainA) mainA.addEventListener('input', draw);
  });

  /* ---------- U6: dipole pattern ---------- */
  L.safe('u6-dipole', function () {
    var cv = $('u6Cv'); if (!cv) return;
    function draw() {
      var Lnorm = L.val('u6Len', 0.5);
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W / 2, cy = g.H / 2, Rm = Math.min(g.W, g.H) * 0.4;
      // grid circles
      g.c.strokeStyle = 'rgba(243,237,228,0.14)';
      [0.25, 0.5, 0.75, 1].forEach(function (f) {
        g.c.beginPath(); g.c.arc(cx, cy, Rm * f, 0, Math.PI * 2); g.c.stroke();
      });
      g.c.strokeStyle = 'rgba(243,237,228,0.1)';
      g.c.beginPath(); g.c.moveTo(cx - Rm - 8, cy); g.c.lineTo(cx + Rm + 8, cy); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(cx, cy - Rm - 8); g.c.lineTo(cx, cy + Rm + 8); g.c.stroke();
      // dipole axis vertical (theta from +y)
      g.c.strokeStyle = C.amber; g.c.lineWidth = 3;
      g.c.beginPath(); g.c.moveTo(cx, cy - Rm * 0.5); g.c.lineTo(cx, cy + Rm * 0.5); g.c.stroke();
      L.label(g.c, 'dipole axis (θ from vertical)', cx + 8, cy - Rm * 0.5, C.amber);
      // pattern: integral F(theta) = ∫ cos(kL/2 u) e^{j kL/2 u cosθ} du approx via samples
      var M = 70;
      var raw = [];
      var mx = 0.0001;
      for (var ti = 0; ti <= 180; ti += 2) {
        var th = ti * Math.PI / 180;
        var re = 0, im = 0;
        var kL2 = Math.PI * Lnorm;
        for (var i = 0; i <= M; i++) {
          var u = -1 + 2 * i / M;
          var phz = kL2 * u * Math.cos(th);
          var wgt = Math.cos(kL2 * u);
          re += wgt * Math.cos(phz); im += wgt * Math.sin(phz);
        }
        var mag = Math.hypot(re, im);
        raw.push({ th: th, mag: mag });
        if (mag > mx) mx = mag;
      }
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      raw.forEach(function (p, idx) {
        var r = Rm * p.mag / mx;
        var px = cx + r * Math.sin(p.th), py = cy - r * Math.cos(p.th);
        if (idx === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      // mirror left half implicitly by symmetry theta>90 covers right; draw left mirror
      g.c.beginPath();
      raw.forEach(function (p, idx) {
        var r = Rm * p.mag / mx;
        var px = cx - r * Math.sin(p.th), py = cy - r * Math.cos(p.th);
        if (idx === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      L.label(g.c, '0 dB = pattern max', cx - Rm, cy - Rm - 10, C.mut);
      var type = Lnorm < 0.4 ? 'Weak doughnut' : (Lnorm < 0.85 ? 'Doughnut (λ/2-like)' : (Lnorm < 1.15 ? 'Figure-eight' : 'Multi-lobe'));
      L.setText('u6Pat', type);
      var nulls = Lnorm < 0.85 ? '2 (on axis)' : (Lnorm < 1.15 ? '2 + broadside dip' : 'multiple');
      L.setText('u6Nulls', nulls);
      L.setText('u6Dir', Lnorm > 0.4 && Lnorm < 0.65 ? '1.64 (2.15 dBi)' : (Lnorm < 0.4 ? '~1.5' : 'varies'));
      L.setText('u6Rin', Lnorm > 0.42 && Lnorm < 0.6 ? '≈73 Ω' : (Lnorm < 0.42 ? 'small + capacitive' : 'varies'));
    }
    L.bindRange('u6Len', 'u6LenVal', function (v) { return L.fmt(v, 2) + ' λ'; }, draw);
  });

  /* ---------- U6: two-element array ---------- */
  L.safe('u6-array', function () {
    var cv = $('u6bCv'); if (!cv) return;
    function draw() {
      var d = L.val('u6d', 0.5), beta = L.val('u6Beta', 0) * Math.PI / 180;
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W / 2, cy = g.H / 2, Rm = Math.min(g.W, g.H) * 0.4;
      g.c.strokeStyle = 'rgba(243,237,228,0.14)';
      [0.5, 1].forEach(function (f) { g.c.beginPath(); g.c.arc(cx, cy, Rm * f, 0, Math.PI * 2); g.c.stroke(); });
      // elements along x-axis pair (array axis horizontal, theta from x)
      L.dot(g, cx - 22, cy, 4, C.amber); L.dot(g, cx + 22, cy, 4, C.amber);
      L.label(g.c, 'array axis', cx - 30, cy + 22, C.amber);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      var maxv = 0.001;
      var pts = [];
      for (var ti = 0; ti <= 360; ti += 2) {
        var th = ti * Math.PI / 180;
        var af = Math.abs(Math.cos((2 * Math.PI * d * Math.cos(th) + beta) / 2));
        pts.push({ th: th, v: af });
        if (af > maxv) maxv = af;
      }
      pts.forEach(function (p, idx) {
        var r = Rm * p.v / maxv;
        var px = cx + r * Math.cos(p.th), py = cy - r * Math.sin(p.th);
        if (idx === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      // beam direction: maximise AF near theta: sin? scan
      var best = pts[0];
      pts.forEach(function (p) { if (p.v >= best.v) best = p; });
      var deg = Math.round(best.th * 180 / Math.PI);
      var beamTxt = (deg === 90 || deg === 270) ? 'broadside (⊥ axis)' : (deg < 45 || deg > 315 || (deg > 135 && deg < 225) ? 'near end-fire' : deg + '°');
      L.setText('u6Beam', beamTxt);
      L.setText('u6Af', L.fmt(maxv, 2));
      L.label(g.c, 'AF = 2cos((kd cosθ + β)/2), θ from array axis', cx - Rm, cy - Rm - 10, C.mut);
    }
    L.bindRange('u6d', 'u6dVal', function (v) { return L.fmt(v, 2) + ' λ'; }, draw);
    L.bindRange('u6Beta', 'u6BetaVal', function (v) { return Math.round(v) + '°'; }, draw);
  });
})();
