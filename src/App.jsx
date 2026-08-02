import { useState, useEffect } from 'react';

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

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      dark ? 'bg-[#111317]' : 'bg-[#FEFCF8]/95 backdrop-blur-md shadow-sm border-b border-stone-200/60'
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className={`font-bold text-lg tracking-tight transition-colors ${
          dark ? 'text-white hover:text-amber-400' : 'text-stone-900 hover:text-amber-700'
        }`}>
          JP
        </a>

        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className={`text-sm font-medium transition-colors ${
                dark ? 'text-stone-300 hover:text-white' : 'text-stone-500 hover:text-stone-900'
              }`}>
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/Jai-priyadarshi" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            className={`transition-colors ${dark ? 'text-stone-400 hover:text-white' : 'text-stone-400 hover:text-stone-700'}`}><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/jai-priyadarshi-b78867223/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
            className={`transition-colors ${dark ? 'text-stone-400 hover:text-white' : 'text-stone-400 hover:text-stone-700'}`}><Linkedin size={17} /></a>
          <a href="mailto:jai98834@gmail.com"
            className={`hidden md:inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
              dark ? 'text-stone-900 bg-amber-400 hover:bg-amber-300' : 'text-amber-800 bg-amber-100 hover:bg-amber-200'
            }`}>
            <Mail size={12} /> Get in touch
          </a>
          <button aria-label="Toggle menu"
            className={`md:hidden transition-colors ${dark ? 'text-stone-300 hover:text-white' : 'text-stone-500 hover:text-stone-900'}`}
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={`md:hidden px-6 py-5 flex flex-col gap-4 ${
          dark ? 'bg-[#111317] border-t border-white/10' : 'bg-[#FEFCF8] border-t border-stone-100'
        }`}>
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium py-1 transition-colors ${
                dark ? 'text-stone-300 hover:text-white' : 'text-stone-600 hover:text-stone-900'
              }`}>{link}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-16 flex flex-col"
    >
      {/* ---- Split backdrop: dark left, cream right (lg+) ------------------- */}
      {/* Two flanking columns need ~1024px to clear the portrait — below that the
          copy stacks, so a vertical split would slice every paragraph in half.
          Go solid dark under lg and light the type accordingly. */}
      <div className="absolute inset-0 bg-[#111317] lg:hidden" aria-hidden="true" />
      <div className="absolute inset-0 hidden lg:grid grid-cols-2" aria-hidden="true">
        <div className="bg-[#111317]" />
        <div className="bg-[#FEFCF8]" />
      </div>
      {/* hairline down the seam */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 hidden lg:block bg-gradient-to-b from-transparent via-stone-400/30 to-transparent"
      />

      {/* ---- The face ------------------------------------------------------ */}
      {/* under lg: normal flow above the copy · lg+: bleeds off the bottom */}
      <div className="relative z-[1] mt-1 flex justify-center pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-[6vh] lg:mt-0">
        <div className="relative hero-face-mask hero-rise h-[30vh] sm:h-[34vh] lg:h-[62vh] xl:h-[76vh] aspect-[1100/1338]">
          {/* right half — as shot */}
          <img
            src={`${BASE}hero-face.webp`}
            alt="Jai Priyadarshi"
            className="absolute inset-0 h-full w-full object-cover hero-clip-right"
          />
          {/* left half — same pixels, driven into shadow */}
          <img
            src={`${BASE}hero-face.webp`}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover hero-clip-left
                       [filter:brightness(0.52)_contrast(1.3)]"
          />
          {/* deepen the shadow side so it settles into the dark panel */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hero-clip-left bg-[#111317]/45"
          />
        </div>
      </div>

      {/* ---- Name plate — above the hairline, so it never fights the face --- */}
      <div className="relative z-10 pt-7 md:pt-9 px-6">
        <div className="flex flex-col items-center gap-2">
          {/* two stacked copies, each clipped to its half — the block is centred,
              so its 50% lands on the same seam the face is split on */}
          <h1 className="relative inline-block text-sm lg:text-base font-extrabold uppercase tracking-[0.32em] leading-none">
            <span className="text-white">Jai Priyadarshi</span>
            {/* the dark half only exists where the cream panel does — lg+ */}
            <span aria-hidden="true" className="absolute inset-0 hidden lg:block text-stone-900 hero-clip-right">
              Jai Priyadarshi
            </span>
          </h1>
          <p className="flex items-center gap-1.5 text-[11px] md:text-xs text-stone-400 tracking-wide">
            <MapPin size={11} className="text-amber-500" />
            IIT Bombay · Founder, GeoLayer
          </p>
        </div>
      </div>

      {/* ---- Flanking copy -------------------------------------------------- */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-y-10 lg:gap-x-8">
          {/* FOUNDER — dark side */}
          <div className="lg:pr-[8vw] xl:pr-[14vw] text-center lg:text-left">
            <h2 className="text-5xl xl:text-7xl font-extrabold tracking-tight text-white leading-none">
              F<span className="text-amber-400">o</span>under
            </h2>
            <p className="mt-5 text-stone-300/90 leading-relaxed text-sm lg:text-base max-w-xs mx-auto lg:mx-0">
              Building <span className="font-semibold text-white">GeoLayer</span> —
              Palantir for sub-surface intelligence.
            </p>
            <a
              href="#building"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white/90
                         border border-white/25 rounded-full px-5 py-2.5
                         hover:bg-white hover:text-stone-900 transition-colors group"
            >
              What I'm building
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* RESEARCHER — light side on lg+, dark-surface below */}
          <div className="lg:pl-[8vw] xl:pl-[14vw] text-center lg:text-right">
            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white lg:text-stone-900 leading-none whitespace-nowrap">
              <span className="text-amber-500 lg:text-amber-600">&lt;</span>Researcher<span className="text-amber-500 lg:text-amber-600">&nbsp;/&gt;</span>
            </h2>
            <p className="mt-5 text-stone-300/90 lg:text-stone-600 leading-relaxed text-sm lg:text-base max-w-xs mx-auto lg:ml-auto lg:mr-0">
              Building computer vision models and LLM systems for
              construction tech &amp; healthtech.
            </p>
            <a
              href="#research"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold
                         text-stone-900 bg-white hover:bg-amber-400
                         lg:text-white lg:bg-stone-900 lg:hover:bg-amber-700
                         rounded-full px-5 py-2.5 transition-colors group"
            >
              Read the research
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* ---- Footer rail — pushed into the corners, clear of the portrait --- */}
      <div className="relative z-10 pb-7 md:pb-9 px-6 md:px-10 flex items-end justify-between">
        <div className="flex items-center gap-5">
          <a href="https://github.com/Jai-priyadarshi" target="_blank" rel="noopener noreferrer"
            aria-label="GitHub" className="text-stone-500 hover:text-amber-400 transition-colors">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/jai-priyadarshi-b78867223/" target="_blank" rel="noopener noreferrer"
            aria-label="LinkedIn" className="text-stone-500 hover:text-amber-400 transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="mailto:jai98834@gmail.com" aria-label="Email"
            className="text-stone-500 hover:text-amber-400 transition-colors">
            <Mail size={18} />
          </a>
        </div>

        <a href="#about"
          className="hidden sm:flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]
                     text-stone-500 hover:text-white lg:hover:text-stone-800 transition-colors">
          Scroll
          <span className="block w-8 h-px bg-stone-400" />
        </a>
      </div>
    </section>
  );
}

// ─── DESIGN SYSTEM ───────────────────────────────────────────────────────────
// The hero is a hard split: #111317 against #FEFCF8, amber accent, extrabold
// display type, hairline rules. Every section below alternates between those two
// surfaces so the split reads as the spine of the whole page.

const TONE = {
  dark: {
    surface: 'bg-[#111317]',
    eyebrow: 'text-amber-400',
    title:   'text-white',
    body:    'text-stone-400',
    strong:  'text-stone-100',
    rule:    'border-white/10',
    hover:   'hover:bg-white/[0.03]',
    chip:    'border-white/15 text-stone-300',
    accent:  'text-amber-400',
    mono:    'text-stone-500',
  },
  light: {
    surface: 'bg-[#FEFCF8]',
    eyebrow: 'text-amber-600',
    title:   'text-stone-900',
    body:    'text-stone-600',
    strong:  'text-stone-900',
    rule:    'border-stone-200',
    hover:   'hover:bg-stone-900/[0.02]',
    chip:    'border-stone-300 text-stone-600',
    accent:  'text-amber-600',
    mono:    'text-stone-400',
  },
};

function Section({ id, tone = 'light', className = '', children }) {
  return (
    <section id={id} className={`${TONE[tone].surface} py-24 md:py-32 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}

