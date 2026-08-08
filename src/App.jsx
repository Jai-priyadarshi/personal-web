import { useState, useEffect } from 'react';
import ParticlePortrait from './effects/ParticlePortrait';
import { useMotionEnabled, usePointerVars, useTilt, useRevealObserver } from './effects/motion';

const BASE = import.meta.env.BASE_URL;
import {
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  MapPin,
} from 'lucide-react';

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ['Work', 'About', 'Experience', 'Research', 'Projects', 'Contact'];

const EXPERIENCES = [
  {
    role: 'AI Research Engineer',
    company: 'Attentive.ai',
    period: 'Aug 2025 — Present',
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
    period: '2024 — 2025',
    logo: `${BASE}kcdh.jpg`,
    bullets: [
      'Deep learning model development for detecting ophthalmic diseases (Diabetic Retinopathy).',
    ],
    tags: ['Deep Learning', 'Medical AI', 'Transfer Learning'],
  },
  {
    role: 'AI Engineer (Internship)',
    company: 'BluSim Tech',
    period: 'May 2024 — July 2024',
    logo: `${BASE}blusim_logo.png`,
    bullets: [
      'Cepstrum analysis and development of SleepNet for Medical Sleep Pose estimation.',
    ],
    tags: ['Deep Learning', 'Signal Processing', 'PyTorch'],
  },
  {
    role: 'Software Design Engineer — Student Tech Team',
    company: 'Rakshak, IIT Bombay',
    period: 'Jan 2023 — Jan 2024',
    logo: `${BASE}rakshak.gif`,
    bullets: [
      'Build computer vision models for object detection and classification for AUVSI SUAS competition.',
    ],
    tags: ['YOLOv8', 'SLAM', 'Segmentation'],
  },
  {
    role: 'Entrepreneurship in Residence',
    company: 'IDEAs, Desai Sethi Centre for Entrepreneurship',
    period: 'Jan — June 2025',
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
    desc: 'RL agent trained on pure visual input. Custom reward via pixel motion, edge detection and steering smoothness. Reward hacking led to pivoting to supervised learning with ResNet-18 — achieving stable 45–60s autonomous drives.',
    tags: ['Reinforcement Learning', 'ResNet-18', 'Computer Vision'],
    image: `${BASE}gta1.jpg`,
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
    desc: 'Hybrid models combining decision trees with logistic regression and SVM on a telecom churn dataset — strong AUC and optimised performance metrics.',
    tags: ['Decision Trees', 'SVM', 'AUC'],
    image: `${BASE}churn.png`,
  },
  {
    title: 'SoftRank — Learning to Rank',
    desc: 'SoftRank optimisation improving NDCG 0.52 → 0.56 on a document ranking benchmark.',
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
  'Languages': ['Python', 'C++', 'CUDA', 'SQL'],
  'Systems': ['React', 'Django', 'Node.js', 'REST APIs'],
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

// ─── DESIGN SYSTEM ───────────────────────────────────────────────────────────
// Three grounds — paper, sand, ink — used for rhythm rather than strict
// alternation. Each carries a matched type and rule scale so a section only has
// to declare its tone.

const TONE = {
  paper: {
    bg: 'bg-[#F5F3EF]', title: 'text-[#121214]', body: 'text-[#6C6C74]',
    strong: 'text-[#121214]', rule: 'border-[#DED9D0]', meta: 'text-[#96918A]',
    accent: 'text-[#B8503A]', hover: 'hover:bg-[#121214]/[0.025]',
    tag: 'border-[#DED9D0] text-[#6C6C74]',
  },
  sand: {
    bg: 'bg-[#EAE6DE]', title: 'text-[#121214]', body: 'text-[#5F5F67]',
    strong: 'text-[#121214]', rule: 'border-[#D3CDC2]', meta: 'text-[#8A857D]',
    accent: 'text-[#B8503A]', hover: 'hover:bg-[#121214]/[0.03]',
    tag: 'border-[#D3CDC2] text-[#5F5F67]',
  },
  ink: {
    bg: 'bg-[#121214]', title: 'text-[#F5F3EF]', body: 'text-[#9A9AA2]',
    strong: 'text-[#E8E5DF]', rule: 'border-[#2A2A2E]', meta: 'text-[#6A6A72]',
    accent: 'text-[#D4735A]', hover: 'hover:bg-white/[0.03]',
    tag: 'border-[#2A2A2E] text-[#9A9AA2]',
  },
};

function Section({ id, tone = 'paper', className = '', children }) {
  return (
    <section id={id} className={`relative grain ${TONE[tone].bg} py-24 md:py-36 ${className}`}>
      <div className="relative max-w-[1180px] mx-auto px-6 md:px-10">{children}</div>
    </section>
  );
}

/** Index, label, rule, then the display title. The rule spanning the full
 *  measure is what makes the page read as editorial rather than as cards. */
function SectionHead({ index, label, title, tone = 'paper', lead }) {
  const t = TONE[tone];
  return (
    <header data-reveal className="mb-16 md:mb-24">
      <div className={`flex items-baseline gap-5 pb-4 border-b ${t.rule}`}>
        <span className={`tnum text-xs tracking-[0.2em] ${t.accent}`}>{index}</span>
        <span className={`text-xs uppercase tracking-[0.28em] ${t.meta}`}>{label}</span>
      </div>
      <h2 className={`mt-8 font-semibold tracking-[-0.03em] leading-[0.92] ${t.title}`}
        style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
        {title}
      </h2>
      {lead && (
        <p className={`mt-7 max-w-2xl leading-relaxed ${t.body}`}
          style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.3rem)' }}>
          {lead}
        </p>
      )}
    </header>
  );
}

function Tag({ children, tone = 'paper' }) {
  return (
    <span className={`text-[11px] tracking-wide border px-3 py-1.5 rounded-full ${TONE[tone].tag}`}>
      {children}
    </span>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function Navbar({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#F5F3EF]/85 backdrop-blur-xl border-b border-[#DED9D0]' : 'border-b border-transparent'
    }`}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between">
        <a href="#hero" className="text-sm font-semibold tracking-[-0.01em] text-[#121214]">
          Jai Priyadarshi
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="link-rule text-[13px] text-[#6C6C74] hover:text-[#121214] transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <a href="mailto:jai98834@gmail.com"
            className="hidden md:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121214] group">
            Get in touch
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <button aria-label="Toggle menu" className="md:hidden text-[#121214]"
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#F5F3EF] border-t border-[#DED9D0] px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              className="text-sm text-[#6C6C74]">{link}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero({ motion }) {
  const rootRef = usePointerVars(motion);

  return (
    <section ref={rootRef} id="hero"
      className="relative grain min-h-screen overflow-hidden bg-[#F5F3EF] pt-[72px] flex flex-col">

      {/* The portrait. Both halves are pre-processed onto the paper colour, so
          the split lives entirely in the artwork — screen-print on one side,
          photograph on the other — with no panel behind it doing the work. */}
      <div className="relative z-[1] mt-6 flex justify-center pointer-events-none
                      lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
        <div className="par-face">
          <div className="relative portrait-fade rise h-[34vh] sm:h-[38vh] lg:h-[58vh] xl:h-[76vh] aspect-[1100/1338]">
            <img src={`${BASE}hero-photo.webp`} alt="Jai Priyadarshi"
              className="absolute inset-0 h-full w-full object-cover clip-r fold-r" />
            <img src={`${BASE}hero-print.webp`} alt="" aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover clip-l fold-l" />
            <ParticlePortrait src={`${BASE}hero-photo.webp`} enabled={motion}
              className="absolute inset-0 h-full w-full clip-l fold-l" />
          </div>
        </div>
      </div>

      {/* wordmark */}
      <div className="relative z-10 pt-10 md:pt-14 px-6">
        <div className="par-name flex flex-col items-center gap-3">
          <p className="text-[11px] uppercase tracking-[0.4em] text-[#96918A]">Jai Priyadarshi</p>
          <p className="flex items-center gap-2 text-[11px] text-[#96918A]">
            <MapPin size={11} className="text-[#B8503A]" />
            IIT Bombay
          </p>
        </div>
      </div>

      {/* the two halves of the practice, flanking the two halves of the face */}
      <div className="relative z-10 flex-1 flex items-center">
        {/* Full-bleed rather than the 1180 measure the rest of the page uses:
            two flanking columns plus a ~560px portrait will not fit inside it,
            and the type must hug the outer edges to clear the face. */}
        <div className="par-copy w-full max-w-[1600px] mx-auto px-6 md:px-12
                        grid lg:grid-cols-2 gap-y-14 lg:gap-x-8">
          <div className="text-center lg:text-left">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#B8503A] mb-5">01 — Building</p>
            <h1 className="font-semibold tracking-[-0.04em] leading-[0.88] text-[#121214]"
              style={{ fontSize: 'clamp(2.35rem, 4.35vw, 4.25rem)' }}>
              Founder
            </h1>
            <p className="mt-6 text-[#6C6C74] leading-relaxed max-w-xs mx-auto lg:mx-0"
              style={{ fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)' }}>
              Building <span className="text-[#121214] font-medium">GeoLayer</span> — Palantir
              for sub-surface intelligence.
            </p>
            <a href="#work"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#121214] link-rule group">
              Selected work
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="text-center lg:text-right">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#B8503A] mb-5">02 — Researching</p>
            <h1 className="font-semibold tracking-[-0.04em] leading-[0.88] text-[#121214]"
              style={{ fontSize: 'clamp(2.35rem, 4.35vw, 4.25rem)' }}>
              Researcher
            </h1>
            <p className="mt-6 text-[#6C6C74] leading-relaxed max-w-xs mx-auto lg:ml-auto lg:mr-0"
              style={{ fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)' }}>
              Computer vision and LLM systems for construction tech and healthtech.
            </p>
            <a href="#research"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#121214] link-rule group">
              Read the research
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 pb-8 px-6 md:px-10 flex items-end justify-between">
        <div className="flex items-center gap-5">
          {[[Github, 'https://github.com/Jai-priyadarshi', 'GitHub'],
            [Linkedin, 'https://www.linkedin.com/in/jai-priyadarshi-b78867223/', 'LinkedIn'],
            [Mail, 'mailto:jai98834@gmail.com', 'Email']].map(([Icon, href, label]) => (
            <a key={label} href={href} aria-label={label}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="text-[#96918A] hover:text-[#121214] transition-colors">
              <Icon size={17} />
            </a>
          ))}
        </div>
        <a href="#work" className="hidden sm:flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#96918A] hover:text-[#121214] transition-colors">
          Scroll
          <span className="block w-10 h-px bg-current" />
        </a>
      </div>
    </section>
  );
}

// ─── WORK ────────────────────────────────────────────────────────────────────

function Work() {
  const t = TONE.ink;
  return (
    <Section id="work" tone="ink">
      <SectionHead
        index="01" label="What I'm building" tone="ink"
        title={<>GeoLayer</>}
        lead="Palantir for sub-surface intelligence — turning decades of geotechnical paperwork into a queryable model of the ground beneath a site."
      />

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-7" data-reveal>
          <p className={`leading-[1.5] ${t.strong}`} style={{ fontSize: 'clamp(1.3rem, 2.1vw, 1.85rem)' }}>
            Every site investigation ends the same way: a PDF of borehole logs
            that nobody can query.
          </p>
          <p className={`mt-7 leading-relaxed ${t.body}`}>
            GeoLayer reads those logs, structures what's in them, and makes the
            result usable — as data, not paper. Vision models and LLMs do the
            extraction; the platform handles the engineering around them:
            corrections, exports to the formats the industry already runs on,
            and a field app for capturing new data at the drill rig.
          </p>
          <div className="mt-9 flex flex-wrap gap-2">
            {['Computer Vision', 'LLM Extraction', 'Geotechnical', 'Django', 'React', 'AWS'].map(x => (
              <Tag key={x} tone="ink">{x}</Tag>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5" data-reveal>
          {[
            ['01', 'Extraction', 'Borehole logs and site reports become structured records'],
            ['02', 'Corrections', 'Standards-based processing applied to raw field data'],
            ['03', 'Export', 'Out to the formats engineers already work in'],
            ['04', 'Field app', 'Capture at the rig, synced back to the platform'],
          ].map(([n, k, v]) => (
            <div key={k} className={`flex gap-6 py-6 border-b ${t.rule} first:border-t`}>
              <span className={`tnum text-[11px] pt-1 ${t.accent}`}>{n}</span>
              <div>
                <p className={`font-medium ${t.strong}`}>{k}</p>
                <p className={`mt-1.5 text-sm leading-relaxed ${t.body}`}>{v}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────

function About() {
  const t = TONE.paper;
  return (
    <Section id="about" tone="paper">
      <SectionHead index="02" label="Profile" title="About" tone="paper" />

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-7" data-reveal>
          <p className={`leading-[1.45] tracking-[-0.01em] ${t.strong}`}
            style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2.1rem)' }}>
            I build deep-tech that has to survive contact with the real world.
          </p>
          <p className={`mt-8 leading-relaxed ${t.body}`}>
            My work spans computer vision, multimodal AI, reinforcement learning
            and signal processing — always with an eye on deployment and
            measurable impact. Currently building CV systems for the construction
            industry at <span className={`${t.strong} font-medium`}>Attentive.ai</span>,
            parsing blueprints and technical drawings through multimodal pipelines.
          </p>
        </div>

        <aside className="lg:col-span-5 lg:pt-2" data-reveal>
          <div className={`flex items-start gap-4 pb-7 border-b ${t.rule}`}>
            <img src={`${BASE}iitb_logo.png`} alt="" className="w-10 h-10 object-contain flex-shrink-0" />
            <div>
              <p className={`font-medium ${t.strong}`}>IIT Bombay <span className={t.meta}>’25</span></p>
              <p className={`mt-1 text-sm ${t.body}`}>B.Tech, Metallurgical Engineering &amp; Materials Science</p>
              <p className={`text-sm ${t.meta}`}>Minor in Artificial Intelligence &amp; Data Science</p>
            </div>
          </div>

          <div className={`py-7 border-b ${t.rule}`}>
            <p className={`text-[11px] uppercase tracking-[0.24em] ${t.meta}`}>Recognition</p>
            <p className={`mt-3 text-sm ${t.body}`}>
              <span className={`${t.strong} font-medium`}>All India Rank 5</span> — Sarvgyan
              National Scholarship Test
            </p>
          </div>

          <div className="pt-7">
            <p className={`text-[11px] uppercase tracking-[0.24em] ${t.meta}`}>Stack</p>
            <dl className="mt-5 space-y-4">
              {Object.entries(SKILLS).map(([group, items]) => (
                <div key={group} className="grid grid-cols-[86px_1fr] gap-4">
                  <dt className={`text-[11px] uppercase tracking-wider pt-0.5 ${t.meta}`}>{group}</dt>
                  <dd className={`text-sm ${t.body}`}>{items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </Section>
  );
}

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

function Experience() {
  const t = TONE.sand;
  return (
    <Section id="experience" tone="sand">
      <SectionHead index="03" label="Career" title="Experience" tone="sand" />

      <div className={`border-t ${t.rule}`}>
        {EXPERIENCES.map((exp, i) => (
          <div key={i} data-reveal
            className={`group grid lg:grid-cols-12 gap-5 lg:gap-12 py-10 border-b ${t.rule} ${t.hover} transition-colors px-3 -mx-3`}>
            <div className="lg:col-span-4">
              <p className={`text-[11px] uppercase tracking-[0.18em] ${t.meta}`}>{exp.period}</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center overflow-hidden flex-shrink-0 border border-[#D3CDC2]">
                  <img src={exp.logo} alt="" className="w-6 h-6 object-contain" />
                </span>
                <p className={`text-sm font-medium ${t.strong}`}>{exp.company}</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h3 className={`font-medium tracking-[-0.015em] ${t.title}`}
                style={{ fontSize: 'clamp(1.25rem, 1.8vw, 1.6rem)' }}>
                {exp.role}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {exp.bullets.map((b, j) => (
                  <li key={j} className={`text-sm leading-relaxed flex gap-3 ${t.body}`}>
                    <span className={`${t.accent} flex-shrink-0`}>—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {exp.tags.map(x => <Tag key={x} tone="sand">{x}</Tag>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── RESEARCH ────────────────────────────────────────────────────────────────

function Research() {
  const t = TONE.paper;
  return (
    <Section id="research" tone="paper">
      <SectionHead index="04" label="Academic work" title="Research" tone="paper" />

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        <div className="lg:col-span-6 grid grid-cols-2 gap-3" data-reveal>
          {[
            [`${BASE}glove3.jpg`, 'Design sketch'],
            [`${BASE}glove2.jpg`, 'Arduino setup'],
            [`${BASE}glove1.jpg`, '3D CAD model'],
            [`${BASE}glove5.jpg`, 'Smart glove'],
          ].map(([src, label]) => (
            <figure key={label} className="group overflow-hidden bg-[#EAE6DE] aspect-[4/5]">
              <img src={src} alt={label}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700" />
            </figure>
          ))}
        </div>

        <div className="lg:col-span-6" data-reveal>
          <p className={`text-[11px] uppercase tracking-[0.24em] ${t.accent}`}>R&amp;D project</p>
          <h3 className={`mt-5 font-medium tracking-[-0.02em] leading-tight ${t.title}`}
            style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.3rem)' }}>
            Smart Gloves for Sign Language Recognition
          </h3>
          <p className={`mt-5 leading-relaxed ${t.body}`}>
            An assistive wearable enabling real-time sign language recognition
            using PVDF piezoelectric sensors and a hybrid deep learning model.
          </p>

          <dl className={`mt-10 border-t ${t.rule}`}>
            {[
              ['Sensor', 'PVDF piezoelectric for gesture capture'],
              ['Hardware', 'Arduino real-time signal acquisition'],
              ['Processing', 'Moving-window signal analysis'],
              ['Model', 'Hybrid LSTM + Transformer'],
            ].map(([k, v]) => (
              <div key={k} className={`grid grid-cols-[110px_1fr] gap-5 py-4 border-b ${t.rule}`}>
                <dt className={`text-[11px] uppercase tracking-wider pt-1 ${t.meta}`}>{k}</dt>
                <dd className={`text-sm ${t.body}`}>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap gap-2">
            {['PVDF Sensors', 'LSTM', 'Transformer', 'Arduino', 'Signal Processing'].map(x => (
              <Tag key={x} tone="paper">{x}</Tag>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── PROJECTS ────────────────────────────────────────────────────────────────

function ProjectCard({ project, n, motion, featured = false }) {
  const t = TONE.ink;
  const tiltRef = useTilt(motion, { max: featured ? 3 : 5 });
  return (
    <div data-reveal className="h-full">
      <article ref={tiltRef} className="group h-full flex flex-col will-change-transform">
        <div className={`overflow-hidden bg-[#1A1A1E] mb-6 ${featured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          <img src={project.image} alt={project.title}
            className="w-full h-full object-cover grayscale opacity-80
                       group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.03]
                       transition-all duration-700" />
        </div>
        <div className="flex items-baseline gap-4">
          <span className={`tnum text-[11px] ${t.meta}`}>{String(n).padStart(2, '0')}</span>
          <h3 className={`font-medium tracking-[-0.015em] ${t.title}`}
            style={{ fontSize: featured ? 'clamp(1.4rem, 2.2vw, 1.9rem)' : '1.05rem' }}>
            {project.title}
          </h3>
        </div>
        <p className={`mt-3 text-sm leading-relaxed flex-1 ${t.body} ${featured ? 'max-w-2xl' : ''}`}>
          {project.desc}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map(x => <Tag key={x} tone="ink">{x}</Tag>)}
        </div>
      </article>
    </div>
  );
}

function Projects({ motion }) {
  const t = TONE.ink;
  const [featured, ...rest] = PROJECTS;
  return (
    <Section id="projects" tone="ink">
      <SectionHead index="05" label="Selected work" title="Projects" tone="ink" />
      <div className={`pb-16 mb-16 border-b ${t.rule}`}>
        <ProjectCard project={featured} n={1} motion={motion} featured />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        {rest.map((p, i) => <ProjectCard key={p.title} project={p} n={i + 2} motion={motion} />)}
      </div>
    </Section>
  );
}

// ─── COURSEWORK ──────────────────────────────────────────────────────────────

function Coursework() {
  const t = TONE.sand;
  return (
    <Section id="coursework" tone="sand">
      <SectionHead index="06" label="Academia" title="Coursework" tone="sand" />
      <div data-reveal className={`grid sm:grid-cols-2 gap-x-16 border-t ${t.rule}`}>
        {COURSES.map((c) => (
          <div key={c.code}
            className={`flex items-baseline gap-6 py-5 border-b ${t.rule} ${t.hover} transition-colors px-2 -mx-2`}>
            <span className={`tnum text-[11px] tracking-wider w-16 flex-shrink-0 ${t.accent}`}>{c.code}</span>
            <p className={`text-sm ${t.body}`}>{c.name}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact() {
  const t = TONE.ink;
  const LINKS = [
    ['Email', 'jai98834@gmail.com', 'mailto:jai98834@gmail.com'],
    ['GitHub', 'Jai-priyadarshi', 'https://github.com/Jai-priyadarshi'],
    ['LinkedIn', 'jaipriyadarshi', 'https://www.linkedin.com/in/jai-priyadarshi-b78867223/'],
  ];
  return (
    <Section id="contact" tone="ink">
      <SectionHead index="07" label="Contact" tone="ink"
        title={<>Let’s build<br />something that lasts.</>} />

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <p className={`lg:col-span-5 leading-relaxed ${t.body}`} data-reveal
          style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)' }}>
          Open to research collaborations, founding-team conversations, and
          anything at the edge of vision, language and the physical world.
        </p>

        <div className="lg:col-span-7" data-reveal>
          {LINKS.map(([label, value, href]) => (
            <a key={label} href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`group flex items-center justify-between gap-6 py-7 border-b ${t.rule} first:border-t ${t.hover} transition-colors px-3 -mx-3`}>
              <div className="min-w-0">
                <p className={`text-[11px] uppercase tracking-[0.24em] ${t.meta}`}>{label}</p>
                <p className={`mt-2 truncate ${t.title}`} style={{ fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)' }}>
                  {value}
                </p>
              </div>
              <ArrowUpRight size={20}
                className={`${t.meta} group-hover:text-[#D4735A] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0`} />
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#121214] border-t border-[#2A2A2E]">
      <div className="max-w-[1180px] mx-auto px-6 md:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-[#6A6A72]">
          <span className="text-[#E8E5DF]">Jai Priyadarshi</span> — {new Date().getFullYear()}
        </p>
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#6A6A72]">
          Founder, GeoLayer · IIT Bombay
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
    <div className="min-h-screen">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero motion={motion} />
      <Work />
      <About />
      <Experience />
      <Research />
      <Projects motion={motion} />
      <Coursework />
      <Contact />
      <Footer />
    </div>
  );
}
