import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

import moviesRouter from "./routes/movies.js";

const app = express();
const PORT = process.env.PORT || 3000;
const API_PREFIX = process.env.API_PREFIX || "/api/v1";

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.status(200).json({ status: "ok", data: { name: "API Express TUP", version: "1.0.0" } });
});

app.use(`${API_PREFIX}/movies`, moviesRouter);

app.use((req, res) => {
  res.status(404).json({ status: "error", msg: "Not Found" });
});

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ status: "error", msg: "Error inesperado al obtener la información" });
});

app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}${API_PREFIX}`);
});