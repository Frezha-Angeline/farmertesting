import express from "express";
import { db } from "../server.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  console.log("🔥 Register API hit");
  console.log("BODY:", req.body);

  try {
    const { name, email, phone, password } = req.body;

    const docRef = await db.collection("farmers").add({
      name,
      email,
      phone,
      createdAt: new Date()
    });

    res.json({
      success: true,
      message: "Farmer registered successfully",
      data: { id: docRef.id }
    });
  } catch (error) {
    console.error("❌ ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
