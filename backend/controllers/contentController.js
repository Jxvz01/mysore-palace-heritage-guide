import Content from '../models/Content.js';
import Place from '../models/Place.js';

/**
 * @route   GET /api/content/:placeId/:style
 * @desc    Get content for a specific place and style
 * @access  Public
 */
export const getContentByPlaceAndStyle = async (req, res) => {
    try {
        const { placeId, style } = req.params;

        // Validate style
        const validStyles = ['short', 'casual', 'descriptive', 'story'];
        if (!validStyles.includes(style)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid content style. Must be: short, casual, descriptive, or story'
            });
        }

        // Check if place exists
        const place = await Place.findById(placeId);
        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        // Get content
        const content = await Content.findOne({ placeId, style }).populate('placeId', 'name imageUrl');

        if (!content) {
            return res.status(404).json({
                success: false,
                message: 'Content not found for this place and style'
            });
        }

        res.json({
            success: true,
            data: content
        });
    } catch (error) {
        console.error('Get content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching content'
        });
    }
};

/**
 * @route   GET /api/content/:placeId
 * @desc    Get all content for a specific place
 * @access  Public
 */
export const getAllContentForPlace = async (req, res) => {
    try {
        const { placeId } = req.params;

        const contents = await Content.find({ placeId }).populate('placeId', 'name imageUrl');

        res.json({
            success: true,
            count: contents.length,
            data: contents
        });
    } catch (error) {
        console.error('Get all content for place error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching content'
        });
    }
};

/**
 * @route   POST /api/content
 * @desc    Create new content
 * @access  Private/Admin
 */
export const createContent = async (req, res) => {
    try {
        const { placeId, style, title, text, audioUrl, readingTime } = req.body;

        // Validation
        if (!placeId || !style || !title || !text) {
            return res.status(400).json({
                success: false,
                message: 'Please provide placeId, style, title, and text'
            });
        }

        // Validate style
        const validStyles = ['short', 'casual', 'descriptive', 'story'];
        if (!validStyles.includes(style)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid content style'
            });
        }

        // Check if place exists
        const place = await Place.findById(placeId);
        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        // Check if content already exists for this place and style
        const existingContent = await Content.findOne({ placeId, style });
        if (existingContent) {
            return res.status(400).json({
                success: false,
                message: 'Content already exists for this place and style. Use update instead.'
            });
        }

        const content = await Content.create({
            placeId,
            style,
            title,
            text,
            audioUrl,
            readingTime
        });

        res.status(201).json({
            success: true,
            message: 'Content created successfully',
            data: content
        });
    } catch (error) {
        console.error('Create content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating content'
        });
    }
};

/**
 * @route   PUT /api/content/:id
 * @desc    Update content
 * @access  Private/Admin
 */
export const updateContent = async (req, res) => {
    try {
        const { title, text, audioUrl, readingTime } = req.body;

        let content = await Content.findById(req.params.id);

        if (!content) {
            return res.status(404).json({
                success: false,
                message: 'Content not found'
            });
        }

        // Update fields
        content.title = title || content.title;
        content.text = text || content.text;
        content.audioUrl = audioUrl !== undefined ? audioUrl : content.audioUrl;
        content.readingTime = readingTime || content.readingTime;

        await content.save();

        res.json({
            success: true,
            message: 'Content updated successfully',
            data: content
        });
    } catch (error) {
        console.error('Update content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating content'
        });
    }
};

/**
 * @route   DELETE /api/content/:id
 * @desc    Delete content
 * @access  Private/Admin
 */
export const deleteContent = async (req, res) => {
    try {
        const content = await Content.findById(req.params.id);

        if (!content) {
            return res.status(404).json({
                success: false,
                message: 'Content not found'
            });
        }

        await content.deleteOne();

        res.json({
            success: true,
            message: 'Content deleted successfully'
        });
    } catch (error) {
        console.error('Delete content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting content'
        });
    }
};

/**
 * @route   GET /api/content
 * @desc    Get all content (for admin)
 * @access  Private/Admin
 */
export const getAllContent = async (req, res) => {
    try {
        const contents = await Content.find().populate('placeId', 'name');

        res.json({
            success: true,
            count: contents.length,
            data: contents
        });
    } catch (error) {
        console.error('Get all content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching content'
        });
    }
};
