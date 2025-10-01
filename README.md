# API Express.js – TUP (Ready)

API de ejemplo que consume TMDB. Este paquete viene listo para correr **en local** con tu API Key v3 ya configurada en `.env`.
> No subas `.env` al repo público. Está en `.gitignore`.

## Correr en local
```bash
npm install
npx husky install
npm run dev
```
Probar:
- `http://localhost:3000/`
- `http://localhost:3000/api/v1/movies`
- `http://localhost:3000/api/v1/movies/550`

## Variables de entorno (Render)
- `API_PREFIX=/api/v1`
- `TMDB_BASE_URL=https://api.themoviedb.org/3`
- `TMDB_API_KEY=<tu key v3>`
# o
- `TMDB_READ_TOKEN=<tu token v4>`

## Postman
Importá la colección y el environment incluidos en la raíz del proyecto.