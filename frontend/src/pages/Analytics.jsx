import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import './Analytics.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

const Analytics = () => {
    const [scanCounts, setScanCounts] = useState(null);
    const [chartData, setChartData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [lastScanUpdate, setLastScanUpdate] = useState(new Date());
    const [lastChartUpdate, setLastChartUpdate] = useState(new Date());
    const [isLive, setIsLive] = useState(true);

    // Initial fetch - get all data
    useEffect(() => {
        fetchAllData();
    }, []);

    // Auto-refresh scan counts every 2 seconds
    useEffect(() => {
        if (!isLive) return;

        const scanInterval = setInterval(() => {
            fetchScanCounts();
            setLastScanUpdate(new Date());
        }, 2000); // 2 seconds

        return () => clearInterval(scanInterval);
    }, [isLive]);

    // Auto-refresh charts every hour (3600 seconds)
    useEffect(() => {
        if (!isLive) return;

        const chartInterval = setInterval(() => {
            fetchChartData();
            setLastChartUpdate(new Date());
        }, 3600000); // 1 hour = 3600000 milliseconds

        return () => clearInterval(chartInterval);
    }, [isLive]);

    const fetchAllData = async () => {
        try {
            setLoading(true);
            const response = await api.get('/analytics/dashboard?days=7');
            if (response.data.success) {
                const data = response.data.data;

                // Separate scan counts from chart data
                setScanCounts({
                    totalScans: data.totalScans,
                    recentScans: data.recentScans,
                    activePlaces: data.scansByPlace?.length || 0
                });

                setChartData({
                    scansByPlace: data.scansByPlace || [],
                    styleUsage: data.styleUsage || [],
                    hourlyDistribution: data.hourlyDistribution || [],
                    dailyDistribution: data.dailyDistribution || []
                });
            }
            setLoading(false);
        } catch (err) {
            console.error('Error fetching analytics:', err);
            setLoading(false);
        }
    };

    const fetchScanCounts = async () => {
        try {
            const response = await api.get('/analytics/dashboard?days=7');
            if (response.data.success) {
                const data = response.data.data;
                setScanCounts({
                    totalScans: data.totalScans,
                    recentScans: data.recentScans,
                    activePlaces: data.scansByPlace?.length || 0
                });
            }
        } catch (err) {
            console.error('Error fetching scan counts:', err);
        }
    };

    const fetchChartData = async () => {
        try {
            const response = await api.get('/analytics/dashboard?days=7');
            if (response.data.success) {
                const data = response.data.data;
                setChartData({
                    scansByPlace: data.scansByPlace || [],
                    styleUsage: data.styleUsage || [],
                    hourlyDistribution: data.hourlyDistribution || [],
                    dailyDistribution: data.dailyDistribution || []
                });
            }
        } catch (err) {
            console.error('Error fetching chart data:', err);
        }
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const toggleLive = () => {
        setIsLive(!isLive);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading analytics...</p>
            </div>
        );
    }

    const hourlyChartData = {
        labels: chartData?.hourlyDistribution.map(h => `${h.hour}:00`) || [],
        datasets: [{
            label: 'Scans per Hour',
            data: chartData?.hourlyDistribution.map(h => h.count) || [],
            backgroundColor: '#8B4513'
        }]
    };

    const styleChartData = {
        labels: chartData?.styleUsage.map(s => s._id) || [],
        datasets: [{
            data: chartData?.styleUsage.map(s => s.count) || [],
            backgroundColor: ['#8B4513', '#DAA520', '#CD853F', '#A0522D']
        }]
    };

    return (
        <div className="analytics-page">
            <header className="admin-header">
                <div className="container">
                    <div className="header-content">
                        <div>
                            <h1>Analytics Dashboard</h1>
                            <p className="text-muted">Real-time visitor engagement and trends</p>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center', flexWrap: 'wrap' }}>
                            <div className="live-indicator">
                                <span className={`status-dot ${isLive ? 'live' : 'paused'}`}></span>
                                <span className="status-text">{isLive ? 'Live' : 'Paused'}</span>
                                <div className="update-times">
                                    <span className="update-label">Scans: {formatTime(lastScanUpdate)}</span>
                                    <span className="update-label">Charts: {formatTime(lastChartUpdate)}</span>
                                </div>
                            </div>
                            <button
                                onClick={toggleLive}
                                className="btn btn-sm btn-outline"
                            >
                                {isLive ? '⏸ Pause' : '▶ Resume'}
                            </button>
                            <Link to="/admin/dashboard" className="btn btn-outline btn-sm">
                                ← Back
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container" style={{ padding: 'var(--spacing-xl) var(--spacing-lg)' }}>
                {/* Stats Cards - Updates every 2 seconds */}
                <div className="grid grid-3" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                    <div className="card text-center stat-card">
                        <div className="update-badge">Updates every 2s</div>
                        <h3 className="stat-number">
                            {scanCounts?.totalScans || 0}
                        </h3>
                        <p className="text-muted">Total Scans</p>
                    </div>
                    <div className="card text-center stat-card">
                        <div className="update-badge">Updates every 2s</div>
                        <h3 className="stat-number stat-secondary">
                            {scanCounts?.recentScans || 0}
                        </h3>
                        <p className="text-muted">Last 7 Days</p>
                    </div>
                    <div className="card text-center stat-card">
                        <div className="update-badge">Updates every 2s</div>
                        <h3 className="stat-number stat-accent">
                            {scanCounts?.activePlaces || 0}
                        </h3>
                        <p className="text-muted">Active Places</p>
                    </div>
                </div>

                {/* Charts - Updates every hour */}
                <div className="grid grid-2" style={{ gap: 'var(--spacing-xl)' }}>
                    <div className="card chart-card">
                        <div className="chart-header">
                            <h3 className="card-title">Hourly Distribution</h3>
                            <span className="update-badge chart-badge">Updates hourly</span>
                        </div>
                        <Bar
                            key={`hourly-${lastChartUpdate.getTime()}`}
                            data={hourlyChartData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: true,
                                animation: {
                                    duration: 750
                                }
                            }}
                        />
                    </div>
                    <div className="card chart-card">
                        <div className="chart-header">
                            <h3 className="card-title">Content Style Preferences</h3>
                            <span className="update-badge chart-badge">Updates hourly</span>
                        </div>
                        <Pie
                            key={`style-${lastChartUpdate.getTime()}`}
                            data={styleChartData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: true,
                                animation: {
                                    duration: 750
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Top Places - Updates every 2 seconds */}
                <div className="card mt-xl">
                    <div className="chart-header">
                        <h3 className="card-title">Top Places (Last 7 Days)</h3>
                        <span className="update-badge">Updates every 2s</span>
                    </div>
                    {chartData?.scansByPlace && chartData.scansByPlace.length > 0 ? (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                    <th style={{ padding: 'var(--spacing-md)', textAlign: 'left' }}>Place</th>
                                    <th style={{ padding: 'var(--spacing-md)', textAlign: 'right' }}>Scans</th>
                                </tr>
                            </thead>
                            <tbody>
                                {chartData.scansByPlace.map((place, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid var(--border)' }} className="table-row">
                                        <td style={{ padding: 'var(--spacing-md)' }}>{place.placeName}</td>
                                        <td style={{ padding: 'var(--spacing-md)', textAlign: 'right', fontWeight: 'bold' }}>
                                            {place.count}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div style={{ padding: 'var(--spacing-xl)', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            <p>No scan data available yet.</p>
                            <p style={{ fontSize: '0.875rem', marginTop: 'var(--spacing-sm)' }}>
                                Data will appear when visitors scan QR codes at palace locations.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Analytics;
