import express from "express";
import { CatalogServiceError, getCatalogProducts } from "./catalog.js";

const app = express();
const port = Number(process.env.PORT ?? 3001);
const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";
const newsletterSubscribers = new Set();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use((request, response, next) => {
  response.set({
    "Access-Control-Allow-Origin": clientOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });

  if (request.method === "OPTIONS") return response.sendStatus(204);
  next();
});

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/products", async (_request, response) => {
  try {
    response.json(await getCatalogProducts());
  } catch (error) {
    const status = error instanceof CatalogServiceError ? error.status : 500;
    response.status(status).json({ message: error instanceof Error ? error.message : "Server mengalami kendala." });
  }
});

app.post("/api/newsletter", (request, response) => {
  const normalizedEmail = typeof request.body?.email === "string" ? request.body.email.trim().toLowerCase() : "";

  if (!emailPattern.test(normalizedEmail)) {
    return response.status(422).json({ message: "Masukkan alamat email yang valid." });
  }

  const alreadySubscribed = newsletterSubscribers.has(normalizedEmail);
  newsletterSubscribers.add(normalizedEmail);

  return response.status(alreadySubscribed ? 200 : 201).json({
    message: alreadySubscribed
      ? "Email ini sudah terdaftar di The Reven Journal."
      : "Terima kasih. Anda telah bergabung dengan The Reven Journal.",
  });
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ message: "Format JSON tidak valid." });
  }

  console.error(error);
  return response.status(500).json({ message: "Server mengalami kendala." });
});

app.use((_request, response) => {
  response.status(404).json({ message: "Endpoint tidak ditemukan." });
});

app.listen(port, () => {
  console.log(`Reven Leather API (Express) berjalan di http://localhost:${port}`);
});
