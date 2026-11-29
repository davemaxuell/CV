import { Award } from "lucide-react";
import { CollapsibleSection } from "./CollapsibleSection";
import { ResumeRow } from "./ResumeRow";
import { InstitutionLogo } from "./InstitutionLogo";
import { educationList } from "../data/portfolioData";
export const EducationSection = () => (
  <CollapsibleSection
    id="education"
    label="Education"
    avatarContext="education"
    collapsedHint={`${educationList.length} entries`}
  >
    <div className="resume-list">
      {educationList.map((e) => (
        <ResumeRow
          key={e.id}
          avatarContext={`education:${e.id}`}
          title={e.institution}
          subtitle={e.degree}
          date={e.period}
          summary={[e.gpa && `GPA: ${e.gpa}`, e.expectedGraduation && `Expected graduation: ${e.expectedGraduation}`].filter(Boolean).join(' · ') || undefined}
          icon={
            e.iconType === "scholarship" ? (
              <Award size={28} />
            ) : (
              <InstitutionLogo
                id={e.id}
                company={e.institution}
                className="w-full h-full"
              />
            )
          }
        >
          <ul>
            {e.details.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {e.gpa && <p>GPA: {e.gpa}</p>}
        </ResumeRow>
      ))}
    </div>
  </CollapsibleSection>
);
