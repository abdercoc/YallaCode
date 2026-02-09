import { db } from "./db";
import {
  generations,
  uploadedImages,
  type InsertGeneration,
  type InsertUploadedImage,
  type Generation,
  type UploadedImage
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Uploads
  createUploadedImage(image: InsertUploadedImage): Promise<UploadedImage>;
  getUploadedImage(id: number): Promise<UploadedImage | undefined>;

  // Generations
  createGeneration(generation: InsertGeneration): Promise<Generation>;
  getGeneration(id: number): Promise<Generation | undefined>;
  getGenerations(): Promise<Generation[]>;
}

export class DatabaseStorage implements IStorage {
  async createUploadedImage(image: InsertUploadedImage): Promise<UploadedImage> {
    const [newImage] = await db.insert(uploadedImages).values(image).returning();
    return newImage;
  }

  async getUploadedImage(id: number): Promise<UploadedImage | undefined> {
    const [image] = await db.select().from(uploadedImages).where(eq(uploadedImages.id, id));
    return image;
  }

  async createGeneration(generation: InsertGeneration): Promise<Generation> {
    const [newGen] = await db.insert(generations).values(generation).returning();
    return newGen;
  }

  async getGeneration(id: number): Promise<Generation | undefined> {
    const [gen] = await db.select().from(generations).where(eq(generations.id, id));
    return gen;
  }

  async getGenerations(): Promise<Generation[]> {
    return db.select().from(generations).orderBy(desc(generations.createdAt));
  }
}

export const storage = new DatabaseStorage();
