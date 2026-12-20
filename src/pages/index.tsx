import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const github = 'https://github.com/haveanicedaymydear';
const linkedin = 'https://www.linkedin.com/in/yohan-zhou/';
const openreview = 'https://openreview.net/profile?id=%7ELiuyuehan_Zhou1';
const email = 'mailto:zhou0729@e.ntu.edu.sg';
const cv = '/cv/Yohan_Zhou_CV.pdf';

const papers = [
  {
    year: 'Nov 2026',
    area: 'Robot learning',
    title: 'When Does Knowing What Changed Matter?',
    subtitle: 'Prior, Learned and Wrong Intervention Knowledge in Adapting Robots',
    venue: 'RSS 2027 · Main conference · Stage 1 submitted',
    summary: 'Investigating when causal knowledge helps embodied agents adapt to environmental changes, persistent wear and recoverable faults in simulated manipulation and locomotion.',
  },
  {
    year: 'Nov 2026',
    area: 'World models',
    title: 'Which Part of the World Changed?',
    subtitle: 'Typed Diagnostic Probing for Bounded World-Model Maintenance',
    venue: 'AAAI-27 · NeuroAI 2.0 Workshop · Under review',
    summary: 'Studying how active probing distinguishes observation noise from changes in facts and rules, and how an agent can revise its model with limited evidence.',
  },
  {
    year: 'Nov 2026',
    area: 'LLM agents',
    title: 'From Notes to Decisions',
    subtitle: 'Disentangling Memory, Inference, and Capacity in Memory-Bounded LLM Agents',
    venue: 'AAAI-27 · Trust4RSI-Agent Workshop · Under review',
    summary: 'Exploring memory and inference failures in agents with a fixed memory budget through a preregistered note-swap study.',
  },
];

const projects = [
  { title: 'OpenCycle-Mem', detail: 'Reversible evidence-weighted memory for long-horizon agents. Evaluated in controlled simulations across 1,000 episodes.', url: github + '/OpenCycle-Mem', date: 'Jul – Oct 2026' },
  { title: 'Developmental Leverage', detail: 'Selecting the next skill to learn based on expected cross-skill transfer. Empirical evaluation is in progress.', url: github + '/Unlock-Driven-Competence-Gap-Discovery', date: 'Jul 2026 – present' },
  { title: 'DTD-LRC', detail: 'Uncertainty-gated evidence escalation for AI-generated text detection. Expanded evaluation is in progress.', url: github + '/AI-Text-Cascade-Detect', date: 'Jan 2026 – present' },
  { title: 'Auto-DocAgent', detail: 'A multi-agent document workflow with structured hand-offs, independent validation and revision.', url: github + '/Auto-DocAgent', date: '2026' },
];

function External({href, children}: {href: string; children: ReactNode}) {
  return <a className={styles.inlineLink} href={href} target="_blank" rel="noopener noreferrer">{children}<span className={styles.arrow} aria-hidden="true" /></a>;
}

function SectionTitle({jp, title, id}: {jp: string; title: string; id: string}) {
  return <div className={styles.sectionTitle}><p lang="ja">{jp}</p><Heading as="h2" id={id}>{title}</Heading></div>;
}

