import client from "../services/tmdbClient.js";
import { ok, badRequest, notFound, serverError } from "../utils/http.js";

export const listMovies = async (req, res) => {
  try {
    const lang = req.query.lang || "es-AR";
    const page = parseInt(req.query.page || "0", 10);
    const year = req.query.year ? parseInt(req.query.year, 10) : null;
    const sortBy = (req.query.sort_by || "popularity").toString();
    const order = (req.query.order || "desc").toString();

    const hasV3 = !!process.env.TMDB_API_KEY;
    const hasV4 = !!process.env.TMDB_READ_TOKEN;
    if (!hasV3 && !hasV4) {
      return badRequest(res, "API Key inválida o no configurada (configure TMDB_API_KEY o TMDB_READ_TOKEN)");
    }

    let movies = [];
    if (page > 0) {
      const { data } = await client.get("/movie/popular", { params: { language: lang, page } });
      movies = data.results || [];
    } else {
      const pagesToFetch = [1, 2, 3];
      const results = await Promise.all(
        pagesToFetch.map((p) => client.get("/movie/popular", { params: { language: lang, page: p } }))
      );
      for (const r of results) movies = movies.concat(r.data?.results || []);
    }

    if (year) {
      movies = movies.filter((m) => {
        const y = (m.release_date || "").split("-")[0];
        return parseInt(y || "0", 10) === year;
      });
    }

    const key = sortBy === "vote_average" ? "vote_average" : "popularity";
    movies.sort((a, b) => (order === "asc" ? (a[key] || 0) - (b[key] || 0) : (b[key] || 0) - (a[key] || 0)));
    return ok(res, movies);
  } catch (err) {
    const status = err?.response?.status;
    if (status === 401) return badRequest(res, "API Key inválida o no configurada (TMDB)");
    if (status === 404) return notFound(res, "Recurso no encontrado");
    const msg = err?.response?.data?.status_message || err.message || "Error";
    return serverError(res, msg);
  }
};

export const getMovieById = async (req, res) => {
  try {
    const lang = req.query.lang || "es-AR";
    const id = req.params.id;
    if (!id) return badRequest(res, "Parámetro :id requerido");

    const hasV3 = !!process.env.TMDB_API_KEY;
    const hasV4 = !!process.env.TMDB_READ_TOKEN;
    if (!hasV3 && !hasV4) {
      return badRequest(res, "API Key inválida o no configurada (configure TMDB_API_KEY o TMDB_READ_TOKEN)");
    }

    const { data } = await client.get(`/movie/${id}`, { params: { language: lang } });
    if (!data || !data.id) return notFound(res, "No se encontró el recurso");
    return ok(res, data);
  } catch (err) {
    const status = err?.response?.status;
    if (status === 401) return badRequest(res, "API Key inválida o no configurada (TMDB)");
    if (status === 404) return notFound(res, "Recurso no encontrado");
    const msg = err?.response?.data?.status_message || err.message || "Error";
    return serverError(res, msg);
  }
};