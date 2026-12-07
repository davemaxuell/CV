import { SectionBadge } from "./SectionBadge";
import { personalInfo } from "../data/portfolioData";
export const AboutSection = () => (
  <section id="about" data-avatar-context="about" className="cv-section">
    <SectionBadge label="About" />
    <div className="about-copy">
      <p className="about-lead">{personalInfo.aboutLead}</p>
      <ul className="about-points">
        {personalInfo.aboutPoints.map((point) => (
          <li key={point.label} data-avatar-context={point.avatarContext}>
            <strong>{point.label}</strong>
            <ul>
              {point.details.map((detail) => (
                <li key={detail.text}>
                  {detail.term && <span className="about-term">{detail.term}:</span>}{" "}
                  {detail.href ? (
                    <a href={detail.href} target="_blank" rel="noopener noreferrer" aria-label={`${detail.text} paper on arXiv`}>
                      {detail.text} ↗
                    </a>
                  ) : (
                    detail.text
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="about-note">{personalInfo.aboutNote}</p>
    </div>
    <nav className="cv-navigation" aria-label="CV sections">
      <a href="#experience" data-avatar-context="experience">Experience</a>
      <a href="#publications" data-avatar-context="publications">Research</a>
      <a href="#education" data-avatar-context="education">Education</a>
      <a href="#projects" data-avatar-context="projects">Projects</a>
    </nav>
  </section>
);
