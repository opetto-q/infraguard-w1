/**
 * Required External Modules
 */

import type { Category } from "../interfaces/category.interface.js";

/**
 * API Functions
 */

// GET all categories
export const findAll = async (signal?: AbortSignal): Promise<Category[]> => {
  const response = await fetch("/api/category", { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status}`);
  }

  const categories: Category[] = await response.json();

  return categories;
};
