import express from "express";
import {
  getAllChangelogs,
  getChangelogBySlug,
  createChangelog,
  updateChangelog,
  deleteChangelog,
} from "../controllers/changeController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router
  .route("/")
  .get(getAllChangelogs)
  .post(protect, requireAdmin, createChangelog);

// Specific ID/Slug item routes
router
  .route("/:id")
  .put(protect, requireAdmin, updateChangelog)
  .delete(protect, requireAdmin, deleteChangelog);

router.get("/entry/:slug", getChangelogBySlug);

export default router;