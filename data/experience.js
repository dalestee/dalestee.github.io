// Work experience, newest first. Add an entry to add a card.
// Text fields are { fr, en }.
export const experience = [
  {
    org: "MAIF",
    place: "Niort",
    period: {
      fr: "Avr–Juin 2026",
      en: "Apr–Jun 2026",
    },
    role: {
      fr: "Stagiaire Data Science",
      en: "Data Science Intern",
    },
    text: {
      fr: "Contributions à Shapash, la bibliothèque Python open source de MAIF pour l'explicabilité du ML. Refonte du générateur de rapports d'audit de modèles : architecture modulaire de blocs pilotée par YAML, rapport HTML interactif autonome, sans dépendance à Jupyter. Compatibilité pandas 3.0, passage des versions Python supportées à 3.11–3.14 (publié sur PyPI), correction de bugs de la WebApp (Dash, Flask, Plotly). 11 pull requests avec revue de code, pre-commit, ruff et pytest.",
      en: "Contributed to Shapash, MAIF's open-source Python library for ML explainability. Redesigned the model audit report generator: a modular, YAML-driven block architecture producing a self-contained interactive HTML report with no Jupyter dependency. Made Shapash compatible with pandas 3.0, moved supported Python to 3.11–3.14 (shipped on PyPI), fixed WebApp bugs (Dash, Flask, Plotly). 11 pull requests with code review, pre-commit, ruff and pytest.",
    },
    tags: ["Python", "SHAP / LIME", "Dash / Flask / Plotly", "CI · pytest · ruff"],
  },
  {
    org: "ZEISS",
    place: "Bordeaux",
    period: {
      fr: "Sept 2024–Août 2025",
      en: "Sep 2024–Aug 2025",
    },
    role: {
      fr: "Apprenti développeur logiciel industriel",
      en: "Industrial Software Development Apprentice",
    },
    text: {
      fr: "Scripts Python d'automatisation dans ZEISS Inspect (scanners 3D ATOS) pour 5 clients industriels dont Airbus Helicopters et Safran. Pour Airbus : workflow de mesure automatisé de bout en bout sur un scanner T-SCAN Hawk, avec guidage de l'opérateur, validation de pièce et génération de rapport, qui réduit les erreurs humaines et permet à des opérateurs peu formés de mener des missions à l'étranger. Automatisation de workflows Excel par API.",
      en: "Python automation scripts in ZEISS Inspect (ATOS 3D scanners) for 5 industrial clients including Airbus Helicopters and Safran. For Airbus: an end-to-end automated measurement workflow on a T-SCAN Hawk scanner with operator guidance, part validation and report generation, reducing human error and letting lightly trained operators run missions abroad. Automated Excel workflows through APIs.",
    },
    tags: ["Python", "ZEISS Inspect", "3D scanning", "Excel APIs"],
  },
  {
    org: "Ochanomizu University",
    place: "Tokyo",
    period: {
      fr: "Avr 2024",
      en: "Apr 2024",
    },
    role: {
      fr: "Stagiaire de recherche, ML et NLP",
      en: "Research Intern, ML and NLP",
    },
    text: {
      fr: "Outils pour Hasktorch, le binding Haskell de Torch, et modèles de machine learning en programmation fonctionnelle (NLP, classification d'images), dans une petite communauté de recherche avec peu de documentation.",
      en: "Built tooling for Hasktorch, the Haskell binding for Torch, and developed ML models with functional programming (NLP, image classification) in a small research community with little documentation.",
    },
    tags: ["Haskell", "Hasktorch", "NLP"],
  },
];
