import { describe, expect, it } from "vitest";
import { getFeaturedModels, getModelById, models, searchModels, stats } from "./data";

describe("getModelById", () => {
  it("returns the matching sample model", () => {
    const model = getModelById("openai/gpt-4o-mini");
    expect(model).toBeDefined();
    expect(model?.name).toBe("GPT-4o Mini");
  });

  it("returns undefined for an unknown id", () => {
    expect(getModelById("does-not-exist")).toBeUndefined();
  });
});

describe("getFeaturedModels", () => {
  it("only returns models marked as featured", () => {
    const featured = getFeaturedModels();
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((m) => m.featured === true)).toBe(true);
  });
});

describe("searchModels", () => {
  it("filters by provider id", () => {
    const result = searchModels("", { provider: "openai" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((m) => m.providerId === "openai")).toBe(true);
  });

  it("filters to free models only", () => {
    const result = searchModels("", { free: true });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((m) => m.free === true)).toBe(true);
  });

  it("matches a capability from the query", () => {
    const result = searchModels("vision");
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((m) => m.capabilities.includes("vision"))).toBe(true);
  });
});

describe("stats", () => {
  it("derives counts from the sample arrays instead of inflating them", () => {
    expect(stats.models).toBe(String(models.length));
  });
});
