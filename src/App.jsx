import { useState, useEffect } from 'react';
import ParticlePortrait from './effects/ParticlePortrait';
import { useMotionEnabled, usePointerVars, useTilt, useRevealObserver } from './effects/motion';

const BASE = import.meta.env.BASE_URL;
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Calendar,
  Cpu,
  FlaskConical,
  Code2,
  BrainCircuit,
  Sparkles,
} from 'lucide-react';

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ['Building', 'About', 'Experience', 'Research', 'Projects', 'Contact'];

const EXPERIENCES = [
  {
    role: 'AI Research Engineer',
    company: 'Attentive.ai',
    period: 'Aug 2025 – Present',
    logo: `${BASE}attentive.jpg`,
    bullets: [
      'Development of advanced computer vision and algorithms to automate construction take-offs and extract data from blueprints, PDFs, and SVGs.',
      'Built algorithms to automate construction take-offs from blueprints and technical PDFs, including multimodal models integrating CV with NLP, OCR post-processing pipelines, SVG graphics analysis, and vector path algorithms for detecting and associating blueprint features and tags.',
    ],
    tags: ['Computer Vision', 'NLP', 'OCR', 'PyTorch'],
  },
  {
    role: 'Research Intern',
    company: 'KCDH, IIT Bombay',
    period: '2024 – 2025',
    logo: `${BASE}kcdh.jpg`,
    bullets: [
      'Deep learning model development for detecting ophthalmic diseases (Diabetic Retinopathy).',
    ],
    tags: ['Deep Learning', 'Medical AI', 'Transfer Learning'],
  },
  {
    role: 'AI Engineer (Internship)',
    company: 'BluSim Tech',
    period: 'May 2024 – July 2024',
    logo: `${BASE}blusim_logo.png`,
    bullets: [
      'Cepstrum analysis and development of SleepNet for Medical Sleep Pose estimation.',
    ],
    tags: ['Deep Learning', 'Signal Processing', 'PyTorch'],
    image: `${BASE}blusim_work.jpg`,
  },
  {
    role: 'Software Design Engineer — Student Tech Team',
    company: 'Rakshak, IIT Bombay',
    period: 'Jan 2023 – Jan 2024',
    logo: `${BASE}rakshak.gif`,
    bullets: [
      'Build computer vision models for object detection and classification for AUVSI SUAS competition.',
    ],
    tags: ['YOLOv8', 'SLAM', 'Segmentation'],
  },
  {
    role: 'Entrepreneurship in Residence',
    company: 'IDEAs, Desai Sethi Centre for Entrepreneurship',
    period: 'Jan – June 2025',
    logo: `${BASE}ideas.png`,
    bullets: [
      'Build an AI-based system for early detection of diabetic retinopathy from retinal images.',
    ],
    tags: ['Computer Vision', 'Healthcare AI', 'Startup'],
  },
];

const PROJECTS = [
  {
    title: 'Self-Driving Car in GTA San Andreas',
    desc: 'RL agent trained on pure visual input. Custom reward via pixel motion, edge detection & steering smoothness. Reward hacking led to pivoting to supervised learning with ResNet-18 — achieving stable 45–60s autonomous drives.',
    tags: ['Reinforcement Learning', 'ResNet-18', 'Computer Vision'],
    image: `${BASE}gta1.jpg`,
    featured: true,
  },
  {
    title: 'Brain Tumor Detection',
    desc: 'MobileNet with transfer learning achieving 93.72% accuracy on MRI scans. Deployed via Gradio for interactive inference.',
    tags: ['MobileNet', 'Transfer Learning', 'Medical AI'],
    image: `${BASE}brain_tumor.png`,
  },
  {
    title: 'Conformal Time-Series Forecasting',
    desc: 'Benchmarked CF-RNN vs MQ-RNN vs DP-RNN for uncertainty estimation in sequential prediction tasks.',
    tags: ['Conformal Prediction', 'RNN', 'Uncertainty'],
    image: `${BASE}conformal_timeseries.png`,
  },
  {
    title: 'Hybrid Customer Churn Prediction',
    desc: 'In-depth analysis on a telecom churn dataset. Built hybrid models combining decision trees with logistic regression and SVM — achieving strong AUC scores and optimized performance metrics.',
    tags: ['Decision Trees', 'SVM', 'Logistic Regression', 'AUC'],
    image: `${BASE}churn.png`,
  },
  {
    title: 'SoftRank — Learning to Rank',
    desc: 'SoftRank optimization improving NDCG 0.52 → 0.56 on a document ranking benchmark.',
    tags: ['Ranking', 'Optimization'],
    image: `${BASE}ranking.png`,
  },
  {
    title: 'DC-GAN Image Generation',
    desc: 'Deep convolutional GAN trained from scratch for high-fidelity synthetic image generation.',
    tags: ['DC-GAN', 'Generative AI', 'PyTorch'],
    image: `${BASE}dcgan.png`,
  },
];

