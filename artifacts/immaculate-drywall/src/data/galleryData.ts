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
  beforeSrcSet?: string;
  imageSizes?: string;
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

const GALLERY_SIZES = "(max-width: 767px) calc(100vw - 2rem), (max-width: 1023px) calc(50vw - 2rem), calc(33vw - 2rem)";

export const staticGalleryItems: GalleryDisplayItem[] = [];

export const homepagePreviewItems: GalleryDisplayItem[] = [
  {
    before: `${import.meta.env.BASE_URL}images/water-damage-wall-repair-before-utah.jpg`,
    after: `${import.meta.env.BASE_URL}images/water-damage-wall-repair-after-utah.jpg`,
    imageSizes: GALLERY_SIZES,
    title: "Water Damage Drywall Repair",
    location: "Utah County, UT",
    category: "water-damage",
    beforeAlt: "water damage wall repair before — drywall removed exposing studs and insulation in Utah County",
    afterAlt: "water damage wall repair after — smooth finished wall near window in Utah County",
    damageDescription: "Water-damaged drywall removed to studs along full wall section",
    repairDescription: "New drywall hung, taped, floated, texture matched & painted",
    completionTime: "Same-day",
  },
  {
    before: `${import.meta.env.BASE_URL}images/bedroom-wall-repair-before-utah.png`,
    after: `${import.meta.env.BASE_URL}images/bedroom-wall-repair-after-utah.jpg`,
    imageSizes: GALLERY_SIZES,
    title: "Bedroom Wall Drywall Repair",
    location: "Utah County, UT",
    category: "hole",
    beforeAlt: "bedroom wall before repair — large section of drywall missing with multiple holes in Utah County",
    afterAlt: "bedroom wall after repair — patched and primed wall ready for paint in Utah County",
    damageDescription: "Large drywall section removed plus scattered holes across bedroom wall",
    repairDescription: "New drywall installed, patched, taped, skimmed & primed",
    completionTime: "Same-day",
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
