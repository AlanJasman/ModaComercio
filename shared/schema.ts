import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Distribution Centers (CEDIS)
export const distributionCenters = pgTable("distribution_centers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  city: varchar("city", { length: 255 }).notNull(),
  state: varchar("state", { length: 255 }).notNull(),
  address: text("address"),
  phone: varchar("phone", { length: 20 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Tire Categories
export const tireCategories = pgTable("tire_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
});

// Tire Brands
export const tireBrands = pgTable("tire_brands", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  logoUrl: varchar("logo_url"),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
});

// Tires
export const tires = pgTable("tires", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  brandId: varchar("brand_id").references(() => tireBrands.id),
  categoryId: varchar("category_id").references(() => tireCategories.id),
  size: varchar("size", { length: 50 }).notNull(), // e.g., "225/60R16"
  width: integer("width").notNull(), // mm
  aspectRatio: integer("aspect_ratio").notNull(), // percentage
  diameter: integer("diameter").notNull(), // inches
  loadIndex: varchar("load_index", { length: 10 }),
  speedRating: varchar("speed_rating", { length: 5 }),
  season: varchar("season", { length: 20 }).notNull(), // summer, winter, all-season
  tireType: varchar("tire_type", { length: 50 }).notNull(), // passenger, truck, SUV, etc.
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  description: text("description"),
  features: text("features").array(),
  imageUrl: varchar("image_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Tire Inventory per Distribution Center
export const tireInventory = pgTable("tire_inventory", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tireId: varchar("tire_id").references(() => tires.id),
  distributionCenterId: varchar("distribution_center_id").references(() => distributionCenters.id),
  quantity: integer("quantity").notNull().default(0),
  reservedQuantity: integer("reserved_quantity").notNull().default(0),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

// User Orders
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  distributionCenterId: varchar("distribution_center_id").references(() => distributionCenters.id),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 50 }).notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Order Items
export const orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").references(() => orders.id),
  tireId: varchar("tire_id").references(() => tires.id),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
});

// Type exports
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type DistributionCenter = typeof distributionCenters.$inferSelect;
export type TireCategory = typeof tireCategories.$inferSelect;
export type TireBrand = typeof tireBrands.$inferSelect;
export type Tire = typeof tires.$inferSelect;
export type TireInventory = typeof tireInventory.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;

// Insert schemas
export const insertDistributionCenterSchema = createInsertSchema(distributionCenters).omit({
  id: true,
  createdAt: true,
});

export const insertTireCategorySchema = createInsertSchema(tireCategories).omit({
  id: true,
});

export const insertTireBrandSchema = createInsertSchema(tireBrands).omit({
  id: true,
});

export const insertTireSchema = createInsertSchema(tires).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTireInventorySchema = createInsertSchema(tireInventory).omit({
  id: true,
  lastUpdated: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertOrderItemSchema = createInsertSchema(orderItems).omit({
  id: true,
});

// Insert types
export type InsertDistributionCenter = z.infer<typeof insertDistributionCenterSchema>;
export type InsertTireCategory = z.infer<typeof insertTireCategorySchema>;
export type InsertTireBrand = z.infer<typeof insertTireBrandSchema>;
export type InsertTire = z.infer<typeof insertTireSchema>;
export type InsertTireInventory = z.infer<typeof insertTireInventorySchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;
