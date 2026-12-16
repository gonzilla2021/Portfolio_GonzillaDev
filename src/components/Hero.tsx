import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Mail } from "lucide-react";
import perfil from "../assets/perfil.png";
import MotionTransition from "./MotionTransition";

function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-[85svh] flex items-center px-6 py-12"
    >

      {/* Grid responsive: una columna en celulares
          y dos columnas desde el breakpoint md. */}

      <div className="max-w-6xl w-full mx-auto grid
                      grid-cols-1 md:grid-cols-2
                      items-center gap-12">


        <MotionTransition
            direction="left"
            delay={0.2}
            className="text-center md:text-left"
        >              

        <div className="text-center md:text-left">

          <p className="text-secondary uppercase
                        tracking-widest font-semibold mb-4">
            Desarrollador Full Stack
          </p>

          <h1 className="text-4xl md:text-6xl
                         font-bold leading-tight mb-5">
            Hola, soy
            <span className="block">
              Gonzalo Castellini
            </span>
          </h1>

          {/* Reservamos espacio para evitar que el contenido
              inferior salte cuando cambia la frase animada. */}

          <div className="min-h-20 text-2xl md:text-3xl
                          font-bold text-secondary mb-4">

            <span className="motion-reduce:hidden"
                  aria-hidden="true">

              <TypeAnimation
                sequence={[
                  "Desarrollo aplicaciones web.",
                  2000,
                  "Construyo APIs REST.",
                  2000,
                  "Creo soluciones digitales.",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />

            </span>

            <span className="sr-only motion-reduce:not-sr-only">
              Desarrollo aplicaciones web y APIs REST.
            </span>

          </div>

          <p className="text-gray-300 text-lg
                        leading-relaxed max-w-xl mb-8">
            Soy Técnico Universitario en Programación.
            Desarrollo aplicaciones web y soluciones
            tecnológicas orientadas a resolver problemas
            mediante software funcional y eficiente.
          </p>

          <div className="flex flex-wrap gap-4
                          justify-center md:justify-start">

            <a
              href="#proyectos"
              className="flex items-center gap-2
                         bg-secondary px-6 py-3 rounded-xl
                         font-semibold transition-colors
                         hover:bg-orange-600"
            >
              Ver proyectos
              <ArrowRight size={20} />
            </a>

            <a
              href="#contacto"
              className="flex items-center gap-2
                         border border-secondary
                         text-secondary px-6 py-3 rounded-xl
                         font-semibold transition-colors
                         hover:bg-secondary hover:text-white"
            >
              Contactame
              <Mail size={20} />
            </a>

          </div>
        </div>
        </MotionTransition>
        
        <MotionTransition
            direction="right"
            delay={0.4}
            className="flex justify-center items-center"
        >   
        <img
        src={perfil}
        alt="Gonzalo Castellini"
        className="w-full max-w-lg object-contain
                drop-shadow-[0_0_30px_rgba(245,116,28,0.2)]"
        />

        <div className="flex justify-center items-center">

          <img
            src={perfil}
            alt="Gonzalo Castellini, desarrollador de software"
            className="w-full max-w-lg object-contain
             drop-shadow-[0_0_30px_rgba(245,116,28,0.2)]"
          />

        </div>
        </MotionTransition>

      </div>
    </section>
  );
}

export default Hero;