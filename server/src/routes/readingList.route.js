import express from "express";
import {
  getReadingList,
  addToReadingList,
  removeFromReadingList,
} from "../controllers/readingList.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", protectRoute, getReadingList);
router.post("/:bookId", protectRoute, addToReadingList);
router.delete("/:bookId", protectRoute, removeFromReadingList);

export default router;
