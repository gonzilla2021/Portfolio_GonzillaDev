import { socialNetworks } from "../data/socialNetworks";

function Header() {
  return (
    <header className="w-full px-6 py-5">

      <div className="max-w-6xl mx-auto flex flex-col
                      md:flex-row items-center
                      justify-between gap-4">

        <a href="#inicio" className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="relative grid h-9 w-11 shrink-0 grid-cols-[1fr_auto_1fr]
               place-items-center font-mono font-bold text-secondary"
          >
            <span className="text-[28px] leading-none">{"{"}</span>

            <span className="relative h-full w-5">
              {/* Los dos puntos se convierten en ojos y el paréntesis en sonrisa. */}
              <span className="absolute left-1/2 top-1 -translate-x-1/2 rotate-90 text-lg leading-none">
                :
              </span>
              <span className="absolute left-1/2 top-4 -translate-x-1/2 rotate-90 text-xl leading-none">
                )
              </span>
            </span>

            <span className="text-[28px] leading-none">{"} "}</span>
          </span>

          <span className="text-3xl font-bold text-white sm:text-4xl">
            Gonzilla<span className="text-secondary">Dev</span>
          </span>
        </a>



        <div className="flex items-center gap-6">

          {/* Renderizado dinámico: cada objeto proporciona
              su propio componente de icono y destino. */}

          {socialNetworks.map(({ id, name, icon: Icon, url }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              className="text-white hover:text-secondary
                         transition-all duration-300
                         hover:scale-110"
            >
              <Icon size={28} />
            </a>
          ))}

        </div>
      </div>
    </header>
  );
}

export default Header;