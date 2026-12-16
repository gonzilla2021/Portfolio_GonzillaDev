import {
  Globe,
  LayoutDashboard,
  Server,
  Database,
  Workflow,
  Plug,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

export const services: Service[] = [
  {
    id: 1,
    title: "Desarrollo web",
    description:
      "Diseño y desarrollo de sitios web modernos, funcionales y adaptados a las necesidades de cada cliente.",
    icon: Globe,
    features: [
      "Landing pages",
      "Sitios institucionales",
      "Portfolios profesionales",
      "Diseño responsive",
    ],
  },
  {
    id: 2,
    title: "Sistemas de gestión",
    description:
      "Desarrollo de aplicaciones personalizadas para organizar y administrar las operaciones de un negocio.",
    icon: LayoutDashboard,
    features: [
      "Gestión de ventas",
      "Control de inventario",
      "Administración de clientes",
      "Paneles administrativos",
    ],
  },
  {
    id: 3,
    title: "Desarrollo de APIs REST",
    description:
      "Construcción de servicios backend para conectar aplicaciones, gestionar información y aplicar reglas de negocio.",
    icon: Server,
    features: [
      "FastAPI",
      "Spring Boot",
      "Autenticación JWT",
      "Documentación con Swagger",
    ],
  },
  {
    id: 4,
    title: "Bases de datos",
    description:
      "Diseño e implementación de soluciones para almacenar y administrar información de forma organizada.",
    icon: Database,
    features: [
      "PostgreSQL",
      "MongoDB",
      "Modelado de datos",
      "Consultas SQL",
    ],
  },
  {
    id: 5,
    title: "Automatización de procesos",
    description:
      "Desarrollo de herramientas para reducir tareas repetitivas y mejorar la eficiencia operativa.",
    icon: Workflow,
    features: [
      "Scripts con Python",
      "Procesamiento de datos",
      "Generación de reportes",
      "Automatización de tareas",
    ],
  },
  {
    id: 6,
    title: "Integración de sistemas",
    description:
      "Conexión entre aplicaciones y servicios para centralizar información y facilitar el intercambio de datos.",
    icon: Plug,
    features: [
      "Consumo de APIs",
      "Integración frontend y backend",
      "Servicios externos",
      "Configuración de despliegues",
    ],
  },
];