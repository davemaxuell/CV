import { useState, type FormEvent } from "react";
import { CollapsibleSection } from "./CollapsibleSection";
import { personalInfo } from "../data/portfolioData";
export const ContactSection = () => {
  const [opened, setOpened] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `CV inquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  return (
    <CollapsibleSection
      id="contact"
      label="Contact me"
      avatarContext="contact"
      collapsedHint="Email form"
    >
      <form className="contact-form" onSubmit={submit}>
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows={5} required />
        </label>
        <button className="primary-button" type="submit">
          Open email draft
        </button>
        <p className="form-note" role="status">
          {opened
            ? "Your email client should open with a pre-filled draft—if not, reach me directly at "
            : "Opens a pre-filled draft in your email client, or email me directly at "}
          <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
        </p>
      </form>
    </CollapsibleSection>
  );
};
