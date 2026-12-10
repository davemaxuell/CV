import { ArrowUpRight } from "lucide-react";
import { CollapsibleSection } from "./CollapsibleSection";
import { ProjectLinks } from "./ProjectLinks";
import { SnapshotFigure } from "./SnapshotFigure";
import { projects, getProjectBrief } from "../data/portfolioData";
import type { Project, ProjectEvidenceSheet } from "../types";

const ProjectEvidence = ({ sheet }: { sheet: ProjectEvidenceSheet }) => (
  <div className="project-snapshot project-evidence">
    <div className="project-evidence-frame">
      <p className="project-evidence-heading">{sheet.heading}</p>
      <dl className="project-evidence-list">
        {sheet.items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
    <p className="project-snapshot-caption">{sheet.caption}</p>
  </div>
);

const ProjectCard = ({ project: p, onSelectProject }: { project: Project; onSelectProject: (p: Project) => void }) => {
  const snapshots = p.snapshots ?? [];
  const hasVisualPane = snapshots.length > 0 || Boolean(p.evidenceSheet);
  return (
    <article className={`project-card ${hasVisualPane ? "" : "project-card--text"}`} data-avatar-context={`project:${p.id}`}>
      {snapshots.length > 0 ? (
        <SnapshotFigure title={p.title} snapshots={snapshots} lazy />
      ) : p.evidenceSheet ? (
        <ProjectEvidence sheet={p.evidenceSheet} />
      ) : null}
      <div className="project-copy">
        <div className="project-header">
          <p className="project-period">{p.period}</p>
          <h3>{p.title}</h3>
          {p.result && <p className="project-result">{p.result}</p>}
        </div>
        <dl className="project-brief">
          {getProjectBrief(p).map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.text}</dd>
            </div>
          ))}
        </dl>
        <div className="project-footer">
          <p className="project-tools">{p.tags.slice(0, 4).join(" · ")}</p>
          <div className="project-actions">
            <button className="project-link project-link--primary" onClick={() => onSelectProject(p)} aria-label={`Read case study: ${p.title}`}>
              Read case study <ArrowUpRight size={12} aria-hidden="true" />
            </button>
            <ProjectLinks project={p} />
          </div>
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection = ({ onSelectProject }: { onSelectProject: (p: Project) => void }) => (
  <CollapsibleSection id="projects" label="Projects" avatarContext="projects" collapsedHint={`${projects.length} projects`}>
    <div className="project-list">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} onSelectProject={onSelectProject} />
      ))}
    </div>
  </CollapsibleSection>
);
