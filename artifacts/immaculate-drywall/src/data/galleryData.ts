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
  beforeAlt?: string;
  afterAlt?: string;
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
  { key: "texture-matching", label: "Texture Matching" },
] as const;

export const CATEGORY_LABEL_MAP: Record<string, string> = {
  hole: "Hole Repair",
  crack: "Crack Repair",
  ceiling: "Ceiling Repair",
  "water-damage": "Water Damage",
  "texture-matching": "Texture Matching",
};

export const staticGalleryItems: GalleryDisplayItem[] = [
  {
    before: `${import.meta.env.BASE_URL}images/drywall-hole-repair-before-lehi-utah.webp`,
    after: `${import.meta.env.BASE_URL}images/drywall-hole-repair-after-lehi-utah.webp`,
    title: "Drywall Hole Repair — Doorknob Punch-Through",
    location: "Lehi, Utah County",
    category: "hole",
    beforeAlt: "drywall hole repair before patching in Lehi Utah",
    afterAlt: "drywall hole repair after patching in Lehi Utah — seamless finish",
    damageDescription: "Doorknob punch-through, roughly 4 inches across, in bedroom wall",
    repairDescription: "California patch, mesh tape, two coats of compound, knockdown texture matched, painted to blend",
    completionTime: "2 hours, same-day",
  },
  {
    before: `${import.meta.env.BASE_URL}images/ceiling-drywall-repair-before-salt-lake-county-utah.webp`,
    after: `${import.meta.env.BASE_URL}images/ceiling-drywall-repair-after-salt-lake-county-utah.webp`,
    title: "Ceiling Drywall Repair — Water Stain & Bubbling",
    location: "Sandy, Salt Lake County",
    category: "ceiling",
    beforeAlt: "ceiling drywall repair before — water stain and bubbling from roof leak in Salt Lake County Utah",
    afterAlt: "ceiling drywall repair after — smooth restored ceiling with texture and paint in Salt Lake County Utah",
    damageDescription: "Ceiling bubbling and dark water staining from a slow roof leak, approx. 2×3 ft section",
    repairDescription: "Damaged drywall cut out, new sheet installed, taped and floated, orange peel texture resprayed, painted ceiling white",
    completionTime: "3.5 hours, same-day",
  },
  {
    before: `${import.meta.env.BASE_URL}images/drywall-crack-repair-before-utah-county.webp`,
    after: `${import.meta.env.BASE_URL}images/drywall-crack-repair-after-utah-county.webp`,
    title: "Drywall Crack Repair — Settling Stress Crack",
    location: "Orem, Utah County",
    category: "crack",
    beforeAlt: "drywall crack repair before — diagonal settling crack at window corner in Orem Utah County",
    afterAlt: "drywall crack repair after — crack fully repaired with texture matching in Utah County Utah",
    damageDescription: "Diagonal stress crack running 18 inches from upper window corner, common foundation settling",
    repairDescription: "V-grooved, fiberglass mesh tape embedded, skim coated, feathered edges, knockdown texture matched, painted",
    completionTime: "1.5 hours, same-day",
  },
  {
    before: `${import.meta.env.BASE_URL}images/texture-matching-repair-before-utah-county.webp`,
    after: `${import.meta.env.BASE_URL}images/texture-matching-repair-after-utah-county.webp`,
    title: "Drywall Texture Matching — Knockdown Finish",
    location: "American Fork, Utah County",
    category: "texture-matching",
    beforeAlt: "drywall texture matching before — visible patch area with mismatched texture in Utah County Utah",
    afterAlt: "drywall texture matching after — seamless knockdown texture matched invisibly in Utah County Utah",
    damageDescription: "Repaired patch area clearly visible — texture and sheen different from surrounding wall",
    repairDescription: "Re-floated patch edges, applied knockdown texture to blend into 6-foot radius, painted to match",
    completionTime: "2 hours, same-day",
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
