import {
  House,
  UserRound,
  BriefcaseBusiness,
  FolderOpen,
  Mail,
  type LucideIcon,
} from "lucide-react";

interface NavbarItem {
  id: string;
  title: string;
  icon: LucideIcon;
  href: string;
}

export const navbarItems: NavbarItem[] = [
  {
    id: "inicio",
    title: "Inicio",
    icon: House,
    href: "#inicio",
  },
  {
    id: "sobre-mi",
    title: "Sobre mí",
    icon: UserRound,
    href: "#sobre-mi",
  },
  {
    id: "servicios",
    title: "Servicios",
    icon: BriefcaseBusiness,
    href: "#servicios",
  },
  {
    id: "proyectos",
    title: "Proyectos",
    icon: FolderOpen,
    href: "#proyectos",
  },
  {
    id: "contacto",
    title: "Contacto",
    icon: Mail,
    href: "#contacto",
  },
];