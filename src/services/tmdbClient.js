import axios from "axios";

const BASE_URL = process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3";
const API_KEY_V3 = process.env.TMDB_API_KEY; // string corta
const READ_TOKEN_V4 = process.env.TMDB_READ_TOKEN; // JWT largo

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json;charset=utf-8",
    Accept: "application/json",
    ...(READ_TOKEN_V4 ? { Authorization: `Bearer ${READ_TOKEN_V4}` } : {}),
  },
  params: {
    ...(API_KEY_V3 && !READ_TOKEN_V4 ? { api_key: API_KEY_V3 } : {}),
  },
});

export default client;