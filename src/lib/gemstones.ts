import gemAmethyst from "@/assets/gem-amethyst.jpg";
import gemCitrine from "@/assets/gem-citrine.jpg";
import gemAquamarine from "@/assets/gem-aquamarine.jpg";
import gemGarnet from "@/assets/gem-garnet.jpg";
import gemMoonstone from "@/assets/gem-moonstone.jpg";
import gemEmerald from "@/assets/gem-emerald.jpg";
import gemPyrite from "@/assets/gem-pyrite.jpg";

export interface Gemstone {
  name: string;
  image: string;
  description: string;
  keywords: string[];
  chakra: string;
  element: string;
}

export const gemstones: Gemstone[] = [
  {
    name: "Cosmic Amethyst",
    image: gemAmethyst,
    description: "Enhances intuition, offers spiritual protection, and promotes tranquility. Ideal for seekers of wisdom.",
    keywords: ["Intuition", "Protection", "Tranquility", "Wisdom"],
    chakra: "Third Eye",
    element: "Air",
  },
  {
    name: "Golden Citrine",
    image: gemCitrine,
    description: "Attracts abundance, joy, and positive energy. A stone of manifestation and personal will.",
    keywords: ["Abundance", "Joy", "Manifestation", "Success"],
    chakra: "Solar Plexus",
    element: "Fire",
  },
  {
    name: "Oceanic Aquamarine",
    image: gemAquamarine,
    description: "Soothes fears, clarifies perception, and encourages truthful communication. Connects to the calming sea.",
    keywords: ["Courage", "Communication", "Clarity", "Calm"],
    chakra: "Throat",
    element: "Water",
  },
  {
    name: "Fiery Garnet",
    image: gemGarnet,
    description: "A stone of passion, energy, and commitment. Revitalizes feelings and enhances vitality.",
    keywords: ["Passion", "Energy", "Vitality", "Love"],
    chakra: "Root",
    element: "Fire",
  },
  {
    name: "Mystic Moonstone",
    image: gemMoonstone,
    description: "Embodies new beginnings, intuition, and feminine energy. Connects with the cycles of the moon.",
    keywords: ["New Beginnings", "Intuition", "Balance", "Divine Feminine"],
    chakra: "Crown",
    element: "Water",
  },
  {
    name: "Verdant Emerald",
    image: gemEmerald,
    description: "Symbolizes love, rebirth, and wisdom. Promotes harmony and balance in relationships.",
    keywords: ["Love", "Rebirth", "Harmony", "Growth"],
    chakra: "Heart",
    element: "Earth",
  },
  {
    name: "Solar Pyrite",
    image: gemPyrite,
    description: "A powerful protection stone, shielding from negativity and promoting confidence. Attracts wealth.",
    keywords: ["Protection", "Confidence", "Wealth", "Willpower"],
    chakra: "Solar Plexus",
    element: "Earth",
  },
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
