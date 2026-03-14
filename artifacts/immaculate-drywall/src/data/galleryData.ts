export interface GalleryApiItem {
  id: number;
  title: string;
  location: string;
  isHero: boolean;
  beforeUrl: string;
  afterUrl: string;
  category: string | null;
  damageDescription: string | null;
  repairDescription: string | null;
  completionTime: string | null;
}

export interface GalleryDisplayItem {
  before: string;
  after: string;
  title: string;
  location: string;
  category?: string;
  damageDescription?: string;
  repairDescription?: string;
  completionTime?: string;
}

export const CATEGORY_FILTERS = [
  { key: "all", label: "All Work" },
  { key: "before-after", label: "Before & After" },
  { key: "finished", label: "Finished Projects" },
  { key: "hole", label: "Hole Repairs" },
  { key: "crack", label: "Crack Repairs" },
  { key: "ceiling", label: "Ceiling Repairs" },
  { key: "water-damage", label: "Water Damage" },
] as const;

export const CATEGORY_LABEL_MAP: Record<string, string> = {
  hole: "Hole Repair",
  crack: "Crack Repair",
  ceiling: "Ceiling Repair",
  "water-damage": "Water Damage",
};

export const staticGalleryItems: GalleryDisplayItem[] = [
  {
    before: `${import.meta.env.BASE_URL}images/gallery-1-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-1-after.webp`,
    title: "Ceiling Water Damage Repair",
    location: "Lehi, UT",
    category: "water-damage",
    damageDescription: "Ceiling bubbling & staining from roof leak",
    repairDescription: "Cut out damaged drywall, replaced, taped, textured & painted",
    completionTime: "4 hours",
  },
  {
    before: `${import.meta.env.BASE_URL}images/gallery-2-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-2-after.webp`,
    title: "Structural Crack Repair",
    location: "Draper, UT",
    category: "crack",
    damageDescription: "Settling crack running 3 ft across wall",
    repairDescription: "V-grooved, mesh-taped, skimmed & blended",
    completionTime: "2 hours",
  },
  {
    before: `${import.meta.env.BASE_URL}images/gallery-3-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-3-after.webp`,
    title: "Expert Texture Matching",
    location: "South Jordan, UT",
    category: "hole",
    damageDescription: "6-inch hole from doorknob impact",
    repairDescription: "Patched, taped, texture-matched & painted",
    completionTime: "1.5 hours",
  },
];

export function mapApiItemsToDisplay(items: GalleryApiItem[]): GalleryDisplayItem[] {
  return items.map((item) => ({
    before: item.beforeUrl,
    after: item.afterUrl,
    title: item.title,
    location: item.location,
    category: item.category || undefined,
    damageDescription: item.damageDescription || undefined,
    repairDescription: item.repairDescription || undefined,
    completionTime: item.completionTime || undefined,
  }));
}
