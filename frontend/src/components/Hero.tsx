import { useState } from 'react'
import profileImg from '../assets/profile.jpg'
import Reveal from './Reveal'
import { GitHubIcon, ArrowIcon, DownloadIcon } from './icons'

const PyPane = () => (
  <div className="code-pane active">
    <span className="ln"><span className="cm"># engineer.py — the day job</span></span>{'\n'}
    <span className="ln"><span className="kw">from</span> dataclasses <span className="kw">import</span> <span className="fn">dataclass</span></span>{'\n'}
    <span className="ln"> </span>{'\n'}
    <span className="ln"><span className="fn">@dataclass</span>(frozen=<span className="kw">True</span>)</span>{'\n'}
    <span className="ln"><span className="kw">class</span> <span className="ty">Engineer</span>:</span>{'\n'}
    <span className="ln">    <span className="pr">name</span>: <span className="ty">str</span></span>{'\n'}
    <span className="ln">    <span className="pr">role</span>: <span className="ty">str</span></span>{'\n'}
    <span className="ln">    <span className="pr">focus</span>: <span className="ty">tuple</span>[<span className="ty">str</span>, ...]</span>{'\n'}
    <span className="ln"> </span>{'\n'}
    <span className="ln">joshua = <span className="ty">Engineer</span>(</span>{'\n'}
    <span className="ln">    <span className="pr">name</span>=<span className="st">"Joshua Hoban"</span>,</span>{'\n'}
    <span className="ln">    <span className="pr">role</span>=<span className="st">"Software Engineer"</span>,</span>{'\n'}
    <span className="ln">    <span className="pr">focus</span>=(<span className="st">"Backend"</span>, <span className="st">"Automation"</span>, <span className="st">"Security"</span>),</span>{'\n'}
    <span className="ln">)</span>{'\n'}
    <span className="ln"><span className="fn">print</span>(<span className="st">{'f"{joshua.name} → shipping."'}</span>)</span>{'\n'}
    <span className="ln"><span className="cm">{'# > Joshua Hoban → shipping.'}</span> <span className="cursor-blink" /></span>
  </div>
)

const PsPane = () => (
  <div className="code-pane active">
    <span className="ln"><span className="cm"># profile.ps1 — automation roots</span></span>{'\n'}
    <span className="ln"><span className="kw">$me</span> = <span className="op">@{'{'}</span></span>{'\n'}
    <span className="ln">    <span className="pr">Role</span>   = <span className="st">"Software Engineer"</span></span>{'\n'}
    <span className="ln">    <span className="pr">Stack</span>  = <span className="st">"Python"</span>, <span className="st">"Odoo"</span>, <span className="st">"PowerShell 7+"</span></span>{'\n'}
    <span className="ln">    <span className="pr">Policy</span> = <span className="st">"Secure by default"</span></span>{'\n'}
    <span className="ln"><span className="op">{'}'}</span></span>{'\n'}
    <span className="ln"> </span>{'\n'}
    <span className="ln"><span className="fn">Write-Host</span> <span className="st">"Ready to build."</span> <span className="op">-Foreground</span> <span className="ty">Cyan</span></span>{'\n'}
    <span className="ln"><span className="cm"># &gt; Ready to build.</span> <span className="cursor-blink" /></span>
  </div>
)

const CodeCard = () => {
  const [tab, setTab] = useState<'py' | 'ps'>('py')
  return (
    <div className="code-card">
      <div className="code-top">
        <div className="lights">
          <i />
          <i />
          <i />
        </div>
        <div className="code-tabs" role="tablist">
          <button
            className="code-tab"
            role="tab"
            aria-selected={tab === 'py'}
            onClick={() => setTab('py')}
          >
            <span className="fdot" style={{ background: '#ffd43b' }} />
            engineer.py
          </button>
          <button
            className="code-tab"
            role="tab"
            aria-selected={tab === 'ps'}
            onClick={() => setTab('ps')}
          >
            <span className="fdot" style={{ background: '#5391d6' }} />
            profile.ps1
          </button>
        </div>
      </div>
      <div className="code-body">{tab === 'py' ? <PyPane /> : <PsPane />}</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap hero-grid">
        <Reveal className="hero-copy">
          <span className="hero-eyebrow">
            <span className="dot" />
            Backend &middot; Automation &middot; Applied Security
          </span>
          <h1>
            Building backends and
            <br />
            automations that <span className="grad">actually ship.</span>
          </h1>
          <p className="hero-lede">
            I'm <strong>Joshua Hoban</strong> &mdash; a <strong>Software Engineer</strong> at{' '}
            <strong>Nationwide Loan Consultants</strong>. I build <strong>Python backends</strong>,
            customize our <strong>Odoo CRM</strong>, and wire up the API integrations and automations
            that keep the business running. I also manage the company's security &mdash; firewalls,
            Microsoft 365, and endpoint protection &mdash; so what I ship is secure by default. B.S.
            Cybersecurity student at WGU.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#projects">
              <ArrowIcon />
              View Projects
            </a>
            <a
              className="btn btn-ghost"
              href="/Joshua_Hoban_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <DownloadIcon />
              Resume
            </a>
            <a
              className="btn btn-bare"
              href="https://github.com/MrHoban"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
              GitHub
            </a>
          </div>
          <div className="hero-meta">
            <div className="id-chip">
              <img src={profileImg} alt="Joshua Hoban" />
              <div>
                <div className="nm">Joshua Hoban</div>
                <div className="rl">// Software Engineer</div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <CodeCard />
        </Reveal>
      </div>
    </section>
  )
}