export default function Home(): ReactNode {
  return (
    <Layout title="Academic homepage" description="Yohan Zhou — computational principles of mind, intelligence and perception. Research, education and curriculum vitae.">
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.wrap}>
            <div className={styles.heroGrid}>
              <div className={styles.heroText}>
                <p className={styles.greeting} lang="ja">はじめまして。</p>
                <h1>Yohan Zhou<span>周刘越涵 · Liuyuehan Zhou</span></h1>
                <p className={styles.role}>Incoming MSc Robotics &amp; Intelligent Systems<br/>Nanyang Technological University</p>
                <p className={styles.intro}>I am interested in the computational principles of mind, intelligence and perception. My research explores how agents learn, develop and adapt through experience, and how intelligent physical interfaces might extend human sensory experience.</p>
                <div className={styles.actions}>
                  <a className={styles.primary} href={cv} target="_blank" rel="noopener noreferrer">View CV <span className={styles.arrow} aria-hidden="true" /></a>
                  <a className={styles.secondary} href={cv} download="Yohan_Zhou_CV.pdf">Download PDF <span aria-hidden="true">↓</span></a>
                </div>
                <div className={styles.socials}>
                  <External href={linkedin}>LinkedIn</External><External href={github}>GitHub</External><External href={openreview}>OpenReview</External><a className={styles.inlineLink} href={email}>Email <span className={styles.arrow} aria-hidden="true" /></a>
                </div>
              </div>
              <aside className={styles.portraitArea}>
                <figure className={styles.photoFrame}>
                  <img src="/img/yohan-profile.webp" alt="Portrait of Yohan Zhou" width="1320" height="1744" fetchPriority="high"/>
                  <figcaption><span>Yohan Zhou</span><span>Singapore · 2027</span></figcaption>
                </figure>
              </aside>
            </div>
          </div>
        </header>

        <div className={styles.wrap}>
          <section className={styles.section}>
            <SectionTitle id="agenda" jp="研究関心" title="Research interests"/>
            <div className={styles.interestGrid}>
              <article><h3>Developmental intelligence</h3><p>Learning through experience, developmental robotics and adaptive agents.</p></article>
              <article><h3>Mind &amp; NeuroAI</h3><p>Computational neuroscience, self-models, memory and world-model revision.</p></article>
              <article><h3>Perception &amp; haptics</h3><p>Understanding tactile perception and developing ways to reconstruct sensory experiences.</p></article>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeading}><SectionTitle id="research" jp="研究" title="Selected research"/><a className={styles.inlineLink} href={cv} target="_blank" rel="noopener noreferrer">Full academic CV <span className={styles.arrow} aria-hidden="true" /></a></div>
            <div className={styles.papers}>
              {papers.map(p => <article key={p.title} className={styles.paper}>
                <div className={styles.paperMeta}><time>{p.year}</time><span>{p.area}</span></div>
                <div className={styles.paperBody}><h3>{p.title}</h3><p className={styles.subtitle}>{p.subtitle}</p><p>{p.summary}</p><p className={styles.venue}>{p.venue}<span> · Sole author</span></p></div>
              </article>)}
            </div>
          </section>

          <section className={styles.section}>
            <SectionTitle id="projects" jp="プロジェクト" title="Research &amp; project notebook"/>
            <div className={styles.projectGrid}>{projects.map(p =>
              <article className={styles.project} key={p.title}><time>{p.date}</time><h3>{p.title}</h3><p>{p.detail}</p><External href={p.url}>Repository</External></article>
            )}</div>
            <div className={styles.more}><External href={github}>All repositories</External><a className={styles.inlineLink} href="/docs/intro">Research notes <span aria-hidden="true">→</span></a></div>
          </section>

          <section className={styles.section}>
            <SectionTitle id="about" jp="略歴" title="Education &amp; experience"/>
            <div className={styles.timeline}>
              <article><time>Jan 2027 <span>Incoming</span></time><div><h3>Nanyang Technological University</h3><p>MSc Robotics &amp; Intelligent Systems · School of Mechanical &amp; Aerospace Engineering</p><p className={styles.location}>Singapore</p></div></article>
              <article><time>Sep – Nov 2026</time><div><h3>University of Bristol</h3><p>MSc Artificial Intelligence programme · Withdrew to pursue the NTU programme</p><p className={styles.location}>Bristol, United Kingdom</p></div></article>
              <article><time>Sep 2024 – May 2026</time><div><h3>Coventry University</h3><p>BSc (Hons) Computing Science · <strong>First Class Honours</strong></p><p className={styles.location}>Delivered with PSB Academy, Singapore</p></div></article>
              <article><time>Sep 2023 – Sep 2024</time><div><h3>IET Student Chapter</h3><p>Vice-President · Inter-university exchanges and engineering outreach</p><p className={styles.location}>Singapore</p></div></article>
            </div>
          </section>

          <section id="contact" className={styles.contact}>
            <div><p lang="ja" className={styles.greeting}>ご連絡</p><h2>Let's learn together.</h2><p>I welcome conversations about research, collaboration and visiting research opportunities in 2027.</p></div>
            <div className={styles.contactActions}><a className={styles.primary} href={email}>Get in touch <span className={styles.arrow} aria-hidden="true" /></a><a className={styles.inlineLink} href="/cv/Yohan_Zhou_CV.docx" download>CV in Word format <span aria-hidden="true">↓</span></a></div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
