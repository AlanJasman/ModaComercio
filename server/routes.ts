import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertTireSchema, insertTireBrandSchema, insertTireCategorySchema, insertDistributionCenterSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Tire routes (protected)
  app.get('/api/tires', isAuthenticated, async (req, res) => {
    try {
      const filters = {
        search: req.query.search as string,
        brandId: req.query.brandId as string,
        categoryId: req.query.categoryId as string,
        season: req.query.season as string,
        size: req.query.size as string,
        minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
        distributionCenterId: req.query.distributionCenterId as string,
      };

      // Remove undefined values
      Object.keys(filters).forEach(key => 
        filters[key as keyof typeof filters] === undefined && delete filters[key as keyof typeof filters]
      );

      const tires = await storage.getTires(filters);
      res.json(tires);
    } catch (error) {
      console.error("Error fetching tires:", error);
      res.status(500).json({ message: "Failed to fetch tires" });
    }
  });

  app.get('/api/tires/:id', isAuthenticated, async (req, res) => {
    try {
      const tire = await storage.getTireById(req.params.id);
      if (!tire) {
        return res.status(404).json({ message: "Tire not found" });
      }
      res.json(tire);
    } catch (error) {
      console.error("Error fetching tire:", error);
      res.status(500).json({ message: "Failed to fetch tire" });
    }
  });

  // Brands routes (protected)
  app.get('/api/brands', isAuthenticated, async (req, res) => {
    try {
      const brands = await storage.getTireBrands();
      res.json(brands);
    } catch (error) {
      console.error("Error fetching brands:", error);
      res.status(500).json({ message: "Failed to fetch brands" });
    }
  });

  // Categories routes (protected)
  app.get('/api/categories', isAuthenticated, async (req, res) => {
    try {
      const categories = await storage.getTireCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Distribution centers routes (protected)
  app.get('/api/distribution-centers', isAuthenticated, async (req, res) => {
    try {
      const centers = await storage.getDistributionCenters();
      res.json(centers);
    } catch (error) {
      console.error("Error fetching distribution centers:", error);
      res.status(500).json({ message: "Failed to fetch distribution centers" });
    }
  });

  // Orders routes (protected)
  app.get('/api/orders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orders = await storage.getUserOrders(userId);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
