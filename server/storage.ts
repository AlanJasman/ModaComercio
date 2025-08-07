import {
  users,
  tires,
  tireBrands,
  tireCategories,
  distributionCenters,
  tireInventory,
  orders,
  orderItems,
  type User,
  type UpsertUser,
  type Tire,
  type TireBrand,
  type TireCategory,
  type DistributionCenter,
  type TireInventory,
  type Order,
  type OrderItem,
  type InsertTire,
  type InsertTireBrand,
  type InsertTireCategory,
  type InsertDistributionCenter,
  type InsertTireInventory,
} from "@shared/schema";
import { db } from "./db";
import { eq, ilike, and, sql, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Tire operations
  getTires(filters?: {
    search?: string;
    brandId?: string;
    categoryId?: string;
    season?: string;
    size?: string;
    minPrice?: number;
    maxPrice?: number;
    distributionCenterId?: string;
  }): Promise<(Tire & { brand: TireBrand; category: TireCategory; inventory?: TireInventory[] })[]>;
  getTireById(id: string): Promise<(Tire & { brand: TireBrand; category: TireCategory; inventory: TireInventory[] }) | undefined>;
  createTire(tire: InsertTire): Promise<Tire>;
  
  // Brand operations
  getTireBrands(): Promise<TireBrand[]>;
  createTireBrand(brand: InsertTireBrand): Promise<TireBrand>;
  
  // Category operations
  getTireCategories(): Promise<TireCategory[]>;
  createTireCategory(category: InsertTireCategory): Promise<TireCategory>;
  
  // Distribution center operations
  getDistributionCenters(): Promise<DistributionCenter[]>;
  createDistributionCenter(center: InsertDistributionCenter): Promise<DistributionCenter>;
  
  // Inventory operations
  getTireInventory(tireId: string): Promise<TireInventory[]>;
  updateInventory(inventory: InsertTireInventory): Promise<TireInventory>;
  
  // Order operations
  getUserOrders(userId: string): Promise<Order[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Tire operations
  async getTires(filters?: {
    search?: string;
    brandId?: string;
    categoryId?: string;
    season?: string;
    size?: string;
    minPrice?: number;
    maxPrice?: number;
    distributionCenterId?: string;
  }) {
    let query = db
      .select({
        id: tires.id,
        name: tires.name,
        brandId: tires.brandId,
        categoryId: tires.categoryId,
        size: tires.size,
        width: tires.width,
        aspectRatio: tires.aspectRatio,
        diameter: tires.diameter,
        loadIndex: tires.loadIndex,
        speedRating: tires.speedRating,
        season: tires.season,
        tireType: tires.tireType,
        price: tires.price,
        description: tires.description,
        features: tires.features,
        imageUrl: tires.imageUrl,
        isActive: tires.isActive,
        createdAt: tires.createdAt,
        updatedAt: tires.updatedAt,
        brand: {
          id: tireBrands.id,
          name: tireBrands.name,
          description: tireBrands.description,
          logoUrl: tireBrands.logoUrl,
          slug: tireBrands.slug,
        },
        category: {
          id: tireCategories.id,
          name: tireCategories.name,
          description: tireCategories.description,
          slug: tireCategories.slug,
        },
      })
      .from(tires)
      .leftJoin(tireBrands, eq(tires.brandId, tireBrands.id))
      .leftJoin(tireCategories, eq(tires.categoryId, tireCategories.id))
      .where(eq(tires.isActive, true));

    const conditions = [eq(tires.isActive, true)];

    if (filters?.search) {
      conditions.push(ilike(tires.name, `%${filters.search}%`));
    }
    if (filters?.brandId) {
      conditions.push(eq(tires.brandId, filters.brandId));
    }
    if (filters?.categoryId) {
      conditions.push(eq(tires.categoryId, filters.categoryId));
    }
    if (filters?.season) {
      conditions.push(eq(tires.season, filters.season));
    }
    if (filters?.size) {
      conditions.push(eq(tires.size, filters.size));
    }
    if (filters?.minPrice) {
      conditions.push(sql`${tires.price} >= ${filters.minPrice}`);
    }
    if (filters?.maxPrice) {
      conditions.push(sql`${tires.price} <= ${filters.maxPrice}`);
    }

    if (conditions.length > 1) {
      query = query.where(and(...conditions));
    }

    const results = await query.orderBy(desc(tires.createdAt));

    // Get inventory for each tire if distributionCenterId is specified
    if (filters?.distributionCenterId) {
      const tireIds = results.map(r => r.id);
      const inventoryData = await db
        .select()
        .from(tireInventory)
        .where(and(
          sql`${tireInventory.tireId} = ANY(${tireIds})`,
          eq(tireInventory.distributionCenterId, filters.distributionCenterId)
        ));
      
      return results.map(tire => ({
        ...tire,
        inventory: inventoryData.filter(inv => inv.tireId === tire.id)
      }));
    }

    return results.map(tire => ({ ...tire, inventory: [] }));
  }

  async getTireById(id: string) {
    const [result] = await db
      .select({
        id: tires.id,
        name: tires.name,
        brandId: tires.brandId,
        categoryId: tires.categoryId,
        size: tires.size,
        width: tires.width,
        aspectRatio: tires.aspectRatio,
        diameter: tires.diameter,
        loadIndex: tires.loadIndex,
        speedRating: tires.speedRating,
        season: tires.season,
        tireType: tires.tireType,
        price: tires.price,
        description: tires.description,
        features: tires.features,
        imageUrl: tires.imageUrl,
        isActive: tires.isActive,
        createdAt: tires.createdAt,
        updatedAt: tires.updatedAt,
        brand: {
          id: tireBrands.id,
          name: tireBrands.name,
          description: tireBrands.description,
          logoUrl: tireBrands.logoUrl,
          slug: tireBrands.slug,
        },
        category: {
          id: tireCategories.id,
          name: tireCategories.name,
          description: tireCategories.description,
          slug: tireCategories.slug,
        },
      })
      .from(tires)
      .leftJoin(tireBrands, eq(tires.brandId, tireBrands.id))
      .leftJoin(tireCategories, eq(tires.categoryId, tireCategories.id))
      .where(eq(tires.id, id));

    if (!result) return undefined;

    const inventory = await db
      .select()
      .from(tireInventory)
      .where(eq(tireInventory.tireId, id));

    return { ...result, inventory };
  }

  async createTire(tire: InsertTire): Promise<Tire> {
    const [result] = await db.insert(tires).values(tire).returning();
    return result;
  }

  // Brand operations
  async getTireBrands(): Promise<TireBrand[]> {
    return await db.select().from(tireBrands);
  }

  async createTireBrand(brand: InsertTireBrand): Promise<TireBrand> {
    const [result] = await db.insert(tireBrands).values(brand).returning();
    return result;
  }

  // Category operations
  async getTireCategories(): Promise<TireCategory[]> {
    return await db.select().from(tireCategories);
  }

  async createTireCategory(category: InsertTireCategory): Promise<TireCategory> {
    const [result] = await db.insert(tireCategories).values(category).returning();
    return result;
  }

  // Distribution center operations
  async getDistributionCenters(): Promise<DistributionCenter[]> {
    return await db.select().from(distributionCenters).where(eq(distributionCenters.isActive, true));
  }

  async createDistributionCenter(center: InsertDistributionCenter): Promise<DistributionCenter> {
    const [result] = await db.insert(distributionCenters).values(center).returning();
    return result;
  }

  // Inventory operations
  async getTireInventory(tireId: string): Promise<TireInventory[]> {
    return await db.select().from(tireInventory).where(eq(tireInventory.tireId, tireId));
  }

  async updateInventory(inventory: InsertTireInventory): Promise<TireInventory> {
    const [result] = await db
      .insert(tireInventory)
      .values(inventory)
      .onConflictDoUpdate({
        target: [tireInventory.tireId, tireInventory.distributionCenterId],
        set: {
          quantity: inventory.quantity,
          reservedQuantity: inventory.reservedQuantity,
          lastUpdated: new Date(),
        },
      })
      .returning();
    return result;
  }

  // Order operations
  async getUserOrders(userId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
  }
}

export const storage = new DatabaseStorage();
