import { pgTable, serial, text, boolean, integer, timestamp } from "drizzle-orm/pg-core";

export const galleryPhotosTable = pgTable("gallery_photos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  location: text("location").notNull(),
  beforeObjectPath: text("before_object_path").notNull(),
  afterObjectPath: text("after_object_path").notNull(),
  isHero: boolean("is_hero").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  category: text("category"),
  damageDescription: text("damage_description"),
  repairDescription: text("repair_description"),
  completionTime: text("completion_time"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export type GalleryPhoto = typeof galleryPhotosTable.$inferSelect;
export type InsertGalleryPhoto = typeof galleryPhotosTable.$inferInsert;
