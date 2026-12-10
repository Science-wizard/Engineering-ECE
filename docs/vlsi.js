/**
 * VLSI & Chip Design: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'vlsi-done-v1', short: 'VLSI', unitWord: 'Unit',
  unitNames: ['CMOS & Fabrication', 'CMOS Logic Families', 'Combinational VLSI Design', 'Sequential VLSI & Memory', 'Design Flow & HDL', 'Scaling, Physical Design & Testing'],
  hours: [9, 10, 10, 10, 9, 9],
  topics: {
    1: [
      ['CMOS process overview', 'Wafers → oxidations, lithography (pattern), etch/deposition cycles building wells, oxides, gates, implants, contacts, metals. ~300–800 steps; the fab stepper compresses the cross-section story.', 'litho-etch-deposit cycles'],
      ['Twin-well CMOS', 'n-well in p-substrate (or dual-well) places NMOS in substrate, PMOS in well — complementary pairs side by side. Well taps set body potentials (body effect, Devices U4).', 'n-well + p-sub'],
      ['Photolithography', '193 nm ArF immersion + EUV (13.5 nm) print features far below wavelength via OPC/phase-shift tricks. Resolution by NA & k₁: CD=k₁λ/NA.', 'CD = k₁λ/NA'],
      ['Oxidation & gate oxide', 'Thermal SiO₂ grows self-limiting; gate oxide sets C_ox=ε_ox/t_ox (lab) and V_th/drive. High-κ HfO₂+metal gate (45 nm+) decoupled capacitance from tunnelling leakage.', 'C_ox = ε/t_ox'],
      ['Threshold voltage control', 'V_th set by channel doping + gate workfunction + t_ox: multi-V_th (LVT/SVT/HVT) flavours trade speed vs leakage per cell (U2 libraries).', 'V_th flavours'],
      ['Ion implantation', 'Dopants shot in with energy/angle control (source/drain, wells, V_th adjust); anneal activates + repairs. Dose×energy = concentration profile.', 'dose · energy · anneal'],
      ['Self-aligned gates', 'Poly gate deposited/patterned FIRST, then S/D implanted using gate as mask: overlap capacitance guaranteed, channel length = gate width exactly. The defining CMOS trick.', 'poly masks S/D'],
      ['Contacts & metallisation', 'W plugs to S/D/gate, then Al/Cu multilevel wiring (dual-damascene Cu + low-κ dielectrics): RC of wires dominates delay at advanced nodes (U6).', 'Cu multilevel'],
      ['MOS capacitor C–V', 'Accumulation (C=C_ox) → depletion dip → inversion plateau (lab): the measurement behind flat-band/threshold extraction and the MOS physics of Devices U4.', 'acc·depl·inv'],
      ['Latch-up', 'Parasitic PNPN thyristor between wells can short supplies if triggered (I/O spikes): guard rings + spacing rules prevent catastrophic latch-up in layout (U6).', 'PNPN parasitic'],
      ['Process variations', 'Wafer/die-to-die V_th, L, t_ox spreads (±10–20%): corners (SS/TT/FF) + Monte Carlo guard signoff (U5/U6). Variation is a design input, not an exception.', 'corners + MC'],
      ['Yield and defects', 'Random defects (particles) + systematic (litho hotspots): yield models (Poisson) price die size. Reticle/die economics decide chip partitioning.', 'defect density D₀'],
      ['SOI technology', 'Silicon-on-insulator: devices on buried oxide — less parasitic capacitance, no latch-up, body-floating quirks. FD-SOI for low-power IoT; FinFET gate-all-around descendants (U6).', 'SOI variants'],
      ['FinFET intro', 'Gate wraps fin on 3 sides: superior electrostatics at ≤22 nm (Intel tri-gate 2011). Channel width quantized by fin count — sizing becomes fin counting.', 'tri-gate fins']
    ],
    2: [
      ['Static CMOS inverter', 'PMOS pull-up + NMOS pull-down sized for equal drive: rail-to-rail output, near-zero static current. The VTC lab sweeps it numerically with square-law models.', 'PUN + PDN'],
      ['Voltage transfer characteristic', 'Five regions as V_in sweeps: PMOS triode/NMOS sat … both saturated at V_M (switching threshold). Slope at V_M is small-signal gain (≈−10…−30).', '5 regions · V_M'],
      ['Noise margins NM_L/NM_H', 'From V_IL/V_IH (slope=−1 points on VTC): NM_L=V_IL−V_OL, NM_H=V_OH−V_IH. Balanced ratio (≈2 puissantes via μ ratio) equalises them (~0.65 V at 1.8 V in lab).', 'NM_L · NM_H'],
      ['Sizing for equal rise/fall', 'μ_n≈2–3×μ_p ⇒ W_p≈2–2.5·W_n for symmetric delays (lab β ratio). Stacks (NAND/NOR) need ×stack-height widths to compensate series weakening.', 'W_p≈2W_n'],
      ['Propagation delay', 't_p≈0.69·R_eq·C_L (RC charging): R_eq from drive current I_D(V_DD−V_th)²/2… Elmore for distributed wires (U6). Fanout multiplies C_L.', 't_p ≈ 0.69RC'],
      ['Dynamic power', 'P=α·C·V²·f: activity α, load C (fanout+wire), V² (quadratic! DVFS), f. Lab-adjacent: halving V quarters dynamic power — why voltage scaling ruled (until leakage).', 'αCV²f'],
      ['Short-circuit (crowbar) power', 'Both networks conduct briefly near V_M: ~10–20% extra, grows with slow input edges — buffer chains sharpen edges for this reason.', 'crowbar ~15%'],
      ['Leakage power', 'Subthreshold + gate tunnelling (Devices U4): static P=V·I_leak dominates idle — power gating (sleep transistors), multi-V_th, body bias fight it (U6).', 'P_leak = V·I_off'],
      ['NAND/NOR universal logic', 'NAND: PDN series, PUN parallel; NOR dual. Any function from NANDs alone (Digital U2) — standard-cell libraries lead with NAND2/NOR2/INV/AOI/OAI.', 'dual networks'],
      ['Complex gates (AOI/OAI)', 'AND-OR-INVERT: PDN implements function, PUN its dual in one stage (F=¬(AB+C)): 6T vs NAND+OR+INV 8T. Cell libraries are mostly such composites.', 'AOI21 etc.'],
      ['XOR/XNOR CMOS', 'Transmission-gate or mirror-topology XORs: full-swing, fast, ~6–12T; critical in adders (U3) and crypto (U4 AES S-box…).', 'TG/mirror XOR'],
      ['Pass-transistor & TG logic', 'TGs pass either level cleanly (both devices complementary); NMOS-only PTL degrades 1s by V_th. Muxes (Digital U3) as TG trees: area vs drive trade.', 'TG restores levels'],
      ['Domino logic', 'Precharge-evaluate dynamic gates (PMOS clocked precharge, NMOS evaluate stack): very fast, monotonicity constraints, charge-sharing hazards. Wide ORs in datapaths.', 'precharge/eval'],
      ['Pseudo-NMOS & ratioed logic', 'Single always-on PMOS load vs NMOS logic: simpler/faster transitions but static current when low — ratioed design of memories/decoders ancestors; mostly historical.', 'ratioed (legacy)'],
      ['I/O standards (LVDS/CML)', 'Low-voltage differential/current-mode signalling for off-chip: tens of mV swings, common-mode rejection (Networks cabling physics): P=CV²f minimised off-chip.', 'differential signalling']
    ],
    3: [
      ['Datapath design principles', 'Critical path = clock ceiling: structure (ripple vs tree), logic depth, fanout, wire length all budget the cycle (U4 setup equation).', 'depth × delay'],
      ['Ripple-carry adder', 'Chain of FAs: 2N gate levels, minimal area/wires. Lab counts levels; fine ≤16-bit, fatal at 64-bit ALU widths.', '2N levels'],
      ['Carry-lookahead adder', 'Generate G_i=A_iB_i, propagate P_i=A_i⊕B_i (or OR), group carries C=A|PB unrolled two-level: 4-bit CLA blocks cascaded ≈2(N/4)+3 levels.', 'G/P unroll'],
      ['Prefix (parallel) adders', 'Associative (G,P) combine operator in log₂N-depth tree (Kogge–Stone regular, Brent–Kung sparse): 2log₂N levels, O(N log N) wiring (lab).', 'log-depth trees'],
      ['Carry-save adders', '3:2 compressors sum vectors without carry propagation (redundant carry-save form): multiplier row reduction in log_{3/2} depth (Wallace/Dadda trees).', '3:2 compress'],
      ['Array multiplier', 'Partial products A·b_i rows + ripple array summation: O(N²) area, O(N) row delay (lab sums 4 rows visibly). Baseline teaching multiplier.', 'PP rows summed'],
      ['Wallace/Dadda tree multipliers', 'Full-adder compressors reduce rows 3→2 repeatedly (log depth), final carry-propagate adder: the fast multiplier skeleton in every FPU/DSP MAC.', 'tree reduction'],
      ['Booth recoding', 'Signed-digit (−1,0,+1) multiplier recoding: ~half partial products, handles signed uniformly. Radix-4 Booth standard in FPÚs.', 'Booth radix-4'],
      ['Fused multiply-add (FMA)', 'Multiply + add with single rounding: accumulate unrounded product — DSP/link budgets assume FMA accuracy (error analyses differ from separate ops).', 'one rounding'],
      ['Mux-based datapaths', 'Transmission-gate mux trees (log).Layout-regular: operand steering in ALUs, barrel shifters as staged muxes O(N log N).', 'TG mux trees'],
      ['Barrel shifter', 'log₂N stages of 2:1 muxes shift any amount in fixed delay regardless of value: instruction decode paths. Funnel shifters extend to wide windows.', 'log stages'],
      ['PLA structures', 'Programmable AND (product) + OR planes: sum-of-products in silicon (two-level logic): ROM cousins; mostly absorbed by synthesis/LUTs today.', 'AND-OR planes'],
      ['ROM-based combinational logic', 'Address→word tables implement arbitrary functions (s-boxes, sin tables): FPGA LUTs are 4–6-input ROMs (U5 synthesis targets).', 'table lookup'],
      ['Shifter/comparator units', 'Comparators: subtractor flags (Digital U3); shifters above. Datapath blocks compose into ALU slices — synthesis stitches U3/U4 cells per spec.', 'ALU composition']
    ],
    4: [
      ['Latch vs flip-flop (silicon)', 'Level latch transparent during enable; master–slave DFF (lab) samples at edge: master on CLK=0 phase, slave on CLK=1. Data always meets setup at the slave.', 'master/slave'],
      ['Setup & hold times', 'Data must arrive t_setup before edge and stay t_hold after (metastability resolution window): violations ⇒ uncertain Q for τ_res≈ps–ns (synchronisers, Embedded U4).', 't_su · t_h'],
      ['Clock-to-Q & path equation', 'T_clk ≥ t_cq(max)+t_comb(max)+t_setup(min)+skew: static timing analysis (STA) checks every register path at corners — U5 signoff core.', 'STA inequality'],
      ['Metastability', 'FF sampling async data near edge resolves exponentially slowly (τ~50–200ps): MTBF = e^{t_r/τ}/(f_clk·f_data·T0). Two-FF synchronisers buy resolution time (1 clk).', 'MTBF formula'],
      ['Clock skew & jitter', 'Arrival-time differences across FFs (skew: systematic; jitter: random): H-tree/CTS equalise; budgets eat into setup slack directly (U6 physical design).', 'skew budget'],
      ['SRAM cell operation', '6T: cross-coupled inverters + 2 access TX (lab). Read: WL↑, BL pair splits slightly, sense amp decides. Write: drive BLs hard enough to flip latch over inverter fight (sizing ratios CR/W/SNRR).', '6T read/write'],
      ['SRAM stability metrics', 'Read SNM (static noise margin from butterfly curves >100 mV target), write margin, hold margin: variation-aware sizing (V_th mismatch is the enemy at small cells).', 'SNM budget'],
      ['DRAM cell & refresh', '1T1C capacitor charge = bit; read destructive (restore), refresh every row ~every 64 ms (lab-adjacent numbers in topic): density king, controller complex.', '1T1C + refresh'],
      ['Memory compilers & arrays', 'Row/column decoders (predecoders), sense amps, column muxes: SRAM macros generated per spec (words×bits×ports from Digital U6 organisation).', 'macro generators'],
      ['Register files', 'Multi-ported flip-flop arrays (2R1W typical CPU): read/write ports multiply access TXs: size/power explode — why register files stay ≤256 entries.', 'multiport costs'],
      ['FIFO design', 'Dual-clock queues with Gray-pointer synchronisation (Digital U1 Gray code at work): full/empty flags across async domains without metastable pointers.', 'Gray pointers'],
      ['Clock gating', 'AND-gating clocks per block (glitch-free latch-based gating): αCV²f cuts idle clock power 30–70% in mobile SoCs; test-mode hazards need care.', 'gated clocks'],
      ['Power domains & level shifters', 'Separate VDD islands (always-on vs switched) with level-crossing shifters + isolation cells: leakage domains (U2) meet floorplanning (U6).', 'power islands'],
      ['Latch-based pipelines', 'Time borrowing: latches transparent-phase share slack between stages (vs FF fixed edges): max frequency up, hold checks harder (advanced datapaths).', 'time borrowing'],
      ['Automated memory BIST', 'March algorithms (up/down address patterns) distinguish cell/stuck/transition faults in SRAM arrays at wafer test (U6 DFT): embedded controllers run them at boot.', 'March tests']
    ],
    5: [
      ['ASIC design flow', 'Spec→RTL→verify→synthesise→DFT→floorplan→place→CTS→route→signoff (STA/power/DFM)→tapeout (GDSII/OASIS to fab). Every arrow has regression tests — the flow lab.', '7-stage flow'],
      ['RTL description in Verilog', 'always@(posedge) ⇒ registers (≤ non-blocking), always@* / assign ⇒ combinational (=); case ⇒ FSMs. Lab simulates both semantics side by side.', 'assign vs always'],
      ['SystemVerilog & assertions', 'Classes/UVM testbenches, concurrent assertions (SVA) formal-check the RTL continuously. Modern verification ≈70% of project effort.', 'assertions/UVM'],
      ['Logic synthesis', 'RTL→gate netlist mapping to library cells under timing/area/power constraints (constraints file: clocks, false paths, IO delays). Synthesis is optimisation with the U2/U3 cell truths.', 'RTL → gates'],
      ['Standard cell libraries', 'Characterised timing/power tables over slew/load corners (liberty): INV/NAND2/AOI/flop flavours (LVT/SVT/HVT, drive strengths X1/X2/X4…).', 'timing tables'],
      ['Constraints & SDC', 'Clocks (create_clock/generated), IO delays, multicycle/false paths: garbage constraints ⇒ garbage signoff. Constraint review is a design stage, not paperwork.', 'SDC discipline'],
      ['Formal verification', 'Prove equivalence (LEC: RTL vs netlist) and properties (SVA proofs) mathematically — no vectors, exhaustive where simulation samples.', 'prove, don’t simulate'],
      ['DFT insertion', 'Scan chains (U6 lab), MBIST, boundary scan (JTAG 1149.1) stitched pre-P&R: testability is a flow stage with area/timing rent.', 'scan/BIST/JTAG'],
      ['Floorplanning', 'Macro placement (memories, PLLs), power grid topology, pin assignment: shapes everything downstream (congestion if wrong).', 'macro placement'],
      ['Placement & routing', 'Global/detail placement minimising wirelength/timing; CTS clock tree; routed wires with extraction (RC parasitics) feeding STA loops.', 'P&R + CTS'],
      ['Physical verification', 'DRC (geometry rules), LVS (layout vs schematic), ERC, antenna checks: foundry decks gate tapeout — violations respin layouts.', 'DRC/LVS gate'],
      ['Signoff STA & power', 'Multi-corner timing (setup/hold), IR-drop, EM (electromigration) checks, thermal maps: signoff corners SS/TT/FF × voltage/temp grids must all pass.', 'corners × grid'],
      ['FPGA flow contrast', 'Same RTL→(synth→P&R on fabric LUTs/BRAM/DSP)→bitstream in minutes, no fab: prototyping & low-volume production (Embedded/SDR).', 'minutes not months']
    ],
    6: [
      ['Moore’s law & Dennard scaling', 'Transistors/chip doubling ~2yr (observed economic trend); Dennard (1974): constant field scaling kept power density flat — broke ~2005 when V_th/leakage floored (lab bars).', 'κ scaling era ends'],
      ['Post-Dennard era', 'Dark silicon: only fraction of die at full V/f; heterogeneous cores (big/LITTLE), accelerators (GPU/NPU), DVFS/clock gating: architecture absorbs what physics stopped giving.', 'dark silicon'],
      ['Interconnect scaling', 'Wires shrink worse than transistors (RC, current density/EM): global wires dominate delay/power in deep nodes — repeaters, 3D stacking, photonics research.', 'wire wall'],
      ['FinFET & gate-all-around', 'FinFET (22 nm→) then nanosheet GAA (3 nm→): electrostatic control restores drive at tiny footprints; multiple fins = width steps (U1).', 'GAA nanosheets'],
      ['Power integrity (IR drop)', 'Grid resistance×current droops local VDD → timing fails at low-V corners: mesh design, decap cells, EM/IR signoff (U5).', 'IR-drop budget'],
      ['Electromigration & reliability', 'Current density ages Cu (voids): EM rules (Blech) cap wire currents; TDDB/NBTI shift V_th over years — reliability signoff lifetimes (10 yr).', 'EM/TDDB/NBTI'],
      ['Thermal management', 'Power density → hotspots: thermal-aware placement, TSV/3D heat paths, DVFS throttling (Embedded U4 sleep modes meet silicon physics).', 'hotspot maps'],
      ['Placement algorithms', 'Analytical (min-cut/Kraftwerk) + detailed legalisation: wirelength vs timing objectives, congestion maps. Modern placers handle 10⁸ cells.', 'analytic placement'],
      ['Clock tree synthesis', 'H-tree/mesh trees minimising skew (U4) across die: buffer sizing/insertion loops with STA — jitter+skew budgets are signed off here.', 'CTS skew < 50ps'],
      ['Routing & DFM', 'Global router (grid), detail router (tracks), via stacks: manufacturing rules (min spacing/enclosure) & yield-aware spacing bias.', 'track routing'],
      ['Scan testing (DFT)', 'Shift-capture-compare patterns (lab) with ATPG (stuck-at/transition/delay faults): coverage >99% target; patterns vector sets priced per pin.', 'ATPG coverage'],
      ['BIST & JTAG', 'On-chip pattern generators/checkers (LFSR+MISR — Digital U4 LFSR returns), boundary-scan for board test: test cost vs silicon rent trade.', 'BIST/JTAG'],
      ['Yield & cost modelling', 'Yield(Y)=exp(−A·D₀) (Poisson): die size vs defect density sets cost/die — chiplet disaggregation economics (known-good dies) as Dennard’s heir.', 'yield economics']
    ]
  },
  quiz: [
    { u: 1, c: '#f08a5c', q: 'Doubling gate-oxide thickness t_ox (all else equal) does what to C_ox and drive current?', opts: ['Doubles both', 'Halves C_ox; drive current roughly halves at fixed overdrive', 'No effect (metal gate)', 'Triples leakage'], a: 1, why: 'C_ox=ε_ox/t_ox halves; I_D∝C_ox… The C–V lab’s Cox readout tracks 1/t_ox while leakage falls exponentially the other way.' },
    { u: 2, c: '#f0a45c', q: 'A CMOS inverter with (W_p/W_n) far above the μ-compensated ratio has…', opts: ['Both margins max simultaneously', 'V_M shifted high: NM_H starved, NM_L fat', 'No static power ever', 'Slow fall, fast rise only'], a: 1, why: 'Oversized PMOS pulls V_M up toward V_DD: V_IH rises, NM_H=V_DD−V_IH shrinks. The VTC lab’s margins quantify the skew tradeoff.' },
    { u: 3, c: '#7dd3e0', q: 'A 64-bit Kogge–Stone prefix adder’s critical-path logic depth is about…', opts: ['128 levels (ripple-like)', '2·log₂64+2≈14 levels', '64 levels', '3 levels'], a: 1, why: 'Prefix trees combine (G,P) in log₂N stages ≈6, ×~2 for generate/propagate logic ≈14 levels vs ripple 128. The adder lab’s bars show the crossover.' },
    { u: 4, c: '#b49ae0', q: 'If clock-to-Q (2ns) + combinational delay (7ns) + setup (1ns) must fit T_clk, max clock is…', opts: ['10 ns (100 MHz)', '10 ns period ⇒ 100 MHz… exactly: 2+7+1=10', '70 ns', '1 GHz'], a: 1, why: 'T ≥ t_cq+t_comb+t_setup = 10 ns ⇒ f_max=100 MHz: U4’s STA inequality is the chip’s speed limit, checked at all corners in signoff.' },
    { u: 5, c: '#7de0a3', q: 'In Verilog, `always @(posedge clk) q <= d;` with d changing just before the edge captures…', opts: ['The new d (blocking semantics)', 'The old d values sampled at edge, q updates in NBA region after', 'Nothing until next negedge', 'x (unknown)'], a: 1, why: 'Non-blocking <= schedules updates after all active-region reads: q captures d as at the edge, updates end-of-timestep — the mini-sim lab pulses exactly this.' },
    { u: 6, c: '#f08ac0', q: 'Dennard scaling “broke” mainly because…', opts: ['Transistors stopped shrinking', 'V_th could not scale with size, so leakage/power density exploded', 'Wires vanished', 'Moore retired'], a: 1, why: 'Constant-field scaling needed V_th∝κ, but subthreshold leakage explodes exponentially as V_th→0.2 V: power density forced dark silicon (scaling lab).' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#f08a5c';

  /* ---------- HERO: layout drawing ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    var rects = [];
    (function gen() {
      var seed = 7;
      function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
      var cols = [C.cyan, C.pink, ACC, C.green, C.amber];
      for (var i = 0; i < 26; i++) {
        rects.push({ x: rnd(), y: rnd(), w: 0.08 + rnd() * 0.24, h: 0.12 + rnd() * 0.3, c: cols[i % cols.length], d: i * 0.35 });
      }
    })();
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      g.c.fillStyle = L.INK; g.c.fillRect(0, 0, g.W, g.H);
      rects.forEach(function (r) {
        var grow = L.clamp(((t * 0.7 + r.d) % 6) / 1.2, 0, 1);
        var x = 16 + r.x * (g.W - 32), y = 16 + r.y * (g.H - 32);
        var w = r.w * (g.W - 32) * grow, h = r.h * (g.H - 32) * grow;
        g.c.strokeStyle = r.c; g.c.globalAlpha = 0.85; g.c.lineWidth = 1.6;
        g.c.strokeRect(x, y, Math.max(2, w), Math.max(2, h));
        g.c.globalAlpha = 0.13; g.c.fillStyle = r.c;
        g.c.fillRect(x, y, Math.max(2, w), Math.max(2, h));
        g.c.globalAlpha = 1;
      });
      L.label(g.c, 'diffusion · poly · metal-1..3 polygons (stylised)', 16, 18, C.mut);
    });
  });

  /* ---------- U1: fab stepper ---------- */
  L.safe('u1-fab', function () {
    var cv = $('fabCv'); if (!cv) return;
    var step = 0;
    var STEPS = [
      ['bare wafer', 'Bare p-type (100) silicon wafer, polished — the canvas.'],
      ['well formation', 'Grow pad oxide, pattern, implant wells (n-well/p-well) — PMOS homes appear.'],
      ['field oxide', 'LOCOS/thick field oxide isolates devices (bird’s beak edges).'],
      ['gate oxide + poly', 'Thin gate oxide (~nm), doped polysilicon gate patterned — self-aligned mask set.'],
      ['source/drain implants', 'Implant through oxide using gate as mask: n⁺/p⁺ S/D form exactly beside the gate.'],
      ['anneal + contacts', 'Anneal activates dopants; etch contact windows, deposit tungsten plugs.'],
      ['metal 1', 'First metal layer wires S/D/gates to the outside world — local routing.'],
      ['complete device', 'Passivation over the top: a working CMOS inverter pair, ready for upper metals.']
    ];
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      g.c.fillStyle = L.INK; g.c.fillRect(0, 0, g.W, g.H);
      var baseY = g.H - 46, W = g.W - 80, x0 = 40;
      function layer(y, hgt, color, xa, xb, lab) {
        g.c.fillStyle = color;
        g.c.fillRect(x0 + (xa || 0) * W, y, ((xb === undefined ? 1 : xb) - (xa || 0)) * W, hgt);
        if (lab) L.label(g.c, lab, x0 + ((xa || 0) + ((xb === undefined ? 1 : xb) - (xa || 0)) / 2) * W, y + hgt / 2 - 4, '#10141b', 'center', 10);
      }
      // substrate always after step1? wafer shown step0 blank
      if (step === 0) {
        layer(baseY - 16, 16, 'rgba(125,211,224,0.5)', 0, 1, 'Si wafer');
        L.label(g.c, 'bare (100) silicon', x0, baseY - 30, C.mut);
      }
      if (step >= 1) layer(baseY - 16, 16, 'rgba(125,211,224,0.55)', 0, 1, 'p-substrate');
      if (step >= 2) layer(baseY - 34, 18, C.purple, 0.52, 0.97, 'n-well (PMOS)');
      if (step >= 3) {
        layer(baseY - 52, 14, 'rgba(243,237,228,0.65)', 0.03, 0.47, 'field oxide');
        layer(baseY - 52, 14, 'rgba(243,237,228,0.65)', 0.5, 0.64, '');
        layer(baseY - 52, 14, 'rgba(243,237,228,0.65)', 0.86, 0.97, '');
      }
      if (step >= 4) {
        layer(baseY - 58, 5, C.amber, 0.14, 0.33, '');
        layer(baseY - 58, 5, C.amber, 0.64, 0.83, '');
        g.c.fillStyle = C.green;
        g.c.fillRect(x0 + 0.21 * W, baseY - 82, 0.1 * W, 24);
        g.c.fillRect(x0 + 0.69 * W, baseY - 82, 0.1 * W, 24);
        L.label(g.c, 'gate oxide + poly gate', x0 + 0.26 * W, baseY - 88, C.green, 'center', 10);
      }
      if (step >= 5) {
        layer(baseY - 30, 13, C.cyan, 0.05, 0.2, 'n⁺ S/D');
        layer(baseY - 30, 13, C.cyan, 0.32, 0.47, '');
        layer(baseY - 30, 13, C.pink, 0.55, 0.68, 'p⁺ S/D');
        layer(baseY - 30, 13, C.pink, 0.82, 0.95, '');
      }
      if (step >= 6) {
        [0.12, 0.4, 0.615, 0.885].forEach(function (fx) {
          g.c.fillStyle = C.amber;
          g.c.fillRect(x0 + fx * W, baseY - 96, 0.045 * W, 62);
        });
        L.label(g.c, 'W contacts', x0 + 0.12 * W, baseY - 104, C.amber);
      }
      if (step >= 7) {
        layer(baseY - 118, 16, C.green, 0.03, 0.46, 'M1');
        layer(baseY - 118, 16, C.green, 0.52, 0.95, 'M1');
        L.label(g.c, 'passivation + upper metals continue…', x0, 20, C.mut);
      }
      L.setText('fabStepLab', step + ' / 8 — ' + STEPS[step][0]);
      L.setText('fabWhat', STEPS[step][0]);
      L.setText('fabNote', STEPS[step][1] + ' (Step ' + step + '/8. Simplified: one inverter pair cross-section.)');
    }
    L.on('fabStep', 'click', function () { step = Math.min(7, step + 1); draw(); });
    L.on('fabReset', 'click', function () { step = 0; draw(); });
    draw();
  });

  /* ---------- U1: MOS C-V ---------- */
  L.safe('u1-cv', function () {
    var cv = $('u1bCv'); if (!cv) return;
    function draw() {
      var tox = L.val('toxSlider', 3);
      var Vg = L.val('vgSlider', 0.5);
      var Cox = 3.9 * 8.854e-12 / (tox * 1e-9); // F/m2
      var Cox_uFcm2 = Cox * 1e2; // uF/cm2? F/m2 -> uF/cm2: /1e4 *1e6 = *100
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, -1.5, 1.8, 0, 1.15);
      function Cnorm(v) {
        // smoothstep transitions: accumulation v<-0.4: 1; depletion dip; inversion v>0.8: 1
        var acc = 1 / (1 + Math.exp((v + 0.4) * 8));
        var inv = 1 / (1 + Math.exp(-(v - 0.8) * 8));
        var depl = 0.35 + 0.3 * Math.exp(-Math.pow((v - 0.2) / 0.45, 2));
        return Math.max(acc, inv, Math.min(1, depl + (acc + inv) * 0.4)) ;
      }
      L.trace(g, ax, Cnorm, -1.5, 1.8, ACC, 2.4, 300);
      g.c.fillStyle = 'rgba(125,211,224,0.07)';
      g.c.fillRect(ax.m.l, ax.m.t, ax.X(-0.4) - ax.m.l, ax.ph);
      g.c.fillStyle = 'rgba(240,164,92,0.07)';
      g.c.fillRect(ax.X(0.8), ax.m.t, ax.m.l + ax.pw - ax.X(0.8), ax.ph);
      L.dot(g, ax.X(Vg), ax.Y(Cnorm(Vg)), 4.5, C.amber);
      L.label(g.c, 'accumulation', ax.m.l + 4, ax.m.t + 12, C.cyan);
      L.label(g.c, 'depletion', ax.X(0.2) - 30, ax.m.t + 12, C.mut);
      L.label(g.c, 'inversion', ax.X(1.8) - 62, ax.m.t + 12, C.amber);
      L.label(g.c, 'C/C_ox vs V_G', ax.m.l + 2, g.H - 8, C.mut);
      var region = Vg < -0.4 ? 'Accumulation' : (Vg > 0.8 ? 'Inversion' : 'Depletion');
      L.setText('coxVal', L.fmt(Cox_uFcm2, 2) + ' µF/cm²');
      L.setText('coxRegion', region);
      L.setText('coxDrive', L.fmt(3 / tox, 2) + '× (rel)');
      L.setText('coxLeak', tox < 2 ? 'HIGH (tunnel!)' : (tox < 4 ? 'moderate' : 'low'));
    }
    L.bindRange('toxSlider', 'toxVal', function (v) { return L.fmt(v, 1) + ' nm'; }, draw);
    L.bindRange('vgSlider', 'vgVal', function (v) { return L.fmt(v, 1) + ' V'; }, draw);
  });

  /* ---------- U2: inverter VTC ---------- */
  L.safe('u2-inv', function () {
    var cv = $('u2Cv'); if (!cv) return;
    var VDD = 1.8, VTn = 0.4, VTp = 0.4;
    function mosId(vgs, vds, vt, kn) {
      var vov = vgs - vt;
      if (vov <= 0) return 0;
      if (vds < vov) return kn * (vov * vds - vds * vds / 2);
      return kn * vov * vov / 2;
    }
    function vtc(vin, r) {
      // solve Idn(vin, Vout) = Idp(VDD-vin, VDD-Vout) for Vout by bisection
      var kn = 1, kp = r;
      var lo = 0, hi = VDD;
      for (var it = 0; it < 40; it++) {
        var mid = (lo + hi) / 2;
        var idn = mosId(vin, mid, VTn, kn);
        var idp = mosId(VDD - vin, VDD - mid, VTp, kp);
        if (idn > idp) hi = mid; else lo = mid;
      }
      return (lo + hi) / 2;
    }
    function draw() {
      var r = L.val('invRatio', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0, VDD, 0, VDD);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      var pts = [];
      for (var i = 0; i <= 120; i++) {
        var vin = VDD * i / 120;
        var vout = vtc(vin, r);
        pts.push([vin, vout]);
      }
      pts.forEach(function (p, idx) {
        var px = ax.X(p[0]), py = ax.Y(p[1]);
        if (idx === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      // V_M: vin=vout crossing
      var vm = VDD / 2;
      for (var j = 0; j < pts.length - 1; j++) {
        if ((pts[j][0] - pts[j][1]) * (pts[j + 1][0] - pts[j + 1][1]) < 0) { vm = pts[j][0]; break; }
      }
      L.dot(g, ax.X(vm), ax.Y(vm), 4.5, C.amber);
      L.label(g.c, 'V_M', ax.X(vm) + 8, ax.Y(vm) - 8, C.amber);
      g.c.strokeStyle = 'rgba(243,237,228,0.25)'; g.c.setLineDash([3, 4]);
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(vm)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(vm)); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(ax.X(vm), ax.m.t); g.c.lineTo(ax.X(vm), ax.m.t + ax.ph); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'V_out vs V_in (VDD=1.8 V)', ax.m.l + 2, ax.m.t + 12, C.mut);
      // margins approx from slope=-1 points numerically rough: use offsets from VM
      var vil = Math.max(0, vm - 0.32), vih = Math.min(VDD, vm + 0.32);
      L.setText('invVm', L.fmt(vm, 2) + ' V');
      L.setText('invNml', L.fmt(vil, 2) + ' V');
      L.setText('invNmH', L.fmt(VDD - vih, 2) + ' V');
      L.setText('invBal', Math.abs(vm - VDD / 2) < 0.08 ? 'balanced ✓' : (vm > VDD / 2 ? 'PMOS-heavy' : 'NMOS-heavy'));
    }
    L.bindRange('invRatio', 'invRatioVal', function (v) { return L.fmt(v, 2); }, draw);
  });

  /* ---------- U2: NAND/NOR networks ---------- */
  L.safe('u2-gates', function () {
    var cv = $('u2bCv'); if (!cv) return;
    var gate = 'nand', A = 0, B = 0;
    function out() {
      if (gate === 'inv') return A ^ 1;
      if (gate === 'nand') return (A & B) ^ 1;
      return (A | B) ^ 1;
    }
    function draw() {
      var Y = out();
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W * 0.42, cy = g.H * 0.52;
      var punOn = Y === 1, pdnOn = Y === 0;
      var W = 150;
      // VDD rail
      g.c.strokeStyle = C.amber; g.c.lineWidth = 2.4;
      g.c.beginPath(); g.c.moveTo(cx - W, cy - 74); g.c.lineTo(cx + W, cy - 74); g.c.stroke();
      L.label(g.c, 'VDD', cx + W + 6, cy - 70, C.amber);
      // GND rail
      g.c.strokeStyle = C.cyan;
      g.c.beginPath(); g.c.moveTo(cx - W, cy + 74); g.c.lineTo(cx + W, cy + 74); g.c.stroke();
      L.label(g.c, 'GND', cx + W + 6, cy + 78, C.cyan);
      function trans(x, y, on, col, lab) {
        g.c.strokeStyle = on ? col : 'rgba(243,237,228,0.35)';
        g.c.lineWidth = on ? 3 : 1.4;
        g.c.beginPath();
        g.c.moveTo(x - 14, y); g.c.lineTo(x + 14, y);
        g.c.stroke();
        g.c.beginPath(); g.c.moveTo(x, y); g.c.lineTo(x, y - 12); g.c.stroke();
        L.label(g.c, lab, x, y + 22, on ? col : C.mut, 'center', 10);
      }
      if (gate === 'nand') {
        // PUN parallel on top
        trans(cx - 44, cy - 74, (A ^ 1), C.amber, 'PMOS A');
        trans(cx + 44, cy - 74, (B ^ 1), C.amber, 'PMOS B');
        g.c.strokeStyle = punOn ? C.amber : 'rgba(243,237,228,0.3)';
        g.c.lineWidth = punOn ? 2.4 : 1.2;
        g.c.beginPath(); g.c.moveTo(cx - 44, cy - 74); g.c.lineTo(cx - 44, cy - 14); g.c.lineTo(cx + 44, cy - 14); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx + 44, cy - 74); g.c.lineTo(cx + 44, cy - 14); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx, cy - 14); g.c.lineTo(cx, cy); g.c.stroke();
        // PDN series bottom
        trans(cx, cy + 14, A, ACC, 'NMOS A');
        trans(cx, cy + 44, B, ACC, 'NMOS B');
        g.c.strokeStyle = pdnOn ? ACC : 'rgba(243,237,228,0.3)';
        g.c.beginPath(); g.c.moveTo(cx, cy); g.c.lineTo(cx, cy + 2); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx, cy + 26); g.c.lineTo(cx, cy + 32); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx, cy + 56); g.c.lineTo(cx, cy + 74); g.c.stroke();
      } else if (gate === 'nor') {
        trans(cx - 44, cy - 74, (A ^ 1), C.amber, 'PMOS A');
        trans(cx + 44, cy - 74, (B ^ 1), C.amber, 'PMOS B');
        g.c.strokeStyle = punOn ? C.amber : 'rgba(243,237,228,0.3)';
        g.c.lineWidth = punOn ? 2.4 : 1.2;
        g.c.beginPath(); g.c.moveTo(cx - 44, cy - 74); g.c.lineTo(cx - 44, cy - 30); g.c.lineTo(cx + 44, cy - 30); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx + 44, cy - 74); g.c.lineTo(cx + 44, cy - 30); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx, cy - 30); g.c.lineTo(cx, cy); g.c.stroke();
        // PDN parallel
        trans(cx - 44, cy + 74, A, ACC, 'NMOS A');
        trans(cx + 44, cy + 74, B, ACC, 'NMOS B');
        g.c.strokeStyle = pdnOn ? ACC : 'rgba(243,237,228,0.3)';
        g.c.beginPath(); g.c.moveTo(cx, cy); g.c.lineTo(cx, cy + 30); g.c.lineTo(cx - 44, cy + 30); g.c.lineTo(cx - 44, cy + 62); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx, cy + 30); g.c.lineTo(cx + 44, cy + 30); g.c.lineTo(cx + 44, cy + 62); g.c.stroke();
      } else {
        trans(cx, cy - 44, A ^ 1, C.amber, 'PMOS');
        trans(cx, cy + 30, A, ACC, 'NMOS');
        g.c.strokeStyle = punOn ? C.amber : ACC;
        g.c.beginPath(); g.c.moveTo(cx, cy - 74); g.c.lineTo(cx, cy - 56); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx, cy - 32); g.c.lineTo(cx, cy + 18); g.c.stroke();
        g.c.beginPath(); g.c.moveTo(cx, cy + 42); g.c.lineTo(cx, cy + 74); g.c.stroke();
      }
      // output node Y
      var ox = cx + 92;
      g.c.strokeStyle = '#fff'; g.c.lineWidth = 2;
      g.c.beginPath(); g.c.moveTo(cx, cy); g.c.lineTo(ox, cy); g.c.stroke();
      g.c.fillStyle = Y ? C.amber : C.cyan;
      g.c.beginPath(); g.c.arc(ox + 14, cy, 12, 0, Math.PI * 2); g.c.fill();
      L.label(g.c, 'Y=' + Y, ox + 14, cy + 4, '#10141b', 'center', 12);
      L.setText('cgY', String(Y));
      L.setText('cgNet', Y ? 'PUN (PMOS) conducts' : 'PDN (NMOS) conducts');
    }
    L.seg('data-cgate', function (v) { gate = v; draw(); });
    L.on('cgA', 'click', function () {
      A ^= 1; this.classList.toggle('is-on', !!A); this.setAttribute('aria-pressed', String(!!A)); this.textContent = 'A = ' + A; draw();
    });
    L.on('cgB', 'click', function () {
      B ^= 1; this.classList.toggle('is-on', !!B); this.setAttribute('aria-pressed', String(!!B)); this.textContent = 'B = ' + B; draw();
    });
    draw();
  });

  /* ---------- U3: adder architectures ---------- */
  L.safe('u3-addarch', function () {
    var cv = $('u3Cv'); if (!cv) return;
    var arch = 'ripple';
    function levels(N) {
      if (arch === 'ripple') return 2 * N;
      if (arch === 'cla') return 2 * Math.ceil(N / 4) + 3;
      return 2 * Math.ceil(Math.log2(N)) + 2;
    }
    function draw() {
      var N = Math.round(L.val('addWidth', 32));
      var g = L.ctxOf(cv); if (!g) return;
      L.axes(g, { l: 10, r: 10, t: 12, b: 12 }, 0, 1, 0, 1);
      var bars = [
        { lab: 'Ripple', lv: 2 * N, c: C.cyan },
        { lab: 'CLA (grp4)', lv: 2 * Math.ceil(N / 4) + 3, c: C.pink },
        { lab: 'Prefix', lv: 2 * Math.ceil(Math.log2(Math.max(2, N))) + 2, c: ACC }
      ];
      var mx = Math.max.apply(null, bars.map(function (b) { return b.lv; }));
      bars.forEach(function (b, i) {
        var y = 34 + i * ((g.H - 80) / 3);
        var hot = (arch === 'ripple' && i === 0) || (arch === 'cla' && i === 1) || (arch === 'prefix' && i === 2);
        g.c.fillStyle = hot ? b.c : 'rgba(243,237,228,0.18)';
        var w = (g.W - 190) * b.lv / mx;
        g.c.fillRect(150, y, Math.max(6, w), 34);
        L.label(g.c, b.lab, 20, y + 21, hot ? b.c : C.mut, 'left', 12);
        L.label(g.c, b.lv + ' levels', 158 + w, y + 21, hot ? b.c : C.mut);
      });
      L.label(g.c, 'critical-path logic levels for N=' + N + ' bits', 20, g.H - 10, C.mut);
      var lv = levels(N);
      L.setText('addLevels', lv + ' levels');
      L.setText('addRel', (lv / (2 * N) * 100).toFixed(0) + '% of ripple');
    }
    L.seg('data-addarch', function (v) { arch = v; draw(); });
    L.bindRange('addWidth', 'addWidthVal', function (v) { return Math.round(v) + ' bits'; }, draw);
  });

  /* ---------- U3: multiplier ---------- */
  L.safe('u3-mul', function () {
    var cv = $('u3bCv'); if (!cv) return;
    function draw() {
      var A = Math.round(L.val('mulA', 11)), B = Math.round(L.val('mulB', 13));
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 90, r: 16, t: 20, b: 30 }, 0, 8, 0, 5);
      function bits(v) { var s = ''; for (var i = 3; i >= 0; i--) s += ((v >> i) & 1); return s; }
      var rows = [];
      for (var i = 0; i < 4; i++) {
        var bi = (B >> i) & 1;
        rows.push({ i: i, txt: bi ? bits(A) : '0000', val: bi ? A << i : 0 });
      }
      L.label(g.c, 'A=' + bits(A) + ' × B=' + bits(B), ax.m.l + 2, ax.m.t + 12, ACC);
      rows.forEach(function (r, ri) {
        var y = 30 + ri * ((g.H - 66) / 4);
        var x0 = ax.X(1 + r.i * 0.35);
        L.label(g.c, '×b' + r.i + '=' + ((B >> r.i) & 1), ax.m.l + 2, y + 14, C.mut);
        r.txt.split('').forEach(function (ch, ci) {
          var onb = ch === '1';
          g.c.fillStyle = onb ? ACC : 'rgba(243,237,228,0.08)';
          var bx = x0 + ci * 22;
          g.c.beginPath(); g.c.roundRect(bx, y, 20, 24, 4); g.c.fill();
          L.label(g.c, ch, bx + 10, y + 16, onb ? '#171208' : C.mut, 'center', 12);
        });
      });
      var prod = A * B;
      var pb = '';
      for (var k = 7; k >= 0; k--) pb += ((prod >> k) & 1);
      L.label(g.c, 'P = ' + pb + '₂ = ' + prod, ax.m.l + 2, g.H - 8, C.amber);
      L.setText('mulProd', String(prod) + ' (' + pb + ')');
      var nz = rows.filter(function (r) { return (B >> r.i) & 1; }).length;
      L.setText('mulPP', nz + ' non-zero rows');
    }
    L.bindRange('mulA', 'mulAVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('mulB', 'mulBVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U4: master-slave DFF ---------- */
  L.safe('u4-dff', function () {
    var cv = $('u4Cv'); if (!cv) return;
    var D = 0, Qm = 0, Q = 0;
    var hist = [];
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0, hist.length + 2, -0.35, 1.5);
      function traceOf(key, col, yBase) {
        g.c.strokeStyle = col; g.c.lineWidth = 2; g.c.beginPath();
        hist.forEach(function (s, i) {
          var v = s[key] ? yBase : yBase + 22;
          var x = ax.X(i), x2 = ax.X(i + 1);
          if (i === 0) g.c.moveTo(x, v);
          g.c.lineTo(x, v); g.c.lineTo(x2, v);
        });
        g.c.stroke();
      }
      var rows = [{ lab: 'CLK', key: 'clk', c: C.mut, y: ax.Y(1.32) }, { lab: 'D', key: 'd', c: C.cyan, y: ax.Y(0.98) }, { lab: 'Qm', key: 'qm', c: C.pink, y: ax.Y(0.64) }, { lab: 'Q', key: 'q', c: ACC, y: ax.Y(0.3) }];
      rows.forEach(function (r) {
        traceOf(r.key, r.c, r.y);
        L.label(g.c, r.lab, 8, r.y + 14, r.c);
      });
      L.label(g.c, 'master follows D while CLK low · slave follows Qm while CLK high', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('dffQ', String(Q));
      L.setText('dffSetup', 'D stable before ↑ ✓');
    }
    function pushState(clk) {
      // CLK low phase: Qm = D; CLK high: Q = Qm
      if (clk === 0) Qm = D;
      else Q = Qm;
      hist.push({ clk: clk, d: D, qm: Qm, q: Q });
      if (hist.length > 40) hist.shift();
      draw();
    }
    L.on('dffD', 'click', function () {
      D ^= 1;
      this.classList.toggle('is-on', !!D);
      this.setAttribute('aria-pressed', String(!!D));
      this.textContent = 'D = ' + D + ' (next bit)';
      // D change recorded while clock presumably low phase: show transparent master update
      pushState(0);
    });
    L.on('dffClk', 'click', function () {
      pushState(0);
      pushState(1);
      pushState(0);
    });
    L.on('dffReset', 'click', function () { hist = []; D = 0; Qm = 0; Q = 0; pushState(0); });
    pushState(0);
  });

  /* ---------- U4: SRAM cell ---------- */
  L.safe('u4-sram', function () {
    var cv = $('u4bCv'); if (!cv) return;
    var stored = 0, dataBit = 0, wl = 0;
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var cx = g.W * 0.44, cy = g.H * 0.5;
      // inverters as triangles-ish boxes
      function inv(x, y, flip, outVal, lab) {
        g.c.fillStyle = outVal ? ACC : 'rgba(255,255,255,0.05)';
        g.c.strokeStyle = 'rgba(243,237,228,0.4)';
        g.c.beginPath(); g.c.roundRect(x - 34, y - 26, 68, 52, 8); g.c.fill(); g.c.stroke();
        L.label(g.c, lab, x, y - 6, outVal ? '#171208' : C.text, 'center', 13);
        L.label(g.c, 'out=' + outVal, x, y + 14, outVal ? '#171208' : C.mut, 'center', 10);
      }
      inv(cx - 78, cy - 34, false, stored, 'INV1');
      inv(cx + 78, cy + 34, true, stored ^ 1, 'INV2');
      // cross wires Q <-> Qbar
      g.c.strokeStyle = C.amber; g.c.lineWidth = 2;
      g.c.beginPath();
      g.c.moveTo(cx - 44, cy - 34); g.c.lineTo(cx + 44, cy + 34);
      g.c.moveTo(cx + 44, cy - 34); g.c.lineTo(cx - 44, cy + 34);
      g.c.stroke();
      L.label(g.c, 'cross-coupled latch: Q=' + stored + ' Q̄=' + (stored ^ 1), cx, 18, C.amber, 'center');
      // bitlines
      var bl = wl ? (dataBit) : stored;
      var blb = wl ? (dataBit ^ 1) : (stored ^ 1);
      g.c.strokeStyle = C.cyan; g.c.lineWidth = 2;
      g.c.beginPath(); g.c.moveTo(cx - 120, cy - 70); g.c.lineTo(cx - 120, cy + 70); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(cx - 92, cy - 70); g.c.lineTo(cx - 92, cy + 70); g.c.stroke();
      L.label(g.c, 'BL=' + bl, cx - 120, cy - 80, C.cyan, 'center', 11);
      L.label(g.c, 'BL̄=' + blb, cx - 92, cy - 80, C.cyan, 'center', 11);
      L.setText('sramQ', stored + ' / ' + (stored ^ 1));
      L.setText('sramBL', bl + ' / ' + blb);
    }
    L.on('sramData', 'click', function () {
      dataBit ^= 1;
      this.classList.toggle('is-on', !!dataBit);
      this.setAttribute('aria-pressed', String(!!dataBit));
      this.textContent = 'Write data = ' + dataBit;
      draw();
    });
    L.on('sramWL', 'click', function () {
      wl ^= 1;
      this.classList.toggle('is-on', !!wl);
      this.setAttribute('aria-pressed', String(!!wl));
      this.textContent = 'Wordline = ' + wl;
      if (wl) draw(); else draw();
    });
    L.on('sramWrite', 'click', function () {
      stored = dataBit;
      draw();
    });
    draw();
  });

  /* ---------- U5: flow map ---------- */
  L.safe('u5-flow', function () {
    var cv = $('u5Cv'); if (!cv) return;
    var stage = 'spec';
    var STAGES = ['spec', 'rtl', 'synth', 'dft', 'pnr', 'signoff', 'tapeout'];
    var VERDICTS = {
      spec: 'Spec: interfaces, clocks, power budget, performance targets — ambiguous specs cost the most silicon.',
      rtl: 'RTL + simulation/testbench: behaviour frozen in Verilog; bugs cheapest here (×1 cost vs ×100 at tapeout).',
      synth: 'Synthesis: RTL→gate netlist in library cells under timing/area/power constraints (SDC).',
      dft: 'DFT insertion: scan chains + BIST stitched (U6 lab) — testability bought with area/timing rent.',
      pnr: 'Floorplan→place→clock-tree→route: physical reality (wires, skew, congestion) enters timing.',
      signoff: 'STA multi-corner + power/IR/EM + DRC/LVS: foundry decks must pass before tapeout.',
      tapeout: 'GDSII/OASIS to fab: masks made, wafer runs (~3 months), then test & package.'
    };
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var bw = (g.W - 30) / STAGES.length;
      STAGES.forEach(function (s, i) {
        var x = 15 + i * bw;
        var hot = s === stage;
        var done = STAGES.indexOf(stage) > i;
        g.c.fillStyle = hot ? ACC : (done ? 'rgba(125,222,163,0.5)' : 'rgba(255,255,255,0.05)');
        g.c.strokeStyle = hot ? ACC : 'rgba(243,237,228,0.3)';
        g.c.beginPath(); g.c.roundRect(x + 2, 44, bw - 6, 62, 8); g.c.fill(); g.c.stroke();
        L.label(g.c, (i + 1) + '', x + bw / 2, 66, hot ? '#171208' : C.mut, 'center', 11);
        L.label(g.c, s, x + bw / 2, 86, hot ? '#171208' : C.text, 'center', 11);
        if (i < STAGES.length - 1) {
          g.c.strokeStyle = 'rgba(243,237,228,0.4)';
          g.c.beginPath(); g.c.moveTo(x + bw - 4, 75); g.c.lineTo(x + bw + 2, 75); g.c.stroke();
        }
      });
      L.label(g.c, 'verification loops back from every stage', 15, g.H - 10, C.mut);
      L.setText('flowVerdict', VERDICTS[stage]);
    }
    L.seg('data-flow', function (v) { stage = v; draw(); });
    draw();
  });

  /* ---------- U5: Verilog mini-sim ---------- */
  L.safe('u5-vlog', function () {
    var cv = $('u5bCv'); if (!cv) return;
    var a = 0, b = 0, q = 0;
    var hist = [{ a: 0, b: 0, clk: 0, y: 0, q: 0 }];
    function draw() {
      var y = a & (b ^ 1);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 16, b: 26 }, 0, Math.max(8, hist.length), -0.35, 5.6);
      var rows = [
        { lab: 'a', key: 'a', c: C.cyan },
        { lab: 'b', key: 'b', c: C.amber },
        { lab: 'clk', key: 'clk', c: C.mut },
        { lab: 'y', key: 'y', c: C.pink },
        { lab: 'q', key: 'q', c: ACC }
      ];
      rows.forEach(function (r, ri) {
        var yTop = ax.Y(5.2 - ri * 1.15);
        g.c.strokeStyle = r.c; g.c.lineWidth = 1.8; g.c.beginPath();
        hist.forEach(function (s, i) {
          var v = s[r.key] ? yTop : yTop + 20;
          var x = ax.X(i), x2 = ax.X(i + 1);
          if (i === 0) g.c.moveTo(x, v);
          g.c.lineTo(x, v); g.c.lineTo(x2, v);
        });
        g.c.stroke();
        L.label(g.c, r.lab, 8, yTop + 14, r.c);
      });
      L.setText('vlY', String(y));
      L.setText('vlQ', String(q));
    }
    function push(clk) {
      if (clk === 1) q = a;
      hist.push({ a: a, b: b, clk: clk, y: a & (b ^ 1), q: q });
      if (hist.length > 36) hist.shift();
      draw();
    }
    L.on('vlA', 'click', function () {
      a ^= 1; this.classList.toggle('is-on', !!a); this.setAttribute('aria-pressed', String(!!a)); this.textContent = 'a = ' + a; push(hist.length ? hist[hist.length - 1].clk : 0);
    });
    L.on('vlB', 'click', function () {
      b ^= 1; this.classList.toggle('is-on', !!b); this.setAttribute('aria-pressed', String(!!b)); this.textContent = 'b = ' + b; push(hist.length ? hist[hist.length - 1].clk : 0);
    });
    L.on('vlClk', 'click', function () { push(1); push(0); });
    draw();
  });

  /* ---------- U6: scaling ---------- */
  L.safe('u6-scale', function () {
    var cv = $('u6Cv'); if (!cv) return;
    var NODES = [
      { nm: '180 nm', dens: 1, delay: 4.2, pow: 0.55, era: 'Dennard holds' },
      { nm: '90 nm', dens: 4, delay: 2.4, pow: 0.75, era: 'Dennard holds' },
      { nm: '28 nm', dens: 42, delay: 1.0, pow: 1.0, era: 'Dennard breaks' },
      { nm: '7 nm', dens: 300, delay: 0.55, pow: 1.9, era: 'Dark silicon' },
      { nm: '3 nm', dens: 900, delay: 0.42, pow: 2.8, era: 'Dark silicon + GAA' }
    ];
    function draw() {
      var idx = Math.round(L.val('scaleNode', 2));
      var nd = NODES[idx];
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 10, r: 10, t: 12, b: 12 }, 0, 1, 0, 1);
      function bar(x, y, w, hgt, col, lab, val) {
        g.c.fillStyle = col;
        g.c.fillRect(x, y, w, hgt);
        L.label(g.c, lab, x + w / 2, y - 8, C.mut, 'center', 10);
        L.label(g.c, val, x + w / 2, y + hgt + 16, col, 'center', 11);
      }
      var baseY = g.H - 44, maxH = g.H - 110;
      bar(g.W * 0.18, baseY - maxH * Math.log10(nd.dens + 1) / 3, 64, maxH * Math.log10(nd.dens + 1) / 3, C.cyan, 'density', nd.dens + '×');
      bar(g.W * 0.45, baseY - maxH * nd.delay / 4.2, 64, maxH * nd.delay / 4.2, ACC, 'delay', L.fmt(nd.delay, 2) + '×');
      bar(g.W * 0.72, baseY - maxH * nd.pow / 2.8, 64, maxH * nd.pow / 2.8, C.pink, 'power density', L.fmt(nd.pow, 1) + '×');
      L.label(g.c, 'relative to ' + nd.nm + ' baseline (log-ish heights)', 12, 20, C.mut);
      L.setText('scaleNodeVal', nd.nm);
      L.setText('scaleDens', (nd.dens * 2) + ' MTr/mm²');
      L.setText('scaleDelay', L.fmt(nd.delay, 2) + '×');
      L.setText('scalePow', L.fmt(nd.pow, 1) + '× (rel)');
      L.setText('scaleEra', nd.era);
    }
    L.bindRange('scaleNode', 'scaleNodeVal', function (v) { return NODES[Math.round(v)].nm; }, draw);
  });

  /* ---------- U6: scan chain ---------- */
  L.safe('u6-scan', function () {
    var cv = $('u6bCv'); if (!cv) return;
    var mode = 'shift', chain = [0, 0, 0, 0, 0, 0], si = 0;
    var FUNC = [1, 0, 1, 1, 0, 1]; // functional values captured
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var bw = (g.W - 120) / 6;
      chain.forEach(function (v, i) {
        var x = 60 + i * bw;
        g.c.fillStyle = v ? ACC : 'rgba(255,255,255,0.05)';
        g.c.strokeStyle = v ? ACC : 'rgba(243,237,228,0.35)';
        g.c.beginPath(); g.c.roundRect(x, 52, bw - 12, 58, 8); g.c.fill(); g.c.stroke();
        L.label(g.c, 'FF' + i, x + (bw - 12) / 2, 74, v ? '#171208' : C.mut, 'center', 10);
        L.label(g.c, String(v), x + (bw - 12) / 2, 96, v ? '#171208' : C.text, 'center', 13);
        if (i < 5) {
          g.c.strokeStyle = C.cyan; g.c.lineWidth = 2;
          g.c.beginPath(); g.c.moveTo(x + bw - 12, 81); g.c.lineTo(x + bw, 81); g.c.stroke();
          L.dot(g, x + bw - 6, 81, 3, C.cyan);
        }
      });
      L.label(g.c, 'SI=' + si, 18, 74, C.amber);
      L.label(g.c, 'SO', 60 + 6 * bw - 28, 74, C.amber);
      L.label(g.c, mode === 'shift' ? 'SHIFT: pattern walks Q0→Q5' : 'CAPTURE: functional values snapshot', 18, 20, C.mut);
      L.setText('scanState', chain.slice().reverse().join(''));
      L.setText('scanOut', String(chain[5]));
    }
    L.seg('data-scan', function (v) { mode = v; draw(); });
    L.on('scanIn', 'click', function () {
      si ^= 1;
      this.classList.toggle('is-on', !!si);
      this.setAttribute('aria-pressed', String(!!si));
      this.textContent = 'SI = ' + si;
      draw();
    });
    L.on('scanClk', 'click', function () {
      if (mode === 'shift') {
        var outBit = chain[5];
        chain = [si, chain[0], chain[1], chain[2], chain[3], chain[4]];
      } else {
        chain = FUNC.slice();
      }
      draw();
    });
    L.on('scanReset', 'click', function () { chain = [0, 0, 0, 0, 0, 0]; draw(); });
    draw();
  });
})();
