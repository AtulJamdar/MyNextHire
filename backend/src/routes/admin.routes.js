import express from "express";
import { getDashboard, getAllUsers } from "../controllers/adminController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, isAdmin, getDashboard);
router.get("/users", authMiddleware, isAdmin, getAllUsers);

export default router;
