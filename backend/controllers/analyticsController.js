import Analytics from '../models/Analytics.js';
import Place from '../models/Place.js';
import { getCrowdEstimation, getHourlyDistribution, getDailyDistribution } from '../utils/crowdEstimation.js';

/**
 * @route   POST /api/analytics/scan
 * @desc    Log a QR code scan
 * @access  Public
 */
export const logScan = async (req, res) => {
    try {
        const { placeId, contentStyle, deviceType, userAgent } = req.body;

        // Validation
        if (!placeId || !contentStyle) {
            return res.status(400).json({
                success: false,
                message: 'Please provide placeId and contentStyle'
            });
        }

        // Validate content style
        const validStyles = ['short', 'casual', 'descriptive', 'story'];
        if (!validStyles.includes(contentStyle)) {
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

        // Create analytics entry
        const analytics = await Analytics.create({
            placeId,
            contentStyle,
            deviceType: deviceType || 'unknown',
            userAgent: userAgent || req.headers['user-agent'] || ''
        });

        res.status(201).json({
            success: true,
            message: 'Scan logged successfully',
            data: analytics
        });
    } catch (error) {
        console.error('Log scan error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while logging scan'
        });
    }
};

/**
 * @route   GET /api/analytics/crowd/:placeId
 * @desc    Get crowd estimation for a place
 * @access  Public
 */
export const getCrowdData = async (req, res) => {
    try {
        const { placeId } = req.params;

        // Check if place exists
        const place = await Place.findById(placeId);
        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        const crowdData = await getCrowdEstimation(placeId);

        res.json({
            success: true,
            data: {
                ...crowdData,
                peakHours: place.peakHours
            }
        });
    } catch (error) {
        console.error('Get crowd data error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching crowd data'
        });
    }
};

/**
 * @route   GET /api/analytics/dashboard
 * @desc    Get analytics dashboard data
 * @access  Private/Admin
 */
export const getDashboardAnalytics = async (req, res) => {
    try {
        const { days = 7 } = req.query;
        const daysNum = parseInt(days);

        // Total scans
        const totalScans = await Analytics.countDocuments();

        // Scans in the last N days
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - daysNum);
        const recentScans = await Analytics.countDocuments({
            timestamp: { $gte: startDate }
        });

        // Scans by place
        const scansByPlace = await Analytics.aggregate([
            { $match: { timestamp: { $gte: startDate } } },
            {
                $group: {
                    _id: '$placeId',
                    count: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: 'places',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'place'
                }
            },
            { $unwind: '$place' },
            {
                $project: {
                    placeName: '$place.name',
                    count: 1
                }
            },
            { $sort: { count: -1 } }
        ]);

        // Content style usage
        const styleUsage = await Analytics.aggregate([
            { $match: { timestamp: { $gte: startDate } } },
            {
                $group: {
                    _id: '$contentStyle',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]);

        // Hourly distribution
        const hourlyData = await getHourlyDistribution(null, daysNum);

        // Daily distribution
        const dailyData = await getDailyDistribution(null, daysNum);

        // Device type distribution
        const deviceData = await Analytics.aggregate([
            { $match: { timestamp: { $gte: startDate } } },
            {
                $group: {
                    _id: '$deviceType',
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json({
            success: true,
            data: {
                totalScans,
                recentScans,
                scansByPlace,
                styleUsage,
                hourlyDistribution: hourlyData,
                dailyDistribution: dailyData,
                deviceDistribution: deviceData,
                period: `Last ${daysNum} days`
            }
        });
    } catch (error) {
        console.error('Get dashboard analytics error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching analytics'
        });
    }
};

/**
 * @route   GET /api/analytics/place/:placeId
 * @desc    Get analytics for a specific place
 * @access  Private/Admin
 */
export const getPlaceAnalytics = async (req, res) => {
    try {
        const { placeId } = req.params;
        const { days = 7 } = req.query;
        const daysNum = parseInt(days);

        // Check if place exists
        const place = await Place.findById(placeId);
        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        const startDate = new Date();
        startDate.setDate(startDate.getDate() - daysNum);

        // Total scans for this place
        const totalScans = await Analytics.countDocuments({
            placeId,
            timestamp: { $gte: startDate }
        });

        // Content style usage for this place
        const styleUsage = await Analytics.aggregate([
            {
                $match: {
                    placeId: place._id,
                    timestamp: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: '$contentStyle',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]);

        // Hourly distribution for this place
        const hourlyData = await getHourlyDistribution(placeId, daysNum);

        // Daily distribution for this place
        const dailyData = await getDailyDistribution(placeId, daysNum);

        res.json({
            success: true,
            data: {
                place: {
                    id: place._id,
                    name: place.name
                },
                totalScans,
                styleUsage,
                hourlyDistribution: hourlyData,
                dailyDistribution: dailyData,
                period: `Last ${daysNum} days`
            }
        });
    } catch (error) {
        console.error('Get place analytics error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching place analytics'
        });
    }
};
