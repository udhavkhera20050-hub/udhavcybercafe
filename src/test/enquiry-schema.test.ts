import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry-schema";

const valid = { name: "Customer", phone: "9312081960", email: "", service: "PAN Card", message: "Please help with my application.", trap: "" };

describe("Customer enquiry validation", () => {
  it("accepts a customer enquiry without an optional email", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });
  it("requires the customer name, phone, service and message", () => {
    for (const field of ["name", "phone", "service", "message"]) {
      expect(enquirySchema.safeParse({ ...valid, [field]: " " }).success).toBe(false);
    }
  });
  it("rejects invalid email and phone values and oversized messages", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, phone: "letters123" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
});