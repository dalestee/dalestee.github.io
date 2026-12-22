// One render function per page section. Each returns the HTML for its <section>.
// To add a section: write its function here, add `<section id="...">` in index.html,
// and register it in `sections` (bottom of this file).
import { profile } from "../data/profile.js";
import { ui } from "../data/ui.js";
import { experience } from "../data/experience.js";
import { projects } from "../data/projects.js";
import { education } from "../data/education.js";
import { skills } from "../data/skills.js";
import { languages } from "../data/languages.js";
import { t } from "./i18n.js";
import { card, chips, sectionTitle, timelineItem } from "./components.js";

const title = (id) => sectionTitle(ui.sections[id]);

function hero() {
  const btn = (href, label, cls = "") => `<a class="btn ${cls}" href="${href}">${label}</a>`;
  return `
    <div class="tag">${t(profile.school)}</div>
    <h1>${profile.name.first}<br><span>${profile.name.last}</span></h1>
    <p>${t(profile.tagline)}</p>
    ${btn("#contact", t(ui.cta), "primary")}
    ${btn(profile.github, "GitHub")}
    ${btn(profile.linkedin, "LinkedIn")}
    <a class="btn" id="pdf-link" href="">${t(ui.pdf)}</a>`;
}

const about = () => title("about") + card({ text: profile.about });

const exp = () =>
  title("exp") +
  `<div class="stack">${experience
    .map((e) => card({ tag: `${e.org} · ${e.place} · ${t(e.period)}`, title: e.role, text: e.text, tags: e.tags }))
    .join("")}</div>`;

const projectCard = (p) =>
  card({
    tag: t(p.context),
    cls: p.featured ? "featured" : "",
    title: p.title,
    text: p.text,
    tags: p.tags,
    extra:
      (p.link ? `<p><a href="${p.link.url}">${t(p.link.label)}</a></p>` : "") +
      (p.image ? `<img src="${p.image.src}" alt="${p.image.alt}">` : ""),
  });

const projectsSection = () =>
  title("projects") + `<div class="grid">${projects.map(projectCard).join("")}</div>`;

const edu = () =>
  title("edu") + `<div class="timeline">${education.map(timelineItem).join("")}</div>`;

const skillsSection = () =>
  title("skills") +
  `<div class="grid">${skills.map((g) => card({ title: g.title, tags: g.items })).join("")}</div>`;

const languagesSection = () =>
  title("languages") + `<div class="card">${chips(languages)}</div>`;

const contact = () =>
  title("contact") +
  `<div class="card"><p>
      <a href="mailto:${profile.email}">${profile.email}</a><br>
      <a href="${profile.linkedin}">LinkedIn</a> · <a href="${profile.github}">github.com/dalestee</a><br>
      ${t(profile.location)}
    </p></div>`;

// section id (in index.html) -> render function
export const sections = {
  hero,
  about,
  exp,
  projects: projectsSection,
  edu,
  skills: skillsSection,
  languages: languagesSection,
  contact,
};
