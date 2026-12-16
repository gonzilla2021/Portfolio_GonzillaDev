import { GraduationCap, Code, MapPin } from "lucide-react";
import { skills } from "../data/skills";
import SkillCard from "./SkillCard";
import MotionTransition from "./MotionTransition";

function About() {
    
  return (
    <section
      id="sobre-mi"
      className="min-h-screen flex items-center px-6 py-20"
    >

      <div className="max-w-6xl w-full mx-auto grid
                      grid-cols-1 lg:grid-cols-2 gap-12">

        <MotionTransition
          direction="left"
          onScroll
          className="flex flex-col justify-center"
        >

          <h2 className="text-5xl font-bold mb-6">
            Sobre <span className="text-secondary">mí</span>
          </h2>

          <h3 className="text-2xl font-semibold mb-4">
            Gonzalo Castellini
          </h3>

          <p className="text-gray-300 text-lg
                        leading-relaxed mb-5">
            Soy Técnico Universitario en Programación,
            con conocimientos en desarrollo de aplicaciones
            web, APIs REST y bases de datos.
          </p>

          <p className="text-gray-300 leading-relaxed mb-8">
            Me interesa construir soluciones de software
            funcionales, escalables y eficientes, combinando
            tecnologías modernas de frontend y backend.
          </p>

          <div className="space-y-4">

            <div className="flex items-center gap-4
                            bg-white/5 border border-white/10
                            p-4 rounded-xl">

              <GraduationCap
                size={32}
                className="text-secondary shrink-0"
              />

              <div>
                <h4 className="font-semibold">
                  Técnico Universitario en Programación
                </h4>
                <p className="text-sm text-gray-400">
                  Universidad Tecnológica Nacional
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4
                            bg-white/5 border border-white/10
                            p-4 rounded-xl">

              <Code
                size={32}
                className="text-secondary shrink-0"
              />

              <div>
                <h4 className="font-semibold">
                  Desarrollo Full Stack
                </h4>
                <p className="text-sm text-gray-400">
                  Frontend, backend y bases de datos
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4
                            bg-white/5 border border-white/10
                            p-4 rounded-xl">

              <MapPin
                size={32}
                className="text-secondary shrink-0"
              />

              <div>
                <h4 className="font-semibold">
                  Santa Fe, Argentina
                </h4>
                <p className="text-sm text-gray-400">
                  Disponible para proyectos remotos
                </p>
              </div>

            </div>

          </div>

        </MotionTransition>

        <MotionTransition direction="right" onScroll delay={0.2}>

          <h3 className="text-3xl font-bold mb-6">
            Mi stack tecnológico
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

            {skills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}

          </div>

        </MotionTransition>

      </div>

    </section>
  );
}

export default About;