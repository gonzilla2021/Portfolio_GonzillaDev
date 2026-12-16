import { Check, ArrowRight } from "lucide-react";
import type { Service } from "../data/services";

interface ServiceCardProps {
  service: Service;
}

function ServiceCard({ service }: ServiceCardProps) {

  const {
    title,
    description,
    icon: Icon,
    features,
  } = service;

  return (
    <article
      className="group h-full flex flex-col
                 bg-darkBg/70 border border-white/10
                 rounded-2xl p-6
                 transition-all duration-300
                 hover:border-secondary/60
                 hover:shadow-lg hover:shadow-secondary/10"
    >

      <div className="w-14 h-14 flex items-center
                      justify-center rounded-xl
                      bg-secondary/10 text-secondary
                      mb-5 transition-transform
                      group-hover:scale-110">

        <Icon size={30} strokeWidth={1.5} />

      </div>

      <h3 className="text-2xl font-bold mb-3">
        {title}
      </h3>

      <p className="text-gray-400 leading-relaxed mb-6">
        {description}
      </p>

      <ul className="space-y-3 mb-8">

        {/* Cada servicio posee su propio array de características.
            Renderizamos una lista independiente dentro de la tarjeta. */}

        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-3
                       text-sm text-gray-300"
          >
            <Check
              size={17}
              className="text-secondary shrink-0"
            />

            {feature}
          </li>
        ))}

      </ul>

      <a
        href="#contacto"
        className="mt-auto flex items-center gap-2
                   font-semibold text-secondary
                   hover:text-orange-300 transition-colors"
      >
        Consultar servicio

        <ArrowRight
          size={18}
          className="transition-transform duration-300
                     group-hover:translate-x-1"
        />

      </a>

    </article>
  );
}

export default ServiceCard;