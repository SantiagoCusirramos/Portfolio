# Ideas para el portafolio

> **Estado (29/11/2026):** ✅ **v0.1 publicada** con Astro + el CSS de 404, en https://santiagocusirramos.github.io/Portfolio/
> - Ya están: hero con terminal, qué hago, 6 proyectos + "More on GitHub", investigación con el embudo, por qué yo, experiencia, en construcción, contacto y una página 404 con glitch.
> - Faltan: capturas y videos de los proyectos, la versión en español, un formulario (Formspree), la terminal interactiva, el blog y las demos en vivo.
> - **Kevin dio permiso** para usar su diseño (el crédito va en el pie de página y en el README).

## Objetivo

Una web personal que, en **30 segundos**, deje claro tres cosas:
1. Quién soy: estudiante de Ingeniería de Sistemas, backend y datos, con dos prácticas.
2. Qué sé hacer: proyectos reales con código, pruebas y resultados.
3. Cómo contactarme o descargar el CV.

**Público:** reclutadores de prácticas y primeros empleos (lo que más miran: proyectos y experiencia) y la comunidad técnica (lo que más mira: código y rigor).

## Identidad visual

La estética de **404-CORP** (ver `DISENO.md`):
- fondo casi negro;
- acentos **cian y naranja**;
- tipografía grande (Bebas Neue) con monoespaciada para los detalles técnicos;
- *glitch* y estrellas animadas.

Encaja con el README del perfil, que ya usa esos colores, así que **perfil, portafolio y CV se ven como una sola marca**.

**Lema posible:** *"Sistemas que funcionan, y que se pueden probar."* (eco de "404-CORP: Sistemas que funcionan").

## Secciones

| # | Sección | Contenido |
|---|---|---|
| 1 | **Hero** | Nombre, una línea ("Backend · Data · Systems Engineering"), una animación tipo terminal, y los botones *Ver proyectos* y *Descargar CV* |
| 2 | **Sobre mí** | 3–4 líneas y un bloque `whoami` como el del README; una foto o avatar opcional |
| 3 | **Proyectos destacados** | 6 tarjetas con captura o GIF, problema, solución, stack, mi rol y enlaces al código y a la demo. Filtros: Backend · Data/ML · Móvil · Juegos · VR |
| 4 | **Investigación** | La auditoría de fuga en el dataset de ecocardiogramas: un gráfico (2,405 → 92 imágenes) y la lección |
| 5 | **Experiencia** | Línea de tiempo: Promolider (ago 2026), Andina Outdoors (sep–oct 2026), BNA (líder del CORE), NASA Space Apps, IEEEXtreme |
| 6 | **En construcción** | Última Ficha, SMRT, Kipu y el ERP del hotel, con su estado y un enlace al ROADMAP |
| 7 | **Stack** | Íconos agrupados (como en el README) y las certificaciones (CCNAv7) |
| 8 | **Contacto** | Correo, LinkedIn, GitHub y el CV en PDF; un formulario opcional (Formspree, sin backend) |

## Proyectos para destacar (con el material que falta)

| Proyecto | Qué mostrar | Falta |
|---|---|---|
| Banco Nacional de Arequipa | Diagrama de arquitectura (módulos + bus), capturas del home banking, la billetera y el ATM, y mi rol | Capturas y diagrama |
| ENSO-Impact-Peru | El gráfico de señal (SAC vs Niño 1+2) y el mapa de departamentos | El mapa (cuando esté M2) |
| Sylvie | Video corto del escaneo y del puntaje; diagrama de los 5 microservicios | Video |
| Bus-Ticket-Booking | **Demo en vivo** (frontend en Vercel + API en Render o Railway) y GIF del mapa de asientos | Desplegarlo |
| Nova Core Órbita | Video de 1–2 min en VR | Video (está en la ficha 05) |
| Investigación (ecocardiograma) | Figura del embudo de la auditoría y la tabla de resultados | Hacer la figura |
| Última Ficha | Más adelante: **jugable en el navegador** (pygbag para los prototipos, exportación web de Godot) | El juego |

**Regla:** solo entra un proyecto si tiene al menos una imagen o un video. Una tarjeta sin imagen no se mira.

## Cómo construirlo

| Opción | Pros | Contras |
|---|---|---|
| **A. Partir del HTML de 404 tal cual** | Rapidísimo: ya está el estilo y las animaciones | Un solo archivo de unas 800 líneas; agregar proyectos a mano es tedioso |
| **B. Astro + el CSS de 404** (recomendada) | Sitio estático y muy rápido; los proyectos salen de un `projects.json` o de archivos Markdown (agregar uno es agregar un archivo); componentes reutilizables; buen SEO | Hay que portar el HTML a componentes |
| C. Next.js | Conocido por el BNA y SMRT | Más pesado de lo necesario para un sitio estático |

**Plan con la opción B:**
1. Extraer el CSS de `404corp-v2.html` a `styles/` (variables, tipografía, animaciones).
2. Componentes: `Hero`, `ProjectCard`, `Timeline`, `StackGrid`, `Section`, `Footer`.
3. Datos en `src/content/projects/*.md` (título, resumen, stack, rol, enlaces, imagen, categoría, destacado).
4. Español e inglés (las rutas `/` y `/en`).
5. Desplegar en **GitHub Pages** (`santiagocusirramos.github.io`) con GitHub Actions, o en Vercel.
6. Lighthouse de 95 o más en rendimiento y accesibilidad; respetar `prefers-reduced-motion` en las animaciones.

## Extras que harían la diferencia

- **Terminal interactiva** en el hero: comandos como `whoami`, `projects` y `cv` que muestran las secciones (cuadra con la estética).
- **Modo "glitch 404"** como página de error: un guiño a 404-CORP.
- **Demo en vivo** de al menos un proyecto (Bus-Ticket-Booking) y un juego jugable.
- **Contador de pruebas** por proyecto ("40 tests ✓"), que refuerza el mensaje de rigor.
- Un blog corto (Markdown) con 2–3 artículos: la auditoría de fuga, la concurrencia en las reservas, El Niño y los datos.

## Antes de publicar

- [x] Permiso de Kevin Guerra para reutilizar su diseño (29/11). Crédito en el pie de página y en el README.
- [ ] Juntar capturas y videos (ver la tabla de arriba).
- [ ] Fijar en GitHub los mismos 6 proyectos destacados.
- [ ] Enlazar el portafolio desde el README del perfil, el CV y LinkedIn.
