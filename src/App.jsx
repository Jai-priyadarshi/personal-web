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

const NAV_LINKS = ['About', 'Experience', 'Research', 'Projects', 'Contact'];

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

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#FEFCF8]/95 backdrop-blur-md shadow-sm border-b border-stone-200/60' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="font-bold text-stone-900 text-lg tracking-tight hover:text-amber-700 transition-colors">
          JP
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="text-stone-500 hover:text-stone-900 text-sm font-medium transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/Jai-priyadarshi" target="_blank" rel="noopener noreferrer"
            className="text-stone-400 hover:text-stone-700 transition-colors"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/jai-priyadarshi-b78867223/" target="_blank" rel="noopener noreferrer"
            className="text-stone-400 hover:text-stone-700 transition-colors"><Linkedin size={17} /></a>
          <a href="mailto:jai98834@gmail.com"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-100 hover:bg-amber-200 transition-colors px-4 py-2 rounded-full">
            <Mail size={12} /> Get in touch
          </a>
          <button className="md:hidden text-stone-500 hover:text-stone-900" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#FEFCF8] border-t border-stone-100 px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              className="text-stone-600 hover:text-stone-900 text-sm font-medium py-1">{link}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="hero" className="min-h-screen bg-[#FEFCF8] flex flex-col justify-center pt-16 overflow-hidden relative">
      {/* Subtle top-right decoration */}
      <div className="absolute top-0 right-0 w-[40vw] h-[60vh] bg-amber-50 rounded-bl-[80px] -z-0" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-stone-100 rounded-tr-[60px] -z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left — text */}
          <div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-stone-900 leading-[1.05] tracking-tight">
              Jai
              <br />
              <span className="text-amber-700">priyadarshi</span>
            </h1>

            <div className="mt-5 flex items-center gap-2 text-stone-500 text-sm">
              <MapPin size={13} />
              <span>IIT Bombay · AI Research Engineer</span>
            </div>

            <p className="mt-6 text-stone-600 text-lg leading-relaxed max-w-md">
              Building intelligent systems at the intersection of research and engineering.
              When not fixing shape mismatch errors in PyTorch — playing squash or travelling.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href="#projects"
                className="inline-flex items-center gap-2 bg-stone-900 text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-amber-800 transition-colors group">
                View my work <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="mailto:jai98834@gmail.com"
                className="inline-flex items-center gap-2 border border-stone-200 text-stone-700 text-sm font-semibold px-6 py-3 rounded-full hover:border-stone-400 transition-colors">
                <Mail size={15} /> Contact
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <a href="https://github.com/Jai-priyadarshi" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-stone-400 hover:text-stone-700 transition-colors text-sm">
                <Github size={16} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/jai-priyadarshi-b78867223/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-stone-400 hover:text-stone-700 transition-colors text-sm">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>

          {/* Right — profile image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              {/* Decorative frame offset */}
              <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl border-2 border-amber-200" />
              <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
                <img src={`${BASE}profile3.png`} alt="Jaipriyadarshi"
                  className="w-full h-full object-cover object-top" />
              </div>
              {/* Floating tag */}
              <div className="absolute -bottom-6 -left-6 bg-white shadow-xl rounded-2xl px-5 py-4 border border-stone-100">
                <p className="text-sm font-extrabold text-stone-900 tracking-tight">AI Research Engineer</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <img src={`${BASE}iitb_logo.png`} alt="IITB" className="w-4 h-4 object-contain" />
                  <p className="text-xs font-semibold text-amber-700">IIT Bombay · 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title }) {
  return (
    <div className="mb-14">
      <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-700 mb-3">{eyebrow}</span>
      <h2 className="text-3xl md:text-4xl font-bold text-stone-900">{title}</h2>
      <div className="mt-3 w-8 h-[3px] bg-amber-400 rounded-full" />
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader eyebrow="Who I am" title="About Me" />
        <div className="inline-flex items-center gap-4 bg-amber-50 border border-amber-100 rounded-2xl px-5 py-4 mb-8">
          <img src={`${BASE}iitb_logo.png`} alt="IIT Bombay" className="w-12 h-12 object-contain flex-shrink-0" />
          <div>
            <p className="font-bold text-stone-900 text-base">IIT Bombay <span className="text-amber-700">'25</span></p>
            <p className="text-sm text-stone-600 mt-0.5">B.Tech in Metallurgical Engineering & Materials Science</p>
            <p className="text-sm text-stone-500">Minor in Artificial Intelligence & Data Science</p>
          </div>
        </div>
        <div className="max-w-2xl space-y-4 text-stone-600 leading-relaxed">
            <p>
              Passionate about entrepreneurship and translating deep-tech research into
              real-world solutions. My work spans computer vision, multimodal AI,
              reinforcement learning, and signal processing — always with an eye on
              practical deployment and measurable impact.
            </p>
            <p>
              Currently building CV systems for the construction industry at{' '}
              <span className="font-semibold text-amber-700">Attentive.ai</span>,
              parsing blueprints and technical drawings using multimodal AI pipelines.
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-amber-500">🏆</span>
              <p className="text-stone-600 text-sm">
                <span className="font-semibold text-stone-800">All India Rank 5</span> — Sarvgyan National Scholarship Test (SNST)
              </p>
            </div>
          </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-28 bg-[#FEFCF8]">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader eyebrow="Career" title="Experience" />
        <div className="space-y-4">
          {EXPERIENCES.map((exp, i) => (
            <div key={i} className="bg-white border border-stone-100 rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-stone-50 border border-stone-100 overflow-hidden flex-shrink-0 flex items-center justify-center">
                  <img src={exp.logo} alt={exp.company} className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-stone-900">{exp.role}</h3>
                      <p className="text-sm text-amber-700 font-medium mt-0.5">{exp.company}</p>
                    </div>
                    <span className="flex items-center gap-1.5 text-xs text-stone-400 bg-stone-50 border border-stone-100 px-3 py-1 rounded-full whitespace-nowrap">
                      <Calendar size={11} /> {exp.period}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="text-sm text-stone-500 flex gap-2">
                        <span className="text-amber-400 mt-1 flex-shrink-0">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tags.map(t => (
                      <span key={t} className="text-xs bg-amber-50 text-amber-800 border border-amber-100 px-2.5 py-1 rounded-lg font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section id="research" className="py-28 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader eyebrow="Academic Work" title="Research" />
        <div className="bg-stone-50 border border-stone-100 rounded-3xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Left — images grid */}
            <div className="grid grid-cols-2 gap-px bg-stone-200">
              {[
                { src: `${BASE}glove3.jpg`, label: 'Design Sketch' },
                { src: `${BASE}glove2.jpg`, label: 'Arduino Setup' },
                { src: `${BASE}glove1.jpg`, label: '3D CAD Model' },
                { src: `${BASE}glove5.jpg`, label: 'Smart Glove' },
              ].map(({ src, label }) => (
                <div key={label} className="relative overflow-hidden aspect-square bg-stone-100 group">
                  <img src={src} alt={label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-semibold text-white/80 bg-black/30 px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Right — details */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-5 w-fit">
                R&D Project
              </span>
              <h3 className="text-2xl font-bold text-stone-900 leading-snug">
                Smart Gloves for Sign Language Recognition
              </h3>
              <p className="mt-3 text-stone-500 leading-relaxed text-sm">
                Assistive wearable system enabling real-time sign language recognition
                using PVDF piezoelectric sensors and a hybrid deep learning model.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  { label: 'Sensor',      detail: 'PVDF piezoelectric for gesture capture' },
                  { label: 'Hardware',    detail: 'Arduino real-time signal acquisition' },
                  { label: 'Processing',  detail: 'Moving window signal analysis' },
                  { label: 'Model',       detail: 'Hybrid LSTM + Transformer' },
                ].map(({ label, detail }) => (
                  <div key={label} className="flex gap-3 items-start">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-600 w-20 flex-shrink-0 pt-0.5">
                      {label}
                    </span>
                    <span className="text-sm text-stone-500">{detail}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {['PVDF Sensors', 'LSTM', 'Transformer', 'Arduino', 'Signal Processing'].map(t => (
                  <span key={t} className="text-xs bg-amber-50 text-amber-800 border border-amber-100 px-2.5 py-1 rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [featured, ...rest] = PROJECTS;
  return (
    <section id="projects" className="py-28 bg-[#FEFCF8]">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader eyebrow="What I've built" title="Projects" />

        {/* Featured project */}
        <div className="bg-white border border-stone-100 rounded-3xl overflow-hidden mb-5 hover:shadow-md transition-shadow duration-200">
          <div className="grid md:grid-cols-2">
            <div className="aspect-video md:aspect-auto overflow-hidden">
              <img src={featured.image} alt={featured.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">Featured</span>
              <h3 className="text-xl font-bold text-stone-900 leading-snug">{featured.title}</h3>
              <p className="mt-3 text-stone-500 text-sm leading-relaxed">{featured.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featured.tags.map(t => (
                  <span key={t} className="text-xs bg-stone-100 text-stone-600 px-2.5 py-1 rounded-lg font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Grid of remaining projects */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map(p => (
            <div key={p.title}
              className="bg-white border border-stone-100 rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
              {p.image ? (
                <div className="rounded-xl overflow-hidden aspect-video mb-4">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mb-4 flex-shrink-0">
                  {p.icon}
                </div>
              )}
              <h3 className="font-semibold text-stone-900 text-sm leading-snug">{p.title}</h3>
              <p className="mt-2 text-xs text-stone-400 leading-relaxed flex-1">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map(t => (
                  <span key={t} className="text-xs bg-stone-50 text-stone-500 border border-stone-100 px-2 py-0.5 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function Coursework() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader eyebrow="Academia" title="Relevant Coursework" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {COURSES.map(c => (
            <div key={c.code} className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="text-xs font-bold font-mono text-amber-700 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg whitespace-nowrap flex-shrink-0">{c.code}</span>
              <p className="text-sm text-stone-700 font-medium leading-snug">{c.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-28 bg-stone-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 mb-4">
              Get in touch
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Let's build<br />
              <span className="text-amber-400">something great.</span>
            </h2>
            <p className="mt-5 text-stone-400 leading-relaxed max-w-sm">
              Open to research collaborations, full-time AI/ML roles,
              and interesting conversations.
            </p>
          </div>

          <div className="space-y-4">
            <a href="mailto:jai98834@gmail.com"
              className="flex items-center justify-between w-full bg-stone-800 hover:bg-stone-700 border border-stone-700 text-white px-6 py-4 rounded-2xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <Mail size={16} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-stone-500 font-medium">Email</p>
                  <p className="text-sm text-white font-medium">jai98834@gmail.com</p>
                </div>
              </div>
              <ArrowRight size={16} className="text-stone-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
            </a>

            <a href="https://github.com/Jai-priyadarshi" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between w-full bg-stone-800 hover:bg-stone-700 border border-stone-700 text-white px-6 py-4 rounded-2xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-stone-700 flex items-center justify-center">
                  <Github size={16} className="text-stone-300" />
                </div>
                <div>
                  <p className="text-xs text-stone-500 font-medium">GitHub</p>
                  <p className="text-sm text-white font-medium">Jai-priyadarshi</p>
                </div>
              </div>
              <ExternalLink size={16} className="text-stone-600 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </a>

            <a href="https://www.linkedin.com/in/jai-priyadarshi-b78867223/" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between w-full bg-stone-800 hover:bg-stone-700 border border-stone-700 text-white px-6 py-4 rounded-2xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Linkedin size={16} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-stone-500 font-medium">LinkedIn</p>
                  <p className="text-sm text-white font-medium">jaipriyadarshi</p>
                </div>
              </div>
              <ExternalLink size={16} className="text-stone-600 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-stone-950 py-7 border-t border-stone-800">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        <p className="text-stone-500">
          <span className="text-stone-300 font-semibold">Jaipriyadarshi</span> · {new Date().getFullYear()}
        </p>
        <p className="text-stone-700">AI Research Engineer · IIT Bombay</p>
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
