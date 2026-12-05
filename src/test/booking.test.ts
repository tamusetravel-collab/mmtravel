import { describe, expect, it } from "vitest";
import { buildBookingMessage, buildWhatsAppUrl, validateBooking } from "@/lib/booking";

const base = { name: "თამარი", phone: "+995 593 435 383", email: "", tour: "kakhisi-lake-trek", dates: "", guests: "2", notes: "" };

describe("booking", () => {
  it("requires name, phone or email, tour and guests", () => {
    expect(validateBooking({ ...base, name: "", phone: "", tour: "", guests: "0" })).toEqual({ name: true, contact: true, tour: true, guests: true });
    expect(validateBooking({ ...base, phone: "", email: "a@b.ge" })).toEqual({});
  });
  it("formats with short dashes and encodes Georgian text", () => {
    const msg = buildBookingMessage(base, "კახისის ტბა", "MM Travel Georgia");
    expect(msg).toContain("Tour - კახისის ტბა");
    const url = buildWhatsAppUrl("995593435383", msg);
    expect(url.startsWith("https://wa.me/995593435383?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1])).toBe(msg);
  });
});
