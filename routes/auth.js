import express from "express";
import admin from "firebase-admin";

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
    });

    await admin.firestore().collection("farmers").doc(userRecord.uid).set({
      name,
      email,
      phone,
      createdAt: new Date(),
    });

    res.json({
      success: true,
      message: "User registered successfully",
      uid: userRecord.uid,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { idToken } = req.body; 

    const decodedToken = await admin.auth().verifyIdToken(idToken);

    res.json({
      success: true,
      message: "Login successful",
      uid: decodedToken.uid,
      email: decodedToken.email,
    });
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid token" });
  }
});

export default router;