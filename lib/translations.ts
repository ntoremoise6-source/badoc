export type Lang = "fr" | "en";

export const translations = {
  fr: {
    nav: {
      talents: "Talents",
      recruiters: "Recruteurs",
      howItWorks: "Comment ça marche",
      myCv: "Mon CV",
      login: "Connexion",
      logout: "Déconnexion",
    },
    hero: {
      badge: "La synergie des compétences",
      titleStart: "La base de données des compétences de la ",
      titleHighlight: "Diaspora congolaise",
      subtitle:
        "BADOC valorise l'expertise des professionnels congolais d'ici et d'ailleurs pour créer des opportunités de collaboration et de développement durable.",
      ctaJoin: "Rejoindre BADOC",
      ctaRecruiters: "Espace Recruteurs",
      check1: "Profils & diplômes vérifiés",
      check2: "Compétences ESCO",
      check3: "Visibilité contrôlée",
      photoTag: "Réseau international BADOC",
      photoCaption:
        "Connecter les talents de la diaspora aux entreprises et institutions en RDC et à l'international.",
    },
    footer: {
      tagline: "La synergie des compétences pour la diaspora congolaise.",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      talents: "Talents",
      recruiters: "Recruiters",
      howItWorks: "How it works",
      myCv: "My CV",
      login: "Sign in",
      logout: "Sign out",
    },
    hero: {
      badge: "The synergy of skills",
      titleStart: "The skills database of the ",
      titleHighlight: "Congolese Diaspora",
      subtitle:
        "BADOC showcases the expertise of Congolese professionals at home and abroad to create opportunities for collaboration and sustainable development.",
      ctaJoin: "Join BADOC",
      ctaRecruiters: "Recruiter Space",
      check1: "Verified profiles & degrees",
      check2: "ESCO skills standard",
      check3: "Controlled visibility",
      photoTag: "BADOC International Network",
      photoCaption:
        "Connecting diaspora talent with companies and institutions in the DRC and worldwide.",
    },
    footer: {
      tagline: "The synergy of skills for the Congolese diaspora.",
      rights: "All rights reserved.",
    },
  },
} as const;
