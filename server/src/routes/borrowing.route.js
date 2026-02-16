import express from "express";
import {
  requestBorrow,
  getMyBorrowings,
  getMyStats,
  getDueSoon,
  getAllBorrowings,
  getPendingRequests,
  approveRequest,
  rejectRequest,
  processReturn,
  getOverdueBorrowings,
  getLibrarianStats,
} from "../controllers/borrowing.controller.js";
import { protectRoute, requireRole } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Student routes
router.post("/request/:bookId", protectRoute, requireRole("student"), requestBorrow);
router.get("/my", protectRoute, getMyBorrowings);
router.get("/my/stats", protectRoute, getMyStats);
router.get("/my/due-soon", protectRoute, getDueSoon);

// Librarian/Admin routes
router.get("/all", protectRoute, requireRole("librarian", "admin"), getAllBorrowings);
router.get("/pending", protectRoute, requireRole("librarian", "admin"), getPendingRequests);
router.get("/overdue", protectRoute, requireRole("librarian", "admin"), getOverdueBorrowings);
router.get("/stats", protectRoute, requireRole("librarian", "admin"), getLibrarianStats);
router.patch("/approve/:id", protectRoute, requireRole("librarian", "admin"), approveRequest);
router.patch("/reject/:id", protectRoute, requireRole("librarian", "admin"), rejectRequest);
router.patch("/return/:id", protectRoute, requireRole("librarian", "admin"), processReturn);

export default router;
