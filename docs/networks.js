/**
 * Computer Networks: COURSE data + labs.
 */
window.COURSE = {
  storeKey: 'networks-done-v1', short: 'Networks', unitWord: 'Unit',
  unitNames: ['OSI, TCP/IP & Physical Layer', 'Data Link Layer', 'Network Layer', 'Transport Layer', 'Application Layer & Security', 'Advanced Networks'],
  hours: [9, 10, 10, 10, 9, 8],
  topics: {
    1: [
      ['OSI reference model', 'Seven layers: Physical, Data Link, Network, Transport, Session, Presentation, Application. Peer-to-peer protocol per layer; service access points between. Teaching model more than deployed stack.', '7 layers'],
      ['TCP/IP model', 'Four layers: Link, Internet, Transport, Application. The Internet’s real architecture: IP/Ethernet/TCP/HTTP are its named protocols.', '4 layers real'],
      ['Encapsulation & PDU names', 'Each layer wraps the PDU above: data→segment→packet→frame→bits (lab stack). Headers (addressing/control) + trailer (FCS at L2).', 'wrap per layer'],
      ['Physical layer basics', 'Voltages/currents/light pulses, connectors, signalling rates, duplex modes: bits on media with specified eye/mask compliance.', 'signals on media'],
      ['Transmission media', 'Twisted pair (cat, crosstalk limits length), coax (legacy broadband), fibre (SM/MM, reach×BW champion), radio (shared, fading — Comms).', 'media zoo'],
      ['Bit rate vs baud', 'Baud=symbols/s; bps=baud×bits/symbol (multi-level PAM). Nyquist: ≤2B·log₂M bps ideal; Shannon (Comms U5) caps noisy reality.', 'baud ≠ bps'],
      ['Line coding: NRZ', '1=high 0=low (or marks): simplest, but long runs lose clock sync & DC wander — scramblers (8b/10b) fix spectra in real links.', 'NRZ runs problem'],
      ['Manchester encoding', 'Mid-bit transition per bit (0: ↑, 1: ↓ IEEE): self-clocking, no DC, 2× bandwidth cost. 10BASE-T & RFID heritage.', 'self-clocking'],
      ['Differential Manchester', 'Transition at bit start = 0 (none = 1): robust polarity-insensitive clock recovery; Token Ring (802.5) legacy.', 'transition = 0'],
      ['4B5B & 8b/10b codes', 'Block codes map nibbles/bytes to running-disparity-balanced symbols: DC balance + sync + spectral shaping for 100 MbE→Fibre Channel lineages.', 'block codes'],
      ['PAM-4 & multi-level', '4 levels/symbol double bits at same baud: 100GBASE-T PAM-16, SerDes PAM-4 — SNR trades as NMR shrinks (Comms constellation logic).', 'levels shrinks eyes'],
      ['Bandwidth & throughput basics', 'Link rate vs goodput (overheads): MTU, headers, preamble erode payload fraction; utilisation formulas in U2/U4 finish the story.', 'goodput < rate'],
      ['Duplex & modes', 'Simplex, half-duplex (CSMA etiquette U2), full-duplex switched pairs: mode decides collision physics entirely.', 'mode decides'],
      ['Hubs vs switches preview', 'Hubs repeat bits (one collision domain); switches learn MACs & forward per-port (many domains) — L2 switching is U2’s bridge idea productised.', 'switch per-port']
    ],
    2: [
      ['Framing problem & methods', 'Boundary detection in bit streams: flag+stuffing (HDLC), byte stuffing (PPP), physical-layer length/coding (Ethernet preamble+SFD, 802.3). Lab stuffs HDLC.', 'flags/stuffing'],
      ['Bit stuffing (HDLC)', 'After five 1s insert 0; flag 01111110 unambiguous in payload (lab toggles). Receiver destuffs — transparency without escape bytes.', '5 ones → 0'],
      ['Byte stuffing (PPP)', 'Escape 0x7D XOR 0x20 for flag/escape bytes in payload: byte-oriented variant for octet streams.', 'escape XOR'],
      ['Error detection: parity & checksum', 'Parity catches odd flips (Digital U1); Internet checksum (ones-complement sum) catches bursts poorly by design-flatness. CRC superior (next).', 'weak checks'],
      ['CRC computation', 'Mod-2 polynomial division: FCS = remainder appended; receiver divides, zero ⇒ clean. Detects all bursts ≤r bits, most others w.p. 1−2⁻ᵗ. Ethernet FCS 32-bit.', 'CRC-32'],
      ['Stop-and-wait ARQ', 'Send 1 frame, await ACK, timeout→resend: simple, utilisation 1/(1+2a) collapses on long links (a=T_prop/T_frame) — U4’s lab mirrors this.', '1/(1+2a)'],
      ['Go-Back-N', 'Window W in flight, cumulative ACK, receiver holds in-order only: loss ⇒ resend window tail (lab counts resends). Header seq mod 2ⁿ bounds W<2ⁿ.', 'GBN resends'],
      ['Selective Repeat', 'Per-frame ACK + receiver buffering: resend only lost frames; W≤2^{n−1} (seq ambiguity). Bandwidth cost vs buffer cost trade.', 'SR selective'],
      ['Flow control vs error control', 'Receiver window (rwnd, backpressure) ≠ error recovery ARQ: TCP separates them (U4); link protocols fuse or separate by design.', 'rwnd ≠ ARQ'],
      ['CSMA/CD (Ethernet)', 'Listen-before-talk, detect collision mid-send, jam+backoff (binary exponential). Half-duplex hubs era; min frame 64B & slot time from diameter limits.', 'detect collision'],
      ['CSMA/CA (Wi-Fi)', 'Can’t detect while sending (half-duplex radio): sense, DIFS, random backoff countdown, RTS/CTS optional for hidden nodes, ACK confirms. Advanced lab races backoffs.', 'avoid collision'],
      ['Ethernet evolution', '10→100→1000→10G: CSMA/CD retired at gigabit full-duplex switched (no collisions, PAUSE flow control); framing/MACs/FCS persist.', 'switches killed CD'],
      ['Switching & MAC learning', 'Switches learn source MAC→port, flood unknown, forward/filter unicast: plug-and-play bridges; spanning tree kills loops (STP/RSTP).', 'learn & forward'],
      ['PPP & PPPoE', 'Point-to-point framing over serial/DSL: LCP negotiation, auth (PAP/CHAP), NCP IPCP assigning IPs — home broadband fossils still carrying sessions.', 'PPP session'],
      ['VLANs (802.1Q)', 'Tag bytes carve one switch into logical LANs: trunked frames carry 12-bit VID; security/segmentation by tag, not cable.', '802.1Q tags']
    ],
    3: [
      ['IPv4 addressing', '32-bit dotted quad, classful history → CIDR prefixes: address = network∥host split by mask (subnet lab). Private ranges RFC1918 + NAT stretch scarcity.', '32-bit CIDR'],
      ['Subnetting arithmetic', 'Block=2^{32−n}; network=addr&mask; broadcast=network|~mask; usable = block−2 (normal). VLSM allocates largest-first to minimise waste.', 'block & broadcast'],
      ['Forwarding: longest prefix match', 'Routers match destination against routing table longest prefix (specific beats default 0.0.0.0/0): trie/TCAM lookups at line rate.', 'LPM'],
      ['Routing vs switching', 'NAT/routing at L3 (IP, TTL decrement), switching at L2 (MAC): gateways convert; TTL expiry + ICMP Time Exceeded = traceroute (hero).', 'L3 forward'],
      ['ARP', 'IP→MAC resolution within a broadcast domain: who-has/was-is cache; gratuitous ARP for failover; ARP spoofing = trust-no-verify attack surface.', 'ARP cache'],
      ['ICMP & traceroute', 'Echo (ping), destination unreachable, time exceeded, redirect: control plane messenger. TTL 1,2,3… probes reveal paths hop by hop.', 'ICMP tools'],
      ['NAT/PAT', 'Many private hosts ↔ few public IPs via port translation table (overloading): breaks end-to-end, stateful middlebox; CGNAT scales it carrier-wide.', 'PAT table'],
      ['Fragmentation', 'IP datagrams >MTU split (offset/MF bits, reassembly at destination only); PMTU discovery via ICMP Frag Needed — firewalls blocking ICMP break the web (classic bug).', 'frag + PMTU'],
      ['Distance-vector routing (RIP)', 'Bellman–Ford exchange of vectors: simple, slow convergence (count-to-infinity), 15-hop cap. Interior-gateway ancestor.', 'Bellman–Ford'],
      ['Link-state routing (OSPF)', 'Flood LSAs, per-router Dijkstra (lab graph): fast convergence, areas scale hierarchy. IS-IS sibling. Link cost = metric features.', 'Dijkstra per router'],
      ['BGP & interdomain policy', 'Path-vector with AS-path + policy (not shortest): who pays whom decides routes (valley-free economics). Internet routing = economics protocol.', 'BGP policy'],
      ['Multicast basics', 'Class D 224–239, group membership IGMP, OIF trees: one-to-many efficiency (IPTV, market data); PIM builds trees.', 'IGMP/PIM'],
      ['Anycast & ECMP', 'Same prefix from many points: nearest wins (CDN roots U6); equal-cost multipath splits flows across parallel paths.', 'anycast/ECMP'],
      ['IPv4 exhaustion & CIDR', 'Classful waste ⇒ CIDR (1993) + NAT slowed death; allocation policy (RIRs) governs the remainder — IPv6 (U6) is the structural fix.', 'CIDR rescue']
    ],
    4: [
      ['Transport responsibilities', 'End-to-end reliability/ordering/flow/congestion between processes (ports/sockets): L3 routers neither know nor fix loss — endpoints do (end-to-end principle).', 'end-to-end'],
      ['UDP', 'Connectionless datagrams, checksum-optional, no order/guarantees: DNS, DHCP, QUIC base, RTP media. Header 8 B vs TCP 20+.', 'fire-and-forget'],
      ['TCP connection: 3-way handshake', 'SYN(seq x) → SYN+ACK(y,x+1) → ACK(y+1): synchronises ISNs, proves bidirectional reachability, allocates state vs SYN floods (cookies).', 'SYN/SYNACK/ACK'],
      ['TCP reliability: seq/ACK/SACK', 'Byte sequence numbers, cumulative ACK + selective ACK blocks, RTO from smoothed RTT (Jacobson/Karels): fast retransmit on 3 dupACKs.', 'seq/ack/sack'],
      ['Flow control window', 'Receiver advertises rwnd; sender never exceeds min(cwnd,rwnd): zero-window probes, silly-window avoidance (persist/Nagle interaction).', 'rwnd'],
      ['TCP congestion control (Reno/Cubic)', 'Slow-start exponential → AIMD sawtooth (U-lab) → CUBIC/BBR modern curves (latency/BDP models): fairness vs utilisation standing tension.', 'AIMD sawtooth'],
      ['RTT estimation & RTO', 'SRTT α=1/8 smoothing, RTTVAR β=1/4, RTO=SRTT+4·RTTVAR (min/max clamps); Karn excludes retransmitted samples. Spurious timeouts cost throughput.', 'RTO = SRTT+4σ'],
      ['Delayed ACK & Nagle', 'ACK every other packet/40 ms tradeoff vs Nagle coalescing small writes: latency/overhead knobs interacting (interactive SSH tuning lore).', '40 ms ack delay'],
      ['TCP teardown', 'FIN/ACK both ways + TIME_WAIT (2·MSL) absorbs stragglers & duplicate FINs; half-close allows one-way shutdown semantics.', 'TIME_WAIT'],
      ['Ports & sockets', '16-bit ports (well-known <1024), 4-tuple connection identity, TIME_WAIT sockets consume ephemeral space: port exhaustion lore.', '4-tuple'],
      ['QUIC (HTTP/3 transport)', 'UDP-based: streams without HoL blocking, 1-RTT crypto+transport handshake merged, connection migration by CID: TCP lessons relearned faster (U6).', 'QUIC streams'],
      ['Bufferbloat & AQM', 'FIFO buffers ≫BDP hide loss, inflate latency (U6 lab): CoDel/fq_codel drop/mark early to keep queues short (CAKE).', 'fq_codel'],
      ['ECN & DCTCP (datacentre)', 'Explicit congestion marks instead of loss: DCTCP reacts per-ACK to ECN fraction for shallow-buffered fabrics.', 'ECN marks'],
      ['Reliability vs timeliness', 'RTP/media accept loss (PLC/FEC), file transfer demands order: transport choice = error semantics of the application, not fashion.', 'match semantics']
    ],
    5: [
      ['Client–server & P2P', 'Request/response centralisation vs peer meshes (BitTorrent tit-for-tat): scalability/robustness trade-offs; CDNs (U6) blur the line.', 'arch patterns'],
      ['DNS hierarchy & resolution', 'Stub→recursive→root(. )→TLD→authoritative: A/AAAA/CNAME/MX/TXT records, TTL caching, anycast roots. Recursive resolver does the walking (dig).', 'DNS walk'],
      ['HTTP methods & status', 'GET/POST/PUT/DELETE semantics, status classes 1xx–5xx, headers (Host, Cookie, Cache-Control), HTTP/1.1 keep-alive → HTTP/2 HPACK+streams → HTTP/3 QUIC.', 'HTTP evolutions'],
      ['Web caching & CDN preview', 'Shared caches honour Cache-Control/ETag revalidation; CDN edge (U6 latency lab) serves clones near users: hit-ratio economics.', 'cache headers'],
      ['Email: SMTP/IMAP/POP3', 'SMTP relay submission (587 STARTTLS), IMAP server-side folders/flags (sync), POP3 download-and-delete legacy; SPF/DKIM/DMARC anti-spoof chain.', 'mail stack'],
      ['FTP & file transfer', 'Active/passive data channels, ASCII/binary modes: mostly博物 replaced by SFTP/HTTPS — lessons in control/data split remain.', 'FTP archaeology'],
      ['Sockets programming model', 'bind/listen/accept/connect/send/recv & select/epoll event loops: U4 transport APIs made code; blocking vs async shapes servers.', 'socket calls'],
      ['TLS handshake (1.2/1.3)', 'Key exchange (ECDHE) + certificate chain verify + Finished MACs → symmetric AEAD bulk (lab stepper). Forward secrecy via ephemeral DH.', 'TLS steps'],
      ['Public-key infrastructure', 'CA-signed X.509 chains to root stores, OCSP stapling/CRL revocation, pinning/HSTS hardening: trust plumbing browsers enforce.', 'PKI chain'],
      ['Symmetric crypto primitives', 'AES-GCM/ChaCha20-Poly1305 AEAD: confidentiality+authenticity per record; nonce discipline failure = catastrophic (reuse ⇒ keystream XOR leak).', 'AEAD bulk'],
      ['Hash functions & avalanche', 'SHA-256 diffusion (see lab): one-bit input flip ≈ half output bits change; preimage/second-preimage/collision resistances price security levels.', 'avalanche'],
      ['Digital signatures & HMAC', 'Sign hashes with private keys (RSA/ECDSA/Ed25519): authenticity+nonrepudiation; HMAC symmetric MAC for shared-key contexts (cookies, JWT).', 'sign vs MAC'],
      ['Common attacks catalog', 'MITM (rogue AP/cert), DNS spoof/cache poison, BGP hijack, reflection DDoS (amplification), phishing (UX layer): mitigations map to U3–U5 mechanisms.', 'threat map']
    ],
    6: [
      ['IPv6 addressing', '128-bit: global unicast 2000::/3, link-local fe80::/10 (SLAAC+privacy ext), loopback ::1; hex groups + :: compression; /64 subnet convention.', '128-bit /64'],
      ['IPv6 mechanisms', 'No broadcast (multicast solicited-node), ND replaces ARP, extension headers (hop-by-hop fragmentation removed from routers), flow labels.', 'ND not ARP'],
      ['Transition mechanisms', 'Dual-stack (both, pragmatic winner), tunnels (6to4/Teredo legacy), NAT64/DNS64 for v4-only servers: coexistence engineering.', 'dual-stack era'],
      ['CDNs & anycast', 'Edge caches + DNS/anycast steering put content within ~10 ms: latency lab’s propagation term attacked by geography (U6 lab).', 'edge caches'],
      ['Wireless LAN (802.11)', 'CSMA/CA (U2 lab), OFDM PHYs (Comms U6), WPA2/3 (4-way handshake, SAE), OFDMA in Wi-Fi 6: contention + scheduling hybrid.', '802.11 ax'],
      ['Cellular evolution (4G/5G)', 'All-IP EPC/5GC, OFDMA air (Comms U6), network slicing (virtual networks per tenant), MEC edge compute: SDN/NFV in carrier dress.', 'slicing/MEC'],
      ['SDN architecture', 'Control/data plane split: OpenFlow controllers program forwarding tables centrally; visibility apps on top. Campus/DC fabrics run this.', 'OpenFlow'],
      ['NFV & cloud networking', 'Virtualised functions (vEPC, vRouter) on commodity compute; service chaining: telco middleboxes become software (also security risk surface).', 'NFV chains'],
      ['Latency budget anatomy', 'Propagation (5 µs/km) + serialisation (bits/rate) + processing/queueing (hops×µs–ms): U6 waterfall lab — bufferbloat (U4) is the queueing term weaponised.', 'ms anatomy'],
      ['Bandwidth-delay product', 'BDP=rate×RTT bytes-in-flight needed to fill pipes (TCP windows U4, GBN U2, satellite lessons): window scaling options activate it.', 'BDP sizing'],
      ['Interference & coexistence', '2.4 GHz chaos (Wi-Fi/BT/microwave), DFS channels, LAA/LTE-U sharing politics: spectrum etiquette as engineering constraint.', 'coexistence'],
      ['Measurement & observability', 'ping/traceroute/mtr, flow records (NetFlow/IPFIX), eBPF tracing: networks are debugged by telemetry first, theory second.', 'telemetry'],
      ['Future directions', 'QUIC everywhere, BBR/CUBIC evolution, LEO constellations (Starlink latency/RTT dynamics), intent-based networking (AI-closed loops), post-quantum TLS (ML-KEM) in handshakes (U5 lab’s keys change).', 'what’s next']
    ]
  },
  quiz: [
    { u: 1, c: '#7dd3e0', q: 'Manchester encoding guarantees…', opts: ['Half the bandwidth of NRZ', 'A mid-bit transition every bit (self-clocking), at 2× baud', 'DC balance with no transitions', 'Error correction'], a: 1, why: 'XOR with clock: every bit has a transition — receivers lock clocks from data. Cost: double bandwidth (line-coding lab).' },
    { u: 2, c: '#f0a45c', q: 'Payload contains 011111 (five 1s) in HDLC. On the wire it becomes…', opts: ['0111110 (stuffed 0 after five 1s)', '0111111 (flag)', 'Escaped bytes', 'Unchanged'], a: 0, why: 'Bit-stuffing inserts 0 after five consecutive 1s so flag 01111110 can never be counterfeited (stuffing lab toggles).' },
    { u: 3, c: '#b49ae0', q: 'Host 192.168.1.130 with /26 mask belongs to network…', opts: ['192.168.1.0/26', '192.168.1.128/26 (block 64: .128–.191)', '192.168.1.192/26', '192.168.1.255/26'], a: 1, why: '130 & /26 (…11000000) = 128. Broadcast .191, usable 62 hosts — the subnet lab’s bars.' },
    { u: 4, c: '#7de0a3', q: 'TCP slow-start after idle doubles cwnd per RTT because…', opts: ['ACKs clock out new segments (self-clocking exponential)', 'Receiver window grows', 'Timers expire faster', 'Nagle disables'], a: 0, why: 'Each ACK releases a new segment (and on slow-start, grows cwnd by 1 per ACK ⇒ doubling per RTT). Loss halves it: AIMD sawtooth (lab).' },
    { u: 5, c: '#f08ac0', q: 'TLS 1.3 derives bulk-encryption keys after ServerHello because…', opts: ['Certificates encrypt everything', 'ECDHE key shares let both sides independently derive identical secrets', 'Pre-shared password', 'RSA encrypts the session'], a: 1, why: 'Ephemeral Diffie–Hellman shares (ClientHello/ServerHello) ⇒ same secret both sides ⇒ symmetric AEAD keys, forward secrecy included (stepper lab).' },
    { u: 6, c: '#f08a5c', q: 'A 1500-byte frame on a 1 Mb/s link takes serialisation delay ≈…', opts: ['1.5 µs', '12 ms (12000 bits / 1 Mb/s)', '5 ms/km', 'Negligible always'], a: 1, why: '12000 bits ÷ 10⁶ = 12 ms — serialisation dominates slow links (waterfall lab). At 100 Mb/s it’s 0.12 ms and propagation takes over.' }
  ]
};

