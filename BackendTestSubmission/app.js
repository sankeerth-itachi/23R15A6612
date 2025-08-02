// app.js
import express from "express";
import dotenv from "dotenv";
import logger from "./middleware/logger.js";
import urlRoutes from "./routes/urlRoutes.js";
import { handleRedirect } from "./controllers/urlController.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger);

app.use("/shorturls", urlRoutes);

app.get("/:shortcode", handleRedirect);

export default app;
