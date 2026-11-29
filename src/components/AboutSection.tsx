import { SectionBadge } from "./SectionBadge";
import { LossLandscape3D } from "./LossLandscape3D";
import { personalInfo } from "../data/portfolioData";
export const AboutSection = () => (
  <section id="about" data-avatar-context="about" className="cv-section">
    <SectionBadge label="About" />
    <div className="about-layout">
      <div className="about-copy">
        <p className="about-lead">{personalInfo.aboutLead}</p>
        <ul className="about-points">
          {personalInfo.aboutPoints.map((point) => (
            <li key={point.label} data-avatar-context={point.avatarContext}>
              <strong>{point.label}:</strong> {point.text}
            </li>
          ))}
        </ul>
        <p className="about-note">{personalInfo.aboutNote}</p>
      </div>
      <LossLandscape3D />
    </div>
    <nav className="cv-navigation" aria-label="CV sections">
      <a href="#experience" data-avatar-context="experience">Experience</a>
      <a href="#publications" data-avatar-context="publications">Research</a>
      <a href="#education" data-avatar-context="education">Education</a>
      <a href="#projects" data-avatar-context="projects">Projects</a>
    </nav>
  </section>
);
