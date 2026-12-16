# GonzillaDev

Portfolio profesional de **Gonzalo Castellini**, Técnico Universitario en Programación. Presenta mi perfil como desarrollador full stack, los servicios que ofrezco y una selección de mis proyectos.

## Funcionalidades

- Sitio de una sola página con secciones de inicio, perfil, servicios, proyectos y contacto.
- Menú flotante con navegación por anclas y resaltado de la sección visible mediante `IntersectionObserver`.
- Diseño adaptable a celulares y computadoras, con animaciones de entrada y al desplazarse.
- Presentación con imagen personalizada, texto animado y lluvia de código Matrix en violeta.
- Tarjetas reutilizables para tecnologías, servicios y proyectos.
- Formulario de contacto integrado con Formspree y enlaces a LinkedIn, GitHub e Instagram.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| React y TypeScript | Componentes y tipos de datos |
| Vite | Servidor de desarrollo y compilación |
| Tailwind CSS 4 | Estilos y diseño responsive |
| Motion y React Type Animation | Transiciones y animación de escritura |
| tsParticles | Fondo animado estilo Matrix |
| Lucide React y React Icons | Iconos de navegación, tecnologías y redes |
| Formspree | Recepción de consultas del formulario |
| Netlify | Plataforma prevista para publicar el sitio |

## Ejecutar en local

Abrí una terminal en la carpeta del proyecto, donde se encuentra `package.json`. Usá Node.js 22.12 o superior, con npm.

```bash
node -v
npm -v
npm install
npm run dev
```

Abrí la URL que indique Vite en la terminal. El puerto habitual es `5173`. Para detener el servidor, presioná `Ctrl+C`.

## Configurar el formulario

1. Creá un formulario en Formspree y seleccioná una dirección de correo verificada para recibir las notificaciones.
2. Creá un archivo `.env.local` junto a `package.json` y cargá el identificador que aparece después de `/f/` en la URL del formulario.

   ```dotenv
   VITE_FORMSPREE_ID=tu_id_de_formulario
   ```

3. Reiniciá el servidor de Vite y enviá una consulta de prueba. Confirmá que aparezca en Formspree y que llegue al correo configurado.

El sitio puede ejecutarse sin esta variable. El envío de consultas se habilita al configurar el identificador. Las variables con prefijo `VITE_` quedan disponibles en el navegador, así que usá ahí únicamente valores públicos.

## Compilar y probar la versión de producción

```bash
npm run build
npm run preview
```

`build` genera la carpeta `dist/`. `preview` sirve esa compilación en local para comprobar el diseño, los enlaces y el formulario antes de publicar. Abrí la URL indicada en la terminal, habitualmente `http://localhost:4173`.

## Publicar en Netlify

Importá el repositorio desde GitHub y configurá los siguientes valores.

| Ajuste | Valor |
| --- | --- |
| Base directory | Vacío si `package.json` está en la raíz del repositorio |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Environment variable | `VITE_FORMSPREE_ID`, con el ID público del formulario |

Cargá la variable antes de desplegar. Si cambiás el valor después, ejecutá un nuevo despliegue para que la compilación lo incorpore. Desde la URL publicada, probá el menú, el favicon y el envío del formulario.

## Organización del código

| Ubicación | Contenido |
| --- | --- |
| `src/components/` | Secciones del sitio, navegación, tarjetas, transiciones y fondo Matrix |
| `src/data/` | Tecnologías, servicios, proyectos y enlaces a redes |
| `src/assets/` | Imagen de presentación y recursos gráficos |
| `src/App.tsx` | Composición de las secciones |
| `src/main.tsx` | Punto de entrada de React e inicialización de tsParticles |
| `src/index.css` | Estilos globales, colores y utilidades de Tailwind |
| `public/favicon.svg` | Ícono de la pestaña del navegador |

## Proyectos destacados

- **FoodStore.** Aplicación de pedidos de comida con catálogo, carrito y administración de productos, stock y pedidos. Desarrollada con React, TypeScript, FastAPI y PostgreSQL. [Repositorio](https://github.com/gonzilla2021/TPI_Programacion_4_TUPAD_UTN)
- **Sistema de Administración de Consorcios.** Proyecto final grupal de la UTN para gestionar unidades funcionales, gastos, expensas y pagos. Desarrollado con React, Spring Boot y PostgreSQL. [Repositorio](https://github.com/gonzilla2021/sistema-administracion-consorcios)

## Referencias

- [Tutorial de TarreDev utilizado como referencia de diseño](https://github.com/ratasi/landing-page-particles)
- [Guía de Vite](https://vite.dev/guide/)
- [Despliegue de Vite en Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)