/* ============================ LABS ============================ */
(function () {
  'use strict';
  var L = window.LabKit;
  var $ = L.$, C = L.C;
  var ACC = '#7dd3e0';
  function bitsStr(n, w) { var s = ''; for (var i = w - 1; i >= 0; i--) s += ((n >> i) & 1); return s; }

  /* ---------- HERO: packet journey ---------- */
  L.safe('hero', function () {
    var cv = $('heroCv'); if (!cv) return;
    var NODES = [[0.08, 0.62], [0.3, 0.3], [0.5, 0.66], [0.72, 0.34], [0.92, 0.6]];
    var EDGES = [[0, 1], [1, 2], [2, 3], [3, 4], [1, 3], [0, 2]];
    L.animate(cv, function (g, ts) {
      var t = ts / 1000;
      var ax = L.axes(g, { l: 16, r: 16, t: 26, b: 30 }, 0, 1, 0, 1);
      g.c.strokeStyle = 'rgba(243,237,228,0.25)'; g.c.lineWidth = 1.6;
      EDGES.forEach(function (e) {
        g.c.beginPath();
        g.c.moveTo(ax.X(NODES[e[0]][0]), ax.Y(NODES[e[0]][1]));
        g.c.lineTo(ax.X(NODES[e[1]][0]), ax.Y(NODES[e[1]][1]));
        g.c.stroke();
      });
      var path = [0, 1, 2, 3, 4];
      var cyc = (t * 0.55) % 1.6;
      var seg = Math.min(path.length - 2, Math.floor(cyc));
      if (cyc < 1.25) {
        var fr = (cyc - seg) / 1;
        var a = NODES[path[seg]], b = NODES[path[seg + 1]];
        var x = a[0] + (b[0] - a[0]) * fr, y = a[1] + (b[1] - a[1]) * fr;
        L.dot(g, ax.X(x), ax.Y(y), 6, C.amber);
        L.label(g.c, 'hop ' + (seg + 1) + ' → router', ax.X(x) + 10, ax.Y(y) - 10, C.amber);
      }
      NODES.forEach(function (nd, i) {
        g.c.fillStyle = i === 0 ? C.cyan : (i === 4 ? C.green : ACC);
        g.c.beginPath(); g.c.arc(ax.X(nd[0]), ax.Y(nd[1]), 9, 0, Math.PI * 2); g.c.fill();
        L.label(g.c, i === 0 ? 'you' : (i === 4 ? 'server' : 'R' + i), ax.X(nd[0]), ax.Y(nd[1]) - 16, C.mut, 'center', 10);
      });
      L.label(g.c, 'destination lookup → next hop → forward (×5)', 16, 16, C.mut);
    });
  });

  /* ---------- U1: encapsulation ---------- */
  L.safe('u1-encap', function () {
    var cv = $('u1Cv'); if (!cv) return;
    var layer = 7;
    var LAYERS = {
      7: { name: 'Application', pdu: 'Data', col: C.green, add: 'your message (HTTP request)' },
      6: { name: 'Presentation', pdu: 'Data', col: '#9fdcc2', add: 'encoding/encryption formats settled (TLS lives here in OSI-speak)' },
      5: { name: 'Session', pdu: 'Data', col: '#7dd3e0', add: 'dialogue/checkpoint control (rarely separate in TCP/IP)' },
      4: { name: 'Transport', pdu: 'Segment (TCP) / Datagram (UDP)', col: ACC, add: 'TCP header: ports, seq/ACK (20+ B)' },
      3: { name: 'Network', pdu: 'Packet', col: C.amber, add: 'IP header: src/dst addresses, TTL (20 B)' },
      2: { name: 'Data Link', pdu: 'Frame', col: C.pink, add: 'Ethernet header (MACs) + FCS trailer (18 B)' },
      1: { name: 'Physical', pdu: 'Bits', col: C.red, add: 'voltages/light pulses on the wire' }
    };
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var order = [7, 6, 5, 4, 3, 2, 1];
      var showDownTo = layer;
      var x = 18, y = g.H * 0.16, W = g.W - 36;
      order.forEach(function (ln, idx) {
        var included = ln >= showDownTo;
        var rh = (g.H - y - 44) / 7;
        var info = LAYERS[ln];
        g.c.fillStyle = included ? info.col : 'rgba(255,255,255,0.03)';
        g.c.globalAlpha = included ? 0.9 : 0.35;
        g.c.beginPath(); g.c.roundRect(x, y + idx * rh, W, rh - 6, 5); g.c.fill(); g.c.globalAlpha = 1;
        // header sliver for layers 4,3,2
        if (included && (ln === 4 || ln === 3 || ln === 2)) {
          g.c.fillStyle = '#10141b';
          g.c.fillRect(x + 6, y + idx * rh + 3, W * 0.16, rh - 12);
          L.label(g.c, ln === 4 ? 'TCP' : (ln === 3 ? 'IP' : 'ETH+FCS'), x + 6 + W * 0.08, y + idx * rh + rh / 2 + 3, '#fff', 'center', 9);
        }
        L.label(g.c, ln + ' ' + info.name + (included ? ' — ' + info.pdu : ''), x + W * 0.2, y + idx * rh + rh / 2 + 3, included ? '#10141b' : C.mut, 'left', 11);
      });
      L.label(g.c, 'sender descends, headers accrete →', x, y - 8, C.mut);
      var info = LAYERS[layer];
      L.setText('u1Pdu', info.pdu);
      L.setText('u1Added', info.add);
      L.setText('u1Note', 'At layer ' + layer + ' (' + info.name + '): ' + info.add + '. Receiver strips in reverse (decapsulation) — each layer sees only its header + payload.');
    }
    L.seg('data-layer', function (v) { layer = +v; draw(); });
    draw();
  });

  /* ---------- U1: line coding ---------- */
  L.safe('u1-code', function () {
    var cv = $('u1bCv'); if (!cv) return;
    var enc = 'nrz';
    var BITS = [1, 0, 1, 1, 0, 0, 1, 0];
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 14, t: 20, b: 28 }, 0, 8, -0.4, 1.5);
      // build waveform segments per encoding
      var segs = []; // {x0,x1,y}
      if (enc === 'nrz') {
        BITS.forEach(function (b, i) { segs.push({ x0: i, x1: i + 1, y: b ? 1 : 0 }); });
      } else if (enc === 'man') {
        BITS.forEach(function (b, i) {
          // IEEE: 1 = low->high, 0 = high->low
          segs.push({ x0: i, x1: i + 0.5, y: b ? 0 : 1 });
          segs.push({ x0: i + 0.5, x1: i + 1, y: b ? 1 : 0 });
        });
      } else if (enc === 'dman') {
        var lvl = 1;
        BITS.forEach(function (b, i) {
          var startLvl = b === 0 ? (lvl ^ 1) : lvl;
          segs.push({ x0: i, x1: i + 0.5, y: startLvl });
          segs.push({ x0: i + 0.5, x1: i + 1, y: startLvl ^ 1 });
          lvl = startLvl ^ 1;
        });
      } else {
        // MLT-3: 1 cycles + - 0 - ; 0 = hold
        var seq = [0, '+', 0, '-'];
        var pos = 0;
        BITS.forEach(function (b, i) {
          if (b === 1) { pos = (pos + 1) % 4; }
          var v = seq[pos];
          var y = v === '+' ? 1 : (v === '-' ? 0 : 0.5);
          segs.push({ x0: i, x1: i + 1, y: y });
        });
      }
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.2; g.c.beginPath();
      segs.forEach(function (s, i) {
        var px0 = ax.X(s.x0), px1 = ax.X(s.x1), py = ax.Y(s.y);
        if (i === 0) g.c.moveTo(px0, py);
        g.c.lineTo(px0, py); g.c.lineTo(px1, py);
      });
      g.c.stroke();
      BITS.forEach(function (b, i) {
        L.label(g.c, String(b), ax.X(i + 0.5), ax.m.t + 12, C.mut, 'center', 11);
        g.c.strokeStyle = 'rgba(243,237,228,0.15)';
        g.c.beginPath(); g.c.moveTo(ax.X(i), ax.m.t); g.c.lineTo(ax.X(i), ax.m.t + ax.ph); g.c.stroke();
      });
      var notes = {
        nrz: 'NRZ: 1=high, 0=low — long runs starve clock recovery.',
        man: 'Manchester: mid-bit transition always — self-clocking, 2× baud.',
        dman: 'Differential Manchester: transition at start = 0, none = 1.',
        mlt: 'MLT-3: 1 cycles +,0,−,0; 0 holds — compact spectrum (100BASE-TX).'
      };
      L.setText('u1bOut', notes[enc]);
      L.label(g.c, 'bits 10110010', ax.m.l + 2, g.H - 8, C.mut);
    }
    L.seg('data-enc', function (v) { enc = v; draw(); });
    draw();
  });

  /* ---------- U2: bit stuffing ---------- */
  L.safe('u2-stuff', function () {
    var cv = $('u2Cv'); if (!cv) return;
    var bits = [0, 1, 1, 1, 1, 1, 0, 1];
    (function build() {
      var pad = $('stuffBits'); if (!pad) return;
      bits.forEach(function (_, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'toggle-btn' + (bits[i] ? ' is-on' : '');
        b.textContent = 'b' + i + '=' + bits[i];
        b.setAttribute('aria-pressed', String(!!bits[i]));
        b.addEventListener('click', function () {
          bits[i] ^= 1;
          this.classList.toggle('is-on', !!bits[i]);
          this.setAttribute('aria-pressed', String(!!bits[i]));
          this.textContent = 'b' + i + '=' + bits[i];
          draw();
        });
        pad.appendChild(b);
      });
    })();
    function stuffed() {
      var out = [], run = 0, inserted = [];
      bits.forEach(function (b, i) {
        out.push({ v: b, stuff: false });
        if (b === 1) { run++; if (run === 5) { out.push({ v: 0, stuff: true }); inserted.push(i); run = 0; } }
        else run = 0;
      });
      return { out: out, inserted: inserted };
    }
    function draw() {
      var s = stuffed();
      var g = L.ctxOf(cv); if (!g) return;
      var flag = [0, 1, 1, 1, 1, 1, 1, 0];
      var total = flag.length + s.out.length + flag.length;
      var ax = L.axes(g, { l: 16, r: 16, t: 30, b: 30 }, 0, total, 0, 1);
      var bw = ax.pw / total;
      function cell(idx, v, kind) {
        var x = ax.m.l + idx * bw;
        var col = kind === 'flag' ? 'rgba(180,154,224,0.85)' : (kind === 'stuff' ? C.red : ACC);
        g.c.fillStyle = col;
        g.c.beginPath(); g.c.roundRect(x + 1, 18, bw - 2, 30, 4); g.c.fill();
        L.label(g.c, String(v), x + bw / 2, 36, '#10141b', 'center', 12);
      }
      flag.forEach(function (v, i) { cell(i, v, 'flag'); });
      s.out.forEach(function (o, i) { cell(flag.length + i, o.v, o.stuff ? 'stuff' : 'data'); });
      flag.forEach(function (v, i) { cell(flag.length + s.out.length + i, v, 'flag'); });
      L.label(g.c, 'FLAG 01111110', ax.m.l + 4 * bw, 62, C.purple, 'center', 10);
      L.label(g.c, 'payload (red 0 = stuffed)', ax.m.l + (flag.length + s.out.length / 2) * bw, 62, C.mut, 'center', 10);
      L.setText('stuffIn', bits.join(''));
      L.setText('stuffOut', '01111110 ' + s.out.map(function (o) { return o.v; }).join('') + ' 01111110' + (s.inserted.length ? ' (+' + s.inserted.length + ' stuffed)' : ' (clean)'));
    }
    draw();
  });

  /* ---------- U2: Go-Back-N ---------- */
  L.safe('u2-gbn', function () {
    var cv = $('u2bCv'); if (!cv) return;
    function draw() {
      var W = Math.round(L.val('gbnW', 3));
      var drop = Math.round(L.val('gbnDrop', 0)); // 0 none, else frame index 1..6 lost
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 30, b: 30 }, 0, 14, 0, 2.6);
      var resent = 0;
      var base = 0, nextToSend = 0;
      var totalFrames = 6;
      var inFlight = {};
      var lostOnce = false;
      var time = 0;
      var log = [];
      var guard = 0;
      while (base < totalFrames && guard++ < 100) {
        var winEnd = Math.min(totalFrames, base + W);
        for (var s = nextToSend; s < winEnd; s++) {
          inFlight[s] = true;
          log.push({ t: time, kind: 'data', f: s + 1, x: s });
          time += 0.35;
        }
        nextToSend = winEnd;
        // receiver accepts in-order; drop frame lost exactly once
        var ackUpTo = base;
        for (var r = base; r < winEnd; r++) {
          if (drop === r + 1 && !lostOnce) { lostOnce = true; break; }
          ackUpTo = r + 1;
        }
        if (ackUpTo === winEnd) {
          log.push({ t: time, kind: 'ack', f: ackUpTo, x: ackUpTo - 1 });
          for (var a = base; a < ackUpTo; a++) delete inFlight[a];
          base = ackUpTo;
          time += 0.5;
        } else if (ackUpTo > base) {
          // partial: ack what arrived in-order; frames after the hole were sent but discarded
          log.push({ t: time, kind: 'ack', f: ackUpTo, x: ackUpTo - 1 });
          resent += (winEnd - ackUpTo); // hole frame + discarded tail all resent
          log.push({ t: time + 0.4, kind: 'timeout', f: ackUpTo + 1, x: ackUpTo });
          for (var q2 in inFlight) delete inFlight[q2];
          base = ackUpTo;
          nextToSend = ackUpTo;
          time += 1.1;
        } else {
          // nothing acked (first frame of window lost): resend whole window
          resent += (winEnd - base);
          log.push({ t: time, kind: 'timeout', f: base + 1, x: base });
          for (var q3 in inFlight) delete inFlight[q3];
          nextToSend = base;
          time += 0.8;
        }
      }
      var xMax = Math.max(6, time + 1);
      var ax2 = L.axes(g, { l: 44, r: 14, t: 30, b: 30 }, 0, xMax, 0, 2.6);
      log.forEach(function (ev) {
        var px = ax2.X(ev.t);
        if (ev.kind === 'data') {
          var y = ax2.Y(2.2);
          g.c.fillStyle = ACC;
          g.c.fillRect(px, y - 8, 16, 16);
          L.label(g.c, 'F' + ev.f, px + 8, y + 3, '#10141b', 'center', 8);
        } else if (ev.kind === 'ack') {
          var y2 = ax2.Y(0.5);
          g.c.fillStyle = C.green;
          g.c.fillRect(px, y2 - 7, 18, 14);
          L.label(g.c, 'ACK' + ev.f, px + 9, y2 + 3, '#10141b', 'center', 8);
        } else {
          var y3 = ax2.Y(1.35);
          L.label(g.c, '⏱ timeout → resend', px, y3, C.red, 'left', 10);
        }
      });
      L.label(g.c, 'sender → frames (top) · ACKs (bottom)', ax2.m.l + 2, ax2.m.t + 12, C.mut);
      var eff = resent === 0 ? 'pipelined' : 'W=' + W + ' resends whole tail';
      L.setText('gbnResent', String(resent));
      L.setText('gbnEff', eff);
    }
    L.bindRange('gbnW', 'gbnWVal', function (v) { return String(Math.round(v)); }, draw);
    L.bindRange('gbnDrop', 'gbnDropVal', function (v) { var n = Math.round(v); return n === 0 ? 'none' : 'F' + n; }, draw);
  });

  /* ---------- U3: subnet ---------- */
  L.safe('u3-subnet', function () {
    var cv = $('u3Cv'); if (!cv) return;
    function draw() {
      var prefix = Math.round(L.val('subPrefix', 26));
      var host = Math.round(L.val('subHost', 130));
      var block = Math.pow(2, 32 - prefix);
      var network = Math.floor(host / block) * block;
      var broadcast = network + block - 1;
      var usable = Math.max(0, block - 2);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 16, r: 16, t: 24, b: 32 }, 0, 256, 0, 1);
      g.c.fillStyle = 'rgba(243,237,228,0.12)';
      g.c.fillRect(ax.m.l, ax.Y(0.62), ax.pw, ax.Y(0.38) - ax.Y(0.62));
      g.c.fillStyle = ACC;
      g.c.fillRect(ax.X(network), ax.Y(0.62), Math.max(3, ax.X(network + block) - ax.X(network)), ax.Y(0.38) - ax.Y(0.62));
      g.c.fillStyle = C.cyan;
      g.c.fillRect(ax.X(network + 1), ax.Y(0.62), Math.max(2, ax.X(broadcast - 1) - ax.X(network + 1)), ax.Y(0.38) - ax.Y(0.62));
      L.dot(g, ax.X(host), ax.Y(0.5), 5, C.amber);
      L.label(g.c, 'network .0', ax.X(0) + 4, ax.Y(0.62) - 6, C.mut);
      L.label(g.c, 'broadcast .255', ax.X(255) - 78, ax.Y(0.62) - 6, C.mut);
      L.label(g.c, 'this subnet (/' + prefix + ', block ' + block + ')', ax.X(network + block / 2), ax.Y(0.5) + 4, '#10141b', 'center', 10);
      L.label(g.c, 'host . ' + host + ' →', ax.X(host) + 8, ax.Y(0.5) - 10, C.amber);
      L.label(g.c, '192.168.1.0/24 space', ax.m.l + 2, ax.m.t + 12, C.mut);
      var maskOct = 256 - block;
      L.setText('subNet', '192.168.1.' + network);
      L.setText('subBc', '192.168.1.' + broadcast);
      L.setText('subHosts', String(usable));
      L.setText('subMask', '255.255.255.' + maskOct);
    }
    L.bindRange('subPrefix', 'subPrefixVal', function (v) { return '/' + Math.round(v); }, draw);
    L.bindRange('subHost', 'subHostVal', function (v) { return String(Math.round(v)); }, draw);
  });

  /* ---------- U3: Dijkstra ---------- */
  L.safe('u3-route', function () {
    var cv = $('u3bCv'); if (!cv) return;
    var dest = 'E';
    var NODES = { A: [0.08, 0.55], B: [0.3, 0.2], C: [0.3, 0.85], D: [0.55, 0.45], E: [0.8, 0.2], F: [0.82, 0.8] };
    var EDGES = [
      ['A', 'B', 4], ['A', 'C', 2], ['C', 'B', 1], ['B', 'D', 5], ['C', 'D', 8],
      ['D', 'E', 2], ['D', 'F', 3], ['B', 'E', 7], ['E', 'F', 4], ['A', 'D', 9]
    ];
    function dijkstra(src, dst) {
      var dist = {}, prev = {}, visited = new Set();
      Object.keys(NODES).forEach(function (n) { dist[n] = Infinity; });
      dist[src] = 0;
      while (true) {
        var u = null, best = Infinity;
        Object.keys(dist).forEach(function (n) { if (!visited.has(n) && dist[n] < best) { best = dist[n]; u = n; } });
        if (u === null) break;
        if (u === dst) break;
        visited.add(u);
        EDGES.forEach(function (e) {
          var v = null;
          if (e[0] === u) v = e[1]; else if (e[1] === u) v = e[0];
          if (v !== null) {
            var nd = dist[u] + e[2];
            if (nd < dist[v]) { dist[v] = nd; prev[v] = u; }
          }
        });
      }
      var path = [], cur = dst;
      while (cur) { path.unshift(cur); cur = prev[cur]; }
      return { path: path, cost: dist[dst] };
    }
    function draw() {
      var res = dijkstra('A', dest);
      var pathSet = new Set();
      for (var i = 0; i < res.path.length - 1; i++) {
        var a = res.path[i], b = res.path[i + 1];
        pathSet.add(a + '-' + b); pathSet.add(b + '-' + a);
      }
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 20, r: 20, t: 24, b: 28 }, 0, 1, 0, 1);
      EDGES.forEach(function (e) {
        var on = pathSet.has(e[0] + '-' + e[1]);
        g.c.strokeStyle = on ? C.amber : 'rgba(243,237,228,0.3)';
        g.c.lineWidth = on ? 3 : 1.3;
        g.c.beginPath();
        g.c.moveTo(ax.X(NODES[e[0]][0]), ax.Y(NODES[e[0]][1]));
        g.c.lineTo(ax.X(NODES[e[1]][0]), ax.Y(NODES[e[1]][1]));
        g.c.stroke();
        var mx = (NODES[e[0]][0] + NODES[e[1]][0]) / 2, my = (NODES[e[0]][1] + NODES[e[1]][1]) / 2;
        L.label(g.c, String(e[2]), ax.X(mx), ax.Y(my) - 5, on ? C.amber : C.mut, 'center', 10);
      });
      Object.keys(NODES).forEach(function (n) {
        var on = res.path.indexOf(n) >= 0;
        g.c.fillStyle = n === 'A' ? C.cyan : (n === dest ? C.green : (on ? ACC : 'rgba(255,255,255,0.08)'));
        g.c.beginPath(); g.c.arc(ax.X(NODES[n][0]), ax.Y(NODES[n][1]), 13, 0, Math.PI * 2); g.c.fill();
        L.label(g.c, n, ax.X(NODES[n][0]), ax.Y(NODES[n][1]) + 4, on || n === 'A' || n === dest ? '#10141b' : C.text, 'center', 12);
      });
      L.label(g.c, 'edge weights = link costs · amber = Dijkstra path', 20, 16, C.mut);
      L.setText('routePath', res.path.join(' → '));
      L.setText('routeCost', String(res.cost));
    }
    L.seg('data-dest', function (v) { dest = v; draw(); });
    draw();
  });

  /* ---------- U4: TCP sawtooth ---------- */
  L.safe('u4-tcp', function () {
    var cv = $('u4Cv'); if (!cv) return;
    function draw() {
      var Wmax = L.val('tcpLoss', 24);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 44, r: 14, t: 18, b: 28 }, 0, 24, 0, 44);
      // generate sawtooth: slow start doubles until Wmax, AIMD +1/halve
      var pts = [];
      var cwnd = 1, phase = 'ss', t = 0;
      pts.push([0, 1]);
      var guard = 0;
      var sum = 0, cnt = 0;
      while (t < 24 && guard++ < 100) {
        if (phase === 'ss') {
          var nc = Math.min(Wmax, cwnd * 2);
          t += 1; pts.push([t, nc]); sum += nc; cnt++;
          cwnd = nc;
          if (cwnd >= Wmax) { phase = 'aimd'; pts.push([t + 0.01, Wmax / 2]); cwnd = Wmax / 2; t += 0.7; }
        } else {
          cwnd += 1; t += 1; pts.push([t, cwnd]); sum += cwnd; cnt++;
          if (cwnd >= Wmax) { pts.push([t + 0.01, Wmax / 2]); cwnd = Wmax / 2; t += 0.7; }
        }
      }
      g.c.strokeStyle = ACC; g.c.lineWidth = 2.4; g.c.beginPath();
      pts.forEach(function (p, i) {
        var px = ax.X(p[0]), py = ax.Y(L.clamp(p[1], 0, 44));
        if (i === 0) g.c.moveTo(px, py); else g.c.lineTo(px, py);
      });
      g.c.stroke();
      g.c.strokeStyle = C.cyan; g.c.setLineDash([4, 4]);
      g.c.beginPath(); g.c.moveTo(ax.m.l, ax.Y(Wmax)); g.c.lineTo(ax.m.l + ax.pw, ax.Y(Wmax)); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'loss threshold', ax.m.l + ax.pw - 110, ax.Y(Wmax) - 6, C.cyan);
      L.label(g.c, 'cwnd (pkts/RTT) vs RTTs — slow-start then AIMD sawtooth', ax.m.l + 2, ax.m.t + 12, C.mut);
      L.setText('tcpMean', L.fmt(sum / Math.max(1, cnt), 1) + ' pkts');
      L.setText('tcpThr', '∝ ' + L.fmt(sum / Math.max(1, cnt), 0) + '/RTT');
    }
    L.bindRange('tcpLoss', 'tcpLossVal', function (v) { return Math.round(v) + ' pkts'; }, draw);
  });

  /* ---------- U4: stop-and-wait ---------- */
  L.safe('u4-sw', function () {
    var cv = $('u4bCv'); if (!cv) return;
    function draw() {
      var ratio = L.val('swRtt', 4);
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 40, r: 14, t: 20, b: 28 }, 0, 18, 0, 2.4);
      var t = 0, frame = 1;
      var yTop = ax.Y(2.0), yBot = ax.Y(0.5);
      while (t < 16 && frame <= 4) {
        // send frame (duration 1 unit)
        g.c.fillStyle = ACC;
        g.c.fillRect(ax.X(t), yTop - 9, Math.max(3, ax.X(t + 1) - ax.X(t)), 18);
        L.label(g.c, 'F' + frame, ax.X(t + 0.5), yTop + 4, '#10141b', 'center', 9);
        // idle gap
        var gapStart = ax.X(t + 1);
        t += 1 + ratio / 2;
        g.c.strokeStyle = 'rgba(224,122,106,0.5)'; g.c.setLineDash([3, 4]);
        g.c.beginPath(); g.c.moveTo(gapStart, yTop); g.c.lineTo(ax.X(t), yTop); g.c.setLineDash([]);
        // ACK back
        g.c.fillStyle = C.green;
        g.c.fillRect(ax.X(t), yBot - 8, Math.max(3, ax.X(t + 0.6) - ax.X(t)), 16);
        L.label(g.c, 'ACK', ax.X(t + 0.3), yBot + 3, '#10141b', 'center', 8);
        t += ratio / 2 + 0.6;
        frame++;
      }
      L.label(g.c, 'sender frames (top, red dashed = idle waiting) · ACKs (bottom)', ax.m.l + 2, ax.m.t + 12, C.mut);
      var util = 1 / (1 + ratio);
      L.setText('swUtil', Math.round(util * 100) + '%');
      L.setText('swWin', '≥ ' + L.fmt(1 + ratio, 1) + ' frames');
    }
    L.bindRange('swRtt', 'swRttVal', function (v) { return L.fmt(v, 1); }, draw);
  });

  /* ---------- U5: TLS stepper ---------- */
  L.safe('u5-tls', function () {
    var cv = $('u5Cv'); if (!cv) return;
    var stepIdx = 0;
    var STEPS = [
      ['ClientHello', 'Client lists ciphers + key_share (ECDHE pub) + random', 'plain'],
      ['ServerHello', 'Server picks cipher + its key_share → both derive shared secrets', 'plain'],
      ['Certificate + Finished', 'Server cert chain (verified vs roots) + HMAC over handshake', 'plain'],
      ['Client Finished', 'Client verifies cert, sends its Finished MAC — keys now mutual', 'plain'],
      ['Encrypted HTTP', 'Application data under AES-GCM/ChaCha keys — bulk secrecy begins', 'encrypted'],
      ['Session keys live', 'AEAD records flow; rekeying by KeyUpdate; close_notify at end', 'encrypted']
    ];
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var xC = g.W * 0.22, xS = g.W * 0.78, y0 = 44, y1 = g.H - 36;
      g.c.strokeStyle = 'rgba(243,237,228,0.3)';
      g.c.setLineDash([4, 5]);
      g.c.beginPath(); g.c.moveTo(xC, y0); g.c.lineTo(xC, y1); g.c.stroke();
      g.c.beginPath(); g.c.moveTo(xS, y0); g.c.lineTo(xS, y1); g.c.stroke(); g.c.setLineDash([]);
      L.label(g.c, 'CLIENT (browser)', xC, y0 - 14, C.cyan, 'center', 11);
      L.label(g.c, 'SERVER', xS, y0 - 14, ACC, 'center', 11);
      var n = STEPS.length;
      for (var i = 0; i < n; i++) {
        var y = y0 + 14 + i * ((y1 - y0 - 14) / n);
        var done = i < stepIdx;
        var cur = i === stepIdx - 1;
        var enc = STEPS[i][2] === 'encrypted';
        g.c.strokeStyle = done || cur ? (enc ? C.green : ACC) : 'rgba(243,237,228,0.18)';
        g.c.lineWidth = done || cur ? 2.2 : 1.2;
        var fromC = i % 2 === 0;
        var xa = fromC ? xC : xS, xb = fromC ? xS : xC;
        g.c.beginPath(); g.c.moveTo(xa, y); g.c.lineTo(xb, y); g.c.stroke();
        var ah = 8;
        g.c.beginPath();
        g.c.moveTo(xb, y);
        g.c.lineTo(xb - (fromC ? ah : -ah), y - 4);
        g.c.moveTo(xb, y);
        g.c.lineTo(xb - (fromC ? ah : -ah), y + 4);
        g.c.stroke();
        if (done || cur) L.label(g.c, STEPS[i][0], (xa + xb) / 2, y - 7, enc ? C.green : ACC, 'center', 10);
      }
      L.setText('tlsStepLab', stepIdx + ' / 6');
      L.setText('tlsState', stepIdx === 0 ? 'idle' : STEPS[Math.min(5, stepIdx - 1)][0]);
      var cur2 = stepIdx > 0 ? STEPS[Math.min(5, stepIdx - 1)] : null;
      L.setText('tlsNote', cur2 ? cur2[0] + ': ' + cur2[1] + '. Next: press Step.' : 'Press Step: ClientHello leaves first.');
    }
    L.on('tlsStep', 'click', function () { stepIdx = Math.min(6, stepIdx + 1); draw(); });
    L.on('tlsReset', 'click', function () { stepIdx = 0; draw(); });
    draw();
  });

  /* ---------- U5: avalanche ---------- */
  L.safe('u5-avalanche', function () {
    var cv = $('u5bCv'); if (!cv) return;
    function hash8(x) {
      var h = (x ^ 0x9E37) >>> 0;
      h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0;
      h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0;
      h = (h ^ (h >>> 16)) >>> 0;
      return h & 0xFF;
    }
    function draw() {
      var inp = Math.round(L.val('avIn', 65));
      var flip = Math.round(L.val('avFlip', 0));
      var inp2 = inp ^ (1 << flip);
      var h1 = hash8(inp), h2 = hash8(inp2);
      var g = L.ctxOf(cv); if (!g) return;
      var rows = [
        { lab: 'in  ' + inp.toString(16).padStart(2, '0'), v: inp, c: C.cyan },
        { lab: "in' " + inp2.toString(16).padStart(2, '0'), v: inp2, c: C.pink },
        { lab: 'H   ' + h1.toString(16).padStart(2, '0'), v: h1, c: ACC },
        { lab: "H'  " + h2.toString(16).padStart(2, '0'), v: h2, c: C.amber }
      ];
      rows.forEach(function (r, ri) {
        var y = 18 + ri * ((g.H - 36) / 4);
        var bw = (g.W - 70) / 8;
        for (var i = 0; i < 8; i++) {
          var bit = (r.v >> (7 - i)) & 1;
          var diff = (ri >= 2) && (((h1 ^ h2) >> (7 - i)) & 1);
          var flippedIn = (ri === 1) && (((inp ^ inp2) >> (7 - i)) & 1);
          g.c.fillStyle = diff ? C.red : (flippedIn ? C.pink : (bit ? r.c : 'rgba(255,255,255,0.08)'));
          g.c.beginPath(); g.c.roundRect(62 + i * bw, y, bw - 4, 24, 4); g.c.fill();
          L.label(g.c, String(bit), 62 + i * bw + (bw - 4) / 2, y + 16, bit && !diff ? '#10141b' : (diff ? '#fff' : C.mut), 'center', 11);
        }
        L.label(g.c, r.lab, 4, y + 16, r.c, 'left', 10);
      });
      var diffCount = 0;
      for (var k = 0; k < 8; k++) diffCount += ((h1 ^ h2) >> k) & 1;
      L.setText('avCount', diffCount + ' / 8 bits (' + Math.round(diffCount * 12.5) + '%)');
      L.label(g.c, 'red = changed output bits', 62, g.H - 6, C.red);
    }
    L.bindRange('avIn', 'avInVal', function (v) { return '0x' + Math.round(v).toString(16).toUpperCase().padStart(2, '0'); }, draw);
    L.bindRange('avFlip', 'avFlipVal', function (v) { return 'bit ' + Math.round(v); }, draw);
  });

  /* ---------- U6: latency waterfall ---------- */
  L.safe('u6-latency', function () {
    var cv = $('u6Cv'); if (!cv) return;
    function draw() {
      var dist = L.val('latDist', 3000), rate = L.val('latRate', 100), hops = Math.round(L.val('latHops', 10));
      var prop = dist * 0.005; // ms (5us/km)
      var ser = 1500 * 8 / (rate * 1e6) * 1000; // ms
      var proc = hops * 0.05; // 50us per router
      var queue = hops * 0.15;
      var total = prop + ser + proc + queue;
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 16, r: 16, t: 30, b: 30 }, 0, 1, 0, Math.max(1, total));
      var comps = [
        { lab: 'propagation', v: prop, c: C.cyan },
        { lab: 'serialisation', v: ser, c: ACC },
        { lab: 'processing', v: proc, c: C.green },
        { lab: 'queueing', v: queue, c: C.pink }
      ];
      var x0 = ax.X(0.12), wdt = ax.pw * 0.76;
      var xcur = 0;
      comps.forEach(function (cp, i) {
        var yBot = ax.Y(xcur + cp.v), yTop = ax.Y(xcur);
        g.c.fillStyle = cp.c;
        g.c.fillRect(x0, yTop, wdt, Math.max(2, yBot - yTop));
        if (cp.v > total * 0.04) L.label(g.c, cp.lab + ' ' + L.fmt(cp.v, cp.v < 1 ? 2 : 1) + ' ms', x0 + wdt + 10, (yTop + yBot) / 2 + 4, cp.c, 'left', 11);
        xcur += cp.v;
      });
      L.label(g.c, 'one-way latency breakdown (ms) — total ' + L.fmt(total, 1) + ' ms', x0, ax.m.t - 8, C.mut);
      L.setText('latProp', L.fmt(prop, 1) + ' ms');
      L.setText('latSer', L.fmt(ser, 2) + ' ms');
      L.setText('latProc', L.fmt(proc + queue, 2) + ' ms');
      L.setText('latTot', L.fmt(total, 1) + ' ms');
    }
    L.bindRange('latDist', 'latDistVal', function (v) { return Math.round(v) + ' km'; }, draw);
    L.bindRange('latRate', 'latRateVal', function (v) { return L.fmt(v, 0) + ' Mb/s'; }, draw);
    L.bindRange('latHops', 'latHopsVal', function (v) { return Math.round(v); }, draw);
  });

  /* ---------- U6: CSMA/CA backoff ---------- */
  L.safe('u6-ca', function () {
    var cv = $('u6bCv'); if (!cv) return;
    var seed = 4242;
    var result = null;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    function draw() {
      var g = L.ctxOf(cv); if (!g) return;
      var ax = L.axes(g, { l: 52, r: 14, t: 22, b: 28 }, 0, 16, 0, 3);
      if (!result) {
        L.label(g.c, 'press “Run contention round” — stations draw backoff slots', ax.m.l + 2, ax.m.t + 12, C.mut);
        return;
      }
      var cols = [C.cyan, ACC, C.pink];
      result.slots.forEach(function (slot, si) {
        var y = ax.Y(2.6 - si * 0.9);
        g.c.strokeStyle = 'rgba(243,237,228,0.2)';
        g.c.beginPath(); g.c.moveTo(ax.X(0), y); g.c.lineTo(ax.X(16), y); g.c.stroke();
        // countdown ticks
        for (var s2 = 0; s2 < slot; s2++) {
          g.c.fillStyle = cols[si];
          g.c.fillRect(ax.X(0.4 + s2 * 0.55), y - 8, 8, 16);
        }
        // transmit burst
        var win = si === result.winner;
        g.c.fillStyle = win ? C.green : 'rgba(224,122,106,0.7)';
        g.c.beginPath(); g.c.roundRect(ax.X(slot * 0.55 + 0.4), y - 12, 54, 24, 5); g.c.fill();
        L.label(g.c, win ? 'WIN → TX+ACK' : 'defers', ax.X(slot * 0.55 + 0.4) + 27, y + 4, '#10141b', 'center', 9);
        L.label(g.c, 'S' + (si + 1) + ' (' + slot + ')', 4, y + 4, cols[si], 'left', 11);
      });
      L.setText('caOut', 'Winner: Station ' + (result.winner + 1) + ' (backoff ' + result.slots[result.winner] + ' slots). Others froze countdowns while channel busy, then retry next round.');
    }
    L.on('caRun', 'click', function () {
      seed = (seed * 9301 + 49297) % 233280;
      var slots = [0, 1, 2].map(function () { return Math.floor(rnd() * 15) + 1; });
      var winner = slots.indexOf(Math.min.apply(null, slots));
      result = { slots: slots, winner: winner };
      draw();
    });
    draw();
  });
})();
