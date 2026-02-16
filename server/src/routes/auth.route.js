import express from "express";
import {
  login,
  signup,
  logout,
  updateProfile,
  remove,
  checkAuth,
  getMembers,
} from "../controllers/auth.controller.js";
import { protectRoute, requireRole } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.patch("/update", protectRoute, updateProfile);
router.get("/check", protectRoute, checkAuth);
router.delete("/delete", protectRoute, remove);
router.get("/members", protectRoute, requireRole("librarian", "admin"), getMembers);

export default router;
