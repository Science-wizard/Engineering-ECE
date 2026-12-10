/**
 * Digital Electronics & Logic Design: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'digital-done-v1', short: 'Digital', unitWord: 'Unit',
  unitNames: ['Numbers, Codes & Arithmetic', 'Boolean Algebra & Minimization', 'Combinational Circuits', 'Sequential Circuits', 'FSM, Timing & Hazards', 'Memory, ADC/DAC & HDL'],
  hours: [9, 10, 10, 10, 8, 8],
  topics: {
    1: [
      ['Number systems and positional notation', 'Value = Σ digitᵢ·baseⁱ — binary (2), octal (8), decimal (10), hex (16) are the same idea at different bases. Conversion = repeated division (to base) or substitution (from power-of-two bases).', 'value = Σ dᵢ·bⁱ'],
      ['Binary arithmetic', 'Addition with carry, subtraction via complement — hardware does exactly the school algorithm bit by bit. The ripple adder (Unit 3) is this algorithm in gates.', '1011 + 0110 = 10001₂'],
      ['Octal and hexadecimal', 'Group bits by 3 (octal) or 4 (hex): 10111001₂ = 271₈ = B9₁₆. Hex dominates because one digit = one nibble — memory addresses read in hex for this reason.', '4 bits = 1 hex digit'],
      ['Signed numbers: sign-magnitude', 'One sign bit + magnitude (e.g. 5=0101, −5=1101 in 4-bit). Two representations of zero (+0/−0) and awkward adder hardware killed it — but it survives in floating-point (Embedded/DSP).', 'sign bit + |x|'],
      ['One’s complement', 'Negate by inverting all bits (−5 = 0010 in 4-bit): arithmetic is consistent except end-around carry and twin zeros. Mostly historical now.', '−x = inversion of x'],
      ['Two’s complement', 'Negate: invert and add 1 (−5 = 1011). One zero, range −8…+7 (4-bit), and addition/subtraction share one adder. The signed system of every CPU.', '−x = ~x + 1'],
      ['Overflow in signed arithmetic', 'Same-sign operands producing opposite-sign result (5+4 → −7 in 4-bit), detected by carry-in≠carry-out at the MSB. The V flag records it; unsigned wraparound is separate (carry flag).', 'V = C_in ⊕ C_out (MSB)'],
      ['Binary codes: BCD', 'Each decimal digit in 4 bits (59 → 0101 1001). Wasteful (6 illegal codes per digit) but displays and calculators love it — a 7-segment driver thinks in BCD.', 'digit → 8421 weights'],
      ['Gray code', 'Successive values differ in one bit: G = n ⊕ (n≫1). Rotary encoders and async FIFO pointers use it so physically-adjacent positions can never be misread by more than one count.', 'G = n ⊕ (n≫1)'],
      ['Excess-K (biased) codes', 'Add a bias (e.g. 127) to the true value: exponent fields in floating point use Excess-127 so larger exponents sort as larger integers. Ordering is the whole point.', 'stored = x + bias'],
      ['ASCII and alphanumeric codes', '7-bit ASCII maps characters to numbers (A=65, a=97, 0=48); extended sets (Unicode) widen it. Every text protocol in Networks starts as these codes on a wire.', 'A = 1000001₂'],
      ['Error-detecting codes: parity', 'One extra bit makes total ones even (or odd). Detects any odd number of bit flips, misses even counts. Hamming codes (Comms) extend the idea to correction.', 'parity bit ⊕ data = 0'],
      ['Range and resolution', 'n bits give 2ⁿ values: 4-bit signed −8…+7, unsigned 0…15. Resolution (step size) vs range trade-off reappears unchanged in ADCs (Unit 6) with volts instead of counts.', '2ⁿ codes'],
      ['Complements arithmetic rules', 'Subtraction A−B = A + (2ⁿ−B) in binary: the machine never subtracts, it always adds a complement. One hardware adder, both operations (Unit 3 lab).', 'A − B = A + B̄ + 1']
    ],
    2: [
      ['Boolean variables and operators', 'Variables take {0,1}; AND (·), OR (+), NOT (′) are the atoms. Truth tables define behaviour completely — 2ⁿ rows for n inputs, the ground truth every simplification must match.', 'AND · OR · NOT'],
      ['Basic postulates and identities', 'A+0=A, A·1=A, A+Ā=1, A·Ā=0, idempotence A+A=A. From these few axioms the whole algebra (and gate equivalence proofs) unfolds.', 'A + Ā = 1'],
      ['Commutative, associative, distributive laws', 'Order and grouping are free; AND distributes over OR (and vice versa in Boolean algebra — unlike ordinary arithmetic on one side only). Parenthesise freely when factoring.', 'A(B+C) = AB+AC'],
      ['De Morgan’s theorems', '(AB)′ = Ā+B̄ and (A+B)′ = Ā·B̄: NOT pushes through gates by flipping operator and complementing inputs. The machine-checked way to invert any expression.', '(AB)′ = Ā+B̄'],
      ['Absorption and redundancy laws', 'A+AB = A, A+ĀB = A+B, consensus AB+ĀC+BC = AB+ĀC. These delete whole terms — the algebraic core of minimisation (and hazard fixes, Unit 5).', 'A + ĀB = A + B'],
      ['Duality principle', 'Swap AND↔OR and 0↔1 in any true identity and the dual is also true. Proves half the law-book for free; POS forms are duals of SOP (next).', 'dual: ·↔+, 0↔1'],
      ['SOP canonical form (minterms)', 'OR of ANDs, one per input combination where F=1: F=Σm(i,j,…). Canonical but bloated — 2ⁿ inputs → up to 2ⁿ terms. Minterms are the atoms K-maps group.', 'F = Σm(1,3,5,7)'],
      ['POS canonical form (maxterms)', 'AND of ORs, one per zero row: F=ΠM(…). Dual viewpoint: simplifies best when F is mostly 1s. Choosing SOP vs POS halves the work before starting.', 'F = ΠM(0,2,4,6)'],
      ['Sum of products vs product of sums', 'SOP maps to AND-OR gates (two levels), POS to OR-AND. Every SOP is a two-level NAND network in disguise ((AB)′·(CD)′ = (AB+CD)′ by De Morgan).', '2-level logic'],
      ['Karnaugh map structure', 'Grid where adjacent cells differ in one variable (Gray ordering), wrap-around edges included. Groups of 1s sized 1,2,4,8… give implicants; largest groups first = fewest literals.', 'groups of 2ᵏ cells'],
      ['K-map simplification rules', 'Largest possible groups; cover every 1; essential prime implicants must be taken; don’t-cares may join groups freely. The lab’s minimiser follows exactly these rules.', 'largest groups first'],
      ['Don’t-care conditions', 'Input combinations that never occur (or don’t matter): treat as 1s for grouping, 0s for coverage. BCD’s illegal codes and 7-segment blanks live here — free simplification.', '× cells are wildcards'],
      ['Quine–McCluskey method', 'Tabular prime-implicant generation + covering chart: K-maps for machines. Same answers as K-map rules, scales to many variables; synthesis tools (Espresso) descend from it.', 'primes → cover chart'],
      ['Universal gates: NAND and NOR', 'Any function builds from NANDs alone (invert + AND) or NORs alone. Why CMOS standard-cell libraries lead with NAND/NOR (VLSI subject).', 'NAND-only / NOR-only'],
      ['CMOS logic families preview', 'Static CMOS gates: pull-up network (PMOS) mirrors pull-down (NMOS) — the truth table is built into the wiring. TTL/ECL are needing-to-know families; CMOS won on power (detail: Devices/VLSI).', 'PUN = dual of PDN']
    ],
    3: [
      ['Half adder', 'Adds two bits: Sum=A⊕B, Carry=A·B. No carry-in — only useful as a building block or for the LSB with C_in=0 hardwired.', 'S=A⊕B, C=AB'],
      ['Full adder', 'Adds A,B,C_in: S=A⊕B⊕C_in, C_out=majority(A,B,C_in)=AB+C_in(A⊕B). Chain n of them = n-bit adder (lab).', 'S=A⊕B⊕C · C=maj'],
      ['Ripple-carry adder', 'Carries propagate bit-to-bit: simple, but delay = n·t_FA grows linearly. The 64-bit CPU adder problem in miniature.', 'delay ≈ n · t_carry'],
      ['Carry-lookahead adder', 'Generate/propagate signals predict carries in parallel: C_{i+1}=G_i+P_iC_i unrolled. Delay ~log n group levels — the fast-adder ancestor of every ALU.', 'G=AB, P=A⊕B'],
      ['Binary subtractor', 'A−B via A+(~B)+1 reusing the adder (carry-in=1 flips B). Borrow = negated carry-out. One datapath, two operations.', 'A−B = A+~B+1'],
      ['Binary comparator', 'Cascaded cells emit A>B, A=B, A<B flags — the flags branch instructions test. Magnitude comparators chain MSB-first like the lab’s compare mode.', 'flags: GT, EQ, LT'],
      ['Multiplexer (data selector)', '2ⁿ inputs → 1 output steered by n selects: Y=D_{S}. Implement any n-variable function by wiring Dᵢ to its truth-table values; route buses and ALU results.', 'Y = D_{sel}'],
      ['Demultiplexer', 'One input → 2ⁿ outputs, the mux mirrored. Routes a stream to one of many destinations (memory chip-selects, time-slots).', '1 → 2ⁿ steered'],
      ['Decoder', 'n inputs → 2ⁿ one-hot outputs (Y_i=1 iff addr=i). Memory address decoding and instruction/opcode decode are decoders with enable pins.', 'binary → one-hot'],
      ['Encoder and priority encoder', 'Reverse of decoder: one-hot in → binary out. Priority encoder resolves multiple actives by highest index — interrupt controllers (Embedded) are exactly this.', 'highest active wins'],
      ['Code converters', 'Binary↔Gray (G=n⊕(n≫1)), binary↔BCD, BCD↔7-segment: each is a truth table + SOP exercise, and a standard lab/IC (7447 etc.).', 'G = B ⊕ (B≫1)'],
      ['Parity generator/checker', 'XOR-tree producing even/odd parity over data bits (Unit 1). Scanners, memory buses historically; CRC (Networks) is the industrial-strength descendant.', 'P = ⊕ data bits'],
      ['ROM as combinational logic', 'A programmed ROM = decoder + OR plane: address in, stored SOP out. “Look-up tables” in FPGAs (LUTs) are tiny ROMs — combinational logic by table.', 'address → word'],
      ['PLA and PAL', 'Programmable AND-plane (PLA, both planes programmable) / AND-plane + fixed OR (PAL): custom SOP in silicon before FPGAs. Concepts survive inside every CPLD/FPGA slice.', 'programmable SOP'],
      ['Combinational hazard preview', 'Unequal gate delays can blink outputs mid-transition even with correct truth tables — full treatment in Unit 5’s hazard lab.', 'delay ≠ truth table']
    ],
    4: [
      ['Sequential vs combinational', 'Combinational: output = f(inputs now). Sequential: output also depends on state (history). State lives in flip-flop outputs fed back as inputs — the definition of memory in circuits.', 'y = f(x, state)'],
      ['SR latch (NOR)', 'Cross-coupled NORs: S=1 sets Q=1, R=1 resets, both 0 holds, both 1 forbidden (Q=Q̄=0, race on release). The atom of memory — and its flaw motivates everything next.', 'S=R=1 invalid'],
      ['SR latch (NAND) and transparency', 'Active-low NAND latch is the dual. Latches are level-sensitive: while enabled, Q follows input — “transparent”. Edge-triggered FFs fix this (next).', 'level-sensitive'],
      ['D latch', 'Single data input, enable-gated: Q=D while EN=1, holds when EN=0. The transparent building block; master-slave pairs make edge-triggered D FFs.', 'Q=D when EN=1'],
      ['Edge-triggered D flip-flop', 'Samples D only at the clock edge (↑ or ↓), holds otherwise. Q⁺=D at active edge — the register bit of every datapath. Setup/hold windows guard the edge (VLSI).', 'Q⁺ = D @ edge'],
      ['JK flip-flop', 'SR with feedback: J=K=1 toggles. Characteristic: Q⁺=J·Q̄+K̄·Q. Removes the forbidden state; the counter/oscillator favourite.', 'J=K=1 ⇒ toggle'],
      ['T flip-flop', 'One input: T=1 toggles, T=0 holds (Q⁺=T⊕Q). A T FF is a ÷2 divider — stack n for ÷2ⁿ clocks and binary counters.', '÷2 per FF'],
      ['Characteristic and excitation tables', 'Characteristic: Q⁺ vs (input, Q). Excitation: required inputs for a desired Q→Q⁺ move. Design flow: state diagram → excitation table → logic equations → gates.', 'Q⁺=f(inputs,Q)'],
      ['Asynchronous counter (ripple)', 'Each FF clocks the next: simple wiring, but delays accumulate — decoded outputs glitch through transient codes. Fine for ÷2ⁿ clock division, dodgy for decoding.', 'clock = previous Q'],
      ['Synchronous counter design', 'All FFs share one clock; next-state logic computes inputs in parallel. Preset to any modulus with decoding+reset (mod-10 BCD counter is the classic).', 'common clock, parallel logic'],
      ['Shift registers (SISO/SIPO/PISO/PIPO)', 'FF chain shifting bits each clock: serial-in/serial-out, parallel load variants. Serial↔parallel conversion — UARTs, ADC interfaces (SPI) and pseudo-random generators (LFSR) all live here.', 'shift per clock'],
      ['Ring and Johnson counters', 'Ring: one hot bit circulates (mod n, wasted states). Johnson (twisted ring, Q̄ feedback): mod 2n with exactly n bits changing — glitch-free decoded clocks.', 'ring mod-n · Johnson 2n'],
      ['LFSR (linear feedback shift register)', 'XOR of taps fed back: maximal sequence 2ⁿ−1 pseudo-random states. Scramblers, CRC checksums, BIST signatures, spread-spectrum codes (Comms).', 'period = 2ⁿ−1'],
      ['Setup, hold, propagation delays', 'Data must be stable setup-time before the edge and hold-time after; Q changes t_pd after the edge. Violations → metastability: the digital/analog handshake (VLSI detail).', 't_su, t_h, t_pd'],
      ['Counters as frequency dividers', 'Mod-M counter divides clock by M: terminal-count pulses pace baud clocks, timers, PWM (Embedded). Presetting adds offsets — timer preload registers are counters by another name.', 'f_out = f_clk / M']
    ],
    5: [
      ['Finite state machine concept', 'Behaviour = set of states + transitions (on inputs) + outputs. A complete, finite description of any sequential controller — drawn before it is built.', 'states → transitions → outputs'],
      ['Moore machine', 'Output depends only on current state: Z=f(state). One extra state often needed vs Mealy; outputs change right after the clock edge (glitch-free Z).', 'Z = f(state)'],
      ['Mealy machine', 'Output depends on state AND input: Z=f(state,x). Fewer states, faster response (same-cycle), but Z can glitch with input changes mid-cycle.', 'Z = f(state, x)'],
      ['State diagram reading', 'Circles=states, arrows labelled input/output. Overlapping pattern detection (101 in 10101 twice) needs self-loops on suffix states — the lab’s lesson.', 'follow arrows, feed bits'],
      ['State reduction / minimisation', 'Equivalent states (identical futures for all inputs) merge. Unreachable states delete. Minimised diagrams = fewer flip-flops: the FSM version of K-map simplification.', 'merge equivalents'],
      ['State assignment', 'Encode states into flip-flop bits: binary (⌈log₂n⌉ FFs) vs one-hot (n FFs, simple decode — FPGA favourite). Assignment choice changes gate count, not behaviour.', 'binary vs one-hot'],
      ['FSM design procedure', 'Word spec → diagram → table → excitation → equations → circuit. The same seven steps whether the controller switches elevators or PCIe links.', 'spec→diagram→gates'],
      ['Asynchronous sequential circuits', 'No clock: feedback latches settle through races. Fundamental-mode operation (one input change at a time, wait for settle) tames them — mostly historical, but async interfaces echo them.', 'settle between inputs'],
      ['Static hazards (static-1/static-0)', 'F should stay 1 (or 0) but blinks due to unequal path delays: the lab’s F=A+ĀB case. Cure: add the consensus term covering the transition.', 'consensus term fixes'],
      ['Dynamic hazards', 'Output toggles multiple times on a transition that should change once (0→1→0→1). Cure: careful path-delay balancing or synchronous sampling — clocks forgive much.', 'multiple toggles'],
      ['Race-around condition', 'In level-clocked JK with J=K=1, Q toggles repeatedly during one wide clock pulse. Edge-triggered (master-slave) FFs exist to kill exactly this.', 'master-slave cure'],
      ['Clock skew and jitter', 'Same edge arriving at different times across a chip (skew) erodes setup/hold budgets; jitter is edge-time randomness. Clock-tree design (VLSI) fights both.', 'Δt arrival ≠ 0'],
      ['Glitch filtering in practice', 'Synchronisers (2-FF chains), consensus redundant logic, and sampling instead of combinational use: how real systems ignore nanosecond lies.', 'sample, don’t chase']
    ],
    6: [
      ['Semiconductor memory basics', 'Storage cell + address decode + sense/write circuits. Organisation is quoted as words×bits (16K×8): address lines=log₂(words), data lines=bits.', '2^a words × b bits'],
      ['ROM families', 'Mask ROM (factory), PROM (once), EPROM (UV-erase), EEPROM/flash (electrical): non-volatile program storage with rising flexibility and cost. Firmware lives here.', 'non-volatile'],
      ['SRAM cell', 'Cross-coupled inverters (6T cell with access transistors): volatile, fast, no refresh — caches and register files. Size makes it the SRAM/DRAM trade-off’s fast pole.', '6T bistable cell'],
      ['DRAM cell', 'One transistor + capacitor storing charge: densest, cheapest per bit; leaks, so refresh cycles rewrite every row every few ms. Main memory everywhere.', '1T1C + refresh'],
      ['Memory hierarchy', 'Registers→cache (SRAM)→RAM (DRAM)→flash/disk: each level ~10× slower, ~10× bigger, ~10× cheaper per bit. Locality makes the pyramid feel fast. (Embedded expands.)', 'fast↔big↔cheap'],
      ['DAC fundamentals', 'Converts code (n bits) to voltage/current: V_out=code·(V_FS/(2ⁿ−1)). R-2R ladders, weighted current sources; resolution, monotonicity, settling time specify it.', 'code → V'],
      ['ADC fundamentals', 'Inverse: compare/sample the input against 2ⁿ levels (flash, SAR, sigma-delta families in Devices/Embedded context). LSB=V_FS/2ⁿ sets quantisation granularity.', 'V → code'],
      ['Quantisation error and SNR', 'Rounding error ≤ LSB/2, noise-like: SNR_q ≈ 6.02n+1.76 dB for a full-scale sine. The ADC lab plots exactly this staircase and its error.', 'SNR ≈ 6.02n+1.76'],
      ['Sampling theorem reminder', 'ADC needs f_s>2f_max with anti-alias filtering (Signals Unit 6) — converter specs quote both resolution and rate because the pair bounds what you can capture.', 'f_s > 2 f_max'],
      ['HDL introduction: Verilog', 'always @(posedge clk) blocks describe registers/counters; assign describes combinational logic. Synthesis turns text into gates (FPGA/ASIC flow, VLSI subject).', 'always/assign/case'],
      ['Combinational vs sequential Verilog', 'assign/wire = gates-now (Unit 3); always@posedge + non-blocking ≤ = flip-flops (Unit 4); case = FSM (Unit 5). The whole subject maps to three language habits.', '≤ registers, = logic'],
      ['Testbenches and simulation', 'Clock generators, stimulus vectors, $monitor-style checks: simulate before synthesis. The waveform habits from Units 2/4 labs, automated.', 'stimulus → check'],
      ['From logic to layout', 'Synthesis → gates (this subject) → placement/routing in CMOS (VLSI): the digital abstraction stack. Timing closure there starts from the delays/glitches here.', 'RTL → gates → layout']
    ]
  },
  quiz: [
    { u: 1, c: '#7de0a3', q: 'In 4-bit two’s complement, 5 + 4 produces bit pattern 1001. What is true?', opts: ['Result is +9, no flag', 'Overflow: same-sign operands, result reads −7', 'Carry-out flag means overflow', '1001 is −7 always, no addition happened'], a: 1, why: 'Range is −8…+7: 9 unrepresentable. Same-sign operands with opposite-sign result sets V — the signed lab’s headline case.' },
    { u: 2, c: '#f0a45c', q: 'F = Σm(3,5,6,7) (majority of A,B,C) minimises to…', opts: ['A·B·C only', 'AB + BC + CA', 'A + B + C', 'ĀB + … (four terms)'], a: 1, why: 'Minterms 3,5,6,7 pair into three 2-groups: AB (6,7), BC (3,7), CA (3,5). The clickable K-map found exactly this.' },
    { u: 3, c: '#7dd3e0', q: 'Why is the carry-lookahead adder faster than ripple-carry?', opts: ['It uses XOR gates', 'All carries are computed in parallel from generate/propagate instead of rippling bit-to-bit', 'It has fewer bits', 'Moore’s law'], a: 1, why: 'Ripple delay grows ∝ n; lookahead unrolls C_{i+1}=G_i+P_iC_i into two-level logic — delay ~log n. The adder lab’s ripple highlight shows the chain being broken.' },
    { u: 4, c: '#b49ae0', q: 'An edge-triggered D flip-flop with D=0 but Q=1: before the clock edge Q stays…', opts: ['1 — Q only changes at the active edge (to D=0)', '0 — Q follows D immediately', 'Metastable forever', 'Toggles'], a: 0, why: 'That is the entire point of edge-triggering: inputs elsewhere in the cycle are invisible — clock the FF lab and watch Q ignore mid-cycle toggles.' },
    { u: 5, c: '#f08ac0', q: 'F = A + ĀB blinks 1→0→1 as A rises. This is…', opts: ['Static-1 hazard from the inverter delay; add consensus AB', 'A dynamic hazard', 'Race-around', 'Metastability'], a: 0, why: 'Ā lags A by Δt, so the OR momentarily sees 0s. F=A+ĀB+AB covers the transition — the hazard lab’s fix.' },
    { u: 6, c: '#f08a5c', q: 'An 8-bit ADC with 5 V full scale: LSB size and max quantisation error are…', opts: ['39 mV and 39 mV', '19.5 mV and 9.8 mV (LSB/2)', '5 V and 2.5 V', '0.6 V and 0.3 V'], a: 1, why: 'LSB = 5/256 ≈ 19.5 mV; rounding error ≤ LSB/2. Each bit halves both — the ADC staircase lab shows the steps.' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#7de0a3';
  function bitsStr(n, w) { var s = ''; for (var i = w - 1; i >= 0; i--) s += ((n >> i) & 1); return s; }

  /* ---------- HERO: counter waveforms ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      var rows = 4;
      var cellW = (g.W - 80) / 16;
      for (var r = 0; r < rows; r++) {
        var y0 = 40 + r * 58, amp = 34;
        g.c.strokeStyle = r === 0 ? ACC : (r === 1 ? C.amber : (r === 2 ? C.pink : C.green));
        g.c.lineWidth = 2.2; g.c.beginPath();
        var period = Math.pow(2, r) * 2 * cellW;
        for (var x = 56; x <= g.W - 24; x += 2) {
          var ph = (((x - 56 + t * 60) % period) + period) % period;
          var hi = ph < period / 2;
          var y = hi ? y0 : y0 + amp;
          if (x === 56) g.c.moveTo(x, y); else g.c.lineTo(x, y);
        }
        g.c.stroke();
        L.label(g.c, 'Q' + r, 20, y0 + 14, C.mut);
        L.label(g.c, '÷' + Math.pow(2, r + 1), 20, y0 + amp + 14, C.mut);
      }
      var cnt = Math.floor(t * 2) % 16;
      L.label(g.c, 'count = ' + cnt + '  (' + bitsStr(cnt, 4) + ')', 56, 18, ACC, 'left', 12);
    });
  });

  /* ---------- U1: base converter ---------- */
  L.safe('u1-base', function () {
    var cv = $('u1Cv'); if (!cv) return;
    function draw() {
      var n = Math.round(L.val('u1Dec', 173));
      var g = L.ctxOf(cv); if (!g) return;
      L.axes(g, { l: 10, r: 10, t: 10, b: 10 }, 0, 8, 0, 1);
      var bw = (g.W - 20) / 8;
      for (var i = 0; i < 8; i++) {
        var bit = (n >> (7 - i)) & 1;
        var x = 10 + i * bw;
        g.c.fillStyle = bit ? ACC : 'rgba(243,237,228,0.08)';
        g.c.strokeStyle = 'rgba(243,237,228,0.25)';
        g.c.beginPath(); g.c.roundRect(x + 3, 18, bw - 6, g.H - 52, 6); g.c.fill(); g.c.stroke();
        L.label(g.c, String(bit), x + bw / 2, g.H / 2 + 22, bit ? '#171208' : C.mut, 'center', 18);
        L.label(g.c, String(7 - i), x + bw / 2, g.H - 12, C.mut, 'center');
      }
      L.setText('u1Bin', bitsStr(n, 8));
      L.setText('u1Oct', n.toString(8));
      L.setText('u1Hex', n.toString(16).toUpperCase());
      L.setText('u1Gray', bitsStr(n ^ (n >> 1), 8));
      var bcd = '';
      String(n).split('').forEach(function (d) { bcd += bitsStr(+d, 4) + ' '; });
      L.setText('u1Bcd', 'BCD: ' + bcd.trim() + '  (each decimal digit in 4 bits)');
    }
    L.bindRange('u1Dec', 'u1DecVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U1: signed adder ---------- */
  L.safe('u1-signed', function () {
    var cv = $('u1bCv'); if (!cv) return;
    function enc(v) { return v < 0 ? v + 16 : v; }
    function draw() {
      var A = Math.round(L.val('u1A', 5)), B = Math.round(L.val('u1B', 4));
      var g = L.ctxOf(cv); if (!g) return;
      var rows = [{ lab: 'A = ' + A, n: enc(A), c: ACC }, { lab: 'B = ' + B, n: enc(B), c: C.amber }, { lab: 'A+B bits', n: (enc(A) + enc(B)) & 15, c: C.pink }];
      rows.forEach(function (r, ri) {
        var y = 22 + ri * ((g.H - 30) / 3);
        var bw = (g.W - 120) / 4;
        for (var i = 0; i < 4; i++) {
          var bit = (r.n >> (3 - i)) & 1;
          g.c.fillStyle = bit ? r.c : 'rgba(243,237,228,0.08)';
          g.c.beginPath(); g.c.roundRect(96 + i * bw, y, bw - 8, 34, 5); g.c.fill();
          L.label(g.c, String(bit), 96 + i * bw + (bw - 8) / 2, y + 22, bit ? '#171208' : C.mut, 'center', 14);
          if (i === 0) L.label(g.c, r.lab, 8, y + 21, r.c);
        }
      });
      var sum = A + B;
      var wrapped = ((sum + 8) % 16 + 16) % 16 - 8;
      var ov = sum < -8 || sum > 7;
      L.setText('u1SumTrue', sum + (ov ? ' → reads ' + wrapped : ''));
      L.setText('u1Ov', ov ? 'YES — V flag set' : 'no');
    }
    L.bindRange('u1A', 'u1AVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('u1B', 'u1BVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U2: K-map minimiser ---------- */
  L.safe('u2-kmap', function () {
    var grid = $('kmapGrid'); if (!grid) return;
    var cells = new Array(8).fill(0);
    var order = [0, 1, 3, 2]; // BC gray order per row A=0, A=1
    var VAR = ['A', 'B', 'C'];
    function primesFor(mins) {
      // implicant = {bits:[0/1/-1 x3], cover:[minterms]}
      var imps = mins.map(function (m) { return { bits: [(m >> 2) & 1, (m >> 1) & 1, m & 1], cover: [m] }; });
      var primes = [], cur = imps, seen = new Set();
      while (cur.length) {
        var used = new Array(cur.length).fill(false);
        var next = [];
        for (var i = 0; i < cur.length; i++) for (var j = i + 1; j < cur.length; j++) {
          var a = cur[i].bits, b = cur[j].bits, diff = -1, ok = true;
          for (var v = 0; v < 3; v++) {
            if (a[v] !== b[v]) { if (diff >= 0 || a[v] < 0 || b[v] < 0) { ok = false; break; } diff = v; }
          }
          if (ok && diff >= 0) {
            used[i] = used[j] = true;
            var nb = a.slice(); nb[diff] = -1;
            var cov = cur[i].cover.concat(cur[j].cover);
            var key = nb.join(',') + '|' + cov.slice().sort(function (x, y) { return x - y; }).join(',');
            if (!seen.has(key)) { seen.add(key); next.push({ bits: nb, cover: cov }); }
          }
        }
        cur.forEach(function (im, i) { if (!used[i]) primes.push(im); });
        cur = next;
      }
      return primes;
    }
    function minimise(mins) {
      if (!mins.length) return 'F = 0';
      var primes = primesFor(mins);
      // essentials
      var chosen = [], covered = new Set();
      function termOf(p) {
        var s = '';
        p.bits.forEach(function (b, v) { if (b === 1) s += VAR[v]; else if (b === 0) s += 'Ā'.slice(0, 1) === 'Ā' ? VAR[v] + '̄' : VAR[v] + "'"; });
        return s || '1';
      }
      var rem = mins.slice();
      var progress = true;
      while (rem.length && progress) {
        progress = false;
        rem.forEach(function (m) {
          var cov = primes.filter(function (p) { return p.cover.indexOf(m) >= 0; });
          if (cov.length === 1 && chosen.indexOf(cov[0]) < 0) {
            chosen.push(cov[0]); progress = true;
            cov[0].cover.forEach(function (c) { covered.add(c); });
          }
        });
        rem = mins.filter(function (m) { return !covered.has(m); });
      }
      // greedy remainder: largest cover first
      while (rem.length) {
        var best = null, bestN = -1;
        primes.forEach(function (p) {
          if (chosen.indexOf(p) >= 0) return;
          var n = p.cover.filter(function (c) { return rem.indexOf(c) >= 0; }).length;
          if (n > bestN) { bestN = n; best = p; }
        });
        if (!best) break;
        chosen.push(best);
        best.cover.forEach(function (c) { covered.add(c); });
        rem = mins.filter(function (m) { return !covered.has(m); });
      }
      return 'F = ' + chosen.map(termOf).join(' + ');
    }
    function render() {
      grid.innerHTML = '';
      // header row
      ['', 'BC=00', '01', '11', '10'].forEach(function (h) {
        var d = document.createElement('div');
        d.textContent = h; d.style.cssText = 'font-family:var(--mono);font-size:10px;color:var(--paper-dim);text-align:center;padding:4px 0';
        grid.appendChild(d);
      });
      [0, 1].forEach(function (A) {
        var lab = document.createElement('div');
        lab.textContent = 'A=' + A; lab.style.cssText = 'font-family:var(--mono);font-size:10px;color:var(--paper-dim);display:flex;align-items:center;padding-right:6px';
        grid.appendChild(lab);
        order.forEach(function (bc) {
          var m = A * 4 + bc;
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'cell-btn' + (cells[m] ? ' is-on' : '');
          b.textContent = cells[m] ? '1' : '0';
          b.setAttribute('aria-label', 'minterm ' + m);
          b.addEventListener('click', function () { cells[m] = cells[m] ? 0 : 1; render(); });
          grid.appendChild(b);
        });
      });
      var mins = [];
      cells.forEach(function (v, i) { if (v) mins.push(i); });
      L.setText('kmapOut', minimise(mins) + (mins.length ? '   ·  F = Σm(' + mins.join(',') + ')' : ''));
    }
    L.on('kmapReset', 'click', function () {
      cells = [0, 0, 0, 1, 0, 1, 1, 1];
      render();
    });
    render();
  });

  /* ---------- U2: gate playground ---------- */
  L.safe('u2-gates', function () {
    var cv = $('gateCv'); if (!cv) return;
    var A = 0, B = 0, gate = 'and', ticks = 0;
    var hist = [{ a: 0, b: 0, y: 0 }];
    function evalGate() {
      switch (gate) {
        case 'and': return A & B; case 'or': return A | B;
        case 'nand': return (A & B) ^ 1; case 'nor': return (A | B) ^ 1;
        case 'xor': return A ^ B; case 'xnor': return (A ^ B) ^ 1;
        case 'not': return A ^ 1;
      }
      return 0;
    }
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var Y = evalGate();
      var rows = [{ lab: 'A', key: 'a', c: ACC }, { lab: 'B', key: 'b', c: C.amber }, { lab: 'Y', key: 'y', c: C.pink }];
      var show = hist.slice(-36);
      var x0 = 34, x1 = g.W - 12, w = (x1 - x0) / Math.max(1, show.length - 1 || 1);
      rows.forEach(function (r, ri) {
        var yTop = 26 + ri * ((g.H - 50) / 3), amp = (g.H - 50) / 3 - 16;
        g.c.strokeStyle = r.c; g.c.lineWidth = 2; g.c.beginPath();
        show.forEach(function (s, i) {
          var v = s[r.key];
          var x = x0 + i * w, xNext = x0 + (i + 1) * w;
          var y = v ? yTop : yTop + amp;
          if (i === 0) g.c.moveTo(x, y);
          g.c.lineTo(x, y);
          if (i < show.length - 1 && show[i + 1][r.key] !== v) g.c.lineTo(xNext, y);
        });
        g.c.stroke();
        L.label(g.c, r.lab, 8, yTop + amp / 2 + 4, r.c);
      });
      L.setText('gateY', String(Y));
      L.setText('gateTicks', ticks + ' toggles');
    }
    L.seg('data-gate', function (v) { gate = v; hist.push({ a: A, b: B, y: evalGate() }); draw(); });
    function bindToggle(id, label, get, set) {
      L.on(id, 'click', function () {
        set(get() ^ 1); ticks++;
        this.classList.toggle('is-on', !!get());
        this.setAttribute('aria-pressed', String(!!get()));
        this.textContent = label + ' = ' + get();
        hist.push({ a: A, b: B, y: evalGate() });
        draw();
      });
    }
    bindToggle('gateA', 'A', function () { return A; }, function (v) { A = v; });
    bindToggle('gateB', 'B', function () { return B; }, function (v) { B = v; });
    draw();
  });

  /* ---------- U3: ripple adder ---------- */
  L.safe('u3-adder', function () {
    var cv = $('adderCv'); if (!cv) return;
    function draw() {
      var A = Math.round(L.val('addA', 9)), B = Math.round(L.val('addB', 7));
      var g = L.ctxOf(cv); if (!g) return;
      var cin = 0, sum = 0, carries = [];
      for (var i = 0; i < 4; i++) {
        var ab = (A >> i) & 1, bb = (B >> i) & 1;
        var s = ab ^ bb ^ cin;
        var cout = (ab & bb) | (cin & (ab ^ bb));
        carries.push({ ab: ab, bb: bb, cin: cin, s: s, cout: cout });
        sum |= (s << i);
        cin = cout;
      }
      var bw = (g.W - 60) / 4;
      carries.forEach(function (fa, i) {
        var x = 30 + i * bw, y = g.H / 2 - 46;
        g.c.fillStyle = 'rgba(255,255,255,0.03)';
        g.c.strokeStyle = fa.cout ? C.amber : 'rgba(243,237,228,0.3)';
        g.c.lineWidth = fa.cout ? 2 : 1.2;
        g.c.beginPath(); g.c.roundRect(x, y, bw - 16, 92, 8); g.c.fill(); g.c.stroke();
        L.label(g.c, 'FA' + i, x + (bw - 16) / 2, y + 18, C.mut, 'center', 11);
        L.label(g.c, 'A' + i + '=' + fa.ab + '  B' + i + '=' + fa.bb, x + (bw - 16) / 2, y + 38, ACC, 'center', 11);
        L.label(g.c, 'S' + i + ' = ' + fa.s, x + (bw - 16) / 2, y + 58, C.pink, 'center', 13);
        L.label(g.c, fa.cout ? 'C→1' : 'C→0', x + (bw - 16) / 2, y + 80, fa.cout ? C.amber : C.mut, 'center', 11);
        if (i < 3) {
          g.c.strokeStyle = fa.cout ? C.amber : 'rgba(243,237,228,0.3)';
          g.c.lineWidth = 2; g.c.beginPath();
          g.c.moveTo(x + bw - 16, y + 46); g.c.lineTo(x + bw, y + 46); g.c.stroke();
        }
      });
      L.label(g.c, 'carry ripples FA0 → FA3 — delay grows with width (carry-lookahead fixes)', 30, g.H - 14, C.mut);
      L.setText('addSum', bitsStr(sum, 4));
      L.setText('addCout', String(cin));
      L.setText('addDec', A + ' + ' + B + ' = ' + (A + B));
      L.setText('addDelay', '4 × t_FA');
    }
    L.bindRange('addA', 'addAVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('addB', 'addBVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U3: mux/decoder ---------- */
  L.safe('u3-mux', function () {
    var cv = $('muxCv'); if (!cv) return;
    function draw() {
      var sel = Math.round(L.val('muxSel', 2)), data = Math.round(L.val('muxData', 9));
      var g = L.ctxOf(cv); if (!g) return;
      var xs = 150, yMid = g.H / 2;
      for (var i = 0; i < 4; i++) {
        var y = 24 + i * ((g.H - 48) / 3);
        var bit = (data >> (3 - i)) & 1;
        var onPath = i === sel;
        g.c.strokeStyle = onPath ? C.amber : 'rgba(243,237,228,0.3)';
        g.c.lineWidth = onPath ? 2.4 : 1.2;
        g.c.beginPath(); g.c.moveTo(70, y); g.c.lineTo(xs, yMid + (i - 1.5) * 12); g.c.lineTo(210, yMid + (i - 1.5) * 12 * 0.2); g.c.lineTo(300, yMid); g.c.stroke();
        g.c.fillStyle = bit ? (onPath ? C.amber : ACC) : 'rgba(243,237,228,0.15)';
        g.c.beginPath(); g.c.roundRect(12, y - 13, 48, 26, 5); g.c.fill();
        L.label(g.c, 'D' + i + '=' + bit, 36, y + 4, bit ? '#171208' : C.mut, 'center', 11);
      }
      g.c.fillStyle = 'rgba(255,255,255,0.04)';
      g.c.strokeStyle = 'rgba(243,237,228,0.35)';
      g.c.beginPath(); g.c.roundRect(xs, yMid - 52, 60, 104, 8); g.c.fill(); g.c.stroke();
      L.label(g.c, 'MUX', xs + 30, yMid - 8, ACC, 'center', 13);
      L.label(g.c, 'S=' + sel, xs + 30, yMid + 14, C.pink, 'center', 12);
      var yOut = (data >> (3 - sel)) & 1;
      g.c.fillStyle = yOut ? ACC : 'rgba(243,237,228,0.15)';
      g.c.beginPath(); g.c.roundRect(392, yMid - 15, 44, 30, 6); g.c.fill();
      L.label(g.c, 'Y=' + yOut, 414, yMid + 4, yOut ? '#171208' : C.mut, 'center', 12);
      L.setText('muxY', String(yOut) + '  (D' + sel + ')');
      var dec = '';
      for (var k = 0; k < 4; k++) dec += (k === sel ? '1' : '0') + (k < 3 ? ' ' : '');
      L.setText('muxDec', dec + '  (Y' + sel + ' hot)');
    }
    L.bindRange('muxSel', 'muxSelVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('muxData', 'muxDataVal', function (v) { var n = Math.round(v); return n + ' (' + bitsStr(n, 4) + ')'; }, draw);
  });

  /* ---------- U3: subtractor/comparator ---------- */
  L.safe('u3-sub', function () {
    var cv = $('subCv'); if (!cv) return;
    var op = 'sub';
    function draw() {
      var A = Math.round(L.val('subA', 11)), B = Math.round(L.val('subB', 5));
      var g = L.ctxOf(cv); if (!g) return;
      var bw = (g.W - 40) / 4;
      for (var i = 0; i < 4; i++) {
        var ab = (A >> i) & 1, bb = op === 'cmp' ? (B >> i) & 1 : (B >> i) & 1;
        g.c.fillStyle = ab ? ACC : 'rgba(243,237,228,0.08)';
        g.c.beginPath(); g.c.roundRect(20 + i * bw, 14, bw - 10, 30, 5); g.c.fill();
        L.label(g.c, String(ab), 20 + i * bw + (bw - 10) / 2, 34, ab ? '#171208' : C.mut, 'center', 13);
        g.c.fillStyle = bb ? C.amber : 'rgba(243,237,228,0.08)';
        g.c.beginPath(); g.c.roundRect(20 + i * bw, 52, bw - 10, 30, 5); g.c.fill();
        L.label(g.c, String(bb), 20 + i * bw + (bw - 10) / 2, 72, bb ? '#171208' : C.mut, 'center', 13);
        L.label(g.c, 'bit' + i, 20 + i * bw + (bw - 10) / 2, 100, C.mut, 'center');
      }
      L.label(g.c, 'A (top, green) vs B (amber)', 20, g.H - 6, C.mut);
      if (op === 'sub') {
        var res = A - B;
        L.setText('subRes', res + ' (' + bitsStr(((A - B) & 15), 4) + ')');
        L.setText('subFlags', res < 0 ? 'borrow=1, N=1' : 'borrow=0, N=0');
      } else {
        L.setText('subRes', A > B ? 'A > B' : (A === B ? 'A = B' : 'A < B'));
        L.setText('subFlags', A > B ? 'GT=1' : (A === B ? 'EQ=1' : 'LT=1'));
      }
    }
    L.seg('data-subop', function (v) { op = v; draw(); });
    L.bindRange('subA', 'subAVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('subB', 'subBVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U4: flip-flop explorer ---------- */
  L.safe('u4-ff', function () {
    var cv = $('ffCv'); if (!cv) return;
    var ff = 'd', Q = 0;
    var vin = { d: 0, j: 0, k: 0, t: 0, s: 0, r: 0 };
    var events = [{ clk: 0, q: 0 }];
    function nextQ() {
      if (ff === 'd') return vin.d;
      if (ff === 't') return vin.t ? Q ^ 1 : Q;
      if (ff === 'jk') { if (vin.j && vin.k) return Q ^ 1; if (vin.j) return 1; if (vin.k) return 0; return Q; }
      if (ff === 'sr') { if (vin.s && vin.r) return -1; if (vin.s) return 1; if (vin.r) return 0; return Q; }
      return Q;
    }
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var show = events.slice(-30);
      var x0 = 40, x1 = g.W - 14, w = (x1 - x0) / Math.max(8, show.length);
      var rows = [{ lab: 'CLK', get: function (e, i) { return e.clk; }, c: C.mut }, { lab: 'Q', get: function (e) { return e.q; }, c: ACC }];
      rows.forEach(function (r, ri) {
        var yTop = 30 + ri * ((g.H - 60) / 2), amp = (g.H - 60) / 2 - 18;
        g.c.strokeStyle = r.c; g.c.lineWidth = 2.2; g.c.beginPath();
        g.c.moveTo(x0, r.get(show[0]) ? yTop : yTop + amp);
        show.forEach(function (e, i) {
          var x = x0 + (i + 1) * w, xPrev = x0 + i * w;
          var vPrev = r.get(show[Math.max(0, i - 1)]), v = r.get(e);
          var yP = vPrev ? yTop : yTop + amp, y = v ? yTop : yTop + amp;
          g.c.lineTo(x, yP); g.c.lineTo(x, y);
        });
        g.c.stroke();
        L.label(g.c, r.lab, 8, yTop + amp / 2 + 4, r.c);
      });
      L.label(g.c, 'each column = one ↑ clock · Q changes only there', x0, g.H - 8, C.mut);
      L.setText('ffQ', Q < 0 ? 'INVALID' : String(Q));
      var verdicts = {
        d: 'D FF: Q⁺ = D at ↑ edge',
        jk: (vin.j && vin.k) ? 'J=K=1: next clock toggles' : 'JK: J/K force 1/0 as set',
        t: vin.t ? 'T=1: next clock toggles' : 'T=0: hold',
        sr: (vin.s && vin.r) ? 'S=R=1: FORBIDDEN — race' : 'SR: set/reset/hold as labelled'
      };
      L.setText('ffVerdict', verdicts[ff]);
    }
    function bindFF(id, key) {
      L.on(id, 'click', function () {
        vin[key] ^= 1;
        this.classList.toggle('is-on', !!vin[key]);
        this.setAttribute('aria-pressed', String(!!vin[key]));
        this.textContent = key.toUpperCase() + ' = ' + vin[key];
        draw();
      });
    }
    bindFF('ffD', 'd'); bindFF('ffJ', 'j'); bindFF('ffK', 'k'); bindFF('ffT', 't'); bindFF('ffS', 's'); bindFF('ffR', 'r');
    L.seg('data-ff', function (v) {
      ff = v;
      ['D', 'J', 'K', 'T', 'S', 'R'].forEach(function (X) {
        var el = $('ff' + X);
        var show = (ff === 'd' && X === 'D') || (ff === 'jk' && (X === 'J' || X === 'K')) || (ff === 't' && X === 'T') || (ff === 'sr' && (X === 'S' || X === 'R'));
        if (el) el.style.display = show ? '' : 'none';
      });
      draw();
    });
    // initial visibility (D only)
    ['J', 'K', 'T', 'S', 'R'].forEach(function (X) { var el = $('ff' + X); if (el) el.style.display = 'none'; });
    L.on('ffClk', 'click', function () {
      var nq = nextQ();
      if (nq >= 0) Q = nq; else Q = -1;
      events.push({ clk: 1, q: Q < 0 ? 0 : Q });
      events.push({ clk: 0, q: Q < 0 ? 0 : Q });
      draw();
    });
    draw();
  });

  /* ---------- U4: counter/register ---------- */
  L.safe('u4-counter', function () {
    var cv = $('cntCv'); if (!cv) return;
    var mode = 'up', state = 0, serial = 0, hist = [0];
    function leds() {
      var box = $('cntLeds'); if (!box) return;
      box.innerHTML = '';
      for (var i = 3; i >= 0; i--) {
        var d = document.createElement('div');
        d.className = 'led' + (((state >> i) & 1) ? ' is-on' : '');
        d.textContent = String((state >> i) & 1);
        box.appendChild(d);
      }
    }
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var show = hist.slice(-16);
      var bw = (g.W - 60) / show.length;
      show.forEach(function (v, i) {
        for (var b = 0; b < 4; b++) {
          g.c.fillStyle = ((v >> b) & 1) ? ACC : 'rgba(243,237,228,0.07)';
          g.c.fillRect(50 + i * bw + 1, 10 + (3 - b) * ((g.H - 20) / 4), bw - 2, (g.H - 20) / 4 - 3);
        }
      });
      L.label(g.c, 'Q3', 24, 24, C.mut); L.label(g.c, 'Q0', 24, g.H - 8, C.mut);
      leds();
      L.setText('cntVal', state + ' (' + bitsStr(state, 4) + ')');
      var mods = { up: '16 (0–15)', down: '16 (wrap)', shift: 'serial stream', ring: '16 states, 1 hot', lfsr: '15 (excl. 0000)' };
      L.setText('cntMod', mods[mode]);
      var notes = {
        up: 'Mod-16 up counter: bottom FF toggles every clock, each higher FF half as often — the hero waveform, built.',
        down: 'Same hardware, borrow chain instead of carry: counts 15→0 and wraps.',
        shift: 'Serial-in shifts bits left each clock (SIPO). Toggle “Serial in”, then clock bits in to spell a word.',
        ring: 'One hot bit rotates: mod-16 ring needs state 0001 seeded; decodes into 16 phase clocks (multiphase clock).',
        lfsr: 'XOR feedback polynomial x⁴+x+1: cycles 15 non-zero states pseudo-randomly — scramblers and CRCs use exactly this.'
      };
      L.setText('cntNote', notes[mode]);
    }
    L.seg('data-cnt', function (v) {
      mode = v;
      var inBtn = $('cntIn');
      if (inBtn) inBtn.style.display = (mode === 'shift') ? '' : 'none';
      draw();
    });
    (function () { var b = $('cntIn'); if (b) b.style.display = 'none'; })();
    L.on('cntIn', 'click', function () {
      serial ^= 1;
      this.classList.toggle('is-on', !!serial);
      this.setAttribute('aria-pressed', String(!!serial));
      this.textContent = 'Serial in = ' + serial;
    });
    L.on('cntClk', 'click', function () {
      if (mode === 'up') state = (state + 1) & 15;
      else if (mode === 'down') state = (state - 1) & 15;
      else if (mode === 'shift') state = ((state << 1) | serial) & 15;
      else if (mode === 'ring') state = state === 0 ? 1 : ((state << 1) | (state >> 3)) & 15;
      else if (mode === 'lfsr') {
        var fb = ((state >> 3) ^ (state >> 2)) & 1; // taps 4,1 variant
        state = (((state << 1) & 15) | fb);
        if (state === 0) state = 1;
      }
      hist.push(state);
      draw();
    });
    L.on('cntReset', 'click', function () { state = 0; hist = [0]; draw(); });
    draw();
  });

  /* ---------- U5: FSM detector ---------- */
  L.safe('u5-fsm', function () {
    var cv = $('fsmCv'); if (!cv) return;
    var machine = 'moore';
    var state = 'S0', fed = '', detections = 0;
    var MACHINE = {
      moore: {
        trans: { S0: { 0: 'S0', 1: 'S1' }, S1: { 0: 'S2', 1: 'S1' }, S2: { 0: 'S0', 1: 'S3' }, S3: { 0: 'S2', 1: 'S1' } },
        out: { S0: 0, S1: 0, S2: 0, S3: 1 }
      },
      mealy: {
        trans: { S0: { 0: ['S0', 0], 1: ['S1', 0] }, S1: { 0: ['S2', 0], 1: ['S1', 0] }, S2: { 0: ['S0', 0], 1: ['S1', 1] } },
        out: { S0: 0, S1: 0, S2: 0 }
      }
    };
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var M = MACHINE[machine];
      var states = machine === 'moore' ? ['S0', 'S1', 'S2', 'S3'] : ['S0', 'S1', 'S2'];
      var pos = { S0: [0.18, 0.5], S1: [0.42, 0.22], S2: [0.68, 0.5], S3: [0.88, 0.78] };
      // transitions
      g.c.strokeStyle = 'rgba(243,237,228,0.35)'; g.c.lineWidth = 1.4;
      Object.keys(M.trans).forEach(function (s) {
        [0, 1].forEach(function (inp) {
          var tgt = machine === 'moore' ? M.trans[s][inp] : M.trans[s][inp][0];
          if (tgt === s) {
            var px = pos[s][0] * g.W, py = pos[s][1] * g.H;
            g.c.beginPath(); g.c.arc(px, py - 34, 16, Math.PI * 0.85, Math.PI * 2.05); g.c.stroke();
            L.label(g.c, String(inp), px + 18, py - 44, C.mut, 'left', 10);
          } else {
            var axp = pos[s], bxp = pos[tgt];
            var x1 = axp[0] * g.W, y1 = axp[1] * g.H, x2 = bxp[0] * g.W, y2 = bxp[1] * g.H;
            g.c.beginPath(); g.c.moveTo(x1, y1); g.c.lineTo(x2, y2); g.c.stroke();
            var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            var ang = Math.atan2(y2 - y1, x2 - x1);
            g.c.beginPath();
            g.c.moveTo(x2 - 26 * Math.cos(ang), y2 - 26 * Math.sin(ang));
            g.c.lineTo(x2 - 26 * Math.cos(ang) - 9 * Math.cos(ang - 0.45), y2 - 26 * Math.sin(ang) - 9 * Math.sin(ang - 0.45));
            g.c.moveTo(x2 - 26 * Math.cos(ang), y2 - 26 * Math.sin(ang));
            g.c.lineTo(x2 - 26 * Math.cos(ang) - 9 * Math.cos(ang + 0.45), y2 - 26 * Math.sin(ang) - 9 * Math.sin(ang + 0.45));
            g.c.stroke();
            L.label(g.c, String(inp), mx, my - 5, C.mut, 'center', 10);
          }
        });
      });
      states.forEach(function (s) {
        var px = pos[s][0] * g.W, py = pos[s][1] * g.H;
        var cur = s === state;
        g.c.fillStyle = cur ? ACC : 'rgba(255,255,255,0.04)';
        g.c.strokeStyle = cur ? ACC : 'rgba(243,237,228,0.4)';
        g.c.lineWidth = 2;
        g.c.beginPath(); g.c.arc(px, py, 25, 0, Math.PI * 2); g.c.fill(); g.c.stroke();
        L.label(g.c, s, px, py + 4, cur ? '#171208' : C.text, 'center', 13);
        if (machine === 'moore') L.label(g.c, '/ ' + M.out[s], px, py + 40, M.out[s] ? C.amber : C.mut, 'center', 10);
      });
      L.label(g.c, machine === 'moore' ? 'Moore: Z shown under state' : 'Mealy: Z on accepting transition (S2—1→)', 14, g.H - 10, C.mut);
      L.setText('fsmState', state);
      var z = machine === 'moore' ? M.out[state] : 0;
      L.setText('fsmZ', String(z));
      L.setText('fsmCount', String(detections));
      L.setText('fsmBits', fed ? fed.slice(-14) : '—');
    }
    function feed(bit) {
      var M = MACHINE[machine];
      fed += bit;
      if (machine === 'moore') {
        state = M.trans[state][bit];
        if (M.out[state] === 1 && M.trans[state] !== state) { /* count entry */ }
        if (state === 'S3') detections++;
      } else {
        var tr = M.trans[state][bit];
        state = tr[0];
        if (tr[1] === 1) detections++;
        L.setText('fsmZ', String(tr[1]));
      }
      draw();
      if (machine === 'mealy') { /* Z readout set above */ }
    }
    L.on('fsm0', 'click', function () { feed(0); });
    L.on('fsm1', 'click', function () { feed(1); });
    L.on('fsmReset', 'click', function () { state = 'S0'; fed = ''; detections = 0; draw(); });
    L.seg('data-fsm', function (v) { machine = v; state = 'S0'; fed = ''; detections = 0; draw(); });
    draw();
  });

  /* ---------- U5: hazard ---------- */
  L.safe('u5-hazard', function () {
    var cv = $('hazCv'); if (!cv) return;
    var mode = 'static1';
    function draw() {
      var dt = Math.round(L.val('hazDelay', 2));
      var g = L.ctxOf(cv); if (!g) return;
      var x0 = 56, x1 = g.W - 16;
      function wave(yTop, amp, segs, c, lab) {
        g.c.strokeStyle = c; g.c.lineWidth = 2.2; g.c.beginPath();
        var n = segs.length;
        segs.forEach(function (s, i) {
          var xa = x0 + (x1 - x0) * i / n, xb = x0 + (x1 - x0) * (i + 1) / n;
          var y = s.v ? yTop : yTop + amp;
          if (i === 0) g.c.moveTo(xa, y);
          g.c.lineTo(xa, y);
          if (s.shift) g.c.lineTo(xa + (x1 - x0) * s.shift / n, y), g.c.lineTo(xa + (x1 - x0) * s.shift / n, s.v2 ? yTop : yTop + amp), g.c.lineTo(xb, s.v2 ? yTop : yTop + amp);
          else g.c.lineTo(xb, y);
        });
        g.c.stroke();
        L.label(g.c, lab, 8, yTop + amp / 2 + 4, c);
        return yTop;
      }
      var amp = (g.H - 70) / 3;
      var wdt = dt * 0.09;
      if (mode === 'static1') {
        wave(24, amp, [{ v: 0 }, { v: 1 }], ACC, 'A');
        wave(24 + amp + 14, amp, [{ v: 1 }, { v: 0, shift: wdt, v2: 1 }], C.pink, 'Ā');
        // F glitch: stays 1 except blink at A rising
        g.c.strokeStyle = C.amber; g.c.lineWidth = 2.6; g.c.beginPath();
        var yT = 24 + 2 * (amp + 14);
        g.c.moveTo(x0, yT);
        var xa = x0 + (x1 - x0) / 2;
        g.c.lineTo(xa, yT); g.c.lineTo(xa, yT + amp * 0.55);
        g.c.lineTo(xa + (x1 - x0) * wdt / 2, yT + amp * 0.55);
        g.c.lineTo(xa + (x1 - x0) * wdt / 2, yT);
        g.c.lineTo(x1, yT); g.c.stroke();
        L.label(g.c, 'F (should be 1)', 8, yT + amp / 2 + 4, C.amber);
        L.setText('hazW', dt === 0 ? '0 — no mismatch' : '≈ ' + dt + ' ns blink');
        L.setText('hazFix', 'add consensus term AB');
      } else if (mode === 'static0') {
        wave(24, amp, [{ v: 1 }, { v: 0 }], ACC, 'A');
        wave(24 + amp + 14, amp, [{ v: 0 }, { v: 1, shift: wdt, v2: 0 }], C.pink, 'Ā');
        g.c.strokeStyle = C.amber; g.c.lineWidth = 2.6; g.c.beginPath();
        var yT2 = 24 + 2 * (amp + 14);
        g.c.moveTo(x0, yT2 + amp);
        var xb = x0 + (x1 - x0) / 2;
        g.c.lineTo(xb, yT2 + amp); g.c.lineTo(xb, yT2 + amp * 0.4);
        g.c.lineTo(xb + (x1 - x0) * wdt / 2, yT2 + amp * 0.4);
        g.c.lineTo(xb + (x1 - x0) * wdt / 2, yT2 + amp);
        g.c.lineTo(x1, yT2 + amp); g.c.stroke();
        L.label(g.c, 'F (should be 0)', 8, yT2 + amp / 2 + 4, C.amber);
        L.setText('hazW', dt === 0 ? '0 — no mismatch' : '≈ ' + dt + ' ns spike');
        L.setText('hazFix', 'add consensus term ĀB·… dual');
      } else {
        wave(24, amp, [{ v: 0 }, { v: 1 }], ACC, 'A');
        g.c.strokeStyle = C.amber; g.c.lineWidth = 2.6; g.c.beginPath();
        var yT3 = 24 + (amp + 14);
        var xc = x0 + (x1 - x0) / 2;
        var steps = 5;
        g.c.moveTo(x0, yT3 + amp);
        for (var i = 0; i < steps; i++) {
          var xf = xc + (x1 - xc) * i / (steps + 1);
          var xn = xc + (x1 - xc) * (i + 1) / (steps + 1);
          var up = i % 2 === 0;
          g.c.lineTo(xf, yT3 + amp); g.c.lineTo(xf, up ? yT3 : yT3 + amp);
          g.c.lineTo(xn, up ? yT3 : yT3 + amp);
        }
        g.c.lineTo(x1, yT3); g.c.stroke();
        L.label(g.c, 'F (one switch)', 8, yT3 + amp / 2 + 4, C.amber);
        L.setText('hazW', steps + ' toggles');
        L.setText('hazFix', 'balance path delays / sample it');
      }
      L.label(g.c, 'A changes here →', x0 + (x1 - x0) / 2 - 30, g.H - 8, C.mut);
    }
    L.seg('data-haz', function (v) { mode = v; draw(); });
    L.bindRange('hazDelay', 'hazDelayVal', function (v) { return Math.round(v) + ' ns'; }, draw);
  });

  /* ---------- U6: memory ---------- */
  L.safe('u6-mem', function () {
    var cv = $('memCv'); if (!cv) return;
    function draw() {
      var addr = Math.round(L.val('memAddr', 5));
      var g = L.ctxOf(cv); if (!g) return;
      var cols = 4, rows = 4;
      var cw = (g.W - 76) / cols, chh = (g.H - 40) / rows;
      for (var i = 0; i < 16; i++) {
        var cx = 44 + (i % cols) * cw, cy = 14 + Math.floor(i / cols) * chh;
        var val = (i * 7 + 3) & 15;
        var hot = i === addr;
        g.c.fillStyle = hot ? ACC : 'rgba(255,255,255,0.035)';
        g.c.strokeStyle = hot ? ACC : 'rgba(243,237,228,0.2)';
        g.c.lineWidth = hot ? 2 : 1;
        g.c.beginPath(); g.c.roundRect(cx + 3, cy + 3, cw - 6, chh - 6, 5); g.c.fill(); g.c.stroke();
        L.label(g.c, bitsStr(val, 4), cx + cw / 2, cy + chh / 2 + 1, hot ? '#171208' : C.mut, 'center', 12);
      }
      L.label(g.c, 'addr', 14, 32, C.mut);
      L.label(g.c, '16 × 4-bit array — decoder lights one row', 44, g.H - 6, C.mut);
      L.setText('memWord', bitsStr((addr * 7 + 3) & 15, 4) + '₂ = ' + ((addr * 7 + 3) & 15));
      L.setText('memType', 'RAM (read/write)');
    }
    L.bindRange('memAddr', 'memAddrVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U6: ADC quantisation ---------- */
  L.safe('u6-adc', function () {
    var cv = $('adcCv'); if (!cv) return;
    function draw() {
      var n = Math.round(L.val('adcBits', 3));
      var levels = Math.pow(2, n);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 38, r: 14, t: 16, b: 26 }, 0, 6, -1.2, 1.2);
      function quant(v) {
        var q = Math.round((v + 1) / 2 * (levels - 1)) / (levels - 1) * 2 - 1;
        return q;
      }
      L.trace(g, ax, function (t) { return Math.sin(t * 2); }, 0, 6, 'rgba(243,237,228,0.45)', 1.6, 300);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.6; g.c.beginPath();
      var steps = 90;
      for (var i = 0; i <= steps; i++) {
        var t = 6 * i / steps;
        var q = quant(Math.sin(t * 2));
        var px = ax.X(t), py = ax.Y(q);
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      for (var lv = 0; lv < levels; lv++) {
        var v = lv / (levels - 1) * 2 - 1;
        g.c.strokeStyle = 'rgba(240,164,92,0.18)';
        g.c.setLineDash([3, 5]); g.c.beginPath();
        g.c.moveTo(ax.m.l, ax.Y(v)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(v)); g.c.stroke(); g.c.setLineDash([]);
      }
      L.label(g.c, 'analog grey · quantised cyan · dashed = thresholds', ax.m.l + 2, ax.m.t + 12, C.mut);
      var lsb = 2 / levels;
      L.setText('adcLevels', String(levels));
      L.setText('adcLsb', L.fmt(lsb, 3) + ' V (of 2 V FS)');
      L.setText('adcErr', '±' + L.fmt(lsb / 2, 3) + ' V');
      L.setText('adcSnr', L.fmt(6.02 * n + 1.76, 1) + ' dB');
    }
    L.bindRange('adcBits', 'adcBitsVal', function (v) { return Math.round(v) + ' bits'; }, draw);
  });
})();
