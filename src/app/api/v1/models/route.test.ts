import { describe, expect, it } from "vitest";
import { models } from "@/lib/data";
import { GET } from "./route";

describe("GET /api/v1/models", () => {
  it("returns every static sample model with stable metadata", async () => {
    const response = await GET();

    expect(response.status).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data).toHaveLength(models.length);

    for (const model of body.data) {
      expect(model).toHaveProperty("id");
      expect(model).toHaveProperty("name");
      expect(model).toHaveProperty("provider");
    }
  });
});
