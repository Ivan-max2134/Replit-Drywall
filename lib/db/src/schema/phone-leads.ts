import { pgTable, uuid, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const phoneLeadsTable = pgTable("phone_leads", {
  leadId: uuid("lead_id").defaultRandom().primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  businessName: text("business_name").notNull().default("Immaculate Drywall Repair"),
  botName: text("bot_name").notNull().default("Claire"),
  botGender: text("bot_gender").notNull().default("female"),
  callerIdNumber: text("caller_id_number"),
  phoneNumber: text("phone_number"),
  phoneConfirmed: boolean("phone_confirmed").default(false),
  firstName: text("first_name"),
  lastName: text("last_name"),
  fullName: text("full_name"),
  email: text("email"),
  preferredContactMethod: text("preferred_contact_method"),
  city: text("city"),
  projectDescriptionRaw: text("project_description_raw"),
  serviceNameSpoken: text("service_name_spoken"),
  serviceNameNormalized: text("service_name_normalized"),
  desiredTimeline: text("desired_timeline"),
  callSummary: text("call_summary"),
  callTranscript: text("call_transcript"),
  callStatus: text("call_status").notNull().default("partial"),
  leadSource: text("lead_source").notNull().default("phone"),
  spamFlag: boolean("spam_flag").default(false),
  retellCallId: text("retell_call_id"),
});

export type PhoneLead = typeof phoneLeadsTable.$inferSelect;
export type InsertPhoneLead = typeof phoneLeadsTable.$inferInsert;
