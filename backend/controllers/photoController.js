import Place from '../models/Place.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Upload photo for a place
 * POST /api/places/:id/photos
 */
export const uploadPhoto = async (req, res) => {
    try {
        const { id } = req.params;
        const { caption } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded'
            });
        }

        const place = await Place.findById(id);
        if (!place) {
            // Delete uploaded file if place not found
            fs.unlinkSync(req.file.path);
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        // Add photo to place
        const photoUrl = `/uploads/places/${req.file.filename}`;
        place.photos.push({
            url: photoUrl,
            caption: caption || '',
            uploadedAt: new Date()
        });

        await place.save();

        res.status(200).json({
            success: true,
            message: 'Photo uploaded successfully',
            data: place.photos[place.photos.length - 1]
        });
    } catch (error) {
        console.error('Upload photo error:', error);
        // Clean up uploaded file on error
        if (req.file) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

/**
 * Get all photos for a place
 * GET /api/places/:id/photos
 */
export const getPhotos = async (req, res) => {
    try {
        const { id } = req.params;
        const place = await Place.findById(id).select('photos');

        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        res.status(200).json({
            success: true,
            data: place.photos
        });
    } catch (error) {
        console.error('Get photos error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

/**
 * Update photo caption
 * PUT /api/places/:id/photos/:photoId
 */
export const updatePhoto = async (req, res) => {
    try {
        const { id, photoId } = req.params;
        const { caption } = req.body;

        const place = await Place.findById(id);
        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        const photo = place.photos.id(photoId);
        if (!photo) {
            return res.status(404).json({
                success: false,
                message: 'Photo not found'
            });
        }

        photo.caption = caption;
        await place.save();

        res.status(200).json({
            success: true,
            message: 'Photo updated successfully',
            data: photo
        });
    } catch (error) {
        console.error('Update photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

/**
 * Delete a photo
 * DELETE /api/places/:id/photos/:photoId
 */
export const deletePhoto = async (req, res) => {
    try {
        const { id, photoId } = req.params;

        const place = await Place.findById(id);
        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        const photo = place.photos.id(photoId);
        if (!photo) {
            return res.status(404).json({
                success: false,
                message: 'Photo not found'
            });
        }

        // Delete file from filesystem
        const filePath = path.join(__dirname, '..', photo.url);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        // Remove from database
        place.photos.pull(photoId);
        await place.save();

        res.status(200).json({
            success: true,
            message: 'Photo deleted successfully'
        });
    } catch (error) {
        console.error('Delete photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};
