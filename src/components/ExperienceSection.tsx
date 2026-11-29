import { CollapsibleSection } from "./CollapsibleSection";
import { ResumeRow } from "./ResumeRow";
import { InstitutionLogo } from "./InstitutionLogo";
import { experiences } from "../data/portfolioData";
export const ExperienceSection = () => (
  <CollapsibleSection
    id="experience"
    label="Experience"
    avatarContext="experience"
    collapsedHint={`${experiences.length} roles`}
  >
    <div className="resume-list">
      {experiences.map((e) => (
        <ResumeRow
          key={e.id}
          avatarContext={`experience:${e.id}`}
          title={e.company}
          subtitle={e.role}
          date={e.period}
          summary={e.highlightPoints}
          icon={
            <InstitutionLogo
              id={e.id}
              company={e.company}
              className="w-full h-full"
            />
          }
        >
          <p>{e.department}</p>
          <ul>
            {e.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {e.tools && <p className="detail-tools">{e.tools.join(" · ")}</p>}
        </ResumeRow>
      ))}
    </div>
  </CollapsibleSection>
);
