import { FaGithub, FaYoutube } from "react-icons/fa";
import { ExternalLink, Code } from "lucide-react";
import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {

  const {
    title,
    category,
    description,
    technologies,
    image,
    githubUrl,
    demoUrl,
    videoUrl,
  } = project;

  return (
    <article
      className="group h-full flex flex-col
                 bg-darkBg/70 border border-white/10
                 rounded-2xl overflow-hidden
                 transition-all duration-300
                 hover:border-secondary/60
                 hover:shadow-xl hover:shadow-secondary/10"
    >

      <div className="aspect-video overflow-hidden
                      bg-white/5">

        {/* Si el proyecto no tiene imagen, mostramos
            un contenido alternativo. */}

        {image ? (
          <img
            src={image}
            alt={`Captura del proyecto ${title}`}
            loading="lazy"
            className="w-full h-full object-cover
                       transition-transform duration-500
                       group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex
                          items-center justify-center">

            <Code
              size={80}
              strokeWidth={1}
              className="text-secondary"
            />

          </div>
        )}

      </div>

      <div className="flex flex-col grow p-6">

        <span className="text-secondary text-sm
                         font-semibold mb-3">
          {category}
        </span>

        <h3 className="text-2xl font-bold mb-3">
          {title}
        </h3>

        <p className="text-gray-400 leading-relaxed mb-5">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">

          {technologies.map((technology) => (
            <span
              key={technology}
              className="px-3 py-1 text-xs
                         bg-white/10 rounded-full
                         text-gray-300"
            >
              {technology}
            </span>
          ))}

        </div>

        <div className="flex flex-wrap gap-3 mt-auto">

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2
                       px-4 py-2 rounded-lg
                       border border-white/20
                       hover:bg-white/10 transition-colors"
          >
            <FaGithub size={19} />
            Código
          </a>

          {/* Los botones opcionales solamente se renderizan
              si existe su correspondiente URL. */}

          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2
                         bg-secondary px-4 py-2
                         rounded-lg hover:bg-orange-600
                         transition-colors"
            >
              <ExternalLink size={18} />
              Demo
            </a>
          )}

          {videoUrl && (
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2
                         px-4 py-2 rounded-lg
                         bg-red-600/20 text-red-400
                         hover:bg-red-600/30
                         transition-colors"
            >
              <FaYoutube size={20} />
              Ver video
            </a>
          )}

        </div>

      </div>

    </article>
  );
}

export default ProjectCard;