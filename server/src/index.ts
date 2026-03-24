import express from "express";
import authRoutes from "./routes/auth";
import { connectDB } from "./config/db";

const app = express(); // ✅ create app FIRST

app.use(express.json()); // ✅ middleware

connectDB(); // ✅ connect DB

app.use("/api/auth", authRoutes); // ✅ routes AFTER app created

app.get("/", (req, res) => {
  res.send("Server running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});