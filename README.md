# Portafolio de Davis Ccoica

Sitio personal hecho con React, Vite y Tailwind CSS. Publicado en
https://brandoncq.github.io/Portafolio/

## Desarrollo

```bash
npm install
npm run dev
```

Crea un archivo `.env` con las claves públicas de EmailJS y reCAPTCHA:

```
VITE_EMAIL_SERVICE=
VITE_EMAIL_TEMPLATE=
VITE_EMAIL_SECRET=
VITE_CAPTCHA_SECRET=
```

Vite incluye estas variables en el JavaScript público. Usa solo la clave
pública de EmailJS y la clave de sitio de reCAPTCHA, nunca claves privadas.

## Dónde editar el contenido

- `src/data/projects.js`: proyectos
- `src/data/experience.js`: experiencia laboral
- `src/data/links.js`: correo y redes

Las capturas van en `public/`. Tapa nombres, DNI, teléfonos y correos reales
antes de agregarlas.

## Publicar

```bash
npm run build
npm run deploy
```
