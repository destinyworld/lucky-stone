export interface Gemstone {
  name: string;
  color: string;
  description: string;
  keywords: string;
}

export const gemstones: Gemstone[] = [
  { name: "Cosmic Amethyst", color: "6a0dad", description: "Enhances intuition, offers spiritual protection, and promotes tranquility. Ideal for seekers of wisdom.", keywords: "intuition, spiritual protection, tranquility, wisdom, clarity, third eye" },
  { name: "Golden Citrine", color: "f0e68c", description: "Attracts abundance, joy, and positive energy. A stone of manifestation and personal will.", keywords: "abundance, joy, positive energy, manifestation, personal will, solar plexus, success" },
  { name: "Oceanic Aquamarine", color: "7fffd4", description: "Soothes fears, clarifies perception, and encourages truthful communication. Connects to the calming sea.", keywords: "soothing, fearlessness, clear perception, communication, courage, throat chakra" },
  { name: "Fiery Garnet", color: "990000", description: "A stone of passion, energy, and commitment. Revitalizes feelings and enhances sexuality.", keywords: "passion, energy, commitment, revitalization, love, root chakra, vitality" },
  { name: "Mystic Moonstone", color: "e0eee0", description: "Embodies new beginnings, intuition, and feminine energy. Connects with the cycles of the moon.", keywords: "new beginnings, intuition, feminine energy, emotional balance, cycles, divine feminine" },
  { name: "Verdant Emerald", color: "006400", description: "Symbolizes love, rebirth, and wisdom. Promotes harmony and balance in relationships.", keywords: "love, rebirth, wisdom, harmony, balance, heart chakra, compassion, growth" },
  { name: "Solar Pyrite", color: "b8860b", description: "A powerful protection stone, shielding from negativity and promoting confidence. Attracts wealth.", keywords: "protection, confidence, wealth attraction, shielding negativity, willpower, manifestation" },
];

export function findGemstone(name: string, day: number, month: number): Gemstone {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash |= 0;
  }
  hash += day + month;
  const index = Math.abs(hash) % gemstones.length;
  return gemstones[index];
}

export function parseBirthdate(value: string): { day: number; month: number; year: number } | null {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const [, dayStr, monthStr, yearStr] = match;
  const day = parseInt(dayStr, 10);
  const month = parseInt(monthStr, 10);
  const year = parseInt(yearStr, 10);
  const dateObj = new Date(year, month - 1, day);
  if (dateObj.getFullYear() !== year || dateObj.getMonth() !== month - 1 || dateObj.getDate() !== day) return null;
  return { day, month, year };
}

export function validateBirthdate(value: string): string | null {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return "Please enter birthdate in DD/MM/YYYY format.";
  const parsed = parseBirthdate(value);
  if (!parsed) return "The date you entered is not valid. Please check the day and month.";
  const currentYear = new Date().getFullYear();
  if (parsed.year > currentYear) return "The birth year cannot be in the future.";
  if (parsed.year < 1900) return "Please enter a year after 1900.";
  return null;
}

export function formatBirthdateInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  let result = "";
  if (digits.length > 0) result += digits.substring(0, 2);
  if (digits.length > 2) result += "/" + digits.substring(2, 4);
  if (digits.length > 4) result += "/" + digits.substring(4, 8);
  return result;
}
