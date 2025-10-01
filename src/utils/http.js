export const ok = (res, data) => res.status(200).json({ status: "ok", data });
export const badRequest = (res, msg = "Bad Request") => res.status(400).json({ status: "error", msg });
export const unauthorized = (res, msg = "Unauthorized") => res.status(401).json({ status: "error", msg });
export const notFound = (res, msg = "Not Found") => res.status(404).json({ status: "error", msg });
export const serverError = (res, msg = "Error inesperado al obtener la información") => res.status(500).json({ status: "error", msg });