export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  image?: string;
  demoUrl?: string;
  videoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "FoodStore",
    category: "Proyecto académico Full Stack",
    description:
      "Aplicación web para realizar pedidos de comida, " +
      "administrar productos, controlar stock y gestionar " +
      "usuarios y pedidos mediante roles diferenciados.",

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLModel",
      "PostgreSQL",
      "TanStack Query",
      "JWT",
    ],

    githubUrl:
      "https://github.com/gonzilla2021/",

    videoUrl: "https://youtu.be",
  },

  {
    id: 2,
    title: "Sistema de Administración de Consorcios",
    category: "Proyecto Final UTN - Grupal",
    description:
      "Plataforma web para centralizar la administración " +
      "de consorcios, unidades funcionales, propietarios, " +
      "gastos, liquidaciones de expensas y pagos.",

    technologies: [
      "React",
      "TypeScript",
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "JWT",
      "API REST",
      "Supabase",
    ],

    githubUrl:
      "https://github.com",
  },
];