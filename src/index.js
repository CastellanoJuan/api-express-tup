import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors"; // Importante para que ande en Flutter Web
import morgan from "morgan";

import moviesRouter from "./routes/movies.js";

const app = express();
const PORT = process.env.PORT || 3000;
const API_PREFIX = process.env.API_PREFIX || "/api/v1";

// Middlewares
app.use(helmet());
app.use(cors()); //  Habilita conexiones desde cualquier lugar (Localhost, Render, Celular)
app.use(express.json());
app.use(morgan("dev"));

// Health Check (Ruta base)
app.get("/", (_req, res) => {
  res.status(200).json({ status: "ok", data: { name: "API Express TUP", version: "1.1.1" } });
});

// Rutas de Películas
app.use(`${API_PREFIX}/movies`, moviesRouter);

//  NUEVO: Ruta de Géneros (Para que Flutter no tire error 404)
app.get(`${API_PREFIX}/genres`, (_req, res) => {
  res.status(200).json({
    status: "ok",
    genres: [
      { id: 28, name: "Acción" },
      { id: 12, name: "Aventura" },
      { id: 16, name: "Animación" },
      { id: 35, name: "Comedia" },
      { id: 80, name: "Crimen" },
      { id: 99, name: "Documental" },
      { id: 18, name: "Drama" },
      { id: 10751, name: "Familia" },
      { id: 14, name: "Fantasía" },
      { id: 36, name: "Historia" },
      { id: 27, name: "Terror" },
      { id: 10402, name: "Música" },
      { id: 9648, name: "Misterio" },
      { id: 10749, name: "Romance" },
      { id: 878, name: "Ciencia ficción" },
      { id: 53, name: "Suspenso" },
      { id: 10752, name: "Bélica" },
      { id: 37, name: "Western" }
    ]
  });
});

// 404 - Not Found
app.use((req, res) => res.status(404).json({ status: "error", msg: "Not Found" }));

// Error handler global
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ status: "error", msg: "Error inesperado al obtener la información" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}${API_PREFIX}`);
});