import express from 'express';
import {
    getAllPlaces,
    getPlaceById,
    createPlace,
    updatePlace,
    deletePlace
} from '../controllers/placeController.js';
import { authenticate, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllPlaces);
router.get('/:id', getPlaceById);

// Protected routes (admin only)
router.post('/', authenticate, isAdmin, createPlace);
router.put('/:id', authenticate, isAdmin, updatePlace);
router.delete('/:id', authenticate, isAdmin, deletePlace);

export default router;
