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

export const staticGalleryItems: GalleryDisplayItem[] = [
  {
    before: `${import.meta.env.BASE_URL}images/drywall-hole-repair-before-lehi-utah.webp`,
    after: `${import.meta.env.BASE_URL}images/drywall-hole-repair-after-lehi-utah.webp`,
    beforeSrcSet: `${import.meta.env.BASE_URL}images/drywall-hole-repair-before-lehi-utah-480.webp 480w, ${import.meta.env.BASE_URL}images/drywall-hole-repair-before-lehi-utah.webp 800w`,
    imageSizes: GALLERY_SIZES,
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
    beforeSrcSet: `${import.meta.env.BASE_URL}images/ceiling-drywall-repair-before-salt-lake-county-utah-480.webp 480w, ${import.meta.env.BASE_URL}images/ceiling-drywall-repair-before-salt-lake-county-utah.webp 800w`,
    imageSizes: GALLERY_SIZES,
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
    beforeSrcSet: `${import.meta.env.BASE_URL}images/drywall-crack-repair-before-utah-county-480.webp 480w, ${import.meta.env.BASE_URL}images/drywall-crack-repair-before-utah-county.webp 800w`,
    imageSizes: GALLERY_SIZES,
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
    beforeSrcSet: `${import.meta.env.BASE_URL}images/texture-matching-repair-before-utah-county-480.webp 480w, ${import.meta.env.BASE_URL}images/texture-matching-repair-before-utah-county.webp 800w`,
    imageSizes: GALLERY_SIZES,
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

export const homepagePreviewItems: GalleryDisplayItem[] = [
  {
    before: `${import.meta.env.BASE_URL}images/gallery-1-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-1-after.webp`,
    beforeSrcSet: `${import.meta.env.BASE_URL}images/gallery-1-before-480.webp 480w, ${import.meta.env.BASE_URL}images/gallery-1-before.webp 800w`,
    imageSizes: GALLERY_SIZES,
    title: "Ceiling Water Damage Repair",
    location: "Lehi, UT",
    category: "water-damage",
    beforeAlt: "ceiling water damage repair before — bubbling and staining from roof leak in Lehi Utah",
    afterAlt: "ceiling water damage repair after — restored ceiling with texture and paint in Lehi Utah",
    damageDescription: "Ceiling bubbling & staining from roof leak",
    repairDescription: "Cut out damaged drywall, replaced, taped, textured & painted",
    completionTime: "4 hours",
  },
  {
    before: `${import.meta.env.BASE_URL}images/gallery-2-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-2-after.webp`,
    beforeSrcSet: `${import.meta.env.BASE_URL}images/gallery-2-before-480.webp 480w, ${import.meta.env.BASE_URL}images/gallery-2-before.webp 800w`,
    imageSizes: GALLERY_SIZES,
    title: "Structural Crack Repair",
    location: "Draper, UT",
    category: "crack",
    beforeAlt: "drywall crack repair before — settling crack across wall in Draper Utah",
    afterAlt: "drywall crack repair after — seamless wall finish in Draper Utah",
    damageDescription: "Settling crack running 3 ft across wall",
    repairDescription: "V-grooved, mesh-taped, skimmed & blended",
    completionTime: "2 hours",
  },
  {
    before: `${import.meta.env.BASE_URL}images/gallery-3-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-3-after.webp`,
    beforeSrcSet: `${import.meta.env.BASE_URL}images/gallery-3-before-480.webp 480w, ${import.meta.env.BASE_URL}images/gallery-3-before.webp 800w`,
    imageSizes: GALLERY_SIZES,
    title: "Expert Texture Matching",
    location: "South Jordan, UT",
    category: "hole",
    beforeAlt: "drywall hole repair before — doorknob punch-through in South Jordan Utah",
    afterAlt: "drywall hole repair after — invisible patch with texture matching in South Jordan Utah",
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
