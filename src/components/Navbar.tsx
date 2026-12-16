import { useState, useEffect } from "react";
import { navbarItems } from "../data/navbarItems";

// Obtenemos la sección indicada por el fragmento de la URL.
// Si no existe o no es válida, seleccionamos Inicio.

function getActiveSection(): string {
  const hash = window.location.hash.slice(1);

  return navbarItems.some(item => item.id === hash)
    ? hash
    : "inicio";
}

function Navbar() {

  const [activeSection, setActiveSection] =
    useState(getActiveSection);

  // Sincronizamos el estado de React con la navegación
  // del navegador, incluyendo los botones atrás y adelante.

  useEffect(() => {
  const sections = navbarItems
    .map(({ id }) => document.getElementById(id))
    .filter((section): section is HTMLElement => section !== null);

  let observer: IntersectionObserver | undefined;

  function observeSections() {
    observer?.disconnect();

    // Una franja de 2 px al 45 % de la altura de la ventana.
    // Así, una sección larga también se activa al cruzar esa línea.
    const height = document.documentElement.clientHeight;
    const top = Math.floor(height * 0.45);
    const bottom = Math.max(0, height - top - 2);

    observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.find((entry) => entry.isIntersecting);

        if (entering) {
          setActiveSection(entering.target.id);
        }
      },
      {
        rootMargin: `-${top}px 0px -${bottom}px 0px`,
      }
    );

    sections.forEach((section) => observer?.observe(section));
  }

  observeSections();
  window.addEventListener("resize", observeSections);

  return () => {
    window.removeEventListener("resize", observeSections);
    observer?.disconnect();
  };
}, []);

  

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-6 left-1/2 -translate-x-1/2
                 z-50 flex items-center gap-2 p-2
                 rounded-full bg-white/15 backdrop-blur-sm"
    >

      {navbarItems.map(({ id, title, icon: Icon, href }) => {

        const isActive = activeSection === id;

        return (
          <a
            key={id}
            href={href}
            title={title}
            aria-label={title}
            aria-current={isActive ? "location" : undefined}
            onClick={() => setActiveSection(id)}

            // Aplicamos clases condicionales de acuerdo
            // con la sección seleccionada.

            className={`p-3 rounded-full text-white
                        transition-all duration-300
                        hover:scale-110
                        ${
                          isActive
                            ? "bg-secondary"
                            : "hover:bg-white/20"
                        }`}
          >
            <Icon size={24} strokeWidth={1.5} />
          </a>
        );
      })}

    </nav>
  );
}

export default Navbar;