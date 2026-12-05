# VeriVoto

Aplicación web progresiva (PWA) mobile-first creada para informar a votantes y miembros de mesa en el proceso electoral peruano (Hackathon El Comercio 2025). Reúne consulta de local de votación con mapa y rutas, calendario electoral, afinidad con candidatos (*Match*), perfiles de partidos/candidatos, verificador de noticias, encuestas, guía educativa y módulo para miembros de mesa.

## Inicio rápido

### Requisitos previos

- **Node.js** 20+ (LTS recomendado) y **npm** 10+

### Instalación y ejecución local

```bash
# 1. Instalar dependencias (si el proyecto se copió desde otro SO, borrar node_modules y package-lock.json primero)
npm install

# 2. Iniciar el servidor de desarrollo
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`). Al entrar por primera vez, la app redirige a `/onboarding` para configurar el perfil local del usuario en `localStorage`.

### Verificación rápida

```bash
# Verificar tipos de TypeScript
npx tsc --noEmit

# Compilar para producción
npm run build

# Previsualizar el build de producción
npm run preview

# Ejecutar ESLint
npm run lint
```

## Funcionalidades principales

| Módulo | Ruta | Descripción |
|--------|------|-------------|
| Onboarding y guía | `/onboarding`, `/app-guide` | Configuración inicial del usuario (DNI/preferencias guardadas en `localStorage`) y guía de uso. |
| Inicio | `/` | Panel principal con cuenta regresiva electoral, accesos rápidos y resumen de candidatos. |
| Local de votación | `/local-votacion` | Datos del local asignado, recomendaciones y mapa interactivo con cálculo de ruta (Leaflet + OSRM). |
| Miembro de mesa | `/miembro-mesa` | Información de mesa, responsabilidades, capacitación y ubicación en mapa. |
| Calendario electoral | `/calendar` | Cronograma mensual y carrusel de próximos eventos electorales. |
| Match electoral | `/match` | Explorador y filtro de candidatos por atributos, afinidades y partidos. |
| Candidatos y partidos | `/candidatos/:cargo`, `/partido/:partidoId` | Listado por cargo, detalle de partido, plan de gobierno y hoja de vida del candidato. |
| Verificador | `/verificador` | Interfaz de verificación de afirmaciones e historial de consultas (datos simulados). |
| Intenciones de voto y boca de urna | `/intenciones-voto`, `/boca-urna` | Visualización de encuestas y resultados simulados a boca de urna. |
| Aprende e información | `/aprende`, `/info-electores` | Contenido educativo sobre votación, historia, partidos y reglas electorales. |

## Stack tecnológico

- **Frontend:** React 19, TypeScript 5.9, Vite 7, Tailwind CSS 3.4
- **Enrutamiento:** React Router DOM 7
- **Mapas:** Leaflet + React Leaflet (tiles de OpenStreetMap y ruteo con OSRM)
- **Iconografía:** Lucide React
- **PWA:** `vite-plugin-pwa` (registro automático del Service Worker)
- **Internacionalización:** Contexto propio (`src/context/LanguageContext.tsx` y `src/i18n/translations.ts`) con soporte base para español (`es`), inglés (`en`) y quechua (`qu`)

## Estructura del proyecto

```text
verivoto/
├── public/                 # Assets estáticos (JSON de candidatos, PDFs, imágenes)
├── src/
│   ├── assets/             # Íconos, ilustraciones e imágenes locales
│   ├── components/         # Layout (Header, Layout) y componentes UI (BottomNav, modales)
│   ├── context/            # Contextos globales (LanguageContext)
│   ├── data/               # Datos locales (eventos y usuarios de prueba)
│   ├── features/           # Módulos organizados por funcionalidad
│   │   ├── app-guide/
│   │   ├── aprende/
│   │   ├── boca-urna/
│   │   ├── calendar/
│   │   ├── candidatos/
│   │   ├── home/
│   │   ├── infoElectores/
│   │   ├── intenciones-voto/
│   │   ├── match/
│   │   ├── mesa-member/
│   │   ├── onboarding/
│   │   ├── verificador/
│   │   └── voting-location/
│   ├── i18n/               # Traducciones y hook useTranslation
│   ├── router/             # Definición de rutas y protección de onboarding
│   └── main.tsx            # Punto de entrada y registro de PWA
├── vite.config.ts          # Configuración de Vite y VitePWA
└── tailwind.config.js      # Configuración de Tailwind CSS
```

## Notas sobre datos y entorno

- La mayoría de los datos (usuarios, candidatos, encuestas, calendario y verificaciones) son **estáticos o simulados** para fines de demostración.
- Los mapas requieren conexión a internet para cargar tiles de OpenStreetMap y calcular rutas mediante la API pública de OSRM.
- Si cambias de sistema operativo (por ejemplo, de Windows a Linux) y Vite falla con `Cannot find module @rollup/rollup-*`, elimina `node_modules` y `package-lock.json` y vuelve a ejecutar `npm install`.
