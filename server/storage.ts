import { type Meme, type InsertMeme, memes } from "@shared/schema";
import { db } from "../db/index";
import { desc, ilike, or, sql } from "drizzle-orm";

export interface IStorage {
  getAllMemes(): Promise<Meme[]>;
  getMemeById(id: number): Promise<Meme | undefined>;
  searchMemes(query: string): Promise<Meme[]>;
  createMeme(meme: InsertMeme): Promise<Meme>;
}

export class DatabaseStorage implements IStorage {
  async getAllMemes(): Promise<Meme[]> {
    return await db.select().from(memes).orderBy(desc(memes.createdAt));
  }

  async getMemeById(id: number): Promise<Meme | undefined> {
    const results = await db.select().from(memes).where(sql`${memes.id} = ${id}`);
    return results[0];
  }

  async searchMemes(query: string): Promise<Meme[]> {
    const searchPattern = `%${query}%`;
    return await db
      .select()
      .from(memes)
      .where(
        or(
          ilike(memes.title, searchPattern),
          ilike(memes.ocrContent, searchPattern),
          ilike(memes.explanation, searchPattern),
          sql`EXISTS (
            SELECT 1 FROM unnest(${memes.tags}) tag 
            WHERE tag ILIKE ${searchPattern}
          )`
        )
      )
      .orderBy(desc(memes.createdAt));
  }

  async createMeme(insertMeme: InsertMeme): Promise<Meme> {
    const [meme] = await db.insert(memes).values(insertMeme).returning();
    return meme;
  }
}

export const storage = new DatabaseStorage();
