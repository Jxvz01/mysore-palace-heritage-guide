import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import './AdminDashboard.css';

/**
 * Admin Dashboard
 * Main admin interface with navigation to management pages
 */
const AdminDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
    }, []);

    const handleLogout = () => {
        authService.logout();
        navigate('/admin/login');
    };

    return (
        <div className="admin-dashboard">
            {/* Header */}
            <header className="admin-header">
                <div className="container">
                    <div className="header-content">
                        <div>
                            <h1>Admin Dashboard</h1>
                            <p className="text-muted">Smart Heritage Guide - Mysore Palace</p>
                        </div>
                        <div className="header-actions">
                            {user && (
                                <span className="user-info">
                                    👤 {user.email}
                                </span>
                            )}
                            <button onClick={handleLogout} className="btn btn-outline btn-sm">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container dashboard-content">
                <div className="welcome-section">
                    <h2>Welcome to the Admin Panel</h2>
                    <p>Manage your heritage site content, places, and view analytics from here.</p>
                </div>

                {/* Quick Actions Grid */}
                <div className="quick-actions-grid">
                    <Link to="/admin/places" className="action-card card">
                        <div className="action-icon">🏛️</div>
                        <h3>Manage Places</h3>
                        <p>Add, edit, or remove palace locations</p>
                        <span className="action-link">Go to Places →</span>
                    </Link>

                    <Link to="/admin/content" className="action-card card">
                        <div className="action-icon">📝</div>
                        <h3>Manage Content</h3>
                        <p>Update content for all 4 styles</p>
                        <span className="action-link">Go to Content →</span>
                    </Link>

                    <Link to="/admin/analytics" className="action-card card">
                        <div className="action-icon">📊</div>
                        <h3>View Analytics</h3>
                        <p>Track visitor engagement and trends</p>
                        <span className="action-link">Go to Analytics →</span>
                    </Link>

                    <Link to="/admin/qr-generator" className="action-card card">
                        <div className="action-icon">📱</div>
                        <h3>QR Code Generator</h3>
                        <p>Generate QR codes for locations</p>
                        <span className="action-link">Generate QR Codes →</span>
                    </Link>

                    <Link to="/admin/crowd-control" className="action-card card">
                        <div className="action-icon">👥</div>
                        <h3>Crowd Control</h3>
                        <p>Monitor real-time visitor flow</p>
                        <span className="action-link">View Live Data →</span>
                    </Link>

                    <Link to="/" className="action-card card">
                        <div className="action-icon">👁️</div>
                        <h3>Preview Site</h3>
                        <p>View the visitor experience</p>
                        <span className="action-link">Go to Site →</span>
                    </Link>
                </div>

                {/* Info Section */}
                <div className="info-section">
                    <div className="info-card card">
                        <h3>Quick Tips</h3>
                        <ul>
                            <li>Always provide content in all 4 styles for the best visitor experience</li>
                            <li>Keep place coordinates accurate for the indoor map</li>
                            <li>Update peak hours based on actual visitor patterns</li>
                            <li>Monitor analytics to understand visitor preferences</li>
                        </ul>
                    </div>

                    <div className="info-card card">
                        <h3>System Status</h3>
                        <div className="status-item">
                            <span className="status-label">API Status:</span>
                            <span className="badge badge-low">Online</span>
                        </div>
                        <div className="status-item">
                            <span className="status-label">Database:</span>
                            <span className="badge badge-low">Connected</span>
                        </div>
                        <div className="status-item">
                            <span className="status-label">Last Updated:</span>
                            <span className="text-muted">{new Date().toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
