import { describe, expect, it } from "vitest";
import { validatePaymentAmount } from "./paymentValidation";

describe("validatePaymentAmount", () => {
  it("accepts amounts of at least 0.01 EUR and rejects zero, smaller, or invalid amounts", () => {
    expect(validatePaymentAmount(0.01).isValid).toBe(true);
    expect(validatePaymentAmount(36.79).isValid).toBe(true);
    expect(validatePaymentAmount(0).isValid).toBe(false);
    expect(validatePaymentAmount(0.009).isValid).toBe(false);
    expect(validatePaymentAmount(-1).isValid).toBe(false);
    expect(validatePaymentAmount(Number.NaN).isValid).toBe(false);
  });
});
