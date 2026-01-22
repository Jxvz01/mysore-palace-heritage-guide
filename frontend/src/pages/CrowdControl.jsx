import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import { getCurrentCrowdData, connectToCrowdSocket } from '../services/crowdService';
import './CrowdControl.css';

/**
 * Crowd Control Dashboard
 * Displays real-time crowd data from ESP32 devices
 */
const CrowdControl = () => {
    const navigate = useNavigate();
    const [crowdData, setCrowdData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isLive, setIsLive] = useState(false);
    const [lastUpdate, setLastUpdate] = useState(null);
    const [socket, setSocket] = useState(null);

    // Fetch initial crowd data
    useEffect(() => {
        fetchCrowdData();
    }, []);

    // Setup WebSocket connection
    useEffect(() => {
        const newSocket = connectToCrowdSocket((data) => {
            handleRealtimeUpdate(data);
        });

        newSocket.on('connect', () => {
            setIsLive(true);
        });

        newSocket.on('disconnect', () => {
            setIsLive(false);
        });

        setSocket(newSocket);

        // Cleanup on unmount
        return () => {
            if (newSocket) {
                newSocket.disconnect();
            }
        };
    }, []);

    const fetchCrowdData = async () => {
        try {
            setLoading(true);
            const response = await getCurrentCrowdData();
            if (response.success) {
                setCrowdData(response.data);
                setLastUpdate(new Date());
            }
            setError(null);
        } catch (err) {
            console.error('Error fetching crowd data:', err);
            setError('Failed to load crowd data');
            if (err.response?.status === 401) {
                authService.logout();
                navigate('/admin/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleRealtimeUpdate = (data) => {
        setCrowdData(prevData => {
            const existingIndex = prevData.findIndex(
                item => item.locationId === data.locationId
            );

            if (existingIndex >= 0) {
                // Update existing location
                const newData = [...prevData];
                newData[existingIndex] = {
                    locationId: data.locationId,
                    locationName: data.locationName,
                    entry: data.entry,
                    exit: data.exit,
                    currentCrowd: data.currentCrowd,
                    timestamp: data.timestamp
                };
                return newData;
            } else {
                // Add new location
                return [...prevData, {
                    locationId: data.locationId,
                    locationName: data.locationName,
                    entry: data.entry,
                    exit: data.exit,
                    currentCrowd: data.currentCrowd,
                    timestamp: data.timestamp
                }];
            }
        });
        setLastUpdate(new Date());
    };

    const getCrowdLevel = (currentCrowd) => {
        if (currentCrowd < 20) return 'low';
        if (currentCrowd < 50) return 'medium';
        return 'high';
    };

    const getCrowdLevelLabel = (currentCrowd) => {
        if (currentCrowd < 20) return 'Low';
        if (currentCrowd < 50) return 'Medium';
        return 'High';
    };

    const formatTimestamp = (timestamp) => {
        if (!timestamp) return 'N/A';
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    return (
        <div className="crowd-control">
            {/* Header */}
            <header className="crowd-header">
                <div className="container">
                    <div className="header-content">
                        <div>
                            <button
                                onClick={() => navigate('/admin/dashboard')}
                                className="btn-back"
                            >
                                ← Back to Dashboard
                            </button>
                            <h1>Crowd Control</h1>
                            <p className="text-muted">Real-time monitoring of visitor flow</p>
                        </div>
                        <div className="header-status">
                            <div className={`status-badge ${isLive ? 'live' : 'offline'}`}>
                                <span className="status-dot"></span>
                                {isLive ? 'Live' : 'Offline'}
                            </div>
                            {lastUpdate && (
                                <div className="last-update">
                                    Last update: {formatTimestamp(lastUpdate)}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container crowd-content">
                {loading && crowdData.length === 0 ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading crowd data...</p>
                    </div>
                ) : error ? (
                    <div className="error-state">
                        <p className="error-message">⚠️ {error}</p>
                        <button onClick={fetchCrowdData} className="btn btn-primary">
                            Retry
                        </button>
                    </div>
                ) : crowdData.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📡</div>
                        <h3>No Data Available</h3>
                        <p>Waiting for ESP32 devices to send crowd data...</p>
                        <div className="info-box">
                            <h4>ESP32 Setup Instructions:</h4>
                            <ol>
                                <li>Configure your ESP32 to send POST requests to:</li>
                                <code>http://your-server-ip:5000/api/crowd/data</code>
                                <li>Include header: <code>x-api-key: mysore-palace-esp32-key</code></li>
                                <li>Send JSON data with fields: locationId, locationName, entry, exit, currentCrowd</li>
                            </ol>
                        </div>
                    </div>
                ) : (
                    <div className="crowd-grid">
                        {crowdData.map((location) => (
                            <div
                                key={location.locationId}
                                className={`crowd-card ${getCrowdLevel(location.currentCrowd)}`}
                            >
                                <div className="card-header">
                                    <h3>{location.locationName}</h3>
                                    <span className={`crowd-badge ${getCrowdLevel(location.currentCrowd)}`}>
                                        {getCrowdLevelLabel(location.currentCrowd)}
                                    </span>
                                </div>

                                <div className="crowd-metrics">
                                    <div className="metric-large">
                                        <div className="metric-value">{location.currentCrowd}</div>
                                        <div className="metric-label">Current Crowd</div>
                                    </div>

                                    <div className="metrics-row">
                                        <div className="metric">
                                            <div className="metric-icon entry">↑</div>
                                            <div>
                                                <div className="metric-value-sm">{location.entry}</div>
                                                <div className="metric-label-sm">Entry</div>
                                            </div>
                                        </div>

                                        <div className="metric">
                                            <div className="metric-icon exit">↓</div>
                                            <div>
                                                <div className="metric-value-sm">{location.exit}</div>
                                                <div className="metric-label-sm">Exit</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-footer">
                                    <span className="location-id">ID: {location.locationId}</span>
                                    <span className="timestamp">{formatTimestamp(location.timestamp)}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default CrowdControl;
