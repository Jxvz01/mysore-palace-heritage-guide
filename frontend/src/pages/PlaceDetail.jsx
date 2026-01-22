import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import ContentSelector from '../components/ContentSelector';
import IndoorMap from '../components/IndoorMap';
import CrowdInsights from '../components/CrowdInsights';
import './PlaceDetail.css';

/**
 * Place Detail Page
 * Main visitor page showing place content, map, and crowd insights
 */
const PlaceDetail = () => {
    const { placeId } = useParams();
    const [selectedStyle, setSelectedStyle] = useState('casual');
    const [place, setPlace] = useState(null);
    const [content, setContent] = useState(null);
    const [crowdData, setCrowdData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPlaceData();
    }, [placeId]);

    useEffect(() => {
        if (placeId && selectedStyle) {
            fetchContent();
            logScan();
        }
    }, [placeId, selectedStyle]);

    useEffect(() => {
        if (placeId) {
            fetchCrowdData();
        }
    }, [placeId]);

    const fetchPlaceData = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/places/${placeId}`);
            if (response.data.success) {
                setPlace(response.data.data);
            }
        } catch (err) {
            console.error('Error fetching place:', err);
            setError('Failed to load place information');
        } finally {
            setLoading(false);
        }
    };

    const fetchContent = async () => {
        try {
            const response = await api.get(`/content/${placeId}/${selectedStyle}`);
            if (response.data.success) {
                setContent(response.data.data);
            }
        } catch (err) {
            console.error('Error fetching content:', err);
            setContent(null);
        }
    };

    const fetchCrowdData = async () => {
        try {
            const response = await api.get(`/analytics/crowd/${placeId}`);
            if (response.data.success) {
                setCrowdData(response.data.data);
            }
        } catch (err) {
            console.error('Error fetching crowd data:', err);
        }
    };

    const logScan = async () => {
        try {
            await api.post('/analytics/scan', {
                placeId,
                contentStyle: selectedStyle,
                deviceType: getDeviceType()
            });
        } catch (err) {
            console.error('Error logging scan:', err);
        }
    };

    const getDeviceType = () => {
        const width = window.innerWidth;
        if (width < 768) return 'mobile';
        if (width < 1024) return 'tablet';
        return 'desktop';
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading place information...</p>
            </div>
        );
    }

    if (error || !place) {
        return (
            <div className="error-container container">
                <div className="alert alert-error">
                    <h2>Place Not Found</h2>
                    <p>{error || 'The requested location could not be found.'}</p>
                    <Link to="/" className="btn btn-primary mt-md">
                        Return Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="place-detail">
            {/* Header */}
            <header className="place-header">
                <div className="container">
                    <Link to="/" className="back-link">
                        ← Back to Home
                    </Link>
                    <h1 className="place-title">{place.name}</h1>
                    <p className="place-description">{place.description}</p>
                </div>
            </header>

            {/* Main Content */}
            <main className="container">
                <div className="place-content-grid">
                    {/* Left Column - Content */}
                    <div className="content-column">
                        {/* Content Selector */}
                        <ContentSelector
                            selectedStyle={selectedStyle}
                            onStyleChange={setSelectedStyle}
                        />

                        {/* Place Image */}
                        {place.imageUrl && (
                            <div className="place-image-container">
                                <img
                                    src={place.imageUrl}
                                    alt={place.name}
                                    className="place-image"
                                />
                            </div>
                        )}

                        {/* Content Display */}
                        {content ? (
                            <div className="content-display card">
                                <div className="content-header">
                                    <h2>{content.title}</h2>
                                    <span className="badge badge-primary">{selectedStyle}</span>
                                </div>
                                <div className="content-body">
                                    <p className="content-text">{content.text}</p>
                                </div>
                                {content.readingTime && (
                                    <div className="content-footer">
                                        <span className="reading-time">
                                            ⏱️ Estimated reading time: {content.readingTime} seconds
                                        </span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="alert alert-info">
                                <p>Content not available for this style. Please try another option.</p>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Map & Insights */}
                    <div className="sidebar-column">
                        {/* Indoor Map */}
                        <IndoorMap
                            currentPlace={place}
                            nearbyPlaces={place.nearbyPlaces}
                        />

                        {/* Crowd Insights */}
                        <CrowdInsights
                            crowdData={crowdData}
                            peakHours={place.peakHours}
                        />
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="place-footer">
                <div className="container text-center">
                    <p className="text-muted">
                        Smart Heritage Guide - Mysore Palace
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default PlaceDetail;
