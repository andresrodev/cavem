# CAVEM Dashboard - Next 14 (TypeScript)

Proyecto demo que expone el JSON extraído del informe CAVEM (Septiembre 2025) y muestra ejemplos de gráficos con Recharts.

## Setup

```bash
# instalar dependencias
npm install

# correr en dev
npm run dev
```

El JSON con los datos está en `public/data/cavem-septiembre-2025.json` y la API local está disponible en `/api/cavem`.

## Notas

## Estructura del proyecto

A continuación tienes la estructura principal del repositorio y una breve descripción de cada carpeta/archivo relevante:

/
├─ LICENSE
├─ README.md
├─ package.json
├─ package-lock.json
├─ next.config.mjs
├─ tsconfig.json
├─ tailwind.config.js
├─ postcss.config.js
├─ public/
│  └─ data/
│     ├─ cavem-septiembre-2025.json   # datos usados por la API
│     └─ cavem-septiembre.pdf
├─ app/                              # Next.js app-router
│  ├─ layout.tsx
│  ├─ page.tsx                        # dashboard principal
│  ├─ api/
│  │  └─ cavem/route.ts               # endpoint /api/cavem
│  ├─ about/page.tsx                  # página /about
│  ├─ settings/page.tsx               # página /settings
│  └─ components/
│     ├─ Header/Header.tsx
│     ├─ Footer/Footer.tsx
│     ├─ SideBarMenu/SideBarMenu.tsx  # componente del menú lateral
│     ├─ Stats/Stats.tsx              # tarjeta de estadísticas
│     └─ Dashboard/Dashboard.tsx
├─ components/                        # componentes fuera de la carpeta app (si aplica)
│  └─ Stats/Stats.tsx
├─ styles/
│  └─ globals.css
└─ public/

Notas:
- Los componentes usados en el layout y las páginas están en `app/components`.
- El JSON con los datos de ejemplo está dentro de `public/data` y la ruta de la API lee ese archivo.
- Si añades nuevas páginas, procura colocarlas bajo `app/` siguiendo la convención del app-router de Next 14.

Si quieres, puedo generar un diagrama visual más detallado o añadir instrucciones específicas para desplegar en Vercel/GitHub Pages.