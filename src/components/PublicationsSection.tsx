import { CollapsibleSection } from "./CollapsibleSection";
import { ResumeRow } from "./ResumeRow";
import { SnapshotFigure } from "./SnapshotFigure";
import { publications, personalInfo, getPublicationBreakdown } from "../data/portfolioData";

export const PublicationsSection = () => (
  <CollapsibleSection
    id="publications"
    label="Research / Publications"
    avatarContext="publications"
    collapsedHint={`${publications.length} papers`}
  >
    <p className="section-context">
      {publications.filter(p => p.authorRole === 'First author').length} first-author works listed · {publications.filter(p => p.award).length} Excellent Paper Awards
      {' · '}<a href={personalInfo.scholar} target="_blank" rel="noopener noreferrer">View Google Scholar ↗</a>
    </p>
    <div className="resume-list publication-list">
      {publications.map((p) => (
        <ResumeRow
          key={p.id}
          avatarContext={`publication:${p.id}`}
          title={p.title}
          subtitle={`${p.conference} · ${p.authorRole}`}
          date={p.year}
          award={p.award}
          status={p.status}
          summary={p.highlightPoints}
          action={p.paperUrl && <a href={p.paperUrl} target="_blank" rel="noopener noreferrer" aria-label={`View paper on ${p.paperSource ?? "Google Scholar"}: ${p.title}`}>View paper on {p.paperSource ?? "Google Scholar"} ↗</a>}
        >
          <div className="paper-panel">
            <div className="paper-visual">
              {p.figures && p.figures.length > 0 && (
                <SnapshotFigure title={p.title} snapshots={p.figures} frame="natural" lazy />
              )}
              <dl className="publication-metrics">
                {p.metrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="paper-text">
              <div className="publication-abstract">
                <span className="publication-abstract-label">Abstract</span>
                <p className="publication-abstract-body">{p.abstract}</p>
              </div>
              <div className="publication-breakdown">
                {getPublicationBreakdown(p).map((item) => (
                  <div key={item.label} className="publication-point">
                    <span className="publication-point-label">{item.label}</span>
                    <p className="publication-point-body">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="detail-tools publication-meta">
            {p.pages && <span>Proceedings pp. {p.pages} · </span>}
            {p.tags.join(" · ")}
          </p>
        </ResumeRow>
      ))}
    </div>
  </CollapsibleSection>
);
