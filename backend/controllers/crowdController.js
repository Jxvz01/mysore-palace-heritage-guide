import CrowdData from '../models/CrowdData.js';

// Simple API key for ESP32 authentication
const ESP32_API_KEY = process.env.ESP32_API_KEY || 'mysore-palace-esp32-key';

/**
 * Receive crowd data from ESP32 device
 * POST /api/crowd/data
 */
export const submitCrowdData = async (req, res) => {
    try {
        // Check API key
        const apiKey = req.headers['x-api-key'];
        if (apiKey !== ESP32_API_KEY) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: Invalid API key'
            });
        }

        const { locationId, locationName, entry, exit, currentCrowd } = req.body;

        // Validate required fields
        if (!locationId || !locationName || entry === undefined || exit === undefined || currentCrowd === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: locationId, locationName, entry, exit, currentCrowd'
            });
        }

        // Create new crowd data entry
        const crowdData = new CrowdData({
            locationId,
            locationName,
            entry: Number(entry),
            exit: Number(exit),
            currentCrowd: Number(currentCrowd)
        });

        await crowdData.save();

        // Emit real-time update via WebSocket if available
        const io = req.app.get('io');
        if (io) {
            const updateData = {
                locationId,
                locationName,
                entry: Number(entry),
                exit: Number(exit),
                currentCrowd: Number(currentCrowd),
                timestamp: crowdData.timestamp
            };
            console.log('Emitting crowdUpdate via WebSocket:', updateData);
            io.emit('crowdUpdate', updateData);
            console.log('WebSocket emission complete');
        } else {
            console.warn('Socket.IO instance not available');
        }

        res.status(201).json({
            success: true,
            message: 'Crowd data received successfully',
            data: crowdData
        });
    } catch (error) {
        console.error('Error submitting crowd data:', error);
        res.status(500).json({
            success: false,
            message: 'Error submitting crowd data',
            error: error.message
        });
    }
};

/**
 * Get current crowd data for all locations (latest entry per location)
 * GET /api/crowd/current
 */
export const getCurrentCrowdData = async (req, res) => {
    try {
        // Get the latest data for each unique location
        const latestData = await CrowdData.aggregate([
            {
                $sort: { timestamp: -1 }
            },
            {
                $group: {
                    _id: '$locationId',
                    locationName: { $first: '$locationName' },
                    entry: { $first: '$entry' },
                    exit: { $first: '$exit' },
                    currentCrowd: { $first: '$currentCrowd' },
                    timestamp: { $first: '$timestamp' }
                }
            },
            {
                $project: {
                    _id: 0,
                    locationId: '$_id',
                    locationName: 1,
                    entry: 1,
                    exit: 1,
                    currentCrowd: 1,
                    timestamp: 1
                }
            },
            {
                $sort: { locationName: 1 }
            }
        ]);

        res.json({
            success: true,
            count: latestData.length,
            data: latestData
        });
    } catch (error) {
        console.error('Error fetching current crowd data:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching crowd data',
            error: error.message
        });
    }
};

/**
 * Get historical crowd data for a specific location
 * GET /api/crowd/history/:locationId
 */
export const getLocationHistory = async (req, res) => {
    try {
        const { locationId } = req.params;
        const limit = parseInt(req.query.limit) || 100;
        const hours = parseInt(req.query.hours) || 24;

        const startTime = new Date();
        startTime.setHours(startTime.getHours() - hours);

        const history = await CrowdData.find({
            locationId,
            timestamp: { $gte: startTime }
        })
            .sort({ timestamp: -1 })
            .limit(limit)
            .select('-__v');

        res.json({
            success: true,
            locationId,
            count: history.length,
            data: history
        });
    } catch (error) {
        console.error('Error fetching location history:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching location history',
            error: error.message
        });
    }
};

/**
 * Get list of all monitored locations
 * GET /api/crowd/locations
 */
export const getMonitoredLocations = async (req, res) => {
    try {
        const locations = await CrowdData.distinct('locationId');

        // Get location names
        const locationDetails = await Promise.all(
            locations.map(async (locationId) => {
                const latest = await CrowdData.findOne({ locationId })
                    .sort({ timestamp: -1 })
                    .select('locationName');
                return {
                    locationId,
                    locationName: latest ? latest.locationName : locationId
                };
            })
        );

        res.json({
            success: true,
            count: locationDetails.length,
            data: locationDetails
        });
    } catch (error) {
        console.error('Error fetching monitored locations:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching monitored locations',
            error: error.message
        });
    }
};
