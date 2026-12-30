import React from 'react';

const ArrowUpRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const highlights = [
  {
    number: '01',
    category: 'HEALTHTECH / CLOUD',
    title: 'Healthcare audit & compliance',
    description: 'Engineered a HIPAA-aligned audit portal backend, connecting GCP FHIR datastores and IAM role-based access controls to a React application.',
    tags: ['Python', 'FastAPI', 'GCP FHIR', 'React'],
  },
  {
    number: '02',
    category: 'FINTECH / PAYMENTS',
    title: 'Collections at scale',
    description: 'Owned and scaled EMI collections workflows processing an average of ₹100 Cr monthly, with automated payment reminders and real-time ledger synchronization.',
    tags: ['EMI collections', 'Payment reminders', 'Ledger workflows'],
  },
  {
    number: '03',
    category: 'GENAI / PRODUCT',
    title: 'A production GenAI assistant',
    description: 'Architected and delivered an interactive assistant using LangChain RAG pipelines, structured prompts, and the Vercel AI SDK.',
    tags: ['LangChain', 'RAG', 'Vercel AI SDK'],
  },
];

const experience = [
  {
    period: 'JUN 2025 — PRESENT',
    role: 'Technical Lead 1',
    company: 'CitiusTech',
    points: [
      'Built a HIPAA-aligned audit portal backend using FastAPI, GCP FHIR datastores, and IAM role-based access control to expose compliance AuditEvent resources to a React SPA.',
      'Standardized AI-assisted SDLC workflows for a four-engineer team with modular .cursor rules and reusable skills to enforce standards, automate merge requests, and sync Jira updates.',
      'Developed and deployed Node.js and Express.js microservices on Google Cloud Run for high-throughput healthcare workflows.',
    ],
  },
  {
    period: 'FEB 2024 — APR 2025',
    role: 'Senior Software Engineer',
    company: 'UPRIO',
    points: [
      'Architected and delivered a production GenAI assistant using LangChain RAG, structured prompts, and the Vercel AI SDK, improving response accuracy and latency.',
      'Engineered subscription billing workflows using AWS Lambda and event-driven serverless architecture for automated recurring payments.',
      'Improved reliability and query performance through database indexing and root-cause debugging across production services.',
    ],
  },
  {
    period: 'JUL 2023 — FEB 2024',
    role: 'Senior Software Engineer',
    company: 'Codosphere',
    points: [
      'Scoped client requirements, architected third-party system integrations, and delivered end-to-end digital lending workflows as a Solution Engineer.',
    ],
  },
  {
    period: 'JAN 2022 — JUL 2023',
    role: 'Senior Software Engineer',
    company: "BYJU'S",
    points: [
      'Owned and scaled EMI collections workflows processing ₹100 Cr in average monthly collections, with automated SMS and WhatsApp payment reminders.',
      'Built TL Collect real-time ledger workflows to track field agent collections and synchronize repayment statuses.',
      'Led and mentored four engineers across technical design reviews, sprint execution, and production reliability.',
    ],
  },
  {
    period: 'JAN 2020 — JAN 2022',
    role: 'Software Engineer',
    company: "BYJU'S",
    points: [
      'Integrated two NBFC lending partners via enterprise APIs for digital loan origination and disbursement.',
      'Developed and maintained online KYC verification and payment gateway API integrations for customer onboarding.',
    ],
  },
  {
    period: 'MAY 2018 — DEC 2019',
    role: 'Support Engineer',
    company: "BYJU'S",
    points: [
      'Maintained Loan Management System production stability and automated bulk data reconciliation using Python and role-based access administration.',
    ],
  },
];

const skills = [
  { title: 'AI & GenAI', items: 'RAG pipelines, AI agents, MCP, prompt & context engineering, LangChain, Vercel AI SDK, structured outputs, .cursor AI governance & tooling' },
  { title: 'Backend & APIs', items: 'Node.js, TypeScript, JavaScript, Python, Express.js, FastAPI, REST APIs, microservices, enterprise API integrations' },
  { title: 'Cloud & data', items: 'GCP Cloud Run, Cloud Functions, Healthcare API, FHIR, BigQuery; AWS Lambda, SQS, Batch; PostgreSQL, MongoDB' },
  { title: 'Frontend & mobile', items: 'React.js, Next.js, React Native' },
];

