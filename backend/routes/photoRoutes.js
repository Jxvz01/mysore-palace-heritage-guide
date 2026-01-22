import express from 'express';
import { uploadPhoto, getPhotos, updatePhoto, deletePhoto } from '../controllers/photoController.js';
import { authenticate, isAdmin } from '../middleware/authMiddleware.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// All routes are protected - admin only
router.use(authenticate, isAdmin);

// Upload photo for a place
router.post('/:id/photos', upload.single('photo'), uploadPhoto);

// Get all photos for a place
router.get('/:id/photos', getPhotos);

// Update photo caption
router.put('/:id/photos/:photoId', updatePhoto);

// Delete a photo
router.delete('/:id/photos/:photoId', deletePhoto);

export default router;
