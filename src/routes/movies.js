import { Router } from "express";
import { listMovies, getMovieById } from "../controllers/moviesController.js";

const router = Router();

router.get("/", listMovies);
router.get("/:id", getMovieById);

export default router;