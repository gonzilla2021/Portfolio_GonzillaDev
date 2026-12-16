import Particles from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";
import { useReducedMotion } from "motion/react";

// Declaramos las opciones fuera del componente para evitar
// recrear innecesariamente el objeto en cada renderizado.

const matrixOptions: ISourceOptions = {
  preset: "matrix",

  fullScreen: {
    enable: false,
  },

  fpsLimit: 60,

  background: {
    color: {
      value: "#131424",
    },
  },

  particles: {
    number: {
      value: 200,
    },

    paint: {
      fill: {
        color: {
          value: {
            h: 270,
            s: 90,
            l: 75,
          },
          animation: {
            l: {
              enable: false,
            },
          },
        },
      },
    },

    // Evitamos que los símbolos cambien demasiado rápido.
    shape: {
      type: "matrix",
      options: {
        matrix: {
          interval: {
            min: 600,
            max: 1200,
          },
        },
      },
    },

    effect: {
      type: "shadow",
      options: {
        shadow: {
          color: "#a855f7",
          blur: 0,
        },
      },
    },

    size: {
      value: 9,
    },

    move: {
      enable: true,
      direction: "bottom",
      straight: true,
      speed: {
        min: 0.4,
        max: 1.2,
      },
    },
  },

  // Desactivamos temporalmente las estelas
  // para evitar la superposición de caracteres.
  trail: {
    enable: false,
  },

  detectRetina: true,
};

function MatrixBackground() {

  const reduceMotion = useReducedMotion();

  // Evitamos renderizar un fondo animado cuando el usuario
  // tiene activada la preferencia de movimiento reducido.

  if (reduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none
                 opacity-25
                 "
    >
      <Particles
        id="matrix-background"
        className="w-full h-full"
        options={matrixOptions}
      />
    </div>
  );
}

export default MatrixBackground;