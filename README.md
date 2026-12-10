# Engineering-ECE

> *A small tribute to the moment wonder becomes real.*

**Live site:** https://science-wizard.github.io/Engineering-ECE/

## What this is

This project is a simple, handcrafted web experience about one of the most underrated truths of human life:

**Engineering is not just a profession. It is a way of seeing.**

It is what happens when a human being looks at nature with curiosity, discovers a principle, translates that principle into mathematics, and shapes that mathematics into something that changes lives. A bridge. A circuit. A signal. A system that quietly makes the world kinder to live in.

Most people pass by engineering without noticing it. They see the phone, not the physics. The call, not the signal. The comfort, not the centuries of thought behind it. This project exists to slow that moment down &mdash; to make the invisible visible again.

## Why this matters

We live in a world built by curious minds.

Someone once looked at lightning and wondered. Someone watched a heartbeat and listened. Someone asked how a message could cross an ocean, how a machine could think, how a life could be saved by a device small enough to hold in a hand. Engineering begins in that kind of wonder.

There is something deeply spiritual about it: taking what nature offers, understanding its laws with humility, and using that understanding to serve life. Not to dominate the universe, but to participate in it. To build with care. To turn knowledge into relief, possibility, and connection.

That is why even a “small” project like this matters. A small project can be a doorway. It can remind someone that learning is not only for exams or jobs &mdash; it can be a way to meet reality more honestly.

## What you'll find

The site has five parts:

- **The Engineering story** &mdash; a reflection on how curiosity becomes creation, and why engineering is such a beautiful hobby and discipline.
- **Explore ECE** &mdash; a dedicated page on **Electronics & Communication Engineering**, the field that acts like the nervous system of modern civilization.
- **Subjects — choose your subject** &mdash; a dedicated page (separate from the home story, like Explore ECE) gathering all twelve courses below: search/filter the grid, see how each subject page works, and follow a suggested learning path. The home page's closing invitation band links here.
- **PTSP — Probability Theory &amp; Stochastic Processes** — an interactive course page covering all six units (probability, random variables, random vectors, random processes, stationarity &amp; correlation theory, and linear systems with random inputs): 96 syllabus topics with live labs — Bayes' theorem, entropy &amp; channel capacity, distribution playgrounds, the Central Limit Theorem, Shannon–Fano coding, Wiener–Khinchin, ergodicity, probability of error, an LTI-system simulator, and thermal/shot-noise calculations. Includes topic search and a persistent mastery checklist.
- **CVTT — Complex Variables &amp; Transformation Techniques** — a second interactive course page, opening with a prologue on *why* complex numbers and this mathematics are essential in ECE (phasors &amp; AC, I/Q modulation geometry, transforms turning calculus into algebra, stability as pole geography) — then six chapters: complex differentiation, complex integration (Cauchy &amp; residues), conformal mapping (incl. a live Smith chart), Laplace transform, inverse Laplace transform, and Z &amp; inverse Z transforms. 61 topics with live labs throughout.
- **The remaining ten subjects** — Signals &amp; Systems, Digital Electronics, Electronic Devices &amp; Circuits, Microprocessors &amp; Embedded Systems, EM Waves &amp; Antennas, Control Systems, DSP, VLSI, Communication Systems, and Computer Networks — each built in the same format: six units (~85 topics each), two hands-on labs per unit with the same visuals, topic search, a persistent mastery checklist and a six-question self-check. A shared engine (`labkit.js` + `course.js`) powers them all.

### The beauty of ECE

ECE is where invisible things become life-changing things.

It teaches us how electrons move, how signals carry meaning, how circuits decide, and how communication connects human beings across distance. Sensors become senses. Networks become nerves. Processors become thinking. Control systems become reflexes.

Because of ECE, life feels simpler, safer, and more possible:
- a voice reaches home,
- a diagnosis comes earlier,
- a vehicle responds in time,
- a village connects to the world,
- knowledge travels at the speed of need.

The miracle is quiet &mdash; and that quiet is worth understanding.

## A note on underestimating small projects

Not every meaningful thing has to be massive.

Sometimes a small page, a small idea, or a small build is enough to awaken a bigger question: *How does this work?* And that question can change a life. The greatest systems in the world began with someone willing to start small, stay curious, and keep building.

## Run locally

```bash
python3 -m http.server 8765 --directory docs
```

Then open http://127.0.0.1:8765/

### Adding a new ECE subject

The dedicated Subjects page (`docs/subjects.html`) is the subject gateway: one click on a card takes you to that
subject's page. The home page carries the Engineering story (no subject button in its hero);
a separate header **Explore Subjects** button — present on every page — and a closing
invitation band link to the gateway. To add a subject, create its page in `docs/` (following
`ptsp.html` / `cvtt.html`, or the shared `labkit.js` + `course.js` pattern
used by the ten newer subjects) and add **one entry** to the `SUBJECTS` registry
in `docs/subjects.js` with `status: 'live'` and its `href`. The gateway grid,
the header **Subjects** dropdown (present on every page), and the mobile menu
all update automatically. Still-empty subjects can be listed with
`status: 'soon'` and `href` omitted.

## Project structure

```text
docs/
  index.html   # The main Engineering tribute
  ece.html     # The ECE deep-dive page
  subjects.html # Dedicated 'Choose your subject' page (grid + how-it-works + learning path)
  ptsp.html    # PTSP interactive course (6 units, 96 topics, labs)
  styles.css   # Shared styles
  ptsp.css     # PTSP page styles (on top of styles.css)
  app.js       # Small interactions (shared)
  ptsp.js      # PTSP topic explorer, progress, search, quiz
  ptsp-labs.js # PTSP interactive labs & simulators
  cvtt.html    # CVTT interactive course (why-complex prologue + 6 chapters)
  cvtt.css     # CVTT page styles (on top of styles.css + ptsp.css)
  cvtt.js      # CVTT topic explorer, progress, search, quiz
  cvtt-labs.js # CVTT interactive labs & simulators
  signals.html … networks.html # The other ten subjects (6 units each)
  labkit.js    # Shared canvas/control helpers for the ten newer subjects
  course.js    # Shared topic explorer / progress / search / quiz engine
  course.css   # Small lab extras (LEDs, code blocks, verdicts)
  <slug>.js    # Per-subject COURSE data (topics + quiz) and its labs
  subjects.js  # Subject registry: subjects-page gateway + header dropdown (add subjects here)
  subjects.css # Subject gateway & dropdown styles
```

---

*Understand the universe. Build what didn't exist. Serve life with what you learn.*
