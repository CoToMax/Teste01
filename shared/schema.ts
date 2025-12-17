import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const memes = pgTable("memes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  imageUrl: text("image_url").notNull(),
  ocrContent: text("ocr_content").notNull(),
  explanation: text("explanation").notNull(),
  culturalReference: text("cultural_reference").notNull(),
  trend: text("trend").notNull(),
  comment: text("comment").notNull(),
  tags: text("tags").array().notNull(),
  date: text("date").notNull(),
  instagramProfile: text("instagram_profile").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertMemeSchema = createInsertSchema(memes).omit({
  id: true,
  createdAt: true,
});

export type InsertMeme = z.infer<typeof insertMemeSchema>;
export type Meme = typeof memes.$inferSelect;
