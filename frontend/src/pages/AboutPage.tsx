import { Link } from 'react-router-dom'
import profileImg from '../assets/profile.jpg'
import Reveal from '../components/Reveal'
import Footer from '../components/Footer'

const timeline = [
  {
    year: 'Age 10',
    title: 'First PC build',
    body: 'Built my first computer with my dad — the spark for everything that followed.',
  },
  {
    year: 'Age 12',
    title: 'First lines of code',
    body: 'Started in Roblox Lua, then taught myself Python — hooked on making things work.',
  },
  {
    year: 'High school',
    title: 'Learning it again',
    body: 'Came back to programming with C#, Java, and JavaScript, building small apps and leaning into real programming.',
  },
  {
    year: 'College',
    title: 'Back in the classroom',
    body: "Learned it again in college — and now I'm earning my B.S. in Cybersecurity & Information Assurance at WGU.",
  },
  {
    year: 'Now',
    title: 'Software Engineer',
    body: 'Software Engineer at Nationwide Loan Consultants — Python backends, our Odoo CRM, and both company websites, with security applied to everything I ship.',
  },
]

const chips = [
  { label: 'Python', lead: true },
  { label: 'Odoo / Odoo.sh', lead: true },
  { label: 'PowerShell', lead: true },
  { label: 'REST APIs' },
  { label: 'C#' },
  { label: 'ASP.NET Core' },
  { label: '.NET 8' },
  { label: 'SQL Server' },
  { label: 'TypeScript' },
  { label: 'React' },
  { label: 'Microsoft 365 Security' },
  { label: 'Entra ID' },
  { label: 'Azure' },
  { label: 'Git / GitHub' },
]

export default function AboutPage() {
  return (
    <>
      <main className="wrap">
        <Reveal>
          <Link
            to="/"
            className="sec-link"
            style={{ display: 'inline-flex', marginTop: 106 }}
          >
            &larr; Back to home
          </Link>
        </Reveal>

        <div className="about-hero" style={{ paddingTop: 24 }}>
          <Reveal className="photo-frame">
            <img src={profileImg} alt="Joshua Hoban" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">
              <span className="idx">//</span> About me
            </span>
            <h1>Joshua Hoban</h1>
            <p className="about-role">Software Engineer &middot; Nationwide Loan Consultants</p>
            <p
              style={{
                color: 'var(--dim)',
                fontSize: '15.5px',
                lineHeight: 1.7,
                marginTop: 18,
                maxWidth: '52ch',
              }}
            >
              I build the systems and automations that keep things running. I first learned to
              program at 12, learned it again in high school and again in college, and now do it
              full-time as a Software Engineer at Nationwide Loan Consultants.
            </p>
            <div className="hero-cta" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" to="/#contact">
                Get in touch
              </Link>
              <a
                className="btn btn-ghost"
                href="https://github.com/MrHoban"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="prose-grid">
          <div className="prose">
            <h2>Who I am</h2>
            <p>
              I'm a Software Engineer at Nationwide Loan Consultants, where I build Python
              backends, customize our Odoo CRM, and handle the integrations and automations that
              tie the business's systems together. I rebuilt the public websites for Nationwide and
              The Borrowing Club, moving both off legacy PHP to Next.js, and contributed to the
              company's CRM and Microsoft 365 migrations.
            </p>
            <p>
              Security isn't a separate job for me — it's part of how I build. I manage the
              company's firewalls, Microsoft 365 security and retention policies, and endpoint
              protection, and I'm earning a B.S. in Cybersecurity at WGU to go deeper. Before
              this, I worked in an MSP NOC, automating alert response with PowerShell.
            </p>
            <p>
              When I'm not at a keyboard, I'm battling waves at the beach (and getting burnt by the
              sun), or getting destroyed in League of Legends.
            </p>
          </div>
          <div className="prose">
            <h2>How I got here</h2>
            <p>
              I got into IT at 10, building my first PC with my father. At 12 I wrote my first code
              in Roblox Lua, then moved to Python. I came back to it in high school with C#, Java,
              and JavaScript, and again in college.
            </p>
            <p>
              College was never the plan — my family didn't see the value in it. But the deeper I
              got into IT, the more I loved it, and the more I wanted to build real software. That
              passion is what led me to pursue a Cybersecurity degree.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div style={{ margin: '70px 0' }}>
            <span className="eyebrow" style={{ marginBottom: 30, display: 'inline-flex' }}>
              <span className="idx">//</span> The path
            </span>
            <div className="timeline" style={{ marginTop: 26 }}>
              {timeline.map((t) => (
                <div className="tl-item" key={t.year}>
                  <div className="tl-yr">{t.year}</div>
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div style={{ margin: '70px 0 110px' }}>
            <span className="eyebrow" style={{ marginBottom: 24, display: 'inline-flex' }}>
              <span className="idx">//</span> Tech stack
            </span>
            <div className="chips" style={{ marginTop: 24 }}>
              {chips.map((c) => (
                <span className={`chip ${c.lead ? 'lead' : ''}`} key={c.label}>
                  {c.label}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </>
  )
}
