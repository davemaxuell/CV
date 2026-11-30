import { ArrowUpRight } from "lucide-react";
import { CollapsibleSection } from "./CollapsibleSection";
import { ProjectLinks } from "./ProjectLinks";
import { SnapshotFigure } from "./SnapshotFigure";
import { projects, getProjectBrief } from "../data/portfolioData";
import type { Project } from "../types";

const ProjectCard = ({ project: p, onSelectProject }: { project: Project; onSelectProject: (p: Project) => void }) => {
  const snapshots = p.snapshots ?? [];
  return (
    <article className={`project-card ${snapshots.length ? "" : "project-card--text"}`} data-avatar-context={`project:${p.id}`}>
      {snapshots.length > 0 && <SnapshotFigure title={p.title} snapshots={snapshots} lazy />}
      <div className="project-copy">
        <p className="project-period">{p.period}</p>
        <h3>{p.title}</h3>
        {p.result && <p className="project-result">{p.result}</p>}
        <dl className="project-brief">
          {getProjectBrief(p).map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.text}</dd>
            </div>
          ))}
        </dl>
        <p className="project-tools">{p.tags.slice(0, 4).join(" · ")}</p>
        <div className="project-actions">
          <button className="project-link project-link--primary" onClick={() => onSelectProject(p)} aria-label={`Read case study: ${p.title}`}>
            Read case study <ArrowUpRight size={12} aria-hidden="true" />
          </button>
          <ProjectLinks project={p} />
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
