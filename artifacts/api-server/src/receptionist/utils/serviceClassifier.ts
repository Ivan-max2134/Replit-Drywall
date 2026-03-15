import { agentConfig } from "../config/agent.js";

const keywordMap: Record<string, string> = {
  hole: "drywall_hole_repair",
  holes: "drywall_hole_repair",
  punch: "drywall_hole_repair",
  punched: "drywall_hole_repair",
  doorknob: "drywall_hole_repair",
  door_knob: "drywall_hole_repair",

  ceiling: "ceiling_drywall_repair",
  overhead: "ceiling_drywall_repair",

  crack: "drywall_crack_repair",
  cracks: "drywall_crack_repair",
  cracking: "drywall_crack_repair",
  hairline: "drywall_crack_repair",

  patch: "drywall_patch_repair",
  patching: "drywall_patch_repair",

  texture: "texture_matching",
  texturing: "texture_matching",
  retexture: "texture_matching",
  knockdown: "texture_matching",
  orange_peel: "texture_matching",
  popcorn: "texture_matching",
  stipple: "texture_matching",

  water: "water_damaged_drywall_repair",
  leak: "water_damaged_drywall_repair",
  leaking: "water_damaged_drywall_repair",
  moisture: "water_damaged_drywall_repair",
  flood: "water_damaged_drywall_repair",
  mold: "water_damaged_drywall_repair",
  stain: "water_damaged_drywall_repair",

  seam: "drywall_seam_repair",
  seams: "drywall_seam_repair",
  tape: "drywall_seam_repair",
  taping: "drywall_seam_repair",
  joint: "drywall_seam_repair",
  bubble: "drywall_seam_repair",
  bubbling: "drywall_seam_repair",

  dent: "drywall_dent_repair",
  dents: "drywall_dent_repair",
  ding: "drywall_dent_repair",
  dings: "drywall_dent_repair",
  nick: "drywall_dent_repair",

  replace: "drywall_replacement",
  replacement: "drywall_replacement",
  replacing: "drywall_replacement",
  install: "drywall_replacement",
  new_drywall: "drywall_replacement",
};

export function classifyService(rawDescription: string): {
  normalized: string;
  spoken: string;
} | null {
  if (!rawDescription || rawDescription.trim().length === 0) {
    return null;
  }

  const lower = rawDescription.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const words = lower.split(/\s+/);

  const scores: Record<string, number> = {};

  for (const word of words) {
    const match = keywordMap[word];
    if (match) {
      scores[match] = (scores[match] || 0) + 1;
    }
  }

  const compoundChecks = [
    { pattern: /orange\s*peel/i, category: "texture_matching" },
    { pattern: /door\s*knob/i, category: "drywall_hole_repair" },
    { pattern: /new\s*drywall/i, category: "drywall_replacement" },
    { pattern: /water\s*(damage|stain)/i, category: "water_damaged_drywall_repair" },
  ];

  for (const { pattern, category } of compoundChecks) {
    if (pattern.test(rawDescription)) {
      scores[category] = (scores[category] || 0) + 2;
    }
  }

  if (Object.keys(scores).length === 0) {
    if (/drywall|wall|sheetrock/i.test(rawDescription)) {
      return {
        normalized: "general_drywall_repair",
        spoken: "general drywall repair",
      };
    }
    return null;
  }

  const topCategory = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]![0];

  const match = agentConfig.serviceCategories.find(
    (s) => s.normalized === topCategory,
  );

  if (!match) {
    return { normalized: "general_drywall_repair", spoken: "general drywall repair" };
  }

  return { normalized: match.normalized, spoken: match.spoken };
}

export function getSpokenLabel(normalized: string): string {
  const match = agentConfig.serviceCategories.find(
    (s) => s.normalized === normalized,
  );
  return match?.spoken ?? normalized.replace(/_/g, " ");
}
