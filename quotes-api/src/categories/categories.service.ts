/**
 * Data Model Interfaces
 */

import type { BaseCategory, Category } from "./category.interface.js";
import type { Categories } from "./categories.interface.js";

/**
 * In-Memory Store
 */

let categories: Categories = {
  1: {
    id: 1,
    name: "Categorization",
  },
  2: {
    id: 2,
    name: "Hope",
  },
  3: {
    id: 3,
    name: "Happiness",
  },
  4: {
    id: 4,
    name: "Life Lessons",
  },
};

/**
 * Service Methods
 */

// Read
export const findAll = async (): Promise<Category[]> => {
  const result = Object.values(categories);

  if (result.length === 0) {
    throw new Error("No categories found");
  }

  return result;
};

export const findById = async (id: number): Promise<Category> => {
  const category = categories[id];

  if (!category) {
    throw new Error("Category not found");
  }

  return category;
};

export const findByName = async (name: string): Promise<Category> => {
  const category = Object.values(categories).find(
    (category) => category.name.toLowerCase() === name.toLowerCase()
  );

  if (!category) {
    throw new Error("Category not found");
  }

  return category;
};

// Create
export const create = async (newCategory: BaseCategory): Promise<Category> => {
  const existingCategory = Object.values(categories).find(
    (category) => category.name.toLowerCase() === newCategory.name.toLowerCase()
  );

  if (existingCategory) {
    throw new Error("Category already exists");
  }

  const id = new Date().valueOf();

  categories[id] = {
    id,
    ...newCategory,
  };

  return categories[id];
};

// Update
export const update = async (
  id: number,
  updateCategory: BaseCategory
): Promise<Category> => {
  const category = await findById(id);

  if (!category) {
    throw new Error("Category not found");
  }

  const existingCategory = Object.values(categories).find(
    (category) =>
      category.id !== id &&
      category.name.toLowerCase() === updateCategory.name.toLowerCase()
  );

  if (existingCategory) {
    throw new Error("Category already exists");
  }

  categories[id] = {
    id,
    ...updateCategory,
  };

  return categories[id];
};

// Remove
export const remove = async (id: number): Promise<void> => {
  const category = await findById(id);

  if (!category) {
    throw new Error("Category not found");
  }

  delete categories[id];
};
