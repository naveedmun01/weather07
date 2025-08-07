import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Weather proxy endpoint (if needed for CORS or caching)
  app.get("/api/weather/current/:lat/:lon", async (req, res) => {
    try {
      const { lat, lon } = req.params;
      const apiKey = process.env.OPENWEATHER_API_KEY || process.env.VITE_OPENWEATHER_API_KEY || 'f4a84dce793432f2df171ece248115d9';
      
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );
      
      if (!weatherResponse.ok) {
        throw new Error(`Weather API error: ${weatherResponse.status}`);
      }
      
      const weatherData = await weatherResponse.json();
      
      // Cache headers for 10 minutes
      res.set('Cache-Control', 'public, max-age=600');
      res.json(weatherData);
    } catch (error) {
      console.error('Weather API error:', error);
      res.status(500).json({ error: 'Failed to fetch weather data' });
    }
  });

  // Analytics endpoint for tracking usage (for monetization)
  app.post("/api/analytics/track", (req, res) => {
    try {
      const { event, location, timestamp } = req.body;
      
      // Here you would typically log to your analytics service
      // For now, just log to console
      console.log('Analytics event:', { event, location, timestamp });
      
      res.json({ success: true });
    } catch (error) {
      console.error('Analytics error:', error);
      res.status(500).json({ error: 'Failed to track event' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
