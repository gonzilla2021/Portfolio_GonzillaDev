import {
  FaReact,
  FaPython,
  FaJava,
  FaDocker,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiFastapi,
  SiSpringboot,
  SiPostgresql,
  SiMongodb,
} from "react-icons/si";

import type { IconType } from "react-icons";

// Restringimos las categorías mediante un tipo unión.
export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Base de datos"
  | "Herramientas";

export interface Skill {
  id: number;
  name: string;
  icon: IconType;
  color: string;
  category: SkillCategory;
}

export const skills: Skill[] = [
  {
    id: 1,
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
    category: "Frontend",
  },
  {
    id: 2,
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    category: "Frontend",
  },
  {
    id: 3,
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
    category: "Frontend",
  },
  {
    id: 4,
    name: "Vite",
    icon: SiVite,
    color: "#A855F7",
    category: "Frontend",
  },
  {
    id: 5,
    name: "Python",
    icon: FaPython,
    color: "#3776AB",
    category: "Backend",
  },
  {
    id: 6,
    name: "Java",
    icon: FaJava,
    color: "#F89820",
    category: "Backend",
  },
  {
    id: 7,
    name: "FastAPI",
    icon: SiFastapi,
    color: "#009688",
    category: "Backend",
  },
  {
    id: 8,
    name: "Spring Boot",
    icon: SiSpringboot,
    color: "#6DB33F",
    category: "Backend",
  },
  {
    id: 9,
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#659EC7",
    category: "Base de datos",
  },
  {
    id: 10,
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    category: "Base de datos",
  },
  {
    id: 11,
    name: "Docker",
    icon: FaDocker,
    color: "#2496ED",
    category: "Herramientas",
  },
  {
    id: 12,
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
    category: "Herramientas",
  },
];