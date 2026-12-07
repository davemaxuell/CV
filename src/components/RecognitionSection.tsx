import { CollapsibleSection } from "./CollapsibleSection";
import { recognitions, languageGroups, certificates } from "../data/portfolioData";
import type { RecognitionItem } from "../types";
const CredentialSection = ({
  id,
  label,
  collapsedHint,
  items,
}: {
  id: string;
  label: string;
  collapsedHint: string;
  items: RecognitionItem[];
}) => (
  <CollapsibleSection
    id={id}
    label={label}
    avatarContext="recognition"
    collapsedHint={collapsedHint}
  >
    <div className="recognition-list">
      {items.map((r) => (
        <article key={r.id} data-avatar-context={`recognition:${r.id}`} className="recognition-row">
          <div className="recognition-heading">
            <h3>{r.title}</h3>
            <span className="dot-leader" />
            <span>{r.year}</span>
          </div>
          <p>
            {r.issuer}
            {r.badge ? ` · ${r.badge}` : ""}
          </p>
          {(r.sourceUrl || r.certificateUrl) && (
            <div className="recognition-links">
              {r.sourceUrl && <a className="recognition-source" href={r.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`${r.sourceLabel || 'Official leaderboard'}: ${r.title}`}>{r.sourceLabel || 'Official leaderboard'} ↗</a>}
              {r.certificateUrl && <a className="recognition-source" href={r.certificateUrl} target="_blank" rel="noopener noreferrer" aria-label={`${r.certificateLabel || 'View certificate'}: ${r.title}`}>{r.certificateLabel || 'View certificate'} ↗</a>}
            </div>
          )}
        </article>
      ))}
    </div>
  </CollapsibleSection>
);

export const RecognitionSection = () => <CredentialSection id="recognition" label="Recognition" collapsedHint={`${recognitions.length} awards`} items={recognitions} />;
export const LanguageSkillsSection = () => (
  <CollapsibleSection id="language-skills" label="Language Skills" avatarContext="skills" collapsedHint={`${languageGroups.length} languages`}>
    <ul className="language-line">
      {languageGroups.map(({ language, credentials }) => (
        <li key={language}>
          <span className="language-name">{language}</span>
          <span className="language-credentials">
            {credentials.map((item) => (
              <span key={item.id} className="language-credential" data-avatar-context={`recognition:${item.id}`}>
                {item.credential}
                {item.year && <span className="language-year">, {item.year}</span>}
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  </CollapsibleSection>
);
export const CertificatesSection = () => <CredentialSection id="certificates" label="Course Completion Certificates" collapsedHint={`${certificates.length} certificates`} items={certificates} />;
