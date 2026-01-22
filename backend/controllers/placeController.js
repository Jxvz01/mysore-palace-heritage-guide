import Place from '../models/Place.js';

/**
 * @route   GET /api/places
 * @desc    Get all places
 * @access  Public
 */
export const getAllPlaces = async (req, res) => {
    try {
        const places = await Place.find({ isActive: true })
            .populate('nearbyPlaces', 'name coordinates')
            .sort({ name: 1 });

        res.json({
            success: true,
            count: places.length,
            data: places
        });
    } catch (error) {
        console.error('Get all places error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching places'
        });
    }
};

/**
 * @route   GET /api/places/:id
 * @desc    Get single place by ID
 * @access  Public
 */
export const getPlaceById = async (req, res) => {
    try {
        const place = await Place.findById(req.params.id)
            .populate('nearbyPlaces', 'name coordinates imageUrl');

        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        res.json({
            success: true,
            data: place
        });
    } catch (error) {
        console.error('Get place by ID error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while fetching place'
        });
    }
};

/**
 * @route   POST /api/places
 * @desc    Create a new place
 * @access  Private/Admin
 */
export const createPlace = async (req, res) => {
    try {
        const { name, description, imageUrl, coordinates, peakHours, nearbyPlaces } = req.body;

        // Validation
        if (!name || !description) {
            return res.status(400).json({
                success: false,
                message: 'Please provide name and description'
            });
        }

        const place = await Place.create({
            name,
            description,
            imageUrl,
            coordinates,
            peakHours,
            nearbyPlaces
        });

        res.status(201).json({
            success: true,
            message: 'Place created successfully',
            data: place
        });
    } catch (error) {
        console.error('Create place error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating place'
        });
    }
};

/**
 * @route   PUT /api/places/:id
 * @desc    Update a place
 * @access  Private/Admin
 */
export const updatePlace = async (req, res) => {
    try {
        const { name, description, imageUrl, coordinates, peakHours, nearbyPlaces, isActive } = req.body;

        let place = await Place.findById(req.params.id);

        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        // Update fields
        place.name = name || place.name;
        place.description = description || place.description;
        place.imageUrl = imageUrl !== undefined ? imageUrl : place.imageUrl;
        place.coordinates = coordinates || place.coordinates;
        place.peakHours = peakHours || place.peakHours;
        place.nearbyPlaces = nearbyPlaces || place.nearbyPlaces;
        place.isActive = isActive !== undefined ? isActive : place.isActive;

        await place.save();

        res.json({
            success: true,
            message: 'Place updated successfully',
            data: place
        });
    } catch (error) {
        console.error('Update place error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating place'
        });
    }
};

/**
 * @route   DELETE /api/places/:id
 * @desc    Delete a place (soft delete)
 * @access  Private/Admin
 */
export const deletePlace = async (req, res) => {
    try {
        const place = await Place.findById(req.params.id);

        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        // Soft delete by setting isActive to false
        place.isActive = false;
        await place.save();

        res.json({
            success: true,
            message: 'Place deleted successfully'
        });
    } catch (error) {
        console.error('Delete place error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting place'
        });
    }
};
