import { describe, expect, it } from "vitest";
import { adventureCategories, getTotalAdventureTourCount, getToursForCategory } from "@/data/adventures";
import { formatTourCardPrice } from "@/lib/formatPrice";

describe("homepage prices and tour count", () => {
  it("formats a Georgian USD starting price with the amount first", () => {
    expect(formatTourCardPrice(105, "USD", "ka", "ფასი შეთანხმებით")).toBe("105 USD-დან");
  });

  it("formats a Georgian GEL starting price in lari", () => {
    expect(formatTourCardPrice(200, "GEL", "ka", "ფასი შეთანხმებით")).toBe("200 ლარიდან");
  });

  it("keeps the English starting price format unchanged", () => {
    expect(formatTourCardPrice(105, "USD", "en", "Price on request")).toBe("From USD 105");
  });

  it("counts every tour across the displayed categories", () => {
    const categoryTotal = adventureCategories.reduce(
      (sum, category) => sum + getToursForCategory(category.slug).length,
      0,
    );
    expect(getTotalAdventureTourCount()).toBe(categoryTotal);
  });
});
