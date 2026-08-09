# Intranet del Colegio Unión

Prototipo de la intranet educativa construido con React, TypeScript y Vite.

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5174`.

## Compilación

```bash
npm run build
npm run preview
```

Los archivos de producción se generan en `dist/`.

## Despliegue en Vercel

Al importar el repositorio, configura:

- Root Directory: `union-intranet`
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

El archivo `vercel.json` incluye la redirección necesaria para navegar directamente a rutas de la SPA.
