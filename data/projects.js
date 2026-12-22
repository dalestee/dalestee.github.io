// Projects. Optional fields: link { url, label }, image, featured.
// Ordered by relevance to data science / engineering; featured cards are highlighted.
// Text fields are { fr, en }; a plain string is shown as-is in both languages.
export const projects = [
  {
    featured: true,
    context: {
      fr: "Master 1 · projet d'équipe (4)",
      en: "Master 1 · team project (4)",
    },
    title: "XiaTech",
    text: {
      fr: "Assistant d'analytics piloté par un agent IA : API FastAPI, interface React, requêtes BigQuery, données dans MongoDB. Déploiement continu sur Google Cloud (Cloud Run et Cloud Storage) via GitHub Actions.",
      en: "Analytics assistant driven by an AI agent: FastAPI API, React UI, BigQuery queries, data in MongoDB. Continuous deployment to Google Cloud (Cloud Run and Cloud Storage) with GitHub Actions.",
    },
    tags: ["FastAPI", "React", "Gemini", "BigQuery", "MongoDB", "Docker", "GitHub Actions", "GCP"],
    link: {
      url: "https://storage.googleapis.com/xiatech-ui/index.html",
      label: {
        fr: "Voir la démo en ligne",
        en: "View live demo",
      },
    },
  },
  {
    featured: true,
    context: {
      fr: "Master 1 · projet de recherche",
      en: "Master 1 · research project",
    },
    title: {
      fr: "Controverses et structures argumentatives",
      en: "Controversies and argument structures",
    },
    text: {
      fr: "Collecte de textes (HAL, Le Monde, Reddit, ecologie.gouv.fr), nettoyage, puis extraction et classement des arguments par document et modélisation de sujets avec BERTopic.",
      en: "Collected texts (HAL, Le Monde, Reddit, ecologie.gouv.fr), cleaned them, then extracted and ranked arguments per document and modelled topics with BERTopic.",
    },
    tags: ["Python", "spaCy", "BERTopic", "Web scraping", "Docker"],
  },
  {
    featured: true,
    context: {
      fr: "Projet personnel",
      en: "Personal project",
    },
    title: {
      fr: "Analyse des prix de vols Paris–Séoul",
      en: "Paris–Seoul flight price analysis",
    },
    text: {
      fr: "Collecte des tarifs aller-retour via l'API Travelpayouts dans un historique CSV dédoublonné, puis analyse avec pandas : prix par mois et jour de départ, vols directs ou avec escales.",
      en: "Collects round-trip fares from the Travelpayouts API into a deduplicated CSV history, then analyzes them with pandas: prices by departure month and weekday, direct vs connecting flights.",
    },
    tags: ["Python", "pandas", "REST API", "CSV"],
  },
  {
    context: "Python",
    title: {
      fr: "Projets de data et ML",
      en: "Data and ML projects",
    },
    text: {
      fr: "Reconnaissance d'images et traitement de données en Python, projets cloud sur Google Cloud et Azure, bases NoSQL et graphes.",
      en: "Image recognition and data processing in Python, cloud projects on Google Cloud and Azure, NoSQL and graph databases.",
    },
    tags: ["PyTorch", "scikit-learn", "BigQuery", "Azure SQL", "Neo4j"],
  },
  {
    context: {
      fr: "Master 1 · cours",
      en: "Master 1 · coursework",
    },
    title: {
      fr: "Comparaison d'outils d'OCR",
      en: "OCR tool comparison",
    },
    text: {
      fr: "Test de Tesseract, EasyOCR et ABBYY sur des scans, avec un script de métriques qui compare chaque résultat à un texte de référence.",
      en: "Tested Tesseract, EasyOCR and ABBYY on scans, with a metrics script comparing each output against a ground-truth text.",
    },
    tags: ["Python", "Tesseract", "EasyOCR", "ABBYY"],
  },
  {
    context: {
      fr: "Projet personnel",
      en: "Personal project",
    },
    title: {
      fr: "Signature de PDF hors ligne",
      en: "Offline PDF signing",
    },
    text: {
      fr: "Outil en ligne de commande qui repère par OCR l'endroit à signer et y place la signature sans recouvrir de texte. Rien ne quitte la machine.",
      en: "Command-line tool that uses OCR to find where to sign and places the signature there without covering any text. Nothing leaves the machine.",
    },
    tags: ["Python", "Tesseract", "OCR", "unittest"],
    link: {
      url: "https://github.com/dalestee/sign-pdf",
      label: {
        fr: "Voir le code sur GitHub",
        en: "View code on GitHub",
      },
    },
  },
  {
    context: {
      fr: "Master 1 · cours",
      en: "Master 1 · coursework",
    },
    title: {
      fr: "Compression sans perte (LZ78)",
      en: "Lossless compression (LZ78)",
    },
    text: {
      fr: "Implémentation de LZ78 en Python avec encodage binaire, et mesure des taux de compression selon la taille du texte.",
      en: "Implemented LZ78 in Python with binary encoding, and measured compression ratios across text sizes.",
    },
    tags: ["Python", "LZ78", "matplotlib"],
  },
  {
    context: "RoboCup SSL · NAMeC · 2023–2024",
    title: {
      fr: "Robots footballeurs autonomes",
      en: "Autonomous soccer robots",
    },
    text: {
      fr: "L'un des trois étudiants responsables du comportement des robots (6 par équipe), en Rust, avec des étudiants en mécanique et en électronique. 4e place au championnat du monde à Eindhoven.",
      en: "One of three students in charge of robot behavior (6 robots per team), written in Rust, working with mechanical and electrical engineering students. 4th place at the world championship in Eindhoven.",
    },
    tags: ["Rust", "Robotics"],
  },
];
