// Language state. `t(text)` picks the current language from { fr, en }.
export const languages = ["fr", "en"];

function initialLanguage() {
  // Priority: ?lang=xx (used to print the PDFs) > last choice > browser language.
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (languages.includes(fromUrl)) return fromUrl;
  if (languages.includes(localStorage.lang)) return localStorage.lang;
  return navigator.language.startsWith("fr") ? "fr" : "en";
}

let current = initialLanguage();

export const getLanguage = () => current;

export function setLanguage(lang) {
  current = lang;
  localStorage.lang = lang;
  document.documentElement.lang = lang;
}

// A plain string is returned as-is (same text in every language).
export const t = (text) => (typeof text === "string" ? text : text[current]);
