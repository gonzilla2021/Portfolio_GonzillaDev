import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import type { IconType } from "react-icons";

interface SocialNetwork {
  id: number;
  name: string;
  icon: IconType;
  url: string;
}

export const socialNetworks: SocialNetwork[] = [
  {
    id: 1,
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/TU_USUARIO/",
  },
  {
    id: 2,
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/gonzilla2021",
  },
  {
    id: 3,
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/TU_USUARIO/",
  },
];