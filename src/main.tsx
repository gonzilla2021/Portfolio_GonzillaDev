import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/urbanist/wght.css'
import './index.css'
import App from './App.tsx'


import { ParticlesProvider } from "@tsparticles/react";
import { loadMatrixPreset } from "@tsparticles/preset-matrix";
import type { Engine } from "@tsparticles/engine";

import "@fontsource-variable/urbanist/wght.css";

// Registramos el preset Matrix en el motor de partículas.
// La inicialización es asíncrona porque requiere cargar
// los módulos necesarios para generar la animación.

const particlesInit = async (engine: Engine): Promise<void> => {
  await loadMatrixPreset(engine);
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ParticlesProvider init={particlesInit}>
      <App />
    </ParticlesProvider>
  </StrictMode>
);