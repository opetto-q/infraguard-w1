/**
 * Required External Modules and Interfaces
 */

import express, { type Request, type Response, type Router } from "express";
import * as QuoteService from "./quotes.service.js";
import type { BaseQuote, Quote } from "./quote.interface.js";

/**
 * Router Definition
 */

export const quotesRouter: Router = express.Router();

/**
 * Controller Definitions
 */

// GET quotes

quotesRouter.get("/", async (req: Request, res: Response) => {
  try {
    const quotes: Quote[] = await QuoteService.findAll();

    return res.status(200).send(quotes);
  } catch (e) {
    if (e instanceof Error) {
      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// GET quotes/:id

quotesRouter.get("/:id", async (req: Request, res: Response) => {
  const id: number = parseInt(req.params.id as string, 10);

  try {
    const quote: Quote = await QuoteService.findById(id);

    return res.status(200).send(quote);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Quote not found") {
        return res.status(404).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// POST quotes

quotesRouter.post("/", async (req: Request, res: Response) => {
  try {
    const newQuote: BaseQuote = req.body;

    const quote = await QuoteService.create(newQuote);

    return res.status(201).json(quote);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Category not found") {
        return res.status(400).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// PUT quotes/:id

quotesRouter.put("/:id", async (req: Request, res: Response) => {
  const id: number = parseInt(req.params.id as string, 10);

  try {
    const updateQuote: BaseQuote = req.body;

    const quote = await QuoteService.update(id, updateQuote);

    return res.status(200).json(quote);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Quote not found") {
        return res.status(404).send(e.message);
      }

      if (e.message === "Category not found") {
        return res.status(400).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// DELETE quotes/:id

quotesRouter.delete("/:id", async (req: Request, res: Response) => {
  const id: number = parseInt(req.params.id as string, 10);

  try {
    await QuoteService.remove(id);

    return res.sendStatus(204);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Quote not found") {
        return res.status(404).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});
