import { motion, type Variants } from 'framer-motion'
import Reveal from './Reveal'
import { GitHubIcon } from './icons'

interface Project {
  title: string
  description: string
  language: string
  langColor: string
  tags: string[]
  link: string
  linkLabel: string
  live?: boolean
  client?: boolean
}

const featured = {
  title: 'AIOps Center',
  description:
    'Multi-tenant IT operations platform — unified dashboard, alert engine, automation workflows, vector-search knowledge base, and a RAG-powered AI assistant. Security is designed in from the start: role-based access control and strict tenant isolation, with Docker for local development and GitHub Actions CI.',
  language: 'TypeScript',
  langColor: '#3178c6',
  tags: ['Full-Stack', 'RBAC', 'Multi-Tenant', 'AI'],
  link: 'https://github.com/MrHoban/aiops-center',
}

const projects: Project[] = [
  {
    title: 'Nationwide Loan Consultants',
    description:
      "Rebuilt the company's public website from its legacy PHP codebase as a prerendered Next.js app on Vercel — including all of its integrations and affiliate pages.",
    language: 'Next.js',
    langColor: '#ffffff',
    tags: [],
    link: 'https://nationwideloanconsultants.com',
    linkLabel: '↗ nationwideloanconsultants.com',
    live: true,
  },
  {
    title: 'The Borrowing Club',
    description:
      'Migrated the loan-matching service’s public site off legacy PHP to Next.js on Vercel, and built all of its integrations and affiliate pages.',
    language: 'Next.js',
    langColor: '#ffffff',
    tags: [],
    link: 'https://theborrowingclub.com',
    linkLabel: '↗ theborrowingclub.com',
    live: true,
  },
  {
    title: 'Betancourt & Co',
    description:
      'Client website for a residential remodeling and construction business. Built with Next.js 15 App Router, TypeScript, and Tailwind — contact form powered by Resend, deployed on Vercel with a custom domain.',
    language: 'Next.js',
    langColor: '#ffffff',
    tags: [],
    link: 'https://betancourtco.com',
    linkLabel: '↗ betancourtco.com',
    client: true,
  },
  {
    title: 'Ticket Management System',
    description:
      'Full-stack Python ticketing system with a customer submission portal and staff dashboard — admin auth, full ticket lifecycle, and live status updates.',
    language: 'Python',
    langColor: '#4b8bbe',
    tags: [],
    link: 'https://github.com/MrHoban/ticket-management-system',
    linkLabel: 'View source',
  },
  {
    title: 'NOC Automation Lab',
    description:
      'PowerShell toolkit that correlates SentinelOne quarantine state, NinjaOne RMM health, and Acronis backup status into a single source of truth — reusable modules, structured logging, and explicit error handling.',
    language: 'PowerShell',
    langColor: '#5391d6',
    tags: [],
    link: 'https://github.com/MrHoban/NOC-Automation-Lab',
    linkLabel: 'View source',
  },
  {
    title: 'Live Portfolio',
    description:
      'This site — a React + TypeScript portfolio with animated UI, responsive layout, and Vercel deployment. Built with Vite, Tailwind, and Framer Motion.',
    language: 'React',
    langColor: '#5c78f6',
    tags: [],
    link: 'https://joshuahoban.dev',
    linkLabel: '↗ joshuahoban.dev',
    live: true,
  },
]

const card: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">
              <span className="idx">02</span> / Projects
            </span>
            <h2 className="sec-title">Things I've built</h2>
            <p className="sec-sub">
              Backend platforms, production sites, and automation tooling.
            </p>
          </div>
          <a className="sec-link" href="https://github.com/MrHoban" target="_blank" rel="noreferrer">
            View all on GitHub &rarr;
          </a>
        </Reveal>

        <Reveal>
          <div className="proj-feat">
            <div className="pf-main">
              <div className="pf-badge">
                <span className="star">&#9733;</span> Featured Project
              </div>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
            </div>
            <div className="pf-side">
              <div className="lang-row">
                <span className="lang-dot" style={{ background: featured.langColor }} />
                {featured.language}
              </div>
              <div className="tag-list">
                {featured.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <a className="gh-link" href={featured.link} target="_blank" rel="noreferrer">
                <GitHubIcon />
                View source
              </a>
            </div>
          </div>
        </Reveal>

        <div className="proj-grid">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              className="proj-card"
              variants={card}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="pc-top">
                <div className="lang-row">
                  <span className="lang-dot" style={{ background: p.langColor }} />
                  {p.language}
                </div>
                {p.client && (
                  <span className="status-pill client">Client</span>
                )}
                {p.live && (
                  <span className="status-pill live">
                    <span className="dot" />
                    Live
                  </span>
                )}
              </div>
              <h4>{p.title}</h4>
              <p>{p.description}</p>
              <a className="gh-link" href={p.link} target="_blank" rel="noreferrer">
                {p.linkLabel === 'View source' ? <GitHubIcon /> : null}
                {p.linkLabel}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
