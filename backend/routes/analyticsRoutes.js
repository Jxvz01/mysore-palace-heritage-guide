import express from 'express';
import {
    logScan,
    getCrowdData,
    getDashboardAnalytics,
    getPlaceAnalytics
} from '../controllers/analyticsController.js';
import { authenticate, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/scan', logScan);
router.get('/crowd/:placeId', getCrowdData);

// Protected routes (admin only)
router.get('/dashboard', authenticate, isAdmin, getDashboardAnalytics);
router.get('/place/:placeId', authenticate, isAdmin, getPlaceAnalytics);

export default router;
