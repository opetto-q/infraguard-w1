/**
 * Required External Modules
 */

import type { Quote } from "../interfaces/quote.interface.js";

/**
 * API Functions
 */

// GET all quotes
export const findAll = async (signal?: AbortSignal): Promise<Quote[]> => {
  const response = await fetch("/api/quote", { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch quotes: ${response.status}`);
  }

  const quotes: Quote[] = await response.json();

  return quotes;
};

/**
 * Shuffle Algorithm
 */

const shuffle = <T>(items: T[]): T[] => {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
};

/**
 * Random Quote Generator
 */

export const createQuotePicker = (quotes: Quote[]) => {
  let remaining: Quote[] = [];
  let lastQuoteId: number | undefined;
  let currentCategoryId: number | undefined;

  return (categoryId?: number): Quote => {
    const filteredQuotes =
      categoryId === undefined
        ? quotes
        : quotes.filter((quote) => quote.categoryId === categoryId);

    if (filteredQuotes.length === 0) {
      throw new Error("No quotes found");
    }

    // Reset the queue when the selected category changes.
    if (currentCategoryId !== categoryId) {
      remaining = [];
      currentCategoryId = categoryId;
    }

    const availableIds = new Set(filteredQuotes.map((quote) => quote.id));

    remaining = remaining.filter((quote) => availableIds.has(quote.id));

    if (remaining.length === 0) {
      remaining = shuffle(filteredQuotes);

      if (
        remaining.length > 1 &&
        remaining[remaining.length - 1].id === lastQuoteId
      ) {
        [remaining[0], remaining[remaining.length - 1]] = [
          remaining[remaining.length - 1],
          remaining[0],
        ];
      }
    }

    const quote = remaining.pop()!;

    lastQuoteId = quote.id;

    return quote;
  };
};
