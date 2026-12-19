/* THESIS: Let reviewers read Dave's academic record directly in a personal research page.
 * OWN-WORLD: White canvas, Roboto, quiet orange links, date columns, unboxed bibliography.
 * STORY: Meet an undergraduate researcher, inspect preparation and evidence, open papers or make contact.
 * FIRST VIEWPORT: Compact navigation, bold name, biography at left and a 250px portrait at right; education follows.
 * FORM: User-pinned https://hoyeonchang.github.io/; measured reference screenshots are the approved direction. */
import { useEffect, useId, useState, type ReactNode } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { personalInfo, educationList, experiences, publications, projects, recognitions, languageGroups, certificates, skillCategories, techStackPills, getPublicationBreakdown, getProjectBrief } from '../data/portfolioData';
import type { Experience } from '../types';
import { InstitutionLogo } from '../components/InstitutionLogo';
import { useSmoothScroll } from '../components/useSmoothScroll';
import { OPEN_SECTION_EVENT } from '../components/sectionEvents';
import portrait from '../assets/images/dave-profile.jpg';

const portfolioUrl = 'https://dave-maxuell-cv.vercel.app/';
const academicIds = ['bufs-present', 'unist-intern', 'bufs-bgcf', 'teaching-assistant'];
const academicExperiences = experiences.filter(item => academicIds.includes(item.id));
const industryExperiences = experiences.filter(item => !academicIds.includes(item.id));
const chronologicalPublications = [...publications].sort((a, b) => Number(b.year) - Number(a.year));
const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Section({
  id,
  title,
  collapsedHint,
  children,
}: {
  id: string;
  title: string;
  collapsedHint?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);
  const panelId = useId();
  useEffect(() => {
    const onOpenSection = (event: Event) => {
      const targetId = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (targetId === id) setOpen(true);
    };
    const onHashChange = () => {
      if (window.location.hash === `#${id}`) setOpen(true);
    };
    window.addEventListener(OPEN_SECTION_EVENT, onOpenSection);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener(OPEN_SECTION_EVENT, onOpenSection);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [id]);

  return <section id={id} className={`academic-section ${open ? 'is-open' : 'is-collapsed'}`} aria-labelledby={`${id}-heading`}>
    <h2 id={`${id}-heading`} className="academic-section-heading">
      <button type="button" className="academic-section-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(prev => !prev)}>
        <span className="academic-section-title">{title}</span>
        {!open && collapsedHint && <span className="academic-section-hint" aria-hidden="true">{collapsedHint}</span>}
        <ChevronDown className="academic-section-chevron" size={18} aria-hidden="true" />
      </button>
    </h2>
    <div id={panelId} className="academic-section-panel" aria-hidden={!open}>
      <div className="academic-section-panel-inner">{children}</div>
    </div>
  </section>;
}

function DatedEntry({ date, title, children }: { date: string; title: ReactNode; children: ReactNode }) {
  return (
    <article className="academic-entry">
      <div className="academic-entry-head">
        <h3>{title}</h3>
        {date && <span className="academic-date">{date}</span>}
      </div>
      <div className="academic-entry-body">{children}</div>
    </article>
  );
}

function ExperienceEntries({ items }: { items: Experience[] }) {
  return <div className="academic-entries">{items.map(item => <DatedEntry key={item.id} date={item.period} title={item.role}>
    <p className="academic-organization"><InstitutionLogo id={item.id} company={item.company} className="academic-logo" />
      <span>{item.company}{item.id === 'teaching-assistant' && ', BUFS'}</span>
    </p>
    {item.highlightPoints.length > 0 && <ul className="academic-summary-list">{item.highlightPoints.map(point => <li key={point}>{point}</li>)}</ul>}
    <details className="academic-details"><summary>Work details</summary>
      {item.department && <p>{item.department}</p>}
      <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
      {item.tools && <p className="academic-muted">{item.tools.join(', ')}</p>}
    </details>
  </DatedEntry>)}</div>;
}

export default function AcademicPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  useSmoothScroll();
  const socialLinks = [
    { name: 'Google Scholar', href: personalInfo.scholar, icon: 'googlescholar.svg' },
    { name: 'GitHub', href: personalInfo.github, icon: 'github.svg' },
    { name: 'LinkedIn', href: personalInfo.linkedin, icon: 'linkedin.svg' },
  ];
  return <>
    <a className="academic-skip" href="#about">Skip to content</a>
    <header className="academic-nav">
      <div className="academic-nav-inner">
        <nav className="academic-socials" aria-label="Profiles and CV">
          {socialLinks.map(link => <a key={link.name} href={link.href} {...external} aria-label={link.name} title={link.name}>
            <img src={`/links/${link.icon}`} alt="" width="18" height="18" />
          </a>)}
          <a href={personalInfo.cvUrl} {...external}>View CV</a>
        </nav>
        <button className="academic-menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="academic-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        <nav id="academic-navigation" className={`academic-navigation ${menuOpen ? 'is-open' : ''}`} aria-label="Sections" onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('.academic-menu-toggle')?.focus(); } }}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#publications" onClick={() => setMenuOpen(false)}>Publications</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href={portfolioUrl} {...external}>Portfolio ↗</a>
        </nav>
      </div>
    </header>

    <main className="academic-main">
      <section id="about" className="academic-intro" aria-labelledby="academic-name">
        <h1 id="academic-name">{personalInfo.name}</h1>
        <p className="academic-subtitle">Undergraduate student, AI research</p>
        <figure className="academic-portrait"><img src={portrait} alt="Dave Maxuell" width="960" height="1280" fetchPriority="high" /></figure>
        <p className="academic-email">Email: <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></p>
        <div className="academic-bio">
          <p>{personalInfo.aboutLead}</p>
          <ul className="academic-about-points">
            {personalInfo.aboutPoints.map(point => (
              <li key={point.label}>
                <strong>{point.label}</strong>
                <ul>{point.details.map(detail => <li key={detail.text}>{detail.term && <span className="academic-about-term">{detail.term}:</span>} {detail.href ? <a href={detail.href} {...external} aria-label={`${detail.text} paper on arXiv`}>{detail.text} ↗</a> : detail.text}</li>)}</ul>
              </li>
            ))}
          </ul>
          <p className="academic-about-note">{personalInfo.aboutNote}</p>
        </div>
        <p className="academic-availability">{personalInfo.status} — <a href={`mailto:${personalInfo.email}`}>Get in touch</a></p>
      </section>

      <Section id="education" title="Education" collapsedHint={`${educationList.length} entries`}>
        <div className="academic-entries">{educationList.map(item => <DatedEntry key={item.id} date={item.period} title={item.degree}>
          <p className="academic-organization"><InstitutionLogo id={item.id} company={item.institution} className="academic-logo" /><span>{item.institution}</span></p>
          {item.highlightPoints.length > 0 && <ul className="academic-summary-list">{item.highlightPoints.map(point => <li key={point}>{point}</li>)}</ul>}
          <details className="academic-details"><summary>Program details</summary><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul></details>
        </DatedEntry>)}</div>
      </Section>

      <Section id="research-experience" title="Research & Teaching" collapsedHint={`${academicExperiences.length} roles`}>
        <ExperienceEntries items={academicExperiences} />
      </Section>

      <Section id="publications" title="Publications" collapsedHint={`${publications.length} papers`}>
        <p className="academic-section-note">{publications.filter(item => item.authorRole === 'First author').length} first-author works listed | <a href={personalInfo.scholar} {...external}>Google Scholar ↗</a></p>
        <div className="academic-publications">{chronologicalPublications.map(paper => <article key={paper.id} className="academic-publication">
          <div className="academic-entry-head">
            <h3>{paper.paperUrl ? <a href={paper.paperUrl} {...external}>{paper.title}</a> : paper.title}</h3>
            <span className="academic-date">{paper.year}</span>
          </div>
          <p className="academic-author">Dave Maxuell ({paper.authorRole})</p>
          <p className="academic-venue">{paper.conference}</p>
          {paper.status && <p className="academic-result">{paper.status}</p>}
          {paper.award && <p className="academic-result">{paper.award.replace(' 🏆', '')}</p>}
          {paper.highlightPoints.length > 0 && <ul className="academic-summary-list academic-publication-summary">{paper.highlightPoints.map(point => <li key={point}>{point}</li>)}</ul>}
          {paper.paperUrl && <div className="academic-links"><a href={paper.paperUrl} {...external} aria-label={`View paper on ${paper.paperSource ?? "Google Scholar"}: ${paper.title}`}>Paper on {paper.paperSource ?? "Google Scholar"} ↗</a></div>}
          <details className="academic-details"><summary>Abstract &amp; research breakdown</summary>
            <p className="academic-abstract"><strong>Abstract.</strong> {paper.abstract}</p>
            {paper.figures?.map(figure => (
              <figure key={figure.src} className="academic-figure">
                <a href={figure.src} {...external} aria-label={`Open full size: ${figure.label}`}><img src={figure.src} alt={figure.alt} loading="lazy" decoding="async" /></a>
                <figcaption>{figure.caption}</figcaption>
              </figure>
            ))}
            <div className="academic-breakdown">
              {getPublicationBreakdown(paper).map(item => (
                <div key={item.label} className="academic-point">
                  <span className="academic-point-label">{item.label}</span>
                  <p className="academic-point-body">{item.text}</p>
                </div>
              ))}
            </div>
            <dl className="academic-metrics">{paper.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
            <p className="academic-muted">{paper.pages && `Proceedings pp. ${paper.pages} | `}{paper.tags.join(', ')}</p>
          </details>
        </article>)}</div>
      </Section>

      <Section id="industry-experience" title="Industry Experience" collapsedHint={`${industryExperiences.length} roles`}>
        <ExperienceEntries items={industryExperiences} />
      </Section>

      <Section id="projects" title="Projects" collapsedHint={`${projects.length} projects`}>
        <div className="academic-entries">{projects.map(project => <DatedEntry key={project.id} date={project.period} title={project.title}>
          {project.result && <p className="academic-result">{project.result}</p>}
          <ul className="academic-summary-list academic-project-overview">{project.overview.map(point => <li key={point}>{point}</li>)}</ul>
          <div className="academic-links">
            {project.liveUrl && <a href={project.liveUrl} {...external} aria-label={`View project: ${project.title}`}>Live project ↗</a>}
            {project.repositoryUrl && <a className="academic-github-link" href={project.repositoryUrl} {...external} aria-label={`View ${project.title} on GitHub`} title="View on GitHub"><img src="/links/github.svg" alt="" width="18" height="18" /></a>}
            {project.modelUrl && <a href={project.modelUrl} {...external} aria-label={`View ${project.title} on Hugging Face`}>Model on Hugging Face ↗</a>}
            {project.submissionUrl && <a href={project.submissionUrl} {...external} aria-label={`View ${project.title} on Devpost`}>Award on Devpost ↗</a>}
            {project.certificateUrl && <a href={project.certificateUrl} {...external} aria-label={`View certificate for ${project.title}`}>Certificate ↗</a>}
            {project.leaderboardUrl && <a href={project.leaderboardUrl} {...external} aria-label={`Official leaderboard: ${project.title}`}>Official leaderboard ↗</a>}
          </div>
          <details className="academic-details"><summary>Case study</summary>
            {project.subtitle && <p>{project.subtitle}</p>}
            {project.affiliation && <p className="academic-muted">{project.affiliation}</p>}
            <div className="academic-breakdown academic-project-brief">
              {getProjectBrief(project).map(item => (
                <div key={item.label} className="academic-point">
                  <span className="academic-point-label">{item.label}</span>
                  <p className="academic-point-body">{item.text}</p>
                </div>
              ))}
            </div>
            <p><strong>Why it is hard.</strong> {project.context}</p>
            {project.decisions.length > 0 && <>
              <p><strong>Key decisions.</strong></p>
              <ul>{project.decisions.map(decision => <li key={decision.choice}><strong>{decision.choice}</strong> {decision.reason}</li>)}</ul>
            </>}
            {project.evaluation && <p><strong>Evaluation.</strong> {project.evaluation}</p>}
            {project.results.length > 0 && <dl className="academic-metrics">{project.results.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>}
            {project.limitations && <p><strong>Limitations.</strong> {project.limitations}</p>}
            {project.role && <p><strong>Role.</strong> {project.role}</p>}
            <p className="academic-muted">{project.tags.join(', ')}</p>
          </details>
        </DatedEntry>)}</div>
      </Section>

      <Section id="recognition" title="Awards & Recognition" collapsedHint={`${recognitions.length} awards`}>
        <div className="academic-entries">{recognitions.map(item => <DatedEntry key={item.id} date={item.year} title={item.title}>
          <p className="academic-muted">{item.issuer}</p>
          {item.badge && <p className="academic-result">{item.badge}</p>}
          {(item.sourceUrl || item.certificateUrl) && (
            <div className="academic-links">
              {item.sourceUrl && <a href={item.sourceUrl} {...external} aria-label={`${item.sourceLabel || 'Official leaderboard'}: ${item.title}`}>{item.sourceLabel || 'Official leaderboard'} ↗</a>}
              {item.certificateUrl && <a href={item.certificateUrl} {...external} aria-label={`${item.certificateLabel || 'View certificate'}: ${item.title}`}>{item.certificateLabel || 'View certificate'} ↗</a>}
            </div>
          )}
        </DatedEntry>)}</div>
      </Section>

      <Section id="skills" title="Technical Skills" collapsedHint={`${skillCategories.length - 1} areas`}>
        <div className="academic-tech-stack">{techStackPills.map(tech => <span key={tech.name}><img src={`/tech/${tech.icon}`} alt="" width="24" height="24" loading="lazy" />{tech.name}</span>)}</div>
        <div className="academic-skills">{skillCategories.filter(skill => skill.id !== 'human-languages').map(skill => <details key={skill.id} className="academic-details"><summary>{skill.title}</summary><p>{skill.items.join(', ')}</p></details>)}</div>
      </Section>

      <Section id="languages" title="Languages" collapsedHint={`${languageGroups.length} languages`}>
        <div className="academic-entries academic-languages">
          {languageGroups.map(({ language, credentials }) => (
            <article key={language} className="academic-entry academic-language-entry">
              <div className="academic-entry-body">
                <ul className="academic-language-list">
                  {credentials.map((item, index) => (
                    <li key={item.id} className="academic-language-item">
                      {index === 0 ? <h3 className="academic-language-label">{language}</h3> : <span className="academic-language-spacer" aria-hidden="true" />}
                      <span className="academic-language-main">
                        <span className="academic-language-credential">{item.credential}</span>
                        {item.issuer && <span className="academic-muted">{item.issuer}</span>}
                      </span>
                      {item.year && <span className="academic-date academic-language-year">{item.year}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="certificates" title="Course Completion Certificates" collapsedHint={`${certificates.length} certificates`}>
        <div className="academic-entries">{certificates.map(item => <DatedEntry key={item.id} date={item.year} title={item.title}>
          <p className="academic-muted">{item.issuer}</p>
          {item.badge && <p className="academic-result">{item.badge}</p>}
          {item.certificateUrl && (
            <div className="academic-links">
              <a href={item.certificateUrl} {...external} aria-label={`${item.certificateLabel || 'View certificate'}: ${item.title}`}>{item.certificateLabel || 'View certificate'} ↗</a>
            </div>
          )}
        </DatedEntry>)}</div>
      </Section>

      <footer className="academic-footer" id="contact">
        <p>{personalInfo.name}, {personalInfo.location}</p>
        <p><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a><span aria-hidden="true"> | </span><a href={`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`}>{personalInfo.phone}</a></p>
        <p><a href={personalInfo.cvUrl} {...external}>View CV ↗</a><span aria-hidden="true"> | </span><a href={portfolioUrl} {...external}>Interactive portfolio ↗</a></p>
      </footer>
    </main>
  </>;
}
