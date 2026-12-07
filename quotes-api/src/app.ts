/**
 * Required External Modules
 */

import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";

import { categoriesRouter } from "./categories/categories.router.js";
import { quotesRouter } from "./quotes/quotes.router.js";

/**
 * App Configuration
 */

const app: Express = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

/**
 * Routes
 */

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
  });
});

app.use("/quote", quotesRouter);
app.use("/category", categoriesRouter);

export default app;
