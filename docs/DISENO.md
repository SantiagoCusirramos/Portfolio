# Sistema de diseño (tomado de 404-CORP, de Kevin Guerra)

Hay dos versiones en `design-base/`. **La v2 (`404corp-v2.html`) es la base recomendada**: es la más oscura y tiene más animaciones.

## Colores

| Token | v1 (`404corp-portfolio.html`) | v2 (`404corp-v2.html`) | Uso |
|---|---|---|---|
| Negro | `#0a0a0a` | `--black: #050507` | Fondo principal |
| Vacío | — | `--void: #08080f` | Fondo de secciones alternas |
| Gris | `#1a1a1a` | `--gray: #111118` | Tarjetas y bloques |
| Blanco | `#f0ede8` | `--white: #eeeae2` | Texto (blanco cálido, no puro) |
| Cian | `#00e5ff` | `--cyan: #00e5ff` | Acento principal: enlaces, foco, datos |
| Naranja | `#ff6b35` | `--orange: #ff5533` | Acento secundario: llamadas a la acción y alertas |
| Atenuado | `#888` | `--muted: rgba(238,234,226,.45)` | Texto secundario |
| Borde | `rgba(255,255,255,.08)` | `--border: rgba(255,255,255,.06)` | Divisores sutiles |

**Regla:** el cian es para lo "técnico" (datos, enlaces, código) y el naranja para la "acción" (botones principales, destacados). Nunca los dos juntos en un mismo elemento.

## Tipografía

| Rol | v1 | v2 | Uso |
|---|---|---|---|
| Display | Bebas Neue | Bebas Neue | Títulos grandes, en mayúsculas |
| Mono | Space Mono | **JetBrains Mono** | Etiquetas, stack, terminal, números |
| Cuerpo | DM Sans | **Syne** | Párrafos |

```html
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;700;800&family=JetBrains+Mono:wght@300;400;700&display=swap" rel="stylesheet">
```

## Animaciones (v2)

| `@keyframes` | Efecto | Dónde usarla en el portafolio |
|---|---|---|
| `glitch` | Desplazamiento con aberración de color | El nombre en el hero y la página 404 |
| `blink` | Cursor parpadeante | La terminal del hero |
| `starFloat` | Estrellas flotando (generadas con JS) | El fondo del hero |
| `floatSlow` | Flotación suave | Íconos y elementos decorativos |
| `fadeInUp` | Aparición al hacer scroll | Las tarjetas de proyectos |
| `pulse`, `scrollPulse` | Latido | El indicador de "seguir bajando" y los estados "en vivo" |
| `tick` / `ticker` | Cinta en movimiento | Una banda con el stack o los logros |

**Accesibilidad:** envolver las animaciones en `@media (prefers-reduced-motion: no-preference)` y asegurar un contraste AA (el blanco cálido sobre `#050507` lo cumple con holgura).

## Secciones de 404 y su equivalente en el portafolio

| 404-CORP | Portafolio |
|---|---|
| `#hero` | Hero con nombre, lema y terminal |
| `#servicios` | Lo que hago (Backend · Data/ML · Móvil · Juegos) |
| `#sistemas` | Proyectos destacados |
| `#porq` / `#por-que` | Por qué yo: rigor, pruebas, resultados honestos |
| `#equipo` | Experiencia y línea de tiempo |
| `#contacto` | Contacto y CV |
