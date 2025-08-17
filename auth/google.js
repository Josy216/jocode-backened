// backend/auth.js
import admin from "firebase-admin";
import db from "../config/db.js";
import jwt from "jsonwebtoken";

// Initialize admin (use your Firebase service account)
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(), // or use cert()
  });
}

const googleLogin = async (req, res) => {
  const { token } = req.body;
  if (!token) {
    return res.status(400).json({ error: "Token is required" });
  }

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    const { email, name } = decoded;

    const query = `
      INSERT INTO users (username, email)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE email = ?
    `;
    db.query(query, [name || email, email, email], (err) => {
      if (err) {
        console.error("❌ Error logging in with Google:", err.sqlMessage);
        return res.status(500).json({ error: "Failed to log in with Google" });
      }
      const jwtToken = jwt.sign({ email }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      res.json({ message: "Google login successful", token: jwtToken });
    });
  } catch (err) {
    console.error("❌ Invalid Google token:", err.message);
    res.status(401).json({ error: "Invalid Google token" });
  }
};

export { googleLogin };
