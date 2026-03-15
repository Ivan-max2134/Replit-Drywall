export const agentConfig = {
  businessName: "Immaculate Drywall Repair",
  botName: "Claire",
  botGender: "female" as const,
  role: "AI Receptionist",
  greeting:
    "Hello, this is Immaculate Drywall Repair, Claire speaking. What can I help you with today?",
  leadSource: "phone" as const,

  serviceCategories: [
    { normalized: "drywall_hole_repair", spoken: "drywall hole repair" },
    { normalized: "ceiling_drywall_repair", spoken: "ceiling drywall repair" },
    { normalized: "drywall_crack_repair", spoken: "drywall crack repair" },
    { normalized: "drywall_patch_repair", spoken: "drywall patch repair" },
    { normalized: "texture_matching", spoken: "texture matching" },
    { normalized: "water_damaged_drywall_repair", spoken: "water-damaged drywall repair" },
    { normalized: "drywall_seam_repair", spoken: "drywall seam repair" },
    { normalized: "drywall_dent_repair", spoken: "drywall dent repair" },
    { normalized: "drywall_replacement", spoken: "drywall replacement" },
    { normalized: "general_drywall_repair", spoken: "general drywall repair" },
  ],

  timelineOptions: [
    { normalized: "asap", spoken: "as soon as possible" },
    { normalized: "next_couple_days", spoken: "within the next couple days" },
    { normalized: "next_week", spoken: "next week" },
    { normalized: "flexible", spoken: "flexible with no rush" },
  ],

  contactMethods: [
    { normalized: "phone", spoken: "phone call" },
    { normalized: "text", spoken: "text message" },
    { normalized: "email", spoken: "email" },
  ],

  callStatuses: ["qualified", "partial", "spam", "human_requested", "abandoned"] as const,
};

export type ServiceNormalized = (typeof agentConfig.serviceCategories)[number]["normalized"];
export type TimelineNormalized = (typeof agentConfig.timelineOptions)[number]["normalized"];
export type ContactMethodNormalized = (typeof agentConfig.contactMethods)[number]["normalized"];
export type CallStatus = (typeof agentConfig.callStatuses)[number];
