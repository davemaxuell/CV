export const OPEN_SECTION_EVENT = "cv:open-section";

export function notifyOpenSection(id: string) {
  window.dispatchEvent(new CustomEvent(OPEN_SECTION_EVENT, { detail: { id } }));
}