const SKILLS = {
  'AI / ML': ['PyTorch', 'TensorFlow', 'CNNs', 'Transformers', 'Reinforcement Learning', 'GANs', 'LLMs'],
  'Programming': ['Python', 'C++', 'CUDA', 'SQL'],
  'Web & Systems': ['React', 'Node.js', 'REST APIs'],
  'Tools': ['Arduino', 'Gazebo', 'ROS', 'Git', 'Docker'],
};

const COURSES = [
  { name: 'Deep Learning — Theory and Practice', code: 'IE 643' },
  { name: 'Machine Learning: Principles and Techniques', code: 'IE 506' },
  { name: 'Medical Image Computing', code: 'CS 736' },
  { name: 'Online Machine Learning and Bandit Algorithms', code: 'IE 617' },
  { name: 'Probability and Stochastic Processes I', code: 'IE 621' },
  { name: 'R & D Project', code: 'DH 307' },
  { name: 'Simulation Modeling and Analysis', code: 'IE 630' },
  { name: 'Technology Venture Creation', code: 'ENT 602' },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Over the hero the bar sits on a half-dark backdrop, so near-black type would
  // vanish on the left. Go solid dark there; swap to cream once past the hero.
  const dark = !scrolled;

  // The bar reads as the reactor console header: shielded dark over the hero,
  // and a lit instrument strip once you descend past it.
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
      dark
        ? 'bg-[#05080D] border-[#1B2836]'
        : 'bg-[#080D15]/95 backdrop-blur-md border-[#2BC6F0]/30 shadow-[0_1px_20px_rgba(43,198,240,0.14)]'
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <Trefoil size={17} className="text-[#2BC6F0] spin-slow" />
          <span className="font-mono text-sm font-bold tracking-[0.2em] text-[#E6EDF3] group-hover:text-[#2BC6F0] transition-colors">
            JP
          </span>
        </a>

        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV_LINKS.map((link, i) => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="group font-mono text-[11px] uppercase tracking-[0.16em] text-[#8CA0B3] hover:text-[#2BC6F0] transition-colors">
              <span className="text-[#3A4C5E] group-hover:text-[#2BC6F0]/60 mr-1.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/Jai-priyadarshi" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            className="text-[#5C6E80] hover:text-[#2BC6F0] transition-colors"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/jai-priyadarshi-b78867223/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
            className="text-[#5C6E80] hover:text-[#2BC6F0] transition-colors"><Linkedin size={17} /></a>
          <a href="mailto:jai98834@gmail.com"
            className="hidden md:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]
                       text-[#05080D] bg-[#2BC6F0] px-4 py-2
                       hover:shadow-[0_0_22px_rgba(43,198,240,0.6)] transition-shadow">
            <Mail size={12} /> Contact
          </a>
          <button aria-label="Toggle menu"
            className="md:hidden text-[#8CA0B3] hover:text-[#2BC6F0] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#05080D] border-t border-[#1B2836] px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((link, i) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8CA0B3] hover:text-[#2BC6F0] py-1 transition-colors">
              <span className="text-[#3A4C5E] mr-2">{String(i + 1).padStart(2, '0')}</span>{link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero({ motion }) {
  const rootRef = usePointerVars(motion);
  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative min-h-screen overflow-hidden pt-16 flex flex-col"
    >
      {/* ---- Split backdrop: dark left, cream right (lg+) ------------------- */}
      {/* Two flanking columns need ~1024px to clear the portrait — below that the
          copy stacks, so a vertical split would slice every paragraph in half.
          Go solid dark under lg and light the type accordingly. */}
      {/* SHIELDED (left) vs IRRADIATED (right) — the split now carries the theme */}
      <div className="absolute inset-0 bg-[#05080D] lg:hidden" aria-hidden="true" />
      <div className="absolute inset-0 hidden lg:grid grid-cols-2" aria-hidden="true">
        <div className="bg-[#05080D] reactor-grid" />
        <div className="bg-[#E6EDF3]" />
      </div>
      <div className="absolute inset-0 scanlines pointer-events-none" aria-hidden="true" />
      {/* the seam glows — containment boundary */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 hidden lg:block
                   bg-gradient-to-b from-transparent via-[#2BC6F0] to-transparent opacity-70
                   shadow-[0_0_18px_2px_rgba(43,198,240,0.45)]"
      />

      {/* ---- The face ------------------------------------------------------ */}
      {/* under lg: normal flow above the copy · lg+: bleeds off the bottom */}
      <div className="relative z-[1] mt-1 flex justify-center pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-[6vh] lg:mt-0">
        <div className="par-face">
          <div className="relative hero-face-mask hero-rise h-[30vh] sm:h-[34vh] lg:h-[62vh] xl:h-[76vh] aspect-[1100/1338]">
            {/* right half — as shot */}
            <img
              src={`${BASE}hero-face.webp`}
              alt="Jai Priyadarshi"
              className="absolute inset-0 h-full w-full object-cover hero-clip-right fold-r"
            />
            {/* left half — same pixels, driven into shadow */}
            <img
              src={`${BASE}hero-face.webp`}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover hero-clip-left fold-l
                         [filter:brightness(0.52)_contrast(1.3)]"
            />
            {/* deepen the shadow side so it settles into the dark panel */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hero-clip-left fold-l bg-[#05080D]/50"
            />
            {/* the shadow half, re-sampled as drifting points. Shares the exact
                box and fold of the left image, so the field stays registered
                to the face as the plane turns. */}
            <ParticlePortrait
              src={`${BASE}hero-face.webp`}
              enabled={motion}
              className="absolute inset-0 h-full w-full fold-l"
            />
          </div>
        </div>
      </div>

      {/* ---- Name plate — above the hairline, so it never fights the face --- */}
      <div className="relative z-10 pt-7 md:pt-9 px-6">
        <div className="par-name flex flex-col items-center gap-2">
          {/* two stacked copies, each clipped to its half — the block is centred,
              so its 50% lands on the same seam the face is split on */}
          <h1 className="relative inline-block text-sm lg:text-base font-extrabold uppercase tracking-[0.32em] leading-none">
            <span className="text-[#E6EDF3]">Jai Priyadarshi</span>
            {/* the dark half only exists where the light panel does — lg+ */}
            <span aria-hidden="true" className="absolute inset-0 hidden lg:block text-[#08111A] hero-clip-right">
              Jai Priyadarshi
            </span>
          </h1>
          <p className="flex items-center gap-2 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-[#7D8FA1]">
            <Led tone="cherenkov" />
            <MapPin size={10} className="text-[#2BC6F0]" />
            IIT Bombay
            <span className="text-[#2BC6F0]">//</span>
            Founder, GeoLayer
          </p>
        </div>
      </div>

      {/* ---- Flanking copy -------------------------------------------------- */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="par-copy w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-y-10 lg:gap-x-8">
          {/* FOUNDER — shielded side */}
          <div className="lg:pr-[8vw] xl:pr-[14vw] text-center lg:text-left">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#2BC6F0] mb-4">
              CH.01 &nbsp;/&nbsp; Shielded
            </p>
            <h2 className="text-5xl xl:text-7xl font-extrabold tracking-tight text-[#E6EDF3] leading-none">
              F<span className="text-[#2BC6F0] glow-cherenkov">o</span>under
            </h2>
            <p className="mt-5 text-[#8CA0B3] leading-relaxed text-sm lg:text-base max-w-xs mx-auto lg:mx-0">
              Building <span className="font-semibold text-[#E6EDF3]">GeoLayer</span> —
              Palantir for sub-surface intelligence.
            </p>
            <a
              href="#building"
              className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]
                         text-[#8CE2FF] border border-[#2BC6F0]/40 px-5 py-3
                         hover:bg-[#2BC6F0] hover:text-[#05080D] hover:shadow-[0_0_24px_rgba(43,198,240,0.45)]
                         transition-all group"
            >
              What I'm building
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* RESEARCHER — irradiated side on lg+, dark-surface below */}
          <div className="lg:pl-[8vw] xl:pl-[14vw] text-center lg:text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#2BC6F0] lg:text-[#0A6E8C] mb-4">
              Irradiated &nbsp;/&nbsp; CH.02
            </p>
            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#E6EDF3] lg:text-[#08111A] leading-none whitespace-nowrap">
              <span className="text-[#2BC6F0] lg:text-[#0A6E8C]">&lt;</span>Researcher<span className="text-[#2BC6F0] lg:text-[#0A6E8C]">&nbsp;/&gt;</span>
            </h2>
            <p className="mt-5 text-[#8CA0B3] lg:text-[#41525F] leading-relaxed text-sm lg:text-base max-w-xs mx-auto lg:ml-auto lg:mr-0">
              Building computer vision models and LLM systems for
              construction tech &amp; healthtech.
            </p>
            <a
              href="#research"
              className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]
                         text-[#05080D] bg-[#2BC6F0] px-5 py-3
                         hover:shadow-[0_0_28px_rgba(43,198,240,0.6)] hover:brightness-110
                         transition-all group"
            >
              Read the research
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* ---- Footer rail — pushed into the corners, clear of the portrait --- */}
      <div className="relative z-10 pb-7 md:pb-9 px-6 md:px-10 flex items-end justify-between">
        <div className="flex items-center gap-5">
          <a href="https://github.com/Jai-priyadarshi" target="_blank" rel="noopener noreferrer"
            aria-label="GitHub" className="text-[#5C6E80] hover:text-[#2BC6F0] transition-colors">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/jai-priyadarshi-b78867223/" target="_blank" rel="noopener noreferrer"
            aria-label="LinkedIn" className="text-[#5C6E80] hover:text-[#2BC6F0] transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="mailto:jai98834@gmail.com" aria-label="Email"
            className="text-[#5C6E80] hover:text-[#2BC6F0] transition-colors">
            <Mail size={18} />
          </a>
        </div>

        <a href="#building"
          className="hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em]
                     text-[#5C6E80] hover:text-[#2BC6F0] lg:hover:text-[#0A6E8C] transition-colors">
          Descend
          <span className="block w-8 h-px bg-current" />
        </a>
      </div>
    </section>
  );
}

// ─── DESIGN SYSTEM ───────────────────────────────────────────────────────────
// The hero is a hard split: #111317 against #FEFCF8, amber accent, extrabold
// display type, hairline rules. Every section below alternates between those two
// surfaces so the split reads as the spine of the whole page.

/** The radiation trefoil, drawn rather than imported so it inherits currentColor. */
function Trefoil({ size = 14, className = '' }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true" fill="currentColor">
      <circle cx="50" cy="50" r="11" />
      {[0, 120, 240].map((deg) => (
        <path key={deg} transform={`rotate(${deg} 50 50)`}
          d="M50 6 A44 44 0 0 1 88 28 L61 43 A13 13 0 0 0 50 37 Z" />
      ))}
    </svg>
  );
}

function Led({ tone = 'isotope', className = '' }) {
  return <span aria-hidden="true" className={`led ${tone === 'cherenkov' ? 'led-cherenkov' : ''} ${className}`} />;
}

const TONE = {
  dark: {
    surface: 'bg-[#080D15]',
    eyebrow: 'text-[#2BC6F0]',
    title:   'text-[#E6EDF3]',
    body:    'text-[#7D8FA1]',
    strong:  'text-[#CBD8E4]',
    rule:    'border-[#1B2836]',
    hover:   'hover:bg-[#2BC6F0]/[0.045]',
    chip:    'border-[#1B2836] text-[#8CA0B3] bg-[#0E1620]',
    accent:  'text-[#2BC6F0]',
    mono:    'text-[#5C6E80]',
  },
  light: {
    surface: 'bg-[#E6EDF3]',
    eyebrow: 'text-[#0A6E8C]',
    title:   'text-[#08111A]',
    body:    'text-[#41525F]',
    strong:  'text-[#08111A]',
    rule:    'border-[#B9C7D3]',
    hover:   'hover:bg-[#08111A]/[0.03]',
    chip:    'border-[#B9C7D3] text-[#41525F] bg-white/60',
    accent:  'text-[#0A6E8C]',
    mono:    'text-[#6C7C89]',
  },
};

function Section({ id, tone = 'light', grid = false, className = '', children }) {
  const dark = tone === 'dark';
  return (
    <section
      id={id}
      className={`relative ${TONE[tone].surface} ${dark ? 'scanlines' : ''} py-24 md:py-32 ${className}`}
    >
      {grid && dark && <div className="absolute inset-0 reactor-grid pointer-events-none" aria-hidden="true" />}
      <div className="relative max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}

/** Section headers read as instrument-panel labels: channel number, trefoil,
 *  legend, and a live status lamp. */
function SectionHeader({ index, eyebrow, title, tone = 'light', lead, status = 'ACTIVE' }) {
  const t = TONE[tone];
  return (
    <div data-reveal className={`border-t ${t.rule} pt-5 mb-14 md:mb-20`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className={`font-mono text-[11px] tracking-widest ${t.accent}`}>[{index}]</span>
        <Trefoil size={13} className={`${t.accent} spin-slow`} />
        <span className={`font-mono text-[11px] uppercase tracking-[0.28em] ${t.eyebrow}`}>{eyebrow}</span>
        <span className="flex items-center gap-2 ml-auto">
          <Led />
          <span className={`font-mono text-[10px] tracking-[0.2em] ${t.mono}`}>{status}</span>
        </span>
      </div>
      <h2 className={`mt-5 text-4xl md:text-6xl font-extrabold tracking-tight leading-[0.95] ${t.title}`}>
        {title}
      </h2>
      {lead && <p className={`mt-6 max-w-xl text-base md:text-lg leading-relaxed ${t.body}`}>{lead}</p>}
    </div>
  );
}

function Chip({ children, tone = 'light' }) {
  return (
    <span className={`font-mono text-[10px] uppercase tracking-wider border px-2.5 py-1 ${TONE[tone].chip}`}>
      {children}
    </span>
  );
}

/** A labelled instrument reading. */
function Readout({ label, value, tone = 'dark' }) {
  const t = TONE[tone];
  return (
    <div className={`border-b ${t.rule} py-4`}>
      <p className={`font-mono text-[10px] uppercase tracking-[0.22em] ${t.accent}`}>{label}</p>
      <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{value}</p>
    </div>
  );
}

function HazardRule() {
  return <div className="hazard-rule" aria-hidden="true" />;
}

function Building() {
  const t = TONE.dark;
  return (
    <Section id="building" tone="dark" grid>
      <SectionHeader
        index="01"
        eyebrow="Primary system"
        status="ONLINE"
        title={<>Geo<span className="text-[#2BC6F0] glow-cherenkov">Layer</span></>}
        tone="dark"
        lead="Palantir for sub-surface intelligence — turning decades of geotechnical paperwork into a queryable model of the ground beneath a site."
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7 space-y-5">
          <p className={`text-lg md:text-xl leading-relaxed ${t.strong}`}>
            Every site investigation ends the same way: a PDF of borehole logs that
            nobody can query. GeoLayer reads those logs, structures what's in them,
            and makes the result usable — as data, not paper.
          </p>
          <p className={`leading-relaxed ${t.body}`}>
            Vision models and LLMs do the extraction; the platform handles the
            engineering around them — corrections, exports to the formats the
            industry already runs on, and a field app for capturing new data at
            the drill rig.
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            {['Computer Vision', 'LLM Extraction', 'Geotechnical', 'Django', 'React', 'AWS'].map(x => (
              <Chip key={x} tone="dark">{x}</Chip>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className={`brackets border-t ${t.rule} px-4`}>
            {[
              { k: 'Extraction', v: 'Borehole logs and site reports → structured records' },
              { k: 'Corrections', v: 'Standards-based processing applied to raw field data' },
              { k: 'Export',     v: 'Out to the formats engineers already work in' },
              { k: 'Field app',  v: 'Capture at the rig, synced back to the platform' },
            ].map(({ k, v }) => (
              <Readout key={k} label={k} value={v} tone="dark" />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function About() {
  const t = TONE.light;
  return (
    <Section id="about" tone="light">
      <SectionHeader index="02" eyebrow="Operator" status="LOGGED" title="About" tone="light" />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7 space-y-6">
          <p className={`text-xl md:text-2xl leading-snug font-medium ${t.strong}`}>
            I build deep-tech that has to survive contact with the real world —
            computer vision and LLM systems for construction tech and healthtech.
          </p>
          <p className={`leading-relaxed ${t.body}`}>
            My work spans computer vision, multimodal AI, reinforcement learning and
            signal processing, always with an eye on deployment and measurable impact.
            Currently building CV systems for the construction industry at{' '}
            <span className={`font-semibold ${t.accent}`}>Attentive.ai</span> — parsing
            blueprints and technical drawings through multimodal pipelines.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className={`border-t ${t.rule} pt-6`}>
            <div className="flex items-start gap-4">
              <img src={`${BASE}iitb_logo.png`} alt="IIT Bombay" className="w-11 h-11 object-contain flex-shrink-0" />
              <div>
                <p className={`font-bold ${t.strong}`}>IIT Bombay <span className={t.accent}>'25</span></p>
                <p className={`text-sm mt-1 ${t.body}`}>B.Tech, Metallurgical Engineering &amp; Materials Science</p>
                <p className={`text-sm ${t.mono}`}>Minor in Artificial Intelligence &amp; Data Science</p>
              </div>
            </div>
          </div>

          <div className={`border-t ${t.rule} mt-6 pt-6`}>
            <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${t.eyebrow}`}>Recognition</p>
            <p className={`mt-3 text-sm ${t.body}`}>
              <span className={`font-semibold ${t.strong}`}>All India Rank 5</span> — Sarvgyan
              National Scholarship Test
            </p>
          </div>

          <div className={`border-t ${t.rule} mt-6 pt-6`}>
            <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${t.eyebrow}`}>Stack</p>
            <div className="mt-4 space-y-3">
              {Object.entries(SKILLS).map(([group, items]) => (
                <div key={group}>
                  <p className={`font-mono text-[10px] uppercase tracking-wider ${t.mono}`}>{group}</p>
                  <p className={`mt-1 text-sm ${t.body}`}>{items.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Experience() {
  const t = TONE.dark;
  return (
    <Section id="experience" tone="dark">
      <SectionHeader index="03" eyebrow="Operations log" status="ARCHIVE" title="Experience" tone="dark" />

      <div className={`border-t ${t.rule}`}>
        {EXPERIENCES.map((exp, i) => (
          <div
            key={i}
            data-reveal
            className={`grid lg:grid-cols-12 gap-4 lg:gap-10 py-9 border-b ${t.rule} ${t.hover} transition-colors -mx-4 px-4`}
          >
            {/* rail — when + where */}
            <div className="lg:col-span-4">
              <p className={`font-mono text-xs ${t.accent} flex items-center gap-2`}>
                <Calendar size={11} /> {exp.period}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-white/95 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img src={exp.logo} alt="" className="w-6 h-6 object-contain" />
                </span>
                <p className={`text-sm font-medium ${t.strong}`}>{exp.company}</p>
              </div>
            </div>

            {/* what */}
            <div className="lg:col-span-8">
              <h3 className={`text-xl md:text-2xl font-bold tracking-tight ${t.title}`}>{exp.role}</h3>
              <ul className="mt-3 space-y-2">
                {exp.bullets.map((b, j) => (
                  <li key={j} className={`text-sm leading-relaxed flex gap-3 ${t.body}`}>
                    <span className={`${t.accent} flex-shrink-0`}>—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map(x => <Chip key={x} tone="dark">{x}</Chip>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Research() {
  const t = TONE.light;
  return (
    <Section id="research" tone="light">
      <SectionHeader index="04" eyebrow="Instrumentation" status="R&amp;D" title="Research" tone="light" />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* plates */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-2">
          {[
            { src: `${BASE}glove3.jpg`, label: 'Design sketch' },
            { src: `${BASE}glove2.jpg`, label: 'Arduino setup' },
            { src: `${BASE}glove1.jpg`, label: '3D CAD model' },
            { src: `${BASE}glove5.jpg`, label: 'Smart glove' },
          ].map(({ src, label }) => (
            <figure key={label} className="relative overflow-hidden aspect-square bg-stone-100 group">
              <img src={src} alt={label}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-500" />
              <figcaption className="absolute inset-x-0 bottom-0 p-2 text-[10px] font-semibold uppercase tracking-wider text-white bg-gradient-to-t from-black/70 to-transparent pt-8">
                {label}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* spec */}
        <div className="lg:col-span-6">
          <p className={`text-[11px] font-bold uppercase tracking-[0.28em] ${t.eyebrow}`}>R&amp;D project</p>
          <h3 className={`mt-4 text-2xl md:text-3xl font-extrabold tracking-tight leading-tight ${t.title}`}>
            Smart Gloves for Sign Language Recognition
          </h3>
          <p className={`mt-4 leading-relaxed ${t.body}`}>
            Assistive wearable enabling real-time sign language recognition using PVDF
            piezoelectric sensors and a hybrid deep learning model.
          </p>

          <div className={`mt-8 border-t ${t.rule}`}>
            {[
              { label: 'Sensor',     detail: 'PVDF piezoelectric for gesture capture' },
              { label: 'Hardware',   detail: 'Arduino real-time signal acquisition' },
              { label: 'Processing', detail: 'Moving-window signal analysis' },
              { label: 'Model',      detail: 'Hybrid LSTM + Transformer' },
            ].map(({ label, detail }) => (
              <div key={label} className={`flex gap-5 py-3.5 border-b ${t.rule}`}>
                <span className={`font-mono text-[10px] uppercase tracking-wider w-24 flex-shrink-0 pt-1 ${t.accent}`}>
                  {label}
                </span>
                <span className={`text-sm ${t.body}`}>{detail}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {['PVDF Sensors', 'LSTM', 'Transformer', 'Arduino', 'Signal Processing'].map(x => (
              <Chip key={x} tone="light">{x}</Chip>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function ProjectCard({ project, n, motion }) {
  const t = TONE.dark;
  const tiltRef = useTilt(motion, { max: 6 });
  // Reveal and tilt each want to own `transform`, so they get separate nodes:
  // the wrapper animates in on scroll, the inner card handles the pointer.
  return (
    <div data-reveal className="h-full">
    <article ref={tiltRef} className="group h-full flex flex-col will-change-transform">
      {project.image ? (
        <div className="overflow-hidden mb-5 aspect-[16/10]">
          <img src={project.image} alt={project.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-500" />
        </div>
      ) : (
        <div className={`w-10 h-10 border ${t.rule} flex items-center justify-center ${t.accent} mb-5`}>
          {project.icon}
        </div>
      )}
      <p className={`font-mono text-[10px] ${t.mono}`}>{String(n).padStart(2, '0')}</p>
      <h3 className={`mt-2 font-bold leading-snug ${t.title}`}>{project.title}</h3>
      <p className={`mt-2 text-sm leading-relaxed flex-1 ${t.body}`}>{project.desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map(x => <Chip key={x} tone="dark">{x}</Chip>)}
      </div>
    </article>
    </div>
  );
}

function Projects({ motion }) {
  const t = TONE.dark;
  const [featured, ...rest] = PROJECTS;
  const featuredRef = useTilt(motion, { max: 4 });
  return (
    <Section id="projects" tone="dark">
      <SectionHeader index="05" eyebrow="Test assemblies" status="ARCHIVE" title="Projects" tone="dark" />

      {/* featured */}
      <div className={`border-t ${t.rule} pt-8 mb-16 grid lg:grid-cols-12 gap-8 lg:gap-14 items-center`}>
        <div ref={featuredRef} className="lg:col-span-7 overflow-hidden group will-change-transform">
          <img src={featured.image} alt={featured.title}
            className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
        </div>
        <div className="lg:col-span-5">
          <p className={`text-[11px] font-bold uppercase tracking-[0.28em] ${t.eyebrow}`}>Featured</p>
          <h3 className={`mt-4 text-2xl md:text-3xl font-extrabold tracking-tight leading-tight ${t.title}`}>
            {featured.title}
          </h3>
          <p className={`mt-4 text-sm leading-relaxed ${t.body}`}>{featured.desc}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {featured.tags.map(x => <Chip key={x} tone="dark">{x}</Chip>)}
          </div>
        </div>
      </div>

      {/* the rest */}
      <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 border-t ${t.rule} pt-10`}>
        {rest.map((p, i) => (
          <ProjectCard key={p.title} project={p} n={i + 2} motion={motion} />
        ))}
      </div>
    </Section>
  );
}

function Coursework() {
  const t = TONE.light;
  return (
    <Section id="coursework" tone="light">
      <SectionHeader index="06" eyebrow="Fuel assembly" status="SPENT" title="Coursework" tone="light" />
      {/* Element cells: the code reads as a symbol, the title fills the cell.
          Height follows content — a forced square left most of the box empty. */}
      <div data-reveal className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#B9C7D3]">
        {COURSES.map((c, i) => {
          const [dept, num] = c.code.split(' ');
          return (
            <div
              key={c.code}
              className="group relative bg-[#F2F6F9] hover:bg-white px-5 py-5 flex flex-col
                         transition-colors duration-200"
            >
              {/* hover accent bar */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-full w-[2px] bg-[#0A6E8C] scale-y-0 group-hover:scale-y-100
                           origin-top transition-transform duration-300"
              />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className={`block font-mono text-3xl font-bold leading-none tracking-tight ${t.title}`}>
                    {dept}
                  </span>
                  <span className={`block mt-1 font-mono text-base ${t.accent}`}>{num}</span>
                </div>
                <span className={`font-mono text-[10px] ${t.mono} pt-1`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <span className={`mt-4 pt-3 border-t ${t.rule} text-[12px] leading-snug ${t.body}`}>
                {c.name}
              </span>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Contact() {
  const t = TONE.dark;
  const LINKS = [
    { label: 'Email',    value: 'jai98834@gmail.com', href: 'mailto:jai98834@gmail.com', Icon: Mail, external: false },
    { label: 'GitHub',   value: 'Jai-priyadarshi',    href: 'https://github.com/Jai-priyadarshi', Icon: Github, external: true },
    { label: 'LinkedIn', value: 'jaipriyadarshi',     href: 'https://www.linkedin.com/in/jai-priyadarshi-b78867223/', Icon: Linkedin, external: true },
  ];
  return (
    <Section id="contact" tone="dark">
      <SectionHeader
        index="07"
        eyebrow="Comms channel"
        status="OPEN"
        title={<>Let's build<br /><span className="text-[#2BC6F0] glow-cherenkov">something critical.</span></>}
        tone="dark"
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <p className={`text-lg leading-relaxed ${t.body}`}>
            Open to research collaborations, founding-team conversations,
            and anything at the edge of vision, language and the physical world.
          </p>
        </div>

        <div className={`lg:col-span-7 border-t ${t.rule}`}>
          {LINKS.map(({ label, value, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`group flex items-center justify-between gap-6 py-6 border-b ${t.rule} ${t.hover} transition-colors -mx-4 px-4`}
            >
              <div className="flex items-center gap-5 min-w-0">
                <Icon size={18} className={`${t.mono} group-hover:text-[#2BC6F0] transition-colors flex-shrink-0`} />
                <div className="min-w-0">
                  <p className={`font-mono text-[10px] uppercase tracking-[0.22em] ${t.mono}`}>{label}</p>
                  <p className={`mt-1 text-base md:text-lg font-medium truncate ${t.title}`}>{value}</p>
                </div>
              </div>
              {external
                ? <ExternalLink size={16} className={`${t.mono} group-hover:text-[#2BC6F0] transition-colors flex-shrink-0`} />
                : <ArrowRight size={16} className={`${t.mono} group-hover:text-[#2BC6F0] group-hover:translate-x-1 transition-all flex-shrink-0`} />}
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#05080D]">
      <HazardRule />
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="flex items-center gap-3">
          <Trefoil size={14} className="text-[#2BC6F0] spin-slow" />
          <span className="text-[#CBD8E4] font-semibold text-sm">Jai Priyadarshi</span>
          <span className="font-mono text-[10px] text-[#5C6E80]">{new Date().getFullYear()}</span>
        </p>
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C6E80]">
          <Led />
          Founder, GeoLayer <span className="text-[#2BC6F0]">//</span> IIT Bombay
        </p>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const motion = useMotionEnabled();
  useRevealObserver();
  return (
    <div className="min-h-screen font-sans">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero motion={motion} />
      <HazardRule />
      <Building />
      <About />
      <Experience />
      <Research />
      <Projects motion={motion} />
      <Coursework />
      <HazardRule />
      <Contact />
      <Footer />
    </div>
  );
}
