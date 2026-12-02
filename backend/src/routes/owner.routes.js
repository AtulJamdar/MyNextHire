import express from "express";
import { getOwnerDashboard } from "../controllers/ownerController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { isStoreOwner } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, isStoreOwner, getOwnerDashboard);

export default router;
