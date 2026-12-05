export interface BookingInput {
  name: string;
  phone: string;
  email: string;
  tour: string;
  dates: string;
  guests: string;
  notes: string;
}
export type BookingErrors = Partial<Record<"name" | "contact" | "tour" | "guests" | "email", true>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+\d][\d\s()-]{5,19}$/;

export const validateBooking = (f: BookingInput): BookingErrors => {
  const e: BookingErrors = {};
  if (!f.name.trim() || f.name.trim().length > 100) e.name = true;
  const phone = f.phone.trim();
  const email = f.email.trim();
  if (!phone && !email) e.contact = true;
  else if (phone && !PHONE.test(phone)) e.contact = true;
  if (email && (!EMAIL.test(email) || email.length > 255)) e.email = true;
  if (!f.tour) e.tour = true;
  const g = Number(f.guests);
  if (!Number.isInteger(g) || g < 1 || g > 50) e.guests = true;
  return e;
};

const clean = (v: string, max = 500) => v.trim().replace(/\s+/g, " ").slice(0, max);

export const buildBookingMessage = (f: BookingInput, tourName: string, brand: string) =>
  [
    `Tour Inquiry - ${brand}`,
    "",
    `Tour - ${clean(tourName)}`,
    `Name - ${clean(f.name, 100)}`,
    f.phone.trim() && `Phone - ${clean(f.phone, 30)}`,
    f.email.trim() && `Email - ${clean(f.email, 255)}`,
    f.dates.trim() && `Dates - ${clean(f.dates, 100)}`,
    `Guests - ${Number(f.guests)}`,
    f.notes.trim() && `Notes - ${clean(f.notes, 1000)}`,
  ]
    .filter(Boolean)
    .join("\n")
    .replace(/^(Tour Inquiry.*)$/m, "$1\n");

export const buildWhatsAppUrl = (phoneDigits: string, message: string) =>
  `https://wa.me/${phoneDigits.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
