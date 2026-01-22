import express from 'express';
import {
    submitCrowdData,
    getCurrentCrowdData,
    getLocationHistory,
    getMonitoredLocations
} from '../controllers/crowdController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

// ESP32 endpoint (uses API key authentication in controller)
router.post('/data', submitCrowdData);

// Admin endpoints (protected)
router.get('/current', authenticate, getCurrentCrowdData);
router.get('/history/:locationId', authenticate, getLocationHistory);
router.get('/locations', authenticate, getMonitoredLocations);

export default router;
