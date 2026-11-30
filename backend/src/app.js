// This file creates the Express app and connects the routes.
import express from "express";
import cors from "cors";
import noteRoutes from "./routes/noteRoutes.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ message: "Backend is running." });
});

app.use("/api/notes", noteRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
