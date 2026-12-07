import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../src/app.js";

describe("Quotes API", () => {
  describe("GET /quote", () => {
    it("should return all quotes", async () => {
      const response = await request(app).get("/quote");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe("GET /quote/:id", () => {
    it("should return a quote by ID", async () => {
      const response = await request(app).get("/quote/1");

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("id", 1);
    });

    it("should return 404 if quote does not exist", async () => {
      const response = await request(app).get("/quote/999");

      expect(response.status).toBe(404);
      expect(response.text).toBe("Quote not found");
    });
  });

  describe("POST /quote", () => {
    it("should create a new quote", async () => {
      const newQuote = {
        content: "Keep moving forward.",
        categoryId: 1,
      };

      const response = await request(app).post("/quote").send(newQuote);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("content", newQuote.content);
    });

    it("should return 400 if category does not exist", async () => {
      const response = await request(app).post("/quote").send({
        content: "Keep moving forward.",
        categoryId: 999,
      });

      expect(response.status).toBe(400);
      expect(response.text).toBe("Category not found");
    });
  });

  describe("PUT /quote/:id", () => {
    it("should update an existing quote", async () => {
      const response = await request(app).put("/quote/1").send({
        content: "Updated quote.",
        categoryId: 1,
      });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("content", "Updated quote.");
    });

    it("should return 404 if quote does not exist", async () => {
      const response = await request(app).put("/quote/999").send({
        content: "Updated quote.",
        categoryId: 1,
      });

      expect(response.status).toBe(404);
      expect(response.text).toBe("Quote not found");
    });

    it("should return 400 if category does not exist", async () => {
      const response = await request(app).put("/quote/1").send({
        content: "Updated quote.",
        categoryId: 999,
      });

      expect(response.status).toBe(400);
      expect(response.text).toBe("Category not found");
    });
  });

  describe("DELETE /quote/:id", () => {
    it("should delete an existing quote", async () => {
      const response = await request(app).delete("/quote/1");

      expect(response.status).toBe(204);
    });

    it("should return 404 if quote does not exist", async () => {
      const response = await request(app).delete("/quote/999");

      expect(response.status).toBe(404);
      expect(response.text).toBe("Quote not found");
    });
  });
});
