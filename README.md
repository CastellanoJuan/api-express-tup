# API Express.js – TUP Lab 4

API en Express.js que **consume la API de The Movie Database (TMDB)** como fuente externa y entrega los **endpoints requeridos** por la consigna: listado (>= 50), detalle por `id` y filtros vía **query params**. Incluye **linter + husky**, despliegue local y guía para **Render**.

> Nota: NO se suben claves al repo. Usar `.env` (o `sample.env`).

## Requisitos cubiertos

- **Repo GitHub** con `README.md` y posibilidad de privado/compartido.
- **Sin claves en el código**: usar `.env` (+ `sample.env`).
- **Local en puerto configurable** y **deploy en Render**.
- **Status codes correctos** y **formato uniforme** de JSON:
  - 2xx → `{ "status": "ok", "data": [...] }`
  - 4xx/5xx → `{ "status": "error", "msg": "..." }`
- **Trabajo individual/grupal**, con **branching** recomendado.
- **Linter + Husky**, `.gitignore`, scripts, dependencias correctas.
- **Dominio de la API externa en `.env`** (`TMDB_BASE_URL`).

## Endpoints

Base: `http://localhost:3000/api/v1` (o el puerto que configures en `.env`)

1) **Listado (>= 50 registros)**  
`GET /api/v1/movies`  
- Por defecto agrega 3 páginas de *popular movies* de TMDB (≈ 60 items).
- Query params:
  - `page` → si lo pasás, trae solo esa página de TMDB (20 items).
  - `lang` → idioma TMDB (por defecto `es-AR`).
  - `year` → filtra por año (client-side).
  - `sort_by` → `popularity` | `vote_average` (default `popularity`).
  - `order` → `asc` | `desc` (default `desc`).

**Ejemplos**  
- `GET /api/v1/movies` → devuelve ~60 items.  
- `GET /api/v1/movies?page=1&lang=es-AR`  
- `GET /api/v1/movies?year=2023&sort_by=vote_average&order=desc`

2) **Detalle por id**  
`GET /api/v1/movies/:id`  
- Query params: `lang` (default `es-AR`)

**Ejemplo**  
- `GET /api/v1/movies/550`

## Ejecutar en local

1. Clonar el repo y entrar a la carpeta.
2. Crear `.env` a partir de `sample.env` y completar:
   ```env
   PORT=3000
   API_PREFIX=/api/v1
   TMDB_BASE_URL=https://api.themoviedb.org/3
   TMDB_API_KEY=TU_API_KEY_DE_TMDB
   ```
3. Instalar dependencias
   ```bash
   npm install
   npx husky install
   ```
4. Correr en desarrollo:
   ```bash
   npm run dev
   ```
   o producción local:
   ```bash
   npm start
   ```

## Despliegue en Render

1. Crear nuevo **Web Service** en Render.
2. Seleccionar tu repo de GitHub.
3. **Runtime**: Node 18+.
4. **Build Command**: `npm install`
5. **Start Command**: `npm start`
6. En **Environment** agregar variables:
   - `PORT`
   - `API_PREFIX` → `/api/v1`
   - `TMDB_BASE_URL` → `https://api.themoviedb.org/3`
   - `TMDB_API_KEY` → *tu clave de TMDB*
7. Deploy. La URL quedará algo como: `https://tu-servicio.onrender.com/api/v1/movies`

## Estructura del proyecto

```
.
├── .husky/
│   └── pre-commit
├── src/
│   ├── controllers/
│   │   └── moviesController.js
│   ├── routes/
│   │   └── movies.js
│   ├── utils/
│   │   └── http.js
│   └── index.js
├── eslint.config.js
├── .gitignore
├── .prettierrc
├── package.json
├── sample.env
└── README.md
```

## Estándar de respuestas

- **2xx** → `{ "status": "ok", "data": [...] }`
- **4xx** → `{ "status": "error", "msg": "Bad Request" }`
- **5xx** → `{ "status": "error", "msg": "Error inesperado al obtener la información" }`

---

© 2025 – Proyecto educativo TUP