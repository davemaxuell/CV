import { useEffect, useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { panelTransition } from "./motionSettings";
import { OPEN_SECTION_EVENT } from "./sectionEvents";

export const CollapsibleSection = ({
  id,
  label,
  avatarContext,
  collapsedHint,
  defaultOpen = true,
  children,
}: {
  id: string;
  label: string;
  avatarContext?: string;
  collapsedHint?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const [animating, setAnimating] = useState(false);
  const panelId = useId();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onOpenSection = (event: Event) => {
      const targetId = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (targetId === id) setOpen(true);
    };
    const onHashChange = () => {
      if (window.location.hash === `#${id}`) setOpen(true);
    };
    window.addEventListener(OPEN_SECTION_EVENT, onOpenSection);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener(OPEN_SECTION_EVENT, onOpenSection);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [id]);

  return (
    <section
      id={id}
      data-avatar-context={avatarContext}
      className={`cv-section cv-section--collapsible ${open ? "is-section-open" : "is-section-collapsed"}`}
    >
      <h2 className="section-badge section-badge--collapsible">
        <button
          type="button"
          className="section-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            if (!reduced) setAnimating(true);
            setOpen((prev) => !prev);
          }}
        >
          <span className="section-toggle-label">{label}</span>
          {!open && collapsedHint && (
            <span className="section-toggle-hint" aria-hidden="true">
              {collapsedHint}
            </span>
          )}
          <span className="section-toggle-rule" aria-hidden="true" />
          <span className="section-toggle-control" aria-hidden="true">
            <ChevronDown className="section-toggle-chevron" size={16} />
          </span>
        </button>
      </h2>
      <AnimatePresence initial={false} onExitComplete={() => setAnimating(false)}>
        {open && (
          <motion.div
            id={panelId}
            className="section-panel"
            style={{ overflow: animating ? "hidden" : "visible" }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduced ? { duration: 0 } : panelTransition}
            onAnimationStart={() => {
              if (!reduced) setAnimating(true);
            }}
            onAnimationComplete={() => setAnimating(false)}
          >
            <div className="section-panel-inner">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
