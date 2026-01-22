import React from 'react';
import './CrowdInsights.css';

/**
 * Crowd Insights Component
 * Displays current crowd level and peak hours information
 */
const CrowdInsights = ({ crowdData, peakHours }) => {
    const getCrowdColor = (level) => {
        switch (level?.toLowerCase()) {
            case 'low':
                return 'crowd-low';
            case 'medium':
                return 'crowd-medium';
            case 'high':
                return 'crowd-high';
            default:
                return 'crowd-low';
        }
    };

    const formatHours = (hours) => {
        if (!hours || hours.length === 0) return 'Not available';

        // Convert to 12-hour format
        return hours.map(hour => {
            const period = hour >= 12 ? 'PM' : 'AM';
            const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
            return `${displayHour}${period}`;
        }).join(', ');
    };

    const isWeekend = () => {
        const day = new Date().getDay();
        return day === 0 || day === 6; // Sunday or Saturday
    };

    const currentPeakHours = isWeekend() ? peakHours?.weekend : peakHours?.weekday;

    return (
        <div className="crowd-insights card">
            <h3 className="card-title">Crowd Insights</h3>

            <div className="crowd-level-section">
                <div className="crowd-level-label">Current Crowd Level</div>
                <div className={`crowd-level-badge ${getCrowdColor(crowdData?.level)}`}>
                    {crowdData?.level || 'Loading...'}
                </div>
                {crowdData?.scansInLastHour !== undefined && (
                    <div className="crowd-detail">
                        {crowdData.scansInLastHour} visitors in the last hour
                    </div>
                )}
            </div>

            <div className="peak-hours-section">
                <h4>Peak Hours Today</h4>
                <div className="peak-hours-info">
                    <span className="peak-icon">⏰</span>
                    <span className="peak-hours-text">
                        {formatHours(currentPeakHours)}
                    </span>
                </div>
                <p className="peak-note">
                    Visit during off-peak hours for a more relaxed experience
                </p>
            </div>

            <div className="crowd-tips">
                <h4>Tips</h4>
                <ul>
                    <li>Weekday mornings are usually less crowded</li>
                    <li>Avoid peak hours for better photo opportunities</li>
                    <li>Check back for real-time updates</li>
                </ul>
            </div>
        </div>
    );
};

export default CrowdInsights;
