import express from "express";
import {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
} from "../controllers/book.controller.js";
import { protectRoute, requireRole } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Any authenticated user can browse books
router.get("/", protectRoute, getBooks);
router.get("/:id", protectRoute, getBookById);

// Only librarian/admin can manage books
router.post("/", protectRoute, requireRole("librarian", "admin"), addBook);
router.put("/:id", protectRoute, requireRole("librarian", "admin"), updateBook);
router.delete("/:id", protectRoute, requireRole("librarian", "admin"), deleteBook);

export default router;
