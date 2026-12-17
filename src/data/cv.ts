export interface TimelineEntry {
  period: string;
  title: string;
  organization?: string;
  highlights: string[];
}

export interface ProjectEntry extends TimelineEntry {
  category: "Perso" | "École";
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface LanguageEntry {
  name: string;
  level: string;
  percent: number;
}

export interface CvData {
  identity: {
    firstName: string;
    lastName: string;
    availability: string;
    headline: string;
    phone: string;
    phoneHref: string;
    email: string;
    location: string;
    mobility: string;
  };
  experiences: TimelineEntry[];
  projects: ProjectEntry[];
  formations: TimelineEntry[];
  skills: SkillGroup[];
  languages: LanguageEntry[];
  hobbies: string[];
}

export const cvData: CvData = {
  identity: {
    firstName: "Kilyan",
    lastName: "Dubois",
    availability: "Stage développement · dès le 15 mars 2027",
    headline: "Recherche de stage en développement à partir du 15 mars 2027",
    phone: "07 67 81 70 15",
    phoneHref: "tel:+33767817015",
    email: "kilyandubois358@gmail.com",
    location: "Fouquières-lès-Lens",
    mobility: "Permis B véhiculé",
  },
  experiences: [
    {
      period: "2026",
      title: "Développeur Web (Stage)",
      organization: "FM Medical, Grenay",
      highlights: ["Application de pointage en PHP"],
    },
  ],
  projects: [
    {
      period: "2025 – 2026",
      category: "Perso",
      title: "Création d'une application Java de bande rythmo",
      highlights: [
        "Transcription automatique (STT)",
        "Visibilité des wavelength",
        "Export direct de la bande et large personnalisation",
      ],
    },
    {
      period: "2025",
      category: "Perso",
      title: "Développement d'un bot Discord en JavaScript",
      highlights: [
        "Manipulation de base de données (JSON)",
        "Connectivité avec une IA",
      ],
    },
    {
      period: "2025",
      category: "École",
      title: "Conception d'un site lors du Marathon Web",
      highlights: [
        "Utilisation de Git en équipe",
        "Développement en équipe du back-end",
        "PHP",
      ],
    },
  ],
  formations: [
    {
      period: "2024 – 2027",
      title: "3ᵉ année en BUT Informatique",
      organization: "Université d'Artois, Lens",
      highlights: [
        "Nouvelles BD",
        "Modélisation Mathématique",
        "Conception Orientée Objet",
        "Développement Web Laravel (PHP)",
        "Bases de la programmation Java",
        "Développement Web",
      ],
    },
    {
      period: "2023 – 2024",
      title: "Baccalauréat Général — Spécialités Informatique et Mathématiques",
      organization: "Lycée Louis Pasteur, Hénin-Beaumont",
      highlights: ["Bases de la programmation Python"],
    },
  ],
  skills: [
    {
      label: "Langages de programmation",
      items: ["Java", "JavaScript", "Python", "HTML/CSS", "PHP", "Bash", "React"],
    },
    {
      label: "Environnements & Logiciels",
      items: ["Windows & Linux", "Git", "SQL"],
    },
  ],
  languages: [
    { name: "Anglais", level: "C1", percent: 85 },
    { name: "Allemand", level: "A1", percent: 22 },
  ],
  hobbies: ["Doublage", "Développement", "Montage"],
};
