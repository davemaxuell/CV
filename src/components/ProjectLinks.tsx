import { ArrowUpRight } from "lucide-react";
import type { Project } from "../types";
import { assetUrl } from "./assetUrl";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export const ProjectLinks = ({ project: p }: { project: Project }) => (
  <>
    {p.liveUrl && (
      <a className="project-link" href={p.liveUrl} {...external} aria-label={`View project: ${p.title}`}>
        View project <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    )}
    {p.repositoryUrl && (
      <a className="project-link project-link--github" href={p.repositoryUrl} {...external} aria-label={`View ${p.title} on GitHub`} title="View on GitHub">
        <img src={assetUrl("/links/github.svg")} alt="" width={18} height={18} />
      </a>
    )}
    {p.modelUrl && (
      <a className="project-link" href={p.modelUrl} {...external} aria-label={`View ${p.title} on Hugging Face`}>
        View model <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    )}
    {p.submissionUrl && (
      <a className="project-link" href={p.submissionUrl} {...external} aria-label={`View ${p.title} on Devpost`}>
        Award on Devpost <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    )}
    {p.certificateUrl && (
      <a className="project-link" href={p.certificateUrl} {...external} aria-label={`View certificate for ${p.title}`}>
        Certificate <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    )}
    {p.leaderboardUrl && (
      <a className="project-link" href={p.leaderboardUrl} {...external} aria-label={`Official leaderboard: ${p.title}`}>
        Leaderboard <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    )}
  </>
);
