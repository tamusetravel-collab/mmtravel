export const meridianTeamSize = { min: 5, max: 10 } as const;

export const meridianSlots = [
  { id: "am", start: "10:00", end: "14:00", l: { ka: "დილის სესია: 10:00 - 14:00", en: "Morning session: 10:00 - 14:00" } },
  { id: "pm", start: "13:00", end: "17:00", l: { ka: "შუადღის სესია: 13:00 - 17:00", en: "Afternoon session: 13:00 - 17:00" } },
] as const;

export const meridianPackingItems = [
  { id: "shoes", ka: "დახურული ბოტასი", en: "Sneakers" },
  { id: "clothes", ka: "თავისუფალი ტანსაცმელი", en: "Comfy clothes" },
  { id: "raincoat", ka: "საწვიმარი + წინდები", en: "Raincoat & spare socks" },
  { id: "water", ka: "0.5 ლ წყალი", en: "0.5 L water" },
  { id: "snack", ka: "მსუბუქი წახემსება", en: "Light snack" },
  { id: "cap", ka: "მზის ქუდი", en: "Sun cap" },
] as const;