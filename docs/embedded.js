/**
 * Microprocessors & Embedded Systems: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'embedded-done-v1', short: 'Embedded', unitWord: 'Unit',
  unitNames: ['Architecture & Organization', 'Instruction Set & Assembly', 'Memory & I/O Interfacing', 'Embedded C, Timers & Interrupts', 'Protocols & RTOS', 'ARM, Pipelining & Applications'],
  hours: [9, 10, 10, 10, 9, 8],
  topics: {
    1: [
      ['Microprocessor vs microcontroller vs SoC', 'Microprocessor = CPU only (needs external memory). Microcontroller = CPU + memory + peripherals on one chip (the embedded default). SoC adds radios/GPUs. The words differ by integration, not concept.', 'CPU(+RAM+IO)'],
      ['Von Neumann architecture', 'One memory holds code and data, one path serves both: simpler, flexible (self-modifying code, unified updates) — but fetch and data loads contend for the bus (the von Neumann bottleneck).', 'shared bus + memory'],
      ['Harvard architecture', 'Separate instruction and data memories/buses: fetch while loading data, deterministic timing, single-cycle data access. Embedded cores (AVR, PIC, Cortex-M) favour it.', 'split I/D buses'],
      ['Modified Harvard', 'Separate L1 caches for I and D, unified memory behind (x86, ARM A-profile): speed of Harvard with von Neumann simplicity at system level.', 'split L1, unified rest'],
      ['CPU datapath registers', 'PC (next instruction), IR (current), ACC/general registers (operands), SP (stack), flags (condition codes). The simulator lab exposes PC/ACC/R1 directly.', 'PC · IR · SP · flags'],
      ['Fetch–decode–execute cycle', 'Fetch instruction at PC → PC++ → decode opcode/fields → fetch operands → execute (ALU/memory) → writeback. CPI counts cycles per instruction; most RISC = 1 ideal.', 'F → D → E loop'],
      ['Buses: address, data, control', 'Address bus carries EA (width = addressable size), data bus carries operands, control lines (RD/WR/CS/clock) orchestrate. Bus width silently caps memory and throughput.', 'A-bus · D-bus · ctrl'],
      ['Immediate addressing', 'Operand is an instruction field: LOAD #5. Fastest (no memory trip) but range-limited by field width. ADD #1 is the embedded idiom.', 'operand = field'],
      ['Direct addressing', 'Field is the effective address: LDA 0x200 reads memory[0x200]. One field, one hop — fixed variables and I/O registers.', 'EA = field'],
      ['Indexed addressing', 'EA = index register + offset: THE array addressing mode (SUM loop over mem[X+i]). X walks the array; offset picks the element.', 'EA = X + off'],
      ['Indirect addressing', 'Field points to a pointer cell containing the EA (or register holds pointer). Tables of pointers and argv-style structures — one extra memory trip buys flexibility.', 'EA = mem[field]'],
      ['Register vs memory operands', 'Register-resident operands are ~10–100× faster than memory ones: compiler register allocation is performance. RISC machines load/store explicitly; CISC hides it in instructions.', 'regs fast · mem slow'],
      ['CISC vs RISC philosophies', 'CISC (x86): rich instructions, variable length, microcoded. RISC (ARM): few formats, one cycle each, load-store, compiler does the work. Modern x86 decodes to RISC-like micro-ops internally.', 'rich vs simple ISA'],
      ['Clock speed and CPI', 'Execution time = instr count × CPI × cycle time. Raising clock helps only if memory/cache keeps up — the memory wall (Unit 6 pipeline, caches) ended naive GHz scaling.', 'T = N·CPI·T_clk']
    ],
    2: [
      ['Instruction formats (R/I/J)', 'R-type: opcode+registers (ALU). I-type: opcode+register+immediate/address. J-type: opcode+target. Fixed fields decode in one cycle — the lab draws all three.', 'opcode | fields | imm'],
      ['Opcode and decoding', 'Opcode bits select the operation; decoders (Digital U3) fan them out to control signals. Encoding density vs decode speed is the RISC/CISC dial.', 'opcode → control'],
      ['Data transfer instructions', 'LDA/STA/MOV load and store between registers and memory — the only instructions allowed to touch memory in RISC (load-store). Addressing modes (U1) flavour them.', 'LDA · STA · MOV'],
      ['Arithmetic instructions', 'ADD/SUB/INC/DEC/MUL/DIV on register/memory operands. Multi-cycle for mul/div (early units iterated bit-by-bit — latency vs throughput trade-offs echo in Unit 6).', 'ADD · SUB · MUL'],
      ['Logic instructions', 'AND/OR/XOR/NOT manipulate bits: AND masks, OR sets, XOR toggles — peripheral register programming (U3/U4) is endless AND/OR/XOR on control registers.', 'mask · set · toggle'],
      ['Shift and rotate instructions', 'LSL/LSR/ASR shift bits (×2, ÷2, sign-fill); ROL/ROR rotate through carry. Bit-banging protocols (software UART/SPI) are shifts with timing.', '<< · >> · rotate'],
      ['Branch and jump instructions', 'JMP unconditional; conditional branches (BEQ/BNE/BLO/BHI…) test flags. Loop = branch + counter decrement (lab Count program).', 'JMP · BEQ · BLO'],
      ['Condition flags Z, C, N, V', 'Z=result zero, N=sign bit, C=carry/borrow, V=signed overflow. Set by ALU ops (CMP included); branches read them. The ALU lab lights all four.', 'Z · C · N · V'],
      ['Compare instruction (CMP)', 'CMP A,B computes A−B, sets flags, discards result. BEQ/BNE/BGE/BLO afterwards implement if/while — compilers emit CMP+branch for every test.', 'CMP then branch'],
      ['Stack and subroutines', 'PUSH/POP via SP (auto-inc/dec): CALL pushes return address, RET pops it. Nesting depth = stack size; overflow corrupts low memory (watch SP in the simulator).', 'CALL · RET · SP'],
      ['Assembly program structure', 'Labels, directives, sections (.text/.data), assembler → object → linker → hex/binary image in ROM. The simulator’s programs are this pipeline in miniature.', 'asm→obj→link→bin'],
      ['Loops and delay routines', 'DEC counter + JNZ loop; nested loops make calibrated delays (cycles known exactly — pre-timer era idiom, still used for bit-bang timing).', 'DEC + JNZ'],
      ['Lookup tables', 'Indexed addressing reads tables (7-seg patterns, sine, CRC): memory as function. Flash-resident tables in every display driver.', 'table[X] access'],
      ['Interrupts in assembly (preview)', 'ISR prologue pushes registers/flags, service code runs, epilogue pops and RETI. Context save/restore correctness (U4) determines whether main resumes unscathed.', 'push · ISR · pop · RETI'],
      ['Readability: mnemonics & comments', 'Assembly is read 10× more than written: label branches, comment flag assumptions, keep ISR short. The habit transfers verbatim to C (Unit 4).', 'label · comment · short']
    ],
    3: [
      ['Memory-mapped I/O (MMIO)', 'Peripheral registers live at addresses: read/write them like memory (lab map). No special instructions needed; cacheability must be disabled for I/O addresses.', 'reg ≡ address'],
      ['Isolated (port-mapped) I/O', 'Separate IN/OUT instructions and I/O address space (x86 legacy). Frees memory space but needs dedicated instructions — embedded ARM/PIC mostly MMIO.', 'IN/OUT space'],
      ['Address decoding', 'High address bits feed a decoder (74HC138-style) asserting one chip-select. Full decoding = every line used; partial decoding aliases devices (lab vignette).', 'CS = decode(A_high)'],
      ['Chip select and enable timing', 'CS + RD/WR + address setup must satisfy each chip’s datasheet windows; slow memories get wait states (bus stalls). Timing diagrams are the contract.', 'setup/hold windows'],
      ['GPIO ports: DDR, data, pin registers', 'Direction bits (in/out), output latch, input pin readback. The port lab toggles DATA bits; reading PIN sees the outside world. Open-drain mode enables wired-AND buses (I²C).', 'DDR · ODR · IDR'],
      ['Memory organisation: words×bits', 'Quoted as depth×width (e.g. 16K×8): address lines = log₂depth, data lines = width. Widening by paralleling chips; deepening by banking.', '2^a × b'],
      ['ROM/Flash for firmware', 'Bootloader + application + tables in non-volatile flash (in-system programmable). Update paths (OTA) rely on dual-bank or bootloader sectors.', 'firmware storage'],
      ['RAM types', 'SRAM (fast, per-bit cell) for caches/stacks vs DRAM (dense, refresh) for bulk — Digital U6 cells, system roles here. Stack/heap split of RAM by convention.', 'SRAM vs DRAM'],
      ['DAC interfacing', 'Code written to a register becomes voltage via R-2R or PWM+filter: audio, waveform synthesis, analogue setpoints. Resolution = bits (Digital U6 LSB math).', 'code → voltage'],
      ['ADC interfacing', 'Start conversion, poll/dma/end-of-conversion IRQ, read result register. SAR vs ΣΔ vs pipeline trade speed/resolution (DSP/Comms detail).', 'V → code'],
      ['Display interfacing (7-segment/LCD)', 'Segment maps + digit multiplexing (scan) from timer interrupts; HD44780-style LCDs take nibble/byte writes with E pulses. Ghosting = too-slow scan.', 'mux-scan digits'],
      ['Keyboard/matrix scanning', 'Drive rows, read columns (or vice versa) in a timer tick; debounce by repeated consistent reads. Ghost keys from diode-less matrices — same scanning idea.', 'row×col scan'],
      ['Relays and isolation', 'GPIO ≠ power: transistor/MOSFET drivers, opto-isolation, flyback diodes for inductive loads. Current/voltage ratings from Devices units decide the driver.', 'drive + isolate'],
      ['Bring-up checklist', 'Clocks → reset → memory map → chip selects → one peripheral at a time with scope on bus lines. 90% of “dead board” faults are in this list’s first three items.', 'clocks·reset·CS']
    ],
    4: [
      ['Embedded C essentials', 'volatile for hardware registers and ISR-shared variables (compiler must not cache), fixed-width types (uint8_t), memory-mapped structs. Without volatile, optimisers “optimise away” your hardware reads.', 'volatile · uintN_t'],
      ['Superloop (bare-metal) architecture', 'while(1){ poll inputs; compute; update outputs; } with interrupts for timing-critical bits. Simple and deterministic enough for countless products (the simulator’s programs are superloops).', 'poll + IRQ'],
      ['Timer/counter fundamentals', 'Prescaler divides system clock; counter increments to ARR, overflows (update event) or matches CCR (compare event). One timer = clocks, PWM, capture channels.', 'PSC · ARR · CCR'],
      ['PWM generation', 'CCR/ARR duty (lab), complementary outputs for bridges, dead-time insertion to avoid shoot-through. Servo/motor/SMPS/BLDC all speak PWM.', 'duty = CCR/ARR'],
      ['Input capture', 'Timer latches counter into CCR on edge: pulse widths/frequencies measured without CPU polling (freq meters, RC receivers, ultrasonic ranging).', 'edge → latch'],
      ['Interrupts: vectors and NVIC priorities', 'Each source = vector slot; NVIC priority preempts (lower number wins on ARM), tail-chaining saves entry on back-to-back IRQs. Priority inversion (RTOS U5) is the systems consequence.', 'vector · preempt'],
      ['ISR anatomy', 'Minimal: clear flag, save needed state (hardware does core), read hardware, set task flag, exit. Long work belongs in tasks queued by the flag — latency lab quantifies why.', 'flag → task does work'],
      ['Interrupt latency budget', 'Worst case = longest IRQ-off stretch + entry sequences (lab). Sampling/control deadlines must exceed worst-case latency by design, or data is lost.', 'wc latency < period'],
      ['Critical sections', 'IRQ-lock / atomic ops guard shared data (multi-byte counters). Keep them ns–µs short; every cycle counts against the latency budget above.', 'shortest possible'],
      ['ADC sampling in firmware', 'Trigger by timer (regular), DMA into ring buffer, process blocks. Start-of-conversion jitter specs phase noise in audio — timer-triggered beats polled.', 'timer→ADC→DMA'],
      ['Watchdog timer', 'Independent always-running counter resets a hung CPU (separate clock!). Kick only from healthy main-loop checkpoints — kicking in an ISR hides hangs.', 'kick in main only'],
      ['Debounce and edge detection', 'Mechanical contacts bounce ~ms: sample-confirm-state machines in timer ticks. External-interrupt pins need the same treatment or counts multiply.', 'confirm 2–3 samples'],
      ['Low-power sleep modes', 'STOP/STANDBY gate clocks; wake sources = interrupts/RTC. Battery math: µA sleep vs mA run ⇒ duty-cycle the active bursts, cache sensor reads in RTC domain.', 'sleep/wake budget'],
      ['Boot sequence', 'Reset vector → startup copies .data, zeroes .bss, sets stack → main(). Linker script places sections; the ROM/RAM split (map lab) must match it exactly.', 'vector→main']
    ],
    5: [
      ['Serial vs parallel communication', 'Serial wins on pins, distance and speed (skew kills parallel buses): every modern peripheral link is serial — UART/SPI/I²C/CAN/USB/Ethernet family tree.', '1 wire beats 8'],
      ['UART: framing and baud', 'Idle-high, start/data/stop framing, baud tolerance ±3% (16× oversampling, mid-bit sample). Lab: 0x41 in 8N1. No clock line ⇒ clock accuracy IS the protocol.', '8N1 frame'],
      ['SPI: modes and chip selects', 'Full-duplex shift with dedicated CS per slave; CPOL/CPHA = 4 modes (lab). Fastest simple bus (MHz–100 MHz): displays, flash, radios.', 'mode 0–3'],
      ['I²C: addressing and arbitration', 'Open-drain wired-AND: any device pulling low wins the bus; 7-bit addresses, START/STOP conditions, ACK/NACK after each byte. Clock stretching lets slow slaves pace.', 'wired-AND bus'],
      ['CAN bus', 'Differential twisted pair, dominant-0 arbitration by identifier (priority), CRC + error confinement: the car/aeroplane bus standard. Bit stuffing bounds sync error.', 'arb by ID'],
      ['USB essentials', 'Host polls devices (no peer-to-peer classic), enumerated descriptors, endpoints/pipes, isochronous vs bulk transfers. A tree of hubs — comms protocols at scale.', 'host-polled'],
      ['RS-485/differential signalling', 'Balanced pairs reject common-mode noise over 100 m+: industrial multidrop. Termination 120 Ω both ends; UART speaks over it unchanged.', '120 Ω terminated'],
      ['RTOS concepts', 'Tasks with priorities/stacks, scheduler (preemptive), tick timer: guarantees the control task runs every period regardless of logging load. FreeRTOS/ Zephyr are the classroom names.', 'tasks + tick'],
      ['Synchronisation: semaphores & mutexes', 'Counting semaphores signal events; mutexes guard resources with priority inheritance breaking priority inversion (Mars Pathfinder lesson).', 'mutex + inheritance'],
      ['Queues and mailboxes', 'ISR puts sensor data, task consumes — bounded queues decouple producers from consumers and absorb bursts. Overflow policy (drop vs block) is a design decision.', 'ISR→queue→task'],
      ['Priority inversion', 'Low task holds mutex, medium task preempts it, high task starves: inheritance lends the holder high priority temporarily. Classic RTOS interview (and flight bug) topic.', 'inheritance cure'],
      ['Stack sizing and overruns', 'Each task needs measured stack headroom (HWM watermark); overflow corrupts neighbours silently. MPU guard pages turn corruption into faults.', 'check HWM'],
      ['Rate-monotonic scheduling', 'Shorter period = higher priority is optimal for periodic tasks (Liu & Layland bound ≈69% utilisation). Deadline = period tasks are designed to it.', 'RM bound 69%'],
      ['Choosing a protocol', 'Pins × speed × distance × nodes × fault tolerance: UART(2w, debug), SPI(fast, few), I²C(2w, many slow), CAN(robust, many) — datasheet first lines already decided.', 'match the job']
    ],
    6: [
      ['ARM Cortex-M overview', 'ARMv6-M/7-M/8-M (M0/M3/M4/M7/M33): Thumb-2, load-store, hardware divide, bit-banding/DSP extensions by tier. The default embedded core worldwide.', 'M0→M7 tiers'],
      ['NVIC and exceptions', 'Nested vectored interrupts with programmable priorities, hardware context save (8 regs auto-stacked), tail-chaining and late-arrival beat classic latency — the lab’s model made silicon.', 'HW stacking'],
      ['Cortex-M registers', 'R0–R12 general, SP/LR/PC, xPSR flags, PRIMASK/BASEPRI masking. Thumb encoding density buys flash size back (U2 formats at work).', 'R0–R12 · SP · LR'],
      ['Memory map (ARM)', 'Fixed regions: code 0x00000000, SRAM 0x20000000, peripherals 0x40000000 (bit-band aliases on M3/4). Linker scripts place sections to match — U3 map lab, standardised.', 'fixed regions'],
      ['CMSIS/HAL drivers', 'Vendor libraries wrap registers into functions (HAL_UART_Transmit…): productivity vs opacity — drop to register level for timing-critical paths (U4 discipline).', 'HAL vs registers'],
      ['Pipelining basics', 'Overlap IF ID EX MEM WB: n instructions take n+4 cycles ideal; CPI→1 (lab clean case). Throughput, not latency, is what pipelines buy.', 'n+4 cycles'],
      ['Pipeline hazards', 'Structural (resource clash), data (RAW/WAW need), control (branches unknown until EX). Stall bubbles and flushes are the standard cures; forwarding bypasses most data hazards.', 'stall · forward · flush'],
      ['Branch prediction (concept)', 'Predict-not-taken / BTFN heuristics + predictors in big cores; Cortex-M7 has simple prediction. Mispredicts flush the pipe — loops exit costs are predictable.', 'predict → flush cost'],
      ['Caches and memory wall', 'M7 caches bridge flash wait-states; prefetch buffers hide latency. When CPI rises, suspect memory before ALU — the U1 timing equation’s memory term.', 'cache the bottleneck'],
      ['Low-power ARM features', 'Sleep-on-exit, WFE/WFI, clock gating per peripheral, voltage scaling: µA budgets computed per WFI duty cycle (U4 sleep modes, silicon-enforced).', 'µA budgets'],
      ['Sensor-to-actuator chain', 'ADC (U4) → filtering (DSP) → control law (here) → PWM/DAC (U4) → driver (Devices): the canonical embedded loop; each subject on this site owns one stage.', 'sense→think→actuate'],
      ['PID control in firmware', 'u=Kp·e+Ki∫e+Kd·de/dt sampled at fixed Ts with anti-windup and derivative filtering. The P-lab shows offset; I removes it, D damps it (Control subject).', 'PID law'],
      ['Embedded security basics', 'Secure boot (signed firmware), debug lock (SWD auth), readout protection levels, side-channel awareness. A connected product without these is a liability with antennas.', 'sign · lock · protect']
    ]
  },
  quiz: [
    { u: 1, c: '#f0a45c', q: 'A washing-machine controller needing one-step peripheral access and deterministic timing most likely uses a…', opts: ['Von Neumann CPU with external RAM only', 'Harvard microcontroller (separate I/D paths)', 'GPU', 'FPGA'], a: 1, why: 'Embedded cores favour Harvard: fetch an instruction while data moves, single-cycle peripheral access. The architecture lab’s simulator exposes exactly this split.' },
    { u: 2, c: '#7dd3e0', q: 'After CMP A,B (interpreting unsigned), the branch BLO (below) is taken when…', opts: ['Z=1', 'C=1 (borrow from A−B)', 'N=1 always', 'V=1'], a: 1, why: 'Unsigned-below = borrow out of A−B = carry flag inverted convention (C=1 after subtraction here means borrow in ARM-style CMP). Flags from the ALU lab: watch C flip as B passes A.' },
    { u: 3, c: '#b49ae0', q: 'Partial address decoding leaves A9 unconnected to a peripheral at 0xC00–0xFFF. Accessing 0xE00 will…', opts: ['Fault', 'Also select the peripheral (aliasing)', 'Select RAM', 'Nothing'], a: 1, why: 'The decoder ignores A9, so both 0xCxx and 0xExx ranges assert its CS — aliasing. The memory-map lab’s ranges are fully decoded for contrast.' },
    { u: 4, c: '#7de0a3', q: 'PWM at 35% duty on a 5 V rail delivers average voltage…', opts: ['5 V × 70% = 3.5 V', '1.75 V (duty × rail)', '5 V always (peak)', '0.35 V'], a: 1, why: 'V_avg = duty×V_DD = 0.35×5 = 1.75 V — the PWM lab’s readout, and the basis of dimmers, motor drive and class-D audio.' },
    { u: 5, c: '#f08ac0', q: 'UART 8N1 at 9600 baud sends 0x41. The wire sequence (after idle) is…', opts: ['1 then bits MSB-first', '0 (start), data LSB-first (10000010), 1 (stop)', 'Only 8 bits, no framing', 'Manchester coded'], a: 1, why: 'Start bit 0 synchronises the receiver; data goes LSB-first; stop bit 1 returns to idle. 10 bits per byte ⇒ 960 bytes/s — the UART lab draws it.' },
    { u: 6, c: '#f08a5c', q: 'A 5-stage pipeline executing 6 independent instructions (no hazards) takes…', opts: ['30 cycles', '10 cycles (5 + 5 extra fetches)', '6 cycles', '5 cycles'], a: 1, why: 'Fill cost 4 + 6 executions = 10 cycles. Data hazards add bubbles (CPI rises above 1) — the pipeline lab counts them live.' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#f0a45c';

  /* ---------- HERO: fetch-decode-execute ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      var stages = [
        { lab: 'FETCH', sub: 'PC→IR', c: C.cyan },
        { lab: 'DECODE', sub: 'opcode?', c: C.pink },
        { lab: 'EXECUTE', sub: 'ALU/mem', c: ACC },
        { lab: 'WRITEBACK', sub: '→ register', c: C.green }
      ];
      var step = Math.floor(t * 1.4) % 4;
      var bw = (g.W - 70) / 4, bh = 86, y = 66;
      stages.forEach(function (s, i) {
        var x = 25 + i * bw;
        var hot = i === step;
        g.c.fillStyle = hot ? s.c : 'rgba(255,255,255,0.04)';
        g.c.strokeStyle = s.c; g.c.lineWidth = hot ? 2.4 : 1.2;
        g.c.beginPath(); g.c.roundRect(x + 4, y, bw - 12, bh, 10); g.c.fill(); g.c.stroke();
        L.label(g.c, s.lab, x + bw / 2, y + 36, hot ? '#171208' : s.c, 'center', 12);
        L.label(g.c, s.sub, x + bw / 2, y + 60, hot ? '#171208' : C.mut, 'center', 11);
        if (i < 3) {
          g.c.strokeStyle = 'rgba(243,237,228,0.45)'; g.c.lineWidth = 2;
          g.c.beginPath(); g.c.moveTo(x + bw - 8, y + bh / 2); g.c.lineTo(x + bw + 2, y + bh / 2); g.c.stroke();
        }
      });
      var fr = (t * 1.4) % 1;
      var dotX = 30 + fr * (g.W - 60);
      L.dot(g, dotX, y - 16, 4, C.amber);
      L.label(g.c, 'one instruction’s journey →', 25, y - 26, C.amber);
      L.label(g.c, 'repeat × 10⁹ / second', 25, y + bh + 30, C.mut);
      var pc = Math.floor(t * 1.4) % 8;
      L.label(g.c, 'PC = ' + pc, g.W - 70, y - 26, ACC);
    });
  });

  /* ---------- U1: fetch-execute simulator ---------- */
  L.safe('u1-cpu', function () {
    var cv = $('cpuCv'); if (!cv) return;
    var PROGRAMS = {
      sum: {
        mem: [['LDA', '#15'], ['STA', 'ACCm'], ['LDA', '#27'], ['ADD', 'ACCm'], ['HLT', '']],
        init: function (s) { s.acc = 0; s.r1 = 0; }
      },
      div2: {
        mem: [['LDA', '#40'], ['SHR', ''], ['SHR', ''], ['STA', 'OUT'], ['HLT', '']],
        init: function (s) { s.acc = 0; s.r1 = 0; }
      },
      count: {
        mem: [['LDA', '#0'], ['INC', ''], ['CMP', '#8'], ['JNE', '1'], ['HLT', '']],
        init: function (s) { s.acc = 0; s.r1 = 0; }
      }
    };
    var prog = 'sum';
    var S = null;
    function reset() {
      S = { pc: 0, acc: 0, r1: 0, mem: {}, halted: false, last: '—' };
      PROGRAMS[prog].init(S);
      PROGRAMS[prog].mem.forEach(function (ins, i) { S.mem[i] = ins; });
      draw();
    }
    function exec() {
      if (!S || S.halted) { draw(); return; }
      var ins = S.mem[S.pc];
      if (!ins) { S.halted = true; S.last = 'HLT (end)'; draw(); return; }
      var op = ins[0], arg = ins[1];
      S.last = op + ' ' + arg;
      if (op === 'LDA') { S.acc = arg.charAt(0) === '#' ? parseInt(arg.slice(1), 10) : (S.mem[arg] ? S.mem[arg][1] : 0); S.pc++; }
      else if (op === 'STA') { S.mem[arg] = ['DATA', S.acc]; S.pc++; }
      else if (op === 'ADD') { var v = S.mem[arg]; S.acc += (v && v[0] === 'DATA') ? v[1] : parseInt((arg || '').replace('#', ''), 10) || 0; S.pc++; }
      else if (op === 'SHR') { S.acc = Math.floor(S.acc / 2); S.pc++; }
      else if (op === 'INC') { S.acc++; S.pc++; }
      else if (op === 'CMP') { S.r1 = (S.acc !== parseInt(arg.replace('#', ''), 10)) ? 1 : 0; S.pc++; }
      else if (op === 'JNE') { if (S.r1) S.pc = parseInt(arg, 10); else S.pc++; }
      else if (op === 'HLT') { S.halted = true; }
      else S.pc++;
      draw();
    }
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      g.c.fillStyle = L.INK; g.c.fillRect(0, 0, g.W, g.H);
      var mem = PROGRAMS[prog].mem;
      var mx = 18, my = 30;
      var cw = (g.W * 0.52 - mx) / 1, rh = (g.H - 70) / Math.max(5, mem.length);
      mem.forEach(function (ins, i) {
        var y = my + i * rh;
        var hot = S && i === S.pc && !S.halted;
        g.c.fillStyle = hot ? ACC : 'rgba(255,255,255,0.035)';
        g.c.beginPath(); g.c.roundRect(mx, y, g.W * 0.52 - mx - 6, rh - 6, 5); g.c.fill();
        var txt = i + ': ' + ins[0] + ' ' + ins[1];
        L.label(g.c, txt, mx + 10, y + rh / 2 + 4, hot ? '#171208' : C.text, 'left', 11);
        if (hot) L.label(g.c, '◀ PC', mx + g.W * 0.52 - mx - 40, y + rh / 2 + 4, ACC);
      });
      var rx = g.W * 0.55;
      var regs = [['PC', S ? S.pc : 0], ['ACC', S ? S.acc : 0], ['R1 (≠8)', S ? S.r1 : 0]];
      regs.forEach(function (r, i) {
        var y = 30 + i * 52;
        g.c.fillStyle = 'rgba(255,255,255,0.04)';
        g.c.strokeStyle = ACC; g.c.beginPath(); g.c.roundRect(rx, y, g.W - rx - 16, 42, 6); g.c.fill(); g.c.stroke();
        L.label(g.c, r[0] + ' = ' + r[1], rx + 12, y + 26, ACC, 'left', 13);
      });
      if (S && S.halted) L.label(g.c, '■ HALTED', rx, 30 + 3 * 52, C.red, 'left', 13);
      L.setText('cpuPC', String(S ? S.pc : 0));
      L.setText('cpuACC', String(S ? S.acc : 0));
      L.setText('cpuR1', String(S ? S.r1 : 0));
      L.setText('cpuLast', S ? S.last : '—');
      if (S) L.setText('cpuTrace', S.halted ? 'Halted. ACC = ' + S.acc + ' — that is the program’s answer. Reset or pick another program, then step again.' : 'Last executed: ' + S.last + '. PC points at the next fetch.');
    }
    L.seg('data-prog', function (v) { prog = v; reset(); });
    L.on('cpuStep', 'click', exec);
    L.on('cpuReset', 'click', reset);
    reset();
  });

  /* ---------- U1: addressing modes ---------- */
  L.safe('u1-amode', function () {
    var cv = $('addrCv'); if (!cv) return;
    var mode = 'imm';
    var MEM = [10, 22, 7, 40, 3, 18, 9, 31, 12, 5, 27, 14, 6, 20, 8, 16];
    function eff(off) {
      var X = 8;
      if (mode === 'imm') return { ea: '— (field)', val: off, note: 'Immediate #' + off + ': operand travels inside the instruction — zero memory trips.' };
      if (mode === 'dir') return { ea: off, val: MEM[off], note: 'Direct: field = address ' + off + '; operand = mem[' + off + '] = ' + MEM[off] + '.' };
      if (mode === 'idx') { var ea = (X + off) & 15; return { ea: ea, val: MEM[ea], note: 'Indexed: EA = X(8) + ' + off + ' = ' + ea + ' (array element!) → ' + MEM[ea] + '.' }; }
      var ptr = MEM[off] & 15;
      return { ea: ptr, val: MEM[ptr], note: 'Indirect: mem[' + off + '] = ' + MEM[off] + ' → pointer ' + ptr + ' → value ' + MEM[ptr] + '. Two hops.' };
    }
    function draw() {
      var off = Math.round(L.val('addrOff', 5));
      var g = L.ctxOf(cv); if (!g) return;
      var r = eff(off);
      var bw = (g.W - 30) / 8;
      MEM.slice(0, 8).forEach(function (v, i) {
        var hot = r.ea === i || (mode === 'ind' && i === off);
        g.c.fillStyle = hot ? ACC : 'rgba(255,255,255,0.035)';
        g.c.beginPath(); g.c.roundRect(15 + i * bw, 20, bw - 6, 44, 5); g.c.fill();
        L.label(g.c, String(i), 15 + i * bw + (bw - 6) / 2, 36, hot ? '#171208' : C.mut, 'center', 9);
        L.label(g.c, String(v), 15 + i * bw + (bw - 6) / 2, 56, hot ? '#171208' : C.text, 'center', 12);
      });
      L.label(g.c, 'memory[0..7] — amber = effective address', 15, g.H - 10, C.mut);
      L.setText('addrEff', String(r.ea));
      L.setText('addrVal', String(r.val));
      L.setText('addrNote', r.note);
    }
    L.seg('data-amode', function (v) { mode = v; draw(); });
    L.bindRange('addrOff', 'addrOffVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U2: instruction formats ---------- */
  L.safe('u2-fmt', function () {
    var cv = $('fmtCv'); if (!cv) return;
    var fmt = 'r';
    var FIELDS = {
      r: [{ lab: 'opcode', w: 4, c: ACC, ex: 'ADD' }, { lab: 'rd', w: 3, c: C.cyan, ex: 'r3' }, { lab: 'rs', w: 3, c: C.pink, ex: 'r1' }, { lab: 'rt', w: 3, c: C.green, ex: 'r2' }, { lab: 'fn', w: 3, c: C.purple, ex: 'sub-fn' }],
      i: [{ lab: 'opcode', w: 4, c: ACC, ex: 'ADDI' }, { lab: 'rd', w: 3, c: C.cyan, ex: 'r3' }, { lab: 'rs', w: 3, c: C.pink, ex: 'r1' }, { lab: 'immediate', w: 6, c: C.amber, ex: '#5' }],
      j: [{ lab: 'opcode', w: 4, c: ACC, ex: 'JMP' }, { lab: 'target address', w: 12, c: C.cyan, ex: '0x1A4' }]
    };
    var VERDICTS = {
      r: 'R-type: opcode | rd | rs | rt — ALU ops between registers, one clock each.',
      i: 'I-type: opcode | rd | rs | immediate — constants in one instruction (ADDI r3,r1,#5).',
      j: 'J-type: opcode | target — all spare bits buy jump reach.'
    };
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var fields = FIELDS[fmt];
      var total = fields.reduce(function (a, f) { return a + f.w; }, 0);
      var x = 16, W = g.W - 32, y = 34, h = 62;
      fields.forEach(function (f) {
        var w = W * f.w / total;
        g.c.fillStyle = f.c; g.c.globalAlpha = 0.85;
        g.c.fillRect(x + 1, y, w - 2, h); g.c.globalAlpha = 1;
        L.label(g.c, f.lab, x + w / 2, y - 8, f.c, 'center', 11);
        L.label(g.c, f.ex, x + w / 2, y + h / 2 + 4, '#10141b', 'center', 12);
        x += w;
      });
      L.label(g.c, '16-bit fixed fields — decoder never guesses lengths', 16, y + h + 26, C.mut);
      L.setText('fmtVerdict', VERDICTS[fmt]);
    }
    L.seg('data-ifmt', function (v) { fmt = v; draw(); });
    draw();
  });

  /* ---------- U2: ALU & flags ---------- */
  L.safe('u2-alu', function () {
    var cv = $('aluCv'); if (!cv) return;
    var op = 'add';
    function bits(v) { var s = ''; for (var i = 7; i >= 0; i--) s += ((v >> i) & 1); return s; }
    function draw() {
      var A = Math.round(L.val('aluA', 12)), B = Math.round(L.val('aluB', 20));
      var res, Cc = 0, Vv = 0;
      if (op === 'add') { res = A + B; Cc = res > 255 ? 1 : 0; res &= 255; }
      else if (op === 'sub' || op === 'cmp') { res = (A - B + 256) & 255; Cc = A < B ? 1 : 0; }
      else if (op === 'and') res = A & B;
      else if (op === 'or') res = A | B;
      else res = A ^ B;
      var isCmp = op === 'cmp';
      var g = L.ctxOf(cv); if (!g) return;
      var rows = [{ lab: 'A', v: A, c: ACC }, { lab: op === 'sub' || isCmp ? 'B (as −B)' : 'B', v: B, c: C.amber }, { lab: isCmp ? 'A−B (discarded)' : 'RES', v: res, c: C.pink }];
      rows.forEach(function (r, ri) {
        var y = 16 + ri * ((g.H - 40) / 3);
        var bw = (g.W - 110) / 8;
        for (var i = 0; i < 8; i++) {
          var bit = (r.v >> (7 - i)) & 1;
          g.c.fillStyle = bit ? r.c : 'rgba(243,237,228,0.08)';
          g.c.beginPath(); g.c.roundRect(86 + i * bw, y, bw - 4, 26, 4); g.c.fill();
          L.label(g.c, String(bit), 86 + i * bw + (bw - 4) / 2, y + 18, bit ? '#171208' : C.mut, 'center', 11);
        }
        L.label(g.c, r.lab + '=' + r.v, 8, y + 18, r.c);
      });
      L.setText('aluRes', isCmp ? '— (flags only)' : String(res));
      L.setText('aluZ', res === 0 ? '1 — BEQ taken' : '0');
      L.setText('aluC', Cc ? '1' : '0');
      L.setText('aluN', ((res >> 7) & 1) ? '1' : '0');
    }
    L.seg('data-alu', function (v) { op = v; draw(); });
    L.bindRange('aluA', 'aluAVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('aluB', 'aluBVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U3: memory map ---------- */
  L.safe('u3-map', function () {
    var cv = $('mapCv'); if (!cv) return;
    var REGIONS = [
      { name: 'ROM · firmware', from: 0, to: 0x7FF, c: C.amber, type: 'Read (program)' },
      { name: 'RAM · data/stack', from: 0x800, to: 0xBFF, c: C.green, type: 'Read/write' },
      { name: 'Peripherals', from: 0xC00, to: 0xFFF, c: C.pink, type: 'MMIO registers' }
    ];
    function draw() {
      var addr = Math.round(L.val('mapAddr', 2048));
      var g = L.ctxOf(cv); if (!g) return;
      var x0 = 54, x1 = g.W - 16, y = g.H * 0.38, h = 74;
      REGIONS.forEach(function (r) {
        var xa = x0 + (x1 - x0) * r.from / 4096, xb = x0 + (x1 - x0) * r.to / 4096;
        g.c.fillStyle = r.c; g.c.globalAlpha = 0.75;
        g.c.fillRect(xa, y, xb - xa, h); g.c.globalAlpha = 1;
        L.label(g.c, r.name, (xa + xb) / 2, y + h / 2 + 4, '#10141b', 'center', 11);
        L.label(g.c, '0x' + r.from.toString(16).toUpperCase().padStart(3, '0'), xa + 4, y + h + 18, C.mut);
      });
      var px = x0 + (x1 - x0) * addr / 4096;
      g.c.strokeStyle = '#fff'; g.c.lineWidth = 2.4;
      g.c.beginPath(); g.c.moveTo(px, y - 18); g.c.lineTo(px, y + h + 14); g.c.stroke();
      L.dot(g, px, y - 22, 4, '#fff');
      L.label(g.c, '0x' + addr.toString(16).toUpperCase().padStart(3, '0'), px, y - 30, '#fff', 'center', 12);
      var reg = REGIONS.filter(function (r) { return addr >= r.from && addr <= r.to; })[0];
      L.setText('mapChip', reg ? reg.name.split(' ·')[0] : '—');
      L.setText('mapType', reg ? reg.type : '—');
      L.label(g.c, 'A11 A10 decode the region (top bits)', x0, g.H - 10, C.mut);
    }
    L.bindRange('mapAddr', 'mapAddrVal', function (v) { return '0x' + Math.round(v).toString(16).toUpperCase().padStart(3, '0'); }, draw);
  });

  /* ---------- U3: GPIO port ---------- */
  L.safe('u3-port', function () {
    var cv = $('portCv'); if (!cv) return;
    var IMAGE = document.createElement('div');
    var pins = new Array(8).fill(0);
    (function build() {
      var pad = $('portPins'); if (!pad) return;
      for (var i = 7; i >= 0; i--) {
        (function (bit) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'toggle-btn'; b.textContent = 'P' + bit + ' = 0';
          b.setAttribute('aria-pressed', 'false');
          b.addEventListener('click', function () {
            pins[bit] ^= 1;
            this.classList.toggle('is-on', !!pins[bit]);
            this.setAttribute('aria-pressed', String(!!pins[bit]));
            this.textContent = 'P' + bit + ' = ' + pins[bit];
            draw();
          });
          pad.appendChild(b);
        })(i);
      }
    })();
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var bw = (g.W - 40) / 8;
      for (var i = 0; i < 8; i++) {
        var bit = pins[7 - i];
        var x = 20 + i * bw;
        g.c.fillStyle = bit ? ACC : 'rgba(255,255,255,0.04)';
        g.c.strokeStyle = bit ? ACC : 'rgba(243,237,228,0.3)';
        g.c.beginPath(); g.c.roundRect(x, 22, bw - 8, 68, 8); g.c.fill(); g.c.stroke();
        L.label(g.c, 'P' + (7 - i), x + (bw - 8) / 2, 46, bit ? '#171208' : C.mut, 'center', 12);
        if (bit) { g.c.fillStyle = 'rgba(240,164,92,0.9)'; g.c.fillRect(x + (bw - 8) / 2 - 4, 58, 8, 18); }
      }
      var byte = 0;
      pins.forEach(function (v, i) { byte |= v << i; });
      var cnt = pins.reduce(function (a, b) { return a + b; }, 0);
      L.setText('portByte', '0x' + byte.toString(16).toUpperCase().padStart(2, '0') + ' (' + bitsStr(byte, 8) + ')');
      L.setText('portCount', cnt + ' / 8');
    }
    function bitsStr(n, w) { var s = ''; for (var i = w - 1; i >= 0; i--) s += ((n >> i) & 1); return s; }
    draw();
  });

  /* ---------- U4: PWM ---------- */
  L.safe('u4-pwm', function () {
    var cv = $('pwmCv'); if (!cv) return;
    function draw() {
      var duty = L.val('pwmDuty', 35) / 100;
      var freq = L.val('pwmFreq', 1000);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 14, t: 18, b: 28 }, 0, 4, -0.4, 5.8);
      var periods = 3;
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.6; g.c.beginPath();
      var N = 400;
      for (var i = 0; i <= N; i++) {
        var t = 4 * i / N;
        var fr = (t * periods / 4) % 1;
        var v = fr < duty ? 5 : 0;
        var px = ax.X(t), py = ax.Y(v);
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      }
      g.c.stroke();
      g.c.strokeStyle = C.amber; g.c.setLineDash([5, 4]); g.c.lineWidth = 1.8;
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(5 * duty)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(5 * duty)); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'Vavg = ' + L.fmt(5 * duty, 2) + ' V', ax.m.l + ax.pw - 110, ax.Y(5 * duty) - 8, C.amber);
      L.label(g.c, 'PWM (' + Math.round(freq) + ' Hz shown slowed) — amber dashed = average', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('pwmAvg', L.fmt(5 * duty, 2) + ' V');
      L.setText('pwmBright', Math.round(duty * 100) + '%');
      L.setText('pwmFlicker', freq < 200 ? 'YES — visible' : 'no');
      L.setText('pwmArr', String(Math.round(1e6 / freq)));
    }
    L.bindRange('pwmDuty', 'pwmDutyVal', function (v) { return Math.round(v) + '%'; }, draw);
    L.bindRange('pwmFreq', 'pwmFreqVal', function (v) { return Math.round(v) + ' Hz'; }, draw);
  });

  /* ---------- U4: interrupt latency ---------- */
  L.safe('u4-irq', function () {
    var cv = $('irqCv'); if (!cv) return;
    function draw() {
      var off = L.val('irqLen', 40);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 16, r: 14, t: 30, b: 30 }, 0, 200, 0, 2);
      function band(yTop, hgt, xa, xb, color, lab) {
        g.c.fillStyle = color;
        g.c.fillRect(ax.X(xa), yTop, ax.X(xb) - ax.X(xa), hgt);
        L.label(g.c, lab, ax.X(xa) + 4, yTop + hgt / 2 + 4, '#10141b', 'left', 10);
      }
      var yMain = ax.Y(1.55), yIsr = ax.Y(0.45), hh = 26;
      band(yMain, hh, 0, 200, 'rgba(125,211,224,0.75)', 'main loop');
      band(yMain, hh, 20, 20 + off * 0.8, C.red, 'IRQs OFF');
      band(yMain, hh, 20 + off * 0.8, 150, 'rgba(125,211,224,0.75)', '');
      var ev = 22;
      g.c.strokeStyle = C.amber; g.c.lineWidth = 2;
      g.c.beginPath(); g.c.moveTo(ax.X(ev), yMain - 8); g.c.lineTo(ax.X(ev), yIsr + hh + 8); g.c.stroke();
      L.dot(g, ax.X(ev), yMain + hh / 2, 4, C.amber);
      L.label(g.c, 'event!', ax.X(ev) + 6, yMain - 12, C.amber);
      var isrStart = 20 + off * 0.8 + 6;
      band(yIsr, hh, isrStart, 185, ACC, 'ISR');
      g.c.strokeStyle = 'rgba(224,122,106,0.8)'; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.X(ev), yIsr + hh + 12); g.c.lineTo(ax.X(isrStart), yIsr + hh + 12); g.c.stroke(); g.c.setLineDash([]);
      var lat = isrStart - ev;
      L.setText('irqWorst', Math.round(lat) + ' µs (model)');
      L.setText('irqBudget', lat < 50 ? 'fits 20 kHz sampling' : 'MISSES 20 kHz sampling ✕');
      L.label(g.c, 'time → (µs, illustrative)', ax.m.l, g.H - 8, C.mut);
    }
    L.bindRange('irqLen', 'irqLenVal', function (v) { return Math.round(v) + ' µs'; }, draw);
  });

  /* ---------- U5: UART ---------- */
  L.safe('u5-uart', function () {
    var cv = $('uartCv'); if (!cv) return;
    var BYTE = 0x41; // 'A' 0100 0001, LSB first: 1 0 0 0 0 0 1 0
    function draw() {
      var baud = Math.round(L.val('uartBaud', 9600));
      var g = L.ctxOf(cv); if (!g) return;
      var bits = [1, 0];
      for (var i = 0; i < 8; i++) bits.push((BYTE >> i) & 1);
      bits.push(1, 1);
      var ax = L.axes(g, { l: 34, r: 14, t: 20, b: 30 }, 0, bits.length, -0.3, 1.5);
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      bits.forEach(function (b, i) {
        var x = ax.X(i), x2 = ax.X(i + 1);
        var y = b ? ax.Y(1) : ax.Y(0);
        if (i === 0) g.c.moveTo(x, y);
        g.c.lineTo(x, y); g.c.lineTo(x2, y);
      });
      g.c.stroke();
      var names = ['idle', 'START'];
      for (var k = 0; k < 8; k++) names.push('D' + k + '=' + ((BYTE >> k) & 1));
      names.push('STOP', 'idle');
      bits.forEach(function (b, i) {
        if (i === 0 || i === 1 || i === bits.length - 2) L.label(g.c, names[i], ax.X(i + 0.5), ax.m.t + 14, i === 1 ? C.amber : C.mut, 'center', 9);
      });
      L.label(g.c, 'TX line (0x41 = “A”)', ax.m.l + 2, ax.m.t + ax.ph + 22, C.mut);
      var bitT = 1e6 / baud;
      L.setText('uartBit', L.fmt(bitT, bitT < 10 ? 1 : 0) + ' µs');
      L.setText('uartFrame', String(bits.length - 1));
      L.setText('uartBps', Math.round(baud / 10) + ' B/s');
      L.setText('uartEff', '80%');
    }
    L.bindRange('uartBaud', 'uartBaudVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U5: SPI modes ---------- */
  L.safe('u5-spi', function () {
    var cv = $('spiCv'); if (!cv) return;
    var mode = '0';
    var MOSI = [1, 0, 1, 0, 0, 1, 0, 1]; // 0xA5
    function draw() {
      var cpol = mode === '2' || mode === '3' ? 1 : 0;
      var cpha = mode === '1' || mode === '3' ? 1 : 0;
      var g = L.ctxOf(cv); if (!g) return;
      var N = 8;
      // clock row
      var yC0 = 44, amp = 34;
      function hi(v) { return v ? yC0 : yC0 + amp; }
      g.c.strokeStyle = C.cyan; g.c.lineWidth = 2.2; g.c.beginPath();
      var x0 = 64, x1 = g.W - 16, w = (x1 - x0) / N;
      for (var i = 0; i < N; i++) {
        var edgeVal = cpha ? (cpol ^ 1) : cpol; // first half value before sample edge... draw standard: idle=cpol, toggles each half
        var t1 = x0 + i * w, tmid = t1 + w / 2, t2 = t1 + w;
        var vIdle = cpol, vAct = cpol ^ 1;
        var cur = i === 0 ? (cpha ? vIdle : vIdle) : vIdle;
        if (i === 0) g.c.moveTo(t1, hi(vIdle));
        g.c.lineTo(tmid, hi(vIdle));
        g.c.lineTo(tmid, hi(vAct));
        g.c.lineTo(t2, hi(vAct));
        if (i < N - 1) g.c.lineTo(t2, hi(vIdle));
      }
      g.c.stroke();
      L.label(g.c, 'SCK', 10, yC0 + 14, C.cyan);
      // MOSI row (bits change on non-sample edge; approximate: shift at mid for cpha=0, at bit start for cpha=1)
      var yM0 = yC0 + amp + 44;
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.2; g.c.beginPath();
      MOSI.forEach(function (b, i2) {
        var t1 = x0 + i2 * w, t2 = t1 + w;
        var y = b ? yM0 : yM0 + amp;
        if (i2 === 0) g.c.moveTo(t1, y);
        g.c.lineTo(t1, y); g.c.lineTo(t2, y);
        L.label(g.c, String(b), t1 + w / 2, yM0 + amp + 16, ACC, 'center', 10);
      });
      g.c.stroke();
      L.label(g.c, 'MOSI', 10, yM0 + 14, ACC);
      L.label(g.c, 'sample edge: ' + (cpha ? 'falling→ setup shifted' : (cpol ? 'falling' : 'rising')) + (cpha ? ' (2nd edge)' : ' (1st edge)'), x0, g.H - 8, C.mut);
      L.setText('spiVerdict', 'Mode ' + mode + ': clock idles ' + (cpol ? 'HIGH' : 'LOW') + ', sample on ' + (cpol ? 'falling' : 'rising') + ' edge' + (cpha ? ' (CPHA=1: data changes first)' : ' (CPHA=0: data ready at start)') + '.');
    }
    L.seg('data-spimode', function (v) { mode = v; draw(); });
    draw();
  });

  /* ---------- U6: pipeline ---------- */
  L.safe('u6-pipe', function () {
    var cv = $('pipeCv'); if (!cv) return;
    var hazard = 'clean';
    var STAGES = ['IF', 'ID', 'EX', 'MEM', 'WB'];
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var nI = 6;
      var rows = [];
      for (var i = 0; i < nI; i++) {
        var start = i;
        var stallAt = (hazard === 'stall' && i === 2) ? 1 : 0;
        var flush = (hazard === 'branch' && i >= 3) ? 99 : 0;
        rows.push({ i: i, start: start, stall: stallAt, flush: flush });
      }
      var total = hazard === 'clean' ? 10 : (hazard === 'stall' ? 11 : 12);
      var cw = (g.W - 70) / 12, rh = (g.H - 60) / nI;
      g.c.fillStyle = 'rgba(243,237,228,0.5)';
      for (var cyc = 0; cyc < 12; cyc++) L.label(g.c, String(cyc + 1), 50 + cyc * cw + cw / 2, 16, C.mut, 'center', 9);
      rows.forEach(function (r, ri) {
        var y = 24 + ri * rh;
        L.label(g.c, 'I' + (r.i + 1), 12, y + rh / 2 + 4, C.mut, 'left', 11);
        for (var s = 0; s < 5; s++) {
          var cycPos = r.start + s + r.stall;
          if (r.flush === 99 && cycPos >= r.start + 2) continue;
          var x = 50 + cycPos * cw;
          if (x + cw > g.W - 6) continue;
          g.c.fillStyle = STAGES[s] === 'EX' ? ACC : 'rgba(255,255,255,0.06)';
          g.c.strokeStyle = 'rgba(243,237,228,0.25)';
          g.c.beginPath(); g.c.roundRect(x + 1, y + 3, cw - 2, rh - 6, 4); g.c.fill(); g.c.stroke();
          L.label(g.c, STAGES[s], x + cw / 2, y + rh / 2 + 3, STAGES[s] === 'EX' ? '#171208' : C.mut, 'center', 9);
        }
        if (r.stall) {
          g.c.fillStyle = 'rgba(224,122,106,0.85)';
          var bx = 50 + (r.start + 2) * cw;
          g.c.beginPath(); g.c.roundRect(bx + 1, y + 3, cw - 2, rh - 6, 4); g.c.fill();
          L.label(g.c, 'STALL', bx + cw / 2, y + rh / 2 + 4, '#171208', 'center', 8);
        }
        if (r.flush === 99) L.label(g.c, 'flushed ✕', 50 + (r.start + 2) * cw + 6, y + rh / 2 + 4, C.red);
      });
      L.setText('pipeCycles', String(total));
      L.setText('pipeCpi', L.fmt(total / nI, 2));
    }
    L.seg('data-pipe', function (v) { hazard = v; draw(); });
    draw();
  });

  /* ---------- U6: P-control loop ---------- */
  L.safe('u6-pid', function () {
    var cv = $('pidCv'); if (!cv) return;
    function draw() {
      var Kp = L.val('pidKp', 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 18, b: 28 }, 0, 12, 0, 100);
      L.trace(g, ax, function (t) {
        // plant: dT/dt = (u - (T-20)*0.8 - 12)/4 ; u = Kp*(80-T) clamped >=0 ; integrate analytically approx via steps
        return 80;
      }, 0, 12, 'rgba(243,237,228,0.25)', 1.2, 40);
      // simulated response
      var Tcur = 20, pts = [20], tstep = 0.05;
      var target = 80;
      var Ts = [];
      var Tv = 20;
      for (var t = 0; t <= 12; t += tstep) {
        var u = Math.max(0, Kp * (target - Tv));
        var dT = (u - 0.8 * (Tv - 20) - 12) / 4 * tstep;
        Tv += dT;
        Ts.push([t, Tv]);
      }
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.6; g.c.beginPath();
      Ts.forEach(function (p, i) {
        var px = ax.X(p[0]), py = ax.Y(L.clamp(p[1], 0, 100));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      L.label(g.c, 'setpoint 80°', ax.m.l + ax.pw - 90, ax.Y(80) - 6, C.mut);
      L.label(g.c, 'T (°C) — dashed = setpoint', ax.m.l + 2, ax.m.t + 12, C.mut);
      var ss = Ts[Ts.length - 1][1];
      L.setText('pidSs', L.fmt(ss, 1) + ' °C');
      L.setText('pidOff', L.fmt(80 - ss, 1) + ' °C');
      L.setText('pidLesson', Kp >= 5 ? 'I term still needed' : 'raise Kp or add I');
    }
    L.bindRange('pidKp', 'pidKpVal', function (v) { return L.fmt(v, 1); }, draw);
  });
})();
