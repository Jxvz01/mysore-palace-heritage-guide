import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

/**
 * Home Page Component
 * Landing page explaining the Smart Heritage Guide system
 */
const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">Smart Heritage Guide</h1>
                        <h2 className="hero-subtitle">Mysore Palace</h2>
                        <p className="hero-description">
                            Experience the grandeur of Mysore Palace like never before.
                            Scan QR codes at each location to unlock personalized stories,
                            historical insights, and interactive navigation.
                        </p>
                        <div className="hero-features">
                            <div className="feature-item">
                                <span className="feature-icon">📱</span>
                                <h3>QR Code Access</h3>
                                <p>Simply scan and explore</p>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">📖</span>
                                <h3>4 Content Styles</h3>
                                <p>Choose your experience</p>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">🗺️</span>
                                <h3>Indoor Navigation</h3>
                                <p>Never get lost</p>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">👥</span>
                                <h3>Crowd Insights</h3>
                                <p>Plan your visit</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works">
                <div className="container">
                    <h2 className="section-title">How It Works</h2>
                    <div className="steps">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h3>Scan QR Code</h3>
                            <p>Find QR codes at each location throughout the palace</p>
                        </div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <h3>Choose Your Style</h3>
                            <p>Select from Short, Casual, Descriptive, or Story mode</p>
                        </div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <h3>Explore & Learn</h3>
                            <p>Discover rich content, view the map, and check crowd levels</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Styles Section */}
            <section className="content-styles">
                <div className="container">
                    <h2 className="section-title">Choose Your Experience</h2>
                    <div className="styles-grid">
                        <div className="style-card">
                            <h3>⚡ Short</h3>
                            <p>Quick facts and highlights for visitors on the go</p>
                            <span className="reading-time">~20 seconds</span>
                        </div>
                        <div className="style-card">
                            <h3>💬 Casual</h3>
                            <p>Friendly, conversational insights that bring history to life</p>
                            <span className="reading-time">~45 seconds</span>
                        </div>
                        <div className="style-card">
                            <h3>📚 Descriptive</h3>
                            <p>Detailed architectural and historical information</p>
                            <span className="reading-time">~90 seconds</span>
                        </div>
                        <div className="style-card">
                            <h3>📜 Story</h3>
                            <p>Immersive narratives that transport you to the past</p>
                            <span className="reading-time">~2 minutes</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container text-center">
                    <h2>Ready to Explore?</h2>
                    <p>Scan any QR code in the palace to begin your journey</p>
                    <div className="cta-note">
                        <p className="text-muted">
                            For demonstration purposes, browse our palace locations:
                        </p>
                        <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/places" className="btn btn-primary btn-lg mt-md">
                                Browse All Locations
                            </Link>
                            <Link to="/place/69440b4023e5aab91b030c5d" className="btn btn-secondary btn-lg mt-md">
                                View Demo: Durbar Hall
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div>
                            <h4>Smart Heritage Guide</h4>
                            <p className="text-muted">Mysore Palace Digital Experience</p>
                        </div>
                        <div>
                            <Link to="/admin/login" className="footer-link">Admin Login</Link>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p className="text-muted text-sm">
                            © 2024 Mysore Palace. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
