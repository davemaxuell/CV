import { useState } from "react";
import type { Snapshot } from "../types";
import { assetUrl } from "./assetUrl";

/** `fixed` keeps a 16:10 frame so project rows line up; `natural` keeps a paper figure's own shape. */
export const SnapshotFigure = ({
  title,
  snapshots,
  frame = "fixed",
  lazy = false,
}: {
  title: string;
  snapshots: Snapshot[];
  frame?: "fixed" | "natural";
  lazy?: boolean;
}) => {
  const [index, setIndex] = useState(0);
  const active = snapshots[index];
  const frameClass = frame === "natural" ? "project-snapshot-frame--natural" : `project-snapshot-frame--${active.fit ?? "contain"}`;
  return (
    <figure className="project-snapshot">
      <a
        className={`project-snapshot-frame ${frameClass}`}
        href={assetUrl(active.src)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full size: ${active.label}`}
      >
        <img
          src={assetUrl(active.src)}
          alt={active.alt}
          loading={lazy ? "lazy" : undefined}
          decoding="async"
          className="project-snapshot-img"
        />
      </a>
      {snapshots.length > 1 && (
        <div className="project-snapshot-bar" role="group" aria-label={`${title} figures`}>
          {snapshots.map((snap, i) => (
            <button
              key={snap.src}
              type="button"
              aria-pressed={i === index}
              className={`project-snapshot-tab ${i === index ? "is-active" : ""}`}
              onClick={() => setIndex(i)}
            >
              {snap.label}
            </button>
          ))}
        </div>
      )}
      <figcaption className="project-snapshot-caption" aria-live="polite">{active.caption}</figcaption>
    </figure>
  );
};
