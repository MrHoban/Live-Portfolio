import { motion, type Variants } from 'framer-motion'
import Reveal from './Reveal'

interface StackGroup {
  num: string
  title: string
  desc: string
  chips: { label: string; lead?: boolean }[]
}

const groups: StackGroup[] = [
  {
    num: '{ }',
    title: 'Backend & APIs',
    desc: 'Python and Odoo in production every day, plus C#/.NET services.',
    chips: [
      { label: 'Python', lead: true },
      { label: 'Odoo / Odoo.sh', lead: true },
      { label: 'REST APIs' },
      { label: 'C#' },
      { label: '.NET 8' },
      { label: 'EF Core' },
      { label: 'SQL Server' },
    ],
  },
  {
    num: '~#',
    title: 'Applied Security',
    desc: 'Run in production — and built into everything I ship.',
    chips: [
      { label: 'Microsoft 365 Security', lead: true },
      { label: 'Entra ID & MFA' },
      { label: 'Active Directory' },
      { label: 'Firewall Configuration' },
      { label: 'Endpoint Protection' },
    ],
  },
  {
    num: '$_',
    title: 'Automation & Scripting',
    desc: 'Removing the manual work from IT and business operations.',
    chips: [
      { label: 'PowerShell 7+', lead: true },
      { label: 'Python', lead: true },
      { label: 'Bash' },
      { label: 'REST integrations' },
    ],
  },
  {
    num: '</>',
    title: 'Frontend & Cloud',
    desc: 'Typed interfaces when a project needs a UI, and where it all runs.',
    chips: [
      { label: 'TypeScript', lead: true },
      { label: 'React' },
      { label: 'Tailwind' },
      { label: 'Azure' },
      { label: 'Vercel' },
      { label: 'Docker' },
      { label: 'GitHub Actions' },
    ],
  },
]

const card: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
}

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">
              <span className="idx">01</span> / Tech Stack
            </span>
            <h2 className="sec-title">The tools I build with</h2>
            <p className="sec-sub">
              Python backends and integrations, automation that removes manual work, and security
              applied throughout.
            </p>
          </div>
        </Reveal>

        <div className="stack-grid">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              className="stack-card"
              variants={card}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              whileHover={{ y: -3 }}
            >
              <h3>
                <span className="cnum">{g.num}</span> {g.title}
              </h3>
              <p className="desc">{g.desc}</p>
              <div className="chips">
                {g.chips.map((c) => (
                  <span className={`chip ${c.lead ? 'lead' : ''}`} key={c.label}>
                    {c.label}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
