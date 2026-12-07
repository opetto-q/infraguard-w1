/**
 * Required External Modules and Interfaces
 */

import express, { type Request, type Response, type Router } from "express";
import * as CategoryService from "./categories.service.js";
import type { BaseCategory, Category } from "./category.interface.js";

/**
 * Router Definition
 */

export const categoriesRouter: Router = express.Router();

/**
 * Controller Definitions
 */

// GET categories

categoriesRouter.get("/", async (req: Request, res: Response) => {
  try {
    const categories: Category[] = await CategoryService.findAll();

    return res.status(200).send(categories);
  } catch (e) {
    if (e instanceof Error) {
      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// GET categories/:id

categoriesRouter.get("/:id", async (req: Request, res: Response) => {
  const id: number = parseInt(req.params.id as string, 10);

  try {
    const category: Category = await CategoryService.findById(id);

    return res.status(200).send(category);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Category not found") {
        return res.status(404).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// GET categories/name/:name

categoriesRouter.get("/name/:name", async (req: Request, res: Response) => {
  const name = req.params.name as string;

  try {
    const category: Category = await CategoryService.findByName(name);

    return res.status(200).send(category);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Category not found") {
        return res.status(404).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// POST categories

categoriesRouter.post("/", async (req: Request, res: Response) => {
  try {
    const newCategory: BaseCategory = req.body;

    const category = await CategoryService.create(newCategory);

    return res.status(201).json(category);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Category already exists") {
        return res.status(409).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// PUT categories/:id

categoriesRouter.put("/:id", async (req: Request, res: Response) => {
  const id: number = parseInt(req.params.id as string, 10);

  try {
    const updateCategory: BaseCategory = req.body;

    const category = await CategoryService.update(id, updateCategory);

    return res.status(200).json(category);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Category not found") {
        return res.status(404).send(e.message);
      }

      if (e.message === "Category already exists") {
        return res.status(409).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});

// DELETE categories/:id

categoriesRouter.delete("/:id", async (req: Request, res: Response) => {
  const id: number = parseInt(req.params.id as string, 10);

  try {
    await CategoryService.remove(id);

    return res.sendStatus(204);
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Category not found") {
        return res.status(404).send(e.message);
      }

      return res.status(500).send(e.message);
    }

    return res.status(500).send("Internal Server Error");
  }
});
