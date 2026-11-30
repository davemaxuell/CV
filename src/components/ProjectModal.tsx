import { useEffect, useState } from 'react';
import type { Project } from '../types';
import { X } from 'lucide-react';
import { useDialog } from './useDialog';
import { motion, useReducedMotion } from 'motion/react';
import { gentleEase } from './motionSettings';

export const ProjectModal = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  const dialogRef = useDialog(!!project, onClose);
  const reduced = useReducedMotion();
  const [snapIdx, setSnapIdx] = useState(0);

  useEffect(() => {
    setSnapIdx(0);
  }, [project?.id]);

  if (!project) return null;
  const snapshots = project.snapshots ?? [];
  const activeSnap = snapshots[snapIdx] ?? snapshots[0];

  return (
    <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-label={project.title}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.18, ease: gentleEase }}
      className="project-dialog cv-dialog"
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div data-avatar-context={`project:${project.id}`} className="project-document">
        <button className="document-close" onClick={onClose} aria-label="Close modal"><X size={18} /></button>
        <p className="document-meta">{project.period}{project.affiliation && ` · ${project.affiliation}`}</p>
        <h2>{project.title}</h2>
        {project.result && <p className="project-result">{project.result}</p>}
        {project.subtitle && <p>{project.subtitle}</p>}
        {activeSnap && (
          <div className="project-snapshot project-snapshot--modal">
            <div className={`project-snapshot-frame project-snapshot-frame--${activeSnap.fit ?? 'contain'}`}>
              <img
                src={`${import.meta.env.BASE_URL}${activeSnap.src.replace(/^\//, '')}`}
                alt={activeSnap.alt}
                className="project-snapshot-img"
              />
            </div>
            {snapshots.length > 1 && (
              <div className="project-snapshot-bar" role="tablist" aria-label={`${project.title} snapshots`}>
                {snapshots.map((snap, idx) => (
                  <button
                    key={snap.src}
                    type="button"
                    role="tab"
                    aria-selected={snapIdx === idx}
                    className={`project-snapshot-tab ${snapIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setSnapIdx(idx)}
                  >
                    {snap.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        <p>{project.description}</p>
        {project.highlights.length > 0 && <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
        <p className="document-tools">{project.tags.join(' · ')}</p>
        {project.modelUrl && <a className="project-link" href={project.modelUrl} target="_blank" rel="noopener noreferrer">Model on Hugging Face ↗</a>}
        {project.certificateUrl && <a className="project-link" href={project.certificateUrl} target="_blank" rel="noopener noreferrer">Certificate ↗</a>}
        {project.leaderboardUrl && <a className="project-link" href={project.leaderboardUrl} target="_blank" rel="noopener noreferrer">Official leaderboard ↗</a>}
      </div>
    </motion.div>
  );
};
