import express from "express";
import cors from "cors";
import admin from "firebase-admin";
import fs from "fs";

import authRoutes from "./routes/auth.js";
import farmerRoutes from "./routes/farmer.js";

// 🔥 Firebase Admin Init (LOCAL setup)
const serviceAccount = JSON.parse(
  fs.readFileSync("./serviceAccountKey.json", "utf8")
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: serviceAccount.project_id,
});

export const db = admin.firestore();

// 🌐 Express app
const app = express();
app.use(cors());
app.use(express.json());

// 🚏 Routes
app.use("/api/farmer", farmerRoutes);
app.use("/api/auth", authRoutes);

// 🏠 Test route
app.get("/", (req, res) => {
  res.send("🌾 AgriZen Backend is running successfully!");
});

// 🚀 Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

export default app;