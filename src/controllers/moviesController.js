import axios from "axios";
import { ok, badRequest, notFound, serverError } from "../utils/http.js";

const BASE_URL = process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json;charset=utf-8",
    Accept: "application/json",
  },
  params: {
    api_key: API_KEY,
  },
});

export const listMovies = async (req, res) => {
  try {
    const lang = req.query.lang || "es-AR";
    const page = parseInt(req.query.page || "0", 10);
    const year = req.query.year ? parseInt(req.query.year, 10) : null;
    const sortBy = (req.query.sort_by || "popularity").toString();
    const order = (req.query.order || "desc").toString();

    let movies = [];

    if (page > 0) {
      const { data } = await client.get("/movie/popular", {
        params: { language: lang, page },
      });
      movies = data.results || [];
    } else {
      const pagesToFetch = [1, 2, 3];
      const promises = pagesToFetch.map((p) =>
        client.get("/movie/popular", { params: { language: lang, page: p } })
      );
      const results = await Promise.all(promises);
      for (const r of results) {
        movies = movies.concat(r.data?.results || []);
      }
    }

    if (year) {
      movies = movies.filter((m) => {
        const y = (m.release_date || "").split("-")[0];
        return parseInt(y || "0", 10) === year;
      });
    }

    const key = sortBy === "vote_average" ? "vote_average" : "popularity";
    movies.sort((a, b) => {
      if (order === "asc") return (a[key] || 0) - (b[key] || 0);
      return (b[key] || 0) - (a[key] || 0);
    });

    return ok(res, movies);
  } catch (err) {
    const msg = err?.response?.data?.status_message || err.message || "Error";
    if (err?.response?.status === 401) {
      return badRequest(res, "API Key inválida o no configurada");
    }
    return serverError(res, msg);
  }
};

export const getMovieById = async (req, res) => {
  try {
    const lang = req.query.lang || "es-AR";
    const id = req.params.id;
    if (!id) {
      return badRequest(res, "Parámetro :id requerido");
    }

    const { data } = await client.get(`/movie/${id}`, { params: { language: lang } });
    if (!data || !data.id) {
      return notFound(res, "No se encontró el recurso");
    }
    return ok(res, data);
  } catch (err) {
    const status = err?.response?.status;
    if (status === 404) return notFound(res, "Recurso no encontrado");
    if (status === 401) return badRequest(res, "API Key inválida o no configurada");
    const msg = err?.response?.data?.status_message || err.message || "Error";
    return serverError(res, msg);
  }
};