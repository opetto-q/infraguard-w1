import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";

import app from "../src/app.js";

describe("Categories API", () => {
  describe("GET /category", () => {
    it("should return all categories", async () => {
      const response = await request(app).get("/category");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe("GET /category/:id", () => {
    it("should return a category by ID", async () => {
      const response = await request(app).get("/category/1");

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("id", 1);
    });

    it("should return 404 if category does not exist", async () => {
      const response = await request(app).get("/category/999");

      expect(response.status).toBe(404);
      expect(response.text).toBe("Category not found");
    });
  });

  describe("GET /category/name/:name", () => {
    it("should return a category by name", async () => {
      const response = await request(app).get("/category/name/Hope");

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("name", "Hope");
    });

    it("should return 404 if category does not exist", async () => {
      const response = await request(app).get("/category/name/Unknown");

      expect(response.status).toBe(404);
      expect(response.text).toBe("Category not found");
    });
  });

  describe("POST /category", () => {
    it("should create a new category", async () => {
      const newCategory = {
        name: "Motivation",
      };

      const response = await request(app).post("/category").send(newCategory);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("name", "Motivation");
      expect(response.body).toHaveProperty("id");
    });

    it("should return 409 if category already exists", async () => {
      const response = await request(app)
        .post("/category")
        .send({ name: "Hope" });

      expect(response.status).toBe(409);
      expect(response.text).toBe("Category already exists");
    });
  });

  describe("PUT /category/:id", () => {
    it("should update an existing category", async () => {
      const response = await request(app)
        .put("/category/1")
        .send({ name: "Updated Category" });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("name", "Updated Category");
    });

    it("should return 404 if category does not exist", async () => {
      const response = await request(app)
        .put("/category/999")
        .send({ name: "Updated Category" });

      expect(response.status).toBe(404);
      expect(response.text).toBe("Category not found");
    });

    it("should return 409 if category name already exists", async () => {
      const response = await request(app)
        .put("/category/1")
        .send({ name: "Hope" });

      expect(response.status).toBe(409);
      expect(response.text).toBe("Category already exists");
    });
  });

  describe("DELETE /category/:id", () => {
    it("should delete an existing category", async () => {
      const response = await request(app).delete("/category/1");

      expect(response.status).toBe(204);
    });

    it("should return 404 if category does not exist", async () => {
      const response = await request(app).delete("/category/999");

      expect(response.status).toBe(404);
      expect(response.text).toBe("Category not found");
    });
  });
});
