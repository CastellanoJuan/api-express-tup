export const ok = (res, data) => {
  return res.status(200).json({ status: "ok", data });
};

export const badRequest = (res, msg = "Bad Request") => {
  return res.status(400).json({ status: "error", msg });
};

export const unauthorized = (res, msg = "Unauthorized") => {
  return res.status(401).json({ status: "error", msg });
};

export const notFound = (res, msg = "Not Found") => {
  return res.status(404).json({ status: "error", msg });
};

export const serverError = (res, msg = "Error inesperado al obtener la información") => {
  return res.status(500).json({ status: "error", msg });
};