import { services } from "../data/services";

import MotionTransition from "./MotionTransition";
import ServiceCard from "./ServiceCard";

function Services() {
  return (
    <section
      id="servicios"
      className="min-h-screen px-6 py-20"
    >

      <div className="max-w-6xl mx-auto">

        <MotionTransition
          direction="bottom"
          onScroll
          className="text-center mb-12"
        >

          <h2 className="text-5xl font-bold mb-5">
            Mis <span className="text-secondary">servicios</span>
          </h2>

          <p className="text-gray-400 text-lg
                        max-w-2xl mx-auto">
            Desarrollo soluciones tecnológicas adaptadas
            a las necesidades de profesionales,
            emprendimientos y empresas.
          </p>

        </MotionTransition>

        <div className="grid grid-cols-1
                        md:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service, index) => (

            <MotionTransition
              key={service.id}
              direction="bottom"
              onScroll
              delay={(index % 3) * 0.15}
              className="h-full"
            >
              <ServiceCard service={service} />
            </MotionTransition>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;