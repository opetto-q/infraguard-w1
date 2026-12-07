/**
 * Data Model Interfaces
 */

import type { BaseQuote, Quote } from "./quote.interface.js";
import type { Quotes } from "./quotes.interface.js";
import * as CategoryService from "../categories/categories.service.js";

/**
 * In-Memory Store
 */

let quotes: Quotes = {
  1: {
    id: 1,
    quote:
      "We are much too much inclined in these days to divide people into permanent categories, forgetting that a category only exists for its special purpose and must be forgotten as soon as that purpose is served.",
    author: "Dorothy L. Sayers",
    categoryId: 1,
  },
  2: {
    id: 2,
    quote:
      "It's really a wonder that I haven't dropped all my ideals, because they seem so absurd and impossible to carry out. Yet I keep them, because in spite of everything, I still believe that people are really good at heart.",
    author: "Anne Frank",
    categoryId: 2,
  },
  3: {
    id: 3,
    quote:
      "For every minute you are angry you lose sixty seconds of happiness.",
    author: "Ralph Waldo Emerson",
    categoryId: 3,
  },
  4: {
    id: 4,
    quote:
      "The uniqueness of every soul is not a theme that our current culture, obsessed with group identities, cares to assert.",
    author: "Dean Koontz",
    categoryId: 1,
  },
  5: {
    id: 5,
    quote:
      "Attitude is a choice. Happiness is a choice. Optimism is a choice. Kindness is a choice. Giving is a choice. Respect is a choice. Whatever choice you make makes you. Choose wisely.",
    author: "Roy T. Bennett",
    categoryId: 4,
  },
  6: {
    id: 6,
    quote:
      "Courage is the most important of all the virtues because without courage, you can't practice any other virtue consistently.",
    author: "Maya Angelou",
    categoryId: 4,
  },
  7: {
    id: 7,
    quote:
      "The trouble is if you don't spend your life yourself, other people spend it for you.",
    author: "Peter Shaffer",
    categoryId: 4,
  },
};

/**
 * Service Methods
 */

// Read
export const findAll = async (): Promise<Quote[]> => {
  const result = Object.values(quotes);

  if (result.length === 0) {
    throw new Error("No quotes found");
  }

  return result;
};

export const findById = async (id: number): Promise<Quote> => {
  const quote = quotes[id];

  if (!quote) {
    throw new Error("Quote not found");
  }

  return quote;
};

export const findByCategory = async (categoryId: number): Promise<Quote[]> => {
  const category = await CategoryService.findById(categoryId);

  if (!category) {
    throw new Error("Category not found");
  }

  const result = Object.values(quotes).filter(
    (quote) => quote.categoryId === categoryId
  );

  if (result.length === 0) {
    throw new Error("No quotes found in this category");
  }

  return result;
};

// Create
export const create = async (newQuote: BaseQuote): Promise<Quote> => {
  const category = await CategoryService.findById(newQuote.categoryId);

  if (!category) {
    throw new Error("Category not found");
  }

  const id = new Date().valueOf();

  quotes[id] = {
    id,
    ...newQuote,
  };

  return quotes[id];
};

// Update
export const update = async (
  id: number,
  updateQuote: BaseQuote
): Promise<Quote> => {
  const quote = await findById(id);

  if (!quote) {
    throw new Error("Quote not found");
  }

  const category = await CategoryService.findById(updateQuote.categoryId);

  if (!category) {
    throw new Error("Category not found");
  }

  quotes[id] = { id, ...updateQuote };

  return quotes[id];
};

// Remove
export const remove = async (id: number): Promise<null | void> => {
  const quote = await findById(id);

  if (!quote) {
    throw new Error("Quote not found");
  }

  delete quotes[id];
};
