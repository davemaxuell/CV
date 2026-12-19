import type { Project } from '../types';
import { X } from 'lucide-react';
import { useDialog } from './useDialog';
import { motion, useReducedMotion } from 'motion/react';
import { gentleEase } from './motionSettings';
import { ProjectLinks } from './ProjectLinks';
import { SnapshotFigure } from './SnapshotFigure';

export const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const dialogRef = useDialog(true, onClose);
  const reduced = useReducedMotion();
  const snapshots = project.snapshots ?? [];

  return (
    <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-label={project.title}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.18, ease: gentleEase }}
      className="project-dialog cv-dialog"
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div data-avatar-context={`project:${project.id}`} className="project-document">
        <button className="document-close" onClick={onClose} aria-label="Close modal"><X size={18} /></button>
        <p className="document-meta">
          <span className="document-affiliation">{project.affiliation ?? ""}</span>
          <span className="document-date">{project.period}</span>
        </p>
        <h2>{project.title}</h2>
        {project.result && <p className="project-result">{project.result}</p>}
        {project.subtitle && <p className="case-subtitle">{project.subtitle}</p>}
        {snapshots.length > 0 && <SnapshotFigure title={project.title} snapshots={snapshots} />}
        <section className="case-section">
          <h3>Problem</h3>
          <p>{project.summary.problem} {project.context}</p>
        </section>
        <section className="case-section">
          <h3>Approach</h3>
          <p>{project.summary.approach}</p>
        </section>
        {project.decisions.length > 0 && (
          <section className="case-section">
            <h3>Key decisions</h3>
            <ul className="case-decisions">
              {project.decisions.map((d) => (
                <li key={d.choice}><strong>{d.choice}</strong> {d.reason}</li>
              ))}
            </ul>
          </section>
        )}
        {project.evaluation && (
          <section className="case-section">
            <h3>Evaluation</h3>
            <p>{project.evaluation}</p>
          </section>
        )}
        {(project.summary.outcome || project.results.length > 0) && (
          <section className="case-section">
            <h3>Results</h3>
            {project.summary.outcome && <p>{project.summary.outcome}</p>}
            {project.results.length > 0 && (
              <dl className="case-results">
                {project.results.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        )}
        {project.limitations && (
          <section className="case-section">
            <h3>Limitations</h3>
            <p>{project.limitations}</p>
          </section>
        )}
        {project.role && (
          <section className="case-section">
            <h3>Role</h3>
            <p>{project.role}</p>
          </section>
        )}
        <p className="document-tools">{project.tags.join(', ')}</p>
        <div className="project-actions case-links"><ProjectLinks project={project} /></div>
      </div>
    </motion.div>
  );
};
