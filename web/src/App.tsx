/**
 * Required External Modules
 */

import { useEffect, useRef, useState } from "react";

import {
  findAll as findQuotes,
  createQuotePicker,
} from "./services/quote.service.js";
import { findAll as findCategories } from "./services/category.service.js";

import type { Quote } from "./interfaces/quote.interface.js";
import type { Category } from "./interfaces/category.interface.js";

import "./App.css";

/**
 * App Component
 */

function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState<number | undefined>();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const pickQuote = useRef<ReturnType<typeof createQuotePicker> | null>(null);

  /**
   * Fetch Initial Data
   */

  useEffect(() => {
    const controller = new AbortController();

    const initialize = async () => {
      try {
        const [quotes, categoryData] = await Promise.all([
          findQuotes(controller.signal),
          findCategories(controller.signal),
        ]);

        if (controller.signal.aborted) return;

        pickQuote.current = createQuotePicker(quotes);
        setCategories(categoryData);

        setQuote(pickQuote.current());
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error ? error.message : "Something went wrong"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    initialize();

    return () => controller.abort();
  }, []);

  /**
   * Select Random Quote
   */

  const nextQuote = (id?: number) => {
    try {
      setLoading(true);
      setError("");

      if (!pickQuote.current) {
        throw new Error("Quotes are not loaded");
      }

      setQuote(pickQuote.current(id));
    } catch (error) {
      setQuote(null);
      setError(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Component Data
   */

  const quoteCategoryName = categories.find(
    (category) => category.id === quote?.categoryId
  )?.name;

  /**
   * Component UI
   */

  return (
    <main className="page">
      <article className="card">
        <header className="card-header">
          <span className="brand">Quotes</span>

          <label className="select-wrap">
            <span className="visually-hidden">Category</span>

            <select
              value={categoryId ?? ""}
              onChange={(e) => {
                const value =
                  e.target.value === "" ? undefined : Number(e.target.value);

                setCategoryId(value);
                nextQuote(value);
              }}>
              <option value="">All categories</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
        </header>

        <p className="strip">A small collection of words worth keeping</p>

        <section className="content" aria-live="polite">
          <div className="intro">
            <h1>Quote of the day</h1>

            {quoteCategoryName && <p className="meta">{quoteCategoryName}</p>}
          </div>

          <div className="body">
            {loading ? (
              <p className="status">Loading…</p>
            ) : error ? (
              <p className="status">{error}</p>
            ) : quote ? (
              <>
                <blockquote className="quote">{quote.quote}</blockquote>
                <p className="author">{quote.author}</p>
              </>
            ) : null}
          </div>
        </section>

        <footer className="card-footer">
          <button
            className="random"
            onClick={() => nextQuote(categoryId)}
            disabled={loading}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true">
              <path d="M16 3h5v5" />
              <path d="M4 20 21 3" />
              <path d="M21 16v5h-5" />
              <path d="m15 15 6 6" />
              <path d="M4 4l5 5" />
            </svg>
            Random quote
          </button>
        </footer>
      </article>
    </main>
  );
}

export default App;
