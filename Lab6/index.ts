import mongoose from "mongoose";
import TodoRoutes from "./Todos/routes";

export default function Lab6(app) {
  TodoRoutes(app);
  const connectionStatus = async (req, res) => {
    const configured = !!process.env.DATABASE_CONNECTION_STRING;
    let mongo = false;
    try {
      if (mongoose.connection.readyState === 1) {
        await mongoose.connection.db.admin().ping();
        mongo = true;
      }
    } catch (e) {
      mongo = false;
    }

    if (!configured && !mongo) {
      return res.json({
        mongo: false,
        database: "not configured",
        note: "DATABASE_CONNECTION_STRING is not set.",
      });
    }
    res.json({
      mongo,
      database: mongoose.connection.name || "unknown",
      note: mongo
        ? configured
          ? "Connected using DATABASE_CONNECTION_STRING."
          : "DATABASE_CONNECTION_STRING is not set; connected to local fallback."
        : "DATABASE_CONNECTION_STRING is set, but MongoDB is not reachable.",
    });
  };
  app.get("/lab6/status", connectionStatus);
  app.get("/lab6/connection", connectionStatus);
}
