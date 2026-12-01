import express from 'express';
import { getAllStores,createStore } from "../controllers/storeController.js";
import {authMiddleware} from '../middleware/authMiddleware.js';
import { isAdmin } from "../middleware/roleMiddleware.js";
import { submitRating } from '../controllers/ratingController.js';

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createStore);
router.get("/", authMiddleware, getAllStores);
router.post("/:id/rate",authMiddleware,submitRating);

export default router;