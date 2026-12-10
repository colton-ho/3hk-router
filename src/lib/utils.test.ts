import { describe, expect, it } from "vitest";
import { formatNumber, formatPrice, formatTokens } from "./utils";

describe("formatNumber", () => {
  it("formats values across magnitude boundaries", () => {
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(999)).toBe("999");
    expect(formatNumber(1_000)).toBe("1.0K");
    expect(formatNumber(1_500_000)).toBe("1.5M");
    expect(formatNumber(1_000_000_000_000)).toBe("1T");
  });
});

describe("formatPrice", () => {
  it("describes zero as free", () => {
    expect(formatPrice(0)).toBe("Free");
  });

  it("uses four decimals below one cent", () => {
    expect(formatPrice(0.0005)).toBe("$0.0005");
  });

  it("uses three decimals below one dollar", () => {
    expect(formatPrice(0.5)).toBe("$0.500");
  });

  it("uses two decimals at or above one dollar", () => {
    expect(formatPrice(12.3)).toBe("$12.30");
  });
});

describe("formatTokens", () => {
  it("adds thousands separators", () => {
    expect(formatTokens(1_234_567)).toBe("1,234,567");
  });
});
