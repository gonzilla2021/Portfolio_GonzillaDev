import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import MotionTransition from "./MotionTransition";

function Projects() {
  return (
    <section
      id="proyectos"
      className="min-h-screen px-6 py-20"
    >

      <div className="max-w-6xl mx-auto">

        <MotionTransition
          direction="bottom"
          onScroll
          className="text-center mb-12"
        >

          <h2 className="text-5xl font-bold mb-5">
            Mis <span className="text-secondary">proyectos</span>
          </h2>

          <p className="text-lg text-gray-400
                        max-w-2xl mx-auto">
            Una selección de aplicaciones que desarrollé
            utilizando diferentes tecnologías,
            arquitecturas y buenas prácticas de programación.
          </p>

        </MotionTransition>

        <div className="grid grid-cols-1
                        md:grid-cols-2 gap-8">

          {projects.map((project, index) => (

            <MotionTransition
              key={project.id}
              direction="bottom"
              onScroll
              delay={(index % 2) * 0.2}
              className="h-full"
            >
              <ProjectCard project={project} />
            </MotionTransition>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;