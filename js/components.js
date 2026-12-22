// Small HTML builders. Each takes data and returns a string; no state, no DOM access.
import { t } from "./i18n.js";

export const chips = (items = []) =>
  `<div class="chips">${items.map((item) => `<span>${t(item)}</span>`).join("")}</div>`;

export const sectionTitle = (text) => `<h2>${t(text)}</h2>`;

// Generic card. All parts are optional.
export function card({ tag, title, text, tags, extra = "", cls = "" }) {
  return `
    <div class="card ${cls}">
      ${tag ? `<div class="tag">${tag}</div>` : ""}
      ${title ? `<h3>${t(title)}</h3>` : ""}
      ${text ? `<p>${t(text)}</p>` : ""}
      ${tags ? chips(tags) : ""}
      ${extra}
    </div>`;
}

export const timelineItem = ({ title, meta }) =>
  `<div><b>${t(title)}</b><span>${t(meta)}</span></div>`;
