import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CollapsibleSection } from "./CollapsibleSection";
import { projects } from "../data/portfolioData";
import type { Project } from "../types";

const ProjectCard = ({
  project: p,
  onSelectProject,
}: {
  project: Project;
  onSelectProject: (p: Project) => void;
}) => {
  const [snapIdx, setSnapIdx] = useState(0);
  const snapshots = p.snapshots ?? [];
  const activeSnap = snapshots[snapIdx] ?? snapshots[0];
  const showDetailsButton =
    p.highlights.length > 0 &&
    !p.liveUrl &&
    !p.repositoryUrl &&
    !p.submissionUrl &&
    !p.certificateUrl;

  return (
    <article className="project-card" data-avatar-context={`project:${p.id}`}>
      {activeSnap && (
        <div className="project-snapshot">
          <div className={`project-snapshot-frame project-snapshot-frame--${activeSnap.fit ?? "contain"}`}>
            <img
              src={`${import.meta.env.BASE_URL}${activeSnap.src.replace(/^\//, "")}`}
              alt={activeSnap.alt}
              loading="lazy"
              decoding="async"
              className="project-snapshot-img"
            />
          </div>
          {snapshots.length > 1 && (
            <div
              className="project-snapshot-bar"
              role="tablist"
              aria-label={`${p.title} snapshots`}
            >
              {snapshots.map((snap, idx) => (
                <button
                  key={snap.src}
                  type="button"
                  role="tab"
                  aria-selected={snapIdx === idx}
                  className={`project-snapshot-tab ${snapIdx === idx ? "is-active" : ""}`}
                  onClick={() => setSnapIdx(idx)}
                >
                  {snap.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="project-copy">
        <p className="project-period">{p.period}</p>
        <h3>{p.title}</h3>
        {p.result && <p className="project-result">{p.result}</p>}
        <ul className="project-summary-list">
          {p.summaryPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="project-tools">{p.tags.slice(0, 4).join(" · ")}</p>
        <div className="project-actions">
          {showDetailsButton && (
            <button
              className="project-link"
              onClick={() => onSelectProject(p)}
              aria-label={`Read details: ${p.title}`}
            >
              Read details <ArrowUpRight size={12} aria-hidden="true" />
            </button>
          )}
          {p.liveUrl && (
            <a className="project-link" href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View project: ${p.title}`}>
              View project <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
          {p.repositoryUrl && (
            <a className="project-link project-link--github" href={p.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${p.title} on GitHub`} title="View on GitHub">
              <img src={`${import.meta.env.BASE_URL}links/github.svg`} alt="" width={18} height={18} />
            </a>
          )}
          {p.modelUrl && (
            <a className="project-link" href={p.modelUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${p.title} on Hugging Face`}>
              View model <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
          {p.submissionUrl && (
            <a className="project-link" href={p.submissionUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${p.title} on Devpost`}>
              Award on Devpost <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
          {p.certificateUrl && (
            <a className="project-link" href={p.certificateUrl} target="_blank" rel="noopener noreferrer" aria-label={`View certificate for ${p.title}`}>
              Certificate <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
          {p.leaderboardUrl && (
            <a className="project-link" href={p.leaderboardUrl} target="_blank" rel="noopener noreferrer" aria-label={`Official leaderboard: ${p.title}`}>
              Leaderboard <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection = ({
  onSelectProject,
}: {
  onSelectProject: (p: Project) => void;
}) => {
  return (
    <CollapsibleSection
      id="projects"
      label="Projects"
      avatarContext="projects"
      collapsedHint={`${projects.length} projects`}
    >
      <div className="project-grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onSelectProject={onSelectProject} />
        ))}
      </div>
    </CollapsibleSection>
  );
};
