import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-darkBg/70 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-gray-300">
          © {new Date().getFullYear()} Gonzalo Castellini · GonzillaDev
        </p>

        <a
          href="#inicio"
          className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-secondary transition-colors hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
        >
          <ArrowUp size={16} aria-hidden="true" />
          Volver al inicio
        </a>
      </div>
    </footer>
  );
}