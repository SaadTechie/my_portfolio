import electro from "../assets/images/electroImg.jpg"
import plante from "../assets/images/plante.jpg"

export const personalInfo = {
  about: "Je suis étudiant en ingénierie informatique avec un fort attrait pour l'ingénierie logicielle, la data et l'intelligence artificielle. Je développe des outils qui simplifient la vie grâce au développement web full stack et à l'IA.",
};

export const skills = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"]
  },
  {
    category: "Backend",
    items: ["Java EE", "Spring Boot", "PostgreSQL", "Node.js"]
  },
  {
    category: "Data & AI",
    items: ["Python", "TensorFlow", "CNN", "Web Scraping", "Gradio"]
  },
  {
    category: "Outils",
    items: ["Git", "GitHub", "Agile/Scrum"]
  }
];

export const projects = [
  {
    title: "ElectroComparateur",
    description: "Plateforme web permettant de comparer les prix des appareils électroniques via l'extraction de données de plusieurs sites e-commerce.",
    image: electro,
    tech: ["Java EE","Spring Boot", "React", "Web Scraping", "PostgreSQL"],
    github: "https://github.com/SaadTechie/ElectroComparateur"
  },
  {
    title: "Agricultural Crop Analysis",
    description: "Application d'analyse des cultures agricoles utilisant l'intelligence artificielle pour classifier et détecter les maladies des plantes à partir d'images.",
    image:plante,
    tech: ["Python", "TensorFlow", "CNN", "Gradio"],
    github: "https://github.com/SaadTechie/plant-disease-detection"
  }
];

export const experiences = [
  {
    role: "IT Developer Intern",
    company: "Royal Air Maroc Digital Factory",
    period: "Date de début - Date de fin",
    description: "Développement d'une application web de gestion de la présence des employés. Mise en place d'une architecture sécurisée et d'interfaces réactives.",
    tech: ["Spring Boot", "PostgreSQL", "React", "TypeScript", "JWT Auth"]
  }
];