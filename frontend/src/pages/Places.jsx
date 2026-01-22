import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Places.css';

/**
 * Places Browser Page
 * Shows all available palace locations for easy navigation
 */
const Places = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPlaces();
    }, []);

    const fetchPlaces = async () => {
        try {
            setLoading(true);
            const response = await api.get('/places');
            if (response.data.success) {
                setPlaces(response.data.data);
            }
        } catch (err) {
            console.error('Error fetching places:', err);
            setError('Failed to load places');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading palace locations...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container container">
                <div className="alert alert-error">
                    <h2>Error</h2>
                    <p>{error}</p>
                    <Link to="/" className="btn btn-primary mt-md">
                        Return Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="places-page">
            <header className="places-header">
                <div className="container">
                    <Link to="/" className="back-link">
                        ← Back to Home
                    </Link>
                    <h1>Explore Mysore Palace</h1>
                    <p>Select a location to begin your journey</p>
                </div>
            </header>

            <main className="container" style={{ padding: 'var(--spacing-xl) var(--spacing-lg)' }}>
                <div className="places-grid">
                    {places.map((place) => (
                        <Link
                            key={place._id}
                            to={`/place/${place._id}`}
                            className="place-card card"
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            {place.imageUrl && (
                                <div className="place-card-image-wrapper">
                                    <img src={place.imageUrl} alt={place.name} className="place-card-image" />
                                </div>
                            )}
                            <div className="place-card-content">
                                <h2>{place.name}</h2>
                                <p className="place-card-description">{place.description}</p>
                                <div className="place-card-footer">
                                    <span className="explore-link">Explore →</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {places.length === 0 && (
                    <div className="text-center">
                        <p className="text-muted">No places available yet.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Places;
