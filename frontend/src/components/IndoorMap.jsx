import React from 'react';
import { Link } from 'react-router-dom';
import './IndoorMap.css';

/**
 * Indoor Map Component
 * SVG-based palace map showing current location and nearby places
 */
const IndoorMap = ({ currentPlace, nearbyPlaces }) => {
    // SVG viewBox dimensions
    const width = 600;
    const height = 400;

    // Default coordinates if not provided
    const currentCoords = currentPlace?.coordinates || { x: 300, y: 200 };

    return (
        <div className="indoor-map card">
            <h3 className="card-title">Palace Map</h3>
            <p className="map-subtitle">Your current location and nearby attractions</p>

            <div className="map-container">
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="palace-svg"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Palace outline */}
                    <rect
                        x="50"
                        y="50"
                        width="500"
                        height="300"
                        fill="#FFF8DC"
                        stroke="#8B4513"
                        strokeWidth="3"
                        rx="10"
                    />

                    {/* Inner rooms/corridors */}
                    <line x1="200" y1="50" x2="200" y2="350" stroke="#D4C4B0" strokeWidth="2" />
                    <line x1="400" y1="50" x2="400" y2="350" stroke="#D4C4B0" strokeWidth="2" />
                    <line x1="50" y1="200" x2="550" y2="200" stroke="#D4C4B0" strokeWidth="2" />

                    {/* Decorative elements */}
                    <circle cx="300" cy="200" r="15" fill="#DAA520" opacity="0.3" />

                    {/* Nearby places */}
                    {nearbyPlaces && nearbyPlaces.map((place, index) => (
                        <g key={place._id || index}>
                            <circle
                                cx={place.coordinates?.x || 150 + index * 100}
                                cy={place.coordinates?.y || 150}
                                r="12"
                                fill="#CD853F"
                                stroke="#8B4513"
                                strokeWidth="2"
                                className="nearby-marker"
                            />
                            <text
                                x={place.coordinates?.x || 150 + index * 100}
                                y={place.coordinates?.y + 30 || 180}
                                textAnchor="middle"
                                fontSize="12"
                                fill="#2C1810"
                                className="place-label"
                            >
                                {place.name?.substring(0, 15)}
                            </text>
                        </g>
                    ))}

                    {/* Current location (highlighted) */}
                    <g className="current-location-marker">
                        <circle
                            cx={currentCoords.x}
                            cy={currentCoords.y}
                            r="20"
                            fill="#8B4513"
                            className="pulse"
                        />
                        <circle
                            cx={currentCoords.x}
                            cy={currentCoords.y}
                            r="15"
                            fill="#DAA520"
                        />
                        <text
                            x={currentCoords.x}
                            y={currentCoords.y + 5}
                            textAnchor="middle"
                            fontSize="16"
                            fill="white"
                            fontWeight="bold"
                        >
                            📍
                        </text>
                    </g>
                </svg>
            </div>

            <div className="map-legend">
                <div className="legend-item">
                    <span className="legend-marker current">📍</span>
                    <span>You are here</span>
                </div>
                <div className="legend-item">
                    <span className="legend-marker nearby"></span>
                    <span>Nearby locations</span>
                </div>
            </div>

            {nearbyPlaces && nearbyPlaces.length > 0 && (
                <div className="nearby-list">
                    <h4>Nearby Attractions</h4>
                    <ul>
                        {nearbyPlaces.map((place) => (
                            <li key={place._id}>
                                <Link to={`/place/${place._id}`} className="nearby-link">
                                    {place.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default IndoorMap;
