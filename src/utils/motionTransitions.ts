import type { Variants } from "motion/react";

export type Direction = "left" | "right" | "top" | "bottom";

export const fadeIn = (
  direction: Direction,
  delay: number = 0
): Variants => {

  const distance = 60;

  return {
    hidden: {
      opacity: 0,

      // Determinamos el desplazamiento inicial según
      // la dirección desde donde aparecerá el elemento.

      x:
        direction === "left" ? -distance :
        direction === "right" ? distance : 0,

      y:
        direction === "top" ? -distance :
        direction === "bottom" ? distance : 0,
    },

    visible: {
      opacity: 1,
      x: 0,
      y: 0,

      transition: {
        duration: 0.8,
        delay,
        ease: "easeOut",
      },
    },
  };
};