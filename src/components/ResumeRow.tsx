import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { panelTransition } from './motionSettings';

export const ResumeRow = ({
  title,
  subtitle,
  date,
  icon,
  award,
  summary,
  status,
  preview,
  action,
  avatarContext,
  children,
}: {
  title: string;
  subtitle: string;
  date: string;
  icon?: ReactNode;
  award?: string;
  summary?: string | string[];
  status?: string;
  preview?: ReactNode;
  action?: ReactNode;
  avatarContext?: string;
  children: ReactNode;
}) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotion();
  return (
    <article data-avatar-context={avatarContext} className={`resume-row ${open ? "is-open" : ""}`}>
      <button
        className="resume-trigger"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {icon && <span className="resume-logo">{icon}</span>}
        <span className="resume-heading">
          <span className="resume-title">{title}</span>
          <span className="resume-subtitle">{subtitle}</span>
          {status && <span className="resume-status">{status}</span>}
          {award && <span className="resume-award">{award}</span>}
          {Array.isArray(summary) ? (
            summary.length > 0 && (
              <span className="resume-summary resume-summary--bullets" role="list">
                {summary.map((point) => (
                  <span key={point} className="resume-summary-item" role="listitem">
                    {point}
                  </span>
                ))}
              </span>
            )
          ) : (
            summary && <span className="resume-summary">{summary}</span>
          )}
        </span>
        <span className="resume-date">{date}</span>
        <ChevronDown className="resume-chevron" size={14} aria-hidden="true" />
      </button>
      {preview && !open && (
        <button
          type="button"
          className="resume-preview-trigger"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`Explore interactive figure and breakdown for ${title}`}
          onClick={() => setOpen(true)}
        >
          {preview}
        </button>
      )}
      {action && <div className="resume-action">{action}</div>}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : panelTransition
            }
            className="resume-panel"
          >
            <div className="resume-details">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};
