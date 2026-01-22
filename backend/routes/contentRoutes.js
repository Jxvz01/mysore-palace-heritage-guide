import express from 'express';
import {
    getContentByPlaceAndStyle,
    getAllContentForPlace,
    createContent,
    updateContent,
    deleteContent,
    getAllContent
} from '../controllers/contentController.js';
import { authenticate, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/:placeId/:style', getContentByPlaceAndStyle);
router.get('/:placeId', getAllContentForPlace);

// Protected routes (admin only)
router.get('/', authenticate, isAdmin, getAllContent);
router.post('/', authenticate, isAdmin, createContent);
router.put('/:id', authenticate, isAdmin, updateContent);
router.delete('/:id', authenticate, isAdmin, deleteContent);

export default router;