export default function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Hrishikesh Konwar, back to top">
          <span className="brand-mark">hk<span>.</span></span>
          <span className="brand-name">HRISHIKESH KONWAR<br /><span>ENGINEERING LEAD</span></span>
        </a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRight /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-main">
            <p className="eyebrow"><span className="status-dot" /> ENGINEERING LEAD &nbsp;/&nbsp; APPLIED AI & FORWARD DEPLOYED</p>
            <h1>Building systems<br />that <em>matter.</em></h1>
            <p className="hero-description">I&apos;m Hrishikesh Konwar, an Applied AI and Forward Deployed Engineering Lead partnering with stakeholders to build production AI, cloud-native platforms, and high-volume financial systems.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">Explore my experience <span>↓</span></a>
              <a className="button button-outline" href="/resume.pdf" download>Download resume <ArrowUpRight /></a>
            </div>
          </div>
          <aside className="hero-aside" aria-label="Career overview">
            <img className="hero-portrait" src="/hrishikesh-konwar.jpg" alt="Hrishikesh Konwar" width="768" height="1024" />
            <div className="aside-label"><span>THE SHORT VERSION</span><span>↗</span></div>
            <div className="hero-stat"><strong>8+</strong><span>years of engineering<br />experience</span></div>
            <div className="hero-stat"><strong>₹100 Cr</strong><span>average monthly EMI collections<br />supported at BYJU&apos;S</span></div>
            <div className="hero-stat"><strong>4</strong><span>engineers led and mentored</span></div>
            <p className="aside-footer">HEALTHTECH &nbsp;·&nbsp; FINTECH &nbsp;·&nbsp; GENAI</p>
          </aside>
          <div className="hero-bottom"><span>BASED IN BENGALURU, INDIA</span><span>SCROLL TO EXPLORE &nbsp; ↓</span></div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-intro">
            <div><p className="eyebrow">01 / SELECTED WORK</p><h2>Work with<br /><em>real-world impact.</em></h2></div>
            <p>A closer look at some of the platforms and products I&apos;ve helped build across healthcare, financial services, and AI.</p>
          </div>
          <article className="featured-project">
            <div className="featured-project-heading">
              <p className="eyebrow">FEATURED AI PROJECT / REACT WIDGET</p>
              <h3>Governed Portfolio AI Assistant &amp; Embeddable React Widget</h3>
              <p>A reusable npm-published chat widget backed by a TypeScript and Node.js service.</p>
            </div>
            <div className="featured-project-details">
              <ul>
                <li>Uses full-context prompt caching, turn-1 semantic caching, and complexity-based model routing to reduce inference cost and time to first token.</li>
                <li>Connects MCP servers for live GitHub repository queries, with structured JSON outputs and input/output guardrails.</li>
                <li>Instruments production tracing with Langfuse and automates hallucination and faithfulness evaluations in CI/CD with Promptfoo.</li>
              </ul>
              <ul className="tags" aria-label="Featured project technologies">
                {['Node.js', 'TypeScript', 'Vercel AI SDK', 'MCP', 'Langfuse', 'Promptfoo', 'Zod'].map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </article>
          <div className="work-grid">
            {highlights.map((item) => (
              <article className="work-card" key={item.number}>
                <div className="card-top"><span>{item.category}</span><span>{item.number} / 03</span></div>
                <div className="card-symbol" aria-hidden="true">✳</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="tags" aria-label={`${item.title} technologies`}>
                  {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-intro">
            <div><p className="eyebrow">02 / EXPERIENCE</p><h2>A career built<br /><em>on solving problems.</em></h2></div>
            <p>From production support to technical leadership, with hands-on engineering at every step.</p>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article className="experience-item" key={`${job.company}-${job.period}`}>
                <div className="experience-date">{job.period}</div>
                <div className="experience-detail">
                  <div className="experience-heading"><h3>{job.role}</h3><span>{job.company}</span></div>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-intro">
            <div><p className="eyebrow">03 / EXPERTISE</p><h2>The tools behind<br /><em>the work.</em></h2></div>
            <p>A full-stack toolkit spanning product interfaces, backend systems, cloud infrastructure, and AI.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.title}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{skill.title}</h3>
                <p>{skill.items}</p>
              </article>
            ))}
          </div>
          <div className="education">
            <p className="eyebrow">EDUCATION</p>
            <div><h3>B.Tech, Electronics & Telecommunication</h3><p>Konark Institute of Science and Technology (KIST), Bhubaneswar <span> / APRIL 2017</span></p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div><p className="eyebrow">04 / GET IN TOUCH</p><h2>Have something<br /><em>worth building?</em></h2></div>
          <div className="contact-copy">
            <p>Let&apos;s connect about engineering, ambitious products, and the problems behind them.</p>
            <a href="mailto:hrishikeshkonwar31295@gmail.com">hrishikeshkonwar31295@gmail.com <ArrowUpRight /></a>
            <a className="contact-phone" href="tel:+918011313956">+91 80113 13956 <ArrowUpRight /></a>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/hrishikesh-konwar/">LinkedIn <ArrowUpRight /></a>
              <a href="https://github.com/Hrishikesh-konwar">GitHub <ArrowUpRight /></a>
            </div>
          </div>
          <footer><span>© {new Date().getFullYear()} HRISHIKESH KONWAR</span><a href="/resume.pdf" download>DOWNLOAD RESUME <ArrowUpRight /></a><a href="#top">BACK TO TOP ↑</a></footer>
        </section>
      </main>
    </div>
  );
}
