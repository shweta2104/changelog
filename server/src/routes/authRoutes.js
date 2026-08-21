import express from "express";
import {
  googleAuth,
  signup,
  login,
  getCurrentUser,
  refreshToken,
  logout,
} from "../controllers/authController.js";

const router = express.Router();

// Required Auth Endpoints
router.post("/signup", signup);
router.post("/login", login);
router.post("/google", googleAuth);
router.post("/logout", logout);
router.post("/refresh-token", refreshToken);
router.get("/me", getCurrentUser); // <--- Fixes 404 for /api/v1/auth/me

export default router;