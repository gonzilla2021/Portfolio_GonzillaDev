import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  fadeIn,
  type Direction,
} from "../utils/motionTransitions";

interface MotionTransitionProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
  onScroll?: boolean;
}

function MotionTransition({
  children,
  direction = "bottom",
  delay = 0,
  className,
  onScroll = false,
}: MotionTransitionProps) {

  const reduceMotion = useReducedMotion();

  // Elegimos entre animar al montar el componente
  // o esperar hasta que ingrese en el área visible.
  const scrollAnimation = onScroll && !reduceMotion;

  return (
    <motion.div
      variants={fadeIn(direction, delay)}
      initial={reduceMotion ? false : "hidden"}
      animate={scrollAnimation ? undefined : "visible"}
      whileInView={scrollAnimation ? "visible" : undefined}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default MotionTransition;