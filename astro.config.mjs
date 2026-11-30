// @ts-check
import { defineConfig } from 'astro/config';

// Se publica en GitHub Pages como sitio de proyecto: https://santiagocusirramos.github.io/Portfolio/
export default defineConfig({
  site: 'https://santiagocusirramos.github.io',
  base: '/Portfolio',
  trailingSlash: 'ignore',
});
