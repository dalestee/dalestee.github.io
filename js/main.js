// Entry point: renders every section and wires the nav and the language button.
import { ui } from "../data/ui.js";
import { sections } from "./sections.js";
import { getLanguage, setLanguage, t } from "./i18n.js";

const NAV_ITEMS = ["about", "exp", "skills", "projects", "contact"];

function render() {
  const lang = getLanguage();

  for (const [id, renderSection] of Object.entries(sections)) {
    document.getElementById(id).innerHTML = renderSection();
  }

  document.getElementById("nav-links").innerHTML = NAV_ITEMS
    .map((id) => `<a class="link" href="#${id}">${t(ui.sections[id])}</a>`)
    .join("");

  // The button shows the language you would switch TO.
  document.getElementById("lang").textContent = lang === "fr" ? "EN" : "FR";
  document.getElementById("pdf-link").href = `portfolio-${lang}.pdf`;
}

document.getElementById("lang").onclick = () => {
  setLanguage(getLanguage() === "fr" ? "en" : "fr");
  render();
};

setLanguage(getLanguage());
render();