function SectionHeader({ index, eyebrow, title, tone = 'light', lead }) {
  const t = TONE[tone];
  return (
    <div className={`border-t ${t.rule} pt-6 mb-14 md:mb-20`}>
      <div className="flex items-baseline gap-4">
        <span className={`font-mono text-xs ${t.accent}`}>{index}</span>
        <span className={`text-[11px] font-bold uppercase tracking-[0.28em] ${t.eyebrow}`}>{eyebrow}</span>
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
    <span className={`text-[11px] font-medium border px-2.5 py-1 rounded-full ${TONE[tone].chip}`}>
      {children}
    </span>
  );
}

function Building() {
  const t = TONE.dark;
  return (
    <Section id="building" tone="dark">
      <SectionHeader
        index="01"
        eyebrow="What I'm building"
        title={<>Geo<span className="text-amber-400">Layer</span></>}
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
          <div className={`border-t ${t.rule}`}>
            {[
              { k: 'Extraction', v: 'Borehole logs and site reports → structured records' },
              { k: 'Corrections', v: 'Standards-based processing applied to raw field data' },
              { k: 'Export',     v: 'Out to the formats engineers already work in' },
              { k: 'Field app',  v: 'Capture at the rig, synced back to the platform' },
            ].map(({ k, v }) => (
              <div key={k} className={`border-b ${t.rule} py-5`}>
                <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${t.accent}`}>{k}</p>
                <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{v}</p>
              </div>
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
      <SectionHeader index="02" eyebrow="Who I am" title="About" tone="light" />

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
      <SectionHeader index="03" eyebrow="Career" title="Experience" tone="dark" />

      <div className={`border-t ${t.rule}`}>
        {EXPERIENCES.map((exp, i) => (
          <div
            key={i}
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
      <SectionHeader index="04" eyebrow="Academic work" title="Research" tone="light" />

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

function Projects() {
  const t = TONE.dark;
  const [featured, ...rest] = PROJECTS;
  return (
    <Section id="projects" tone="dark">
      <SectionHeader index="05" eyebrow="Selected work" title="Projects" tone="dark" />

      {/* featured */}
      <div className={`border-t ${t.rule} pt-8 mb-16 grid lg:grid-cols-12 gap-8 lg:gap-14 items-center`}>
        <div className="lg:col-span-7 overflow-hidden group">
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
          <article key={p.title} className="group flex flex-col">
            {p.image ? (
              <div className="overflow-hidden mb-5 aspect-[16/10]">
                <img src={p.image} alt={p.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-500" />
              </div>
            ) : (
              <div className={`w-10 h-10 border ${t.rule} flex items-center justify-center ${t.accent} mb-5`}>
                {p.icon}
              </div>
            )}
            <p className={`font-mono text-[10px] ${t.mono}`}>{String(i + 2).padStart(2, '0')}</p>
            <h3 className={`mt-2 font-bold leading-snug ${t.title}`}>{p.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed flex-1 ${t.body}`}>{p.desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map(x => <Chip key={x} tone="dark">{x}</Chip>)}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Coursework() {
  const t = TONE.light;
  return (
    <Section id="coursework" tone="light">
      <SectionHeader index="06" eyebrow="Academia" title="Coursework" tone="light" />
      <div className={`border-t ${t.rule} grid sm:grid-cols-2 gap-x-12`}>
        {COURSES.map(c => (
          <div key={c.code} className={`flex items-baseline gap-5 py-4 border-b ${t.rule}`}>
            <span className={`font-mono text-xs ${t.accent} w-16 flex-shrink-0`}>{c.code}</span>
            <p className={`text-sm ${t.body}`}>{c.name}</p>
          </div>
        ))}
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
      <SectionHeader index="07" eyebrow="Get in touch" title={<>Let's build<br /><span className="text-amber-400">something great.</span></>} tone="dark" />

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
                <Icon size={18} className={`${t.mono} group-hover:text-amber-400 transition-colors flex-shrink-0`} />
                <div className="min-w-0">
                  <p className={`font-mono text-[10px] uppercase tracking-wider ${t.mono}`}>{label}</p>
                  <p className={`mt-1 text-base md:text-lg font-medium truncate ${t.title}`}>{value}</p>
                </div>
              </div>
              {external
                ? <ExternalLink size={16} className={`${t.mono} group-hover:text-amber-400 transition-colors flex-shrink-0`} />
                : <ArrowRight size={16} className={`${t.mono} group-hover:text-amber-400 group-hover:translate-x-1 transition-all flex-shrink-0`} />}
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111317] border-t border-white/10 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        <p className="text-stone-500">
          <span className="text-stone-200 font-semibold">Jai Priyadarshi</span>
          <span className="font-mono text-xs"> · {new Date().getFullYear()}</span>
        </p>
        <p className="font-mono text-xs text-stone-600">Founder, GeoLayer · IIT Bombay</p>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen font-sans">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <Building />
      <About />
      <Experience />
      <Research />
      <Projects />
      <Coursework />
      <Contact />
      <Footer />
    </div>
  );
}
