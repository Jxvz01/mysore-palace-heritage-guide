import Analytics from '../models/Analytics.js';

/**
 * Calculate crowd level based on scan frequency
 * @param {Number} scansInLastHour - Number of scans in the last hour
 * @param {Number} hourOfDay - Current hour (0-23)
 * @param {Number} dayOfWeek - Current day (0=Sunday, 6=Saturday)
 * @returns {String} - 'Low', 'Medium', or 'High'
 */
export const calculateCrowdLevel = (scansInLastHour, hourOfDay, dayOfWeek) => {
    // Base thresholds
    let lowThreshold = 5;
    let mediumThreshold = 15;

    // Adjust thresholds based on time of day
    // Peak hours: 10 AM - 5 PM
    if (hourOfDay >= 10 && hourOfDay <= 17) {
        lowThreshold = 10;
        mediumThreshold = 25;
    }

    // Adjust for weekends (Saturday=6, Sunday=0)
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        lowThreshold *= 1.5;
        mediumThreshold *= 1.5;
    }

    // Determine crowd level
    if (scansInLastHour < lowThreshold) {
        return 'Low';
    } else if (scansInLastHour < mediumThreshold) {
        return 'Medium';
    } else {
        return 'High';
    }
};

/**
 * Get crowd estimation for a specific place
 * @param {String} placeId - Place ID
 * @returns {Object} - Crowd data including level and scan count
 */
export const getCrowdEstimation = async (placeId) => {
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

    // Count scans in the last hour
    const scansInLastHour = await Analytics.countDocuments({
        placeId,
        timestamp: { $gte: oneHourAgo }
    });

    const hourOfDay = now.getHours();
    const dayOfWeek = now.getDay();

    const crowdLevel = calculateCrowdLevel(scansInLastHour, hourOfDay, dayOfWeek);

    return {
        level: crowdLevel,
        scansInLastHour,
        timestamp: now
    };
};

/**
 * Get hourly distribution of scans for a place
 * @param {String} placeId - Place ID (optional)
 * @param {Number} days - Number of days to look back
 * @returns {Array} - Hourly scan distribution
 */
export const getHourlyDistribution = async (placeId = null, days = 7) => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const matchStage = placeId
        ? { placeId: placeId, timestamp: { $gte: startDate } }
        : { timestamp: { $gte: startDate } };

    const hourlyData = await Analytics.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: '$hourOfDay',
                count: { $sum: 1 }
            }
        },
        { $sort: { _id: 1 } }
    ]);

    // Fill in missing hours with 0
    const result = Array.from({ length: 24 }, (_, hour) => {
        const found = hourlyData.find(d => d._id === hour);
        return {
            hour,
            count: found ? found.count : 0
        };
    });

    return result;
};

/**
 * Get daily distribution of scans
 * @param {String} placeId - Place ID (optional)
 * @param {Number} days - Number of days to look back
 * @returns {Array} - Daily scan distribution
 */
export const getDailyDistribution = async (placeId = null, days = 7) => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const matchStage = placeId
        ? { placeId: placeId, timestamp: { $gte: startDate } }
        : { timestamp: { $gte: startDate } };

    const dailyData = await Analytics.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: '$dayOfWeek',
                count: { $sum: 1 }
            }
        },
        { $sort: { _id: 1 } }
    ]);

    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const result = Array.from({ length: 7 }, (_, day) => {
        const found = dailyData.find(d => d._id === day);
        return {
            day,
            dayName: dayNames[day],
            count: found ? found.count : 0
        };
    });

    return result;
};
