import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './PlacesManagement.css';

const PlacesManagement = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [showPhotoModal, setShowPhotoModal] = useState(false);
    const [editingPlace, setEditingPlace] = useState(null);
    const [selectedPlaceForPhotos, setSelectedPlaceForPhotos] = useState(null);
    const [photos, setPhotos] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        imageUrl: '',
        coordinates: { x: 0, y: 0 },
        peakHours: {
            weekday: [10, 11, 14, 15, 16],
            weekend: [10, 11, 12, 13, 14, 15, 16, 17]
        },
        isActive: true
    });
    const [photoFile, setPhotoFile] = useState(null);
    const [photoCaption, setPhotoCaption] = useState('');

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
            setError('Failed to load places');
        } finally {
            setLoading(false);
        }
    };

    const fetchPhotos = async (placeId) => {
        try {
            const response = await api.get(`/photos/${placeId}/photos`);
            if (response.data.success) {
                setPhotos(response.data.data);
            }
        } catch (err) {
            console.error('Error fetching photos:', err);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (name.startsWith('coordinates.')) {
            const coord = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                coordinates: {
                    ...prev.coordinates,
                    [coord]: parseFloat(value) || 0
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }
    };

    const openCreateModal = () => {
        setEditingPlace(null);
        setFormData({
            name: '',
            description: '',
            imageUrl: '',
            coordinates: { x: 0, y: 0 },
            peakHours: {
                weekday: [10, 11, 14, 15, 16],
                weekend: [10, 11, 12, 13, 14, 15, 16, 17]
            },
            isActive: true
        });
        setShowModal(true);
        setError('');
        setSuccess('');
    };

    const openEditModal = (place) => {
        setEditingPlace(place);
        setFormData({
            name: place.name,
            description: place.description,
            imageUrl: place.imageUrl || '',
            coordinates: place.coordinates,
            peakHours: place.peakHours,
            isActive: place.isActive
        });
        setShowModal(true);
        setError('');
        setSuccess('');
    };

    const openPhotoModal = async (place) => {
        setSelectedPlaceForPhotos(place);
        await fetchPhotos(place._id);
        setShowPhotoModal(true);
        setPhotoFile(null);
        setPhotoCaption('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            if (editingPlace) {
                const response = await api.put(`/places/${editingPlace._id}`, formData);
                if (response.data.success) {
                    setSuccess('Place updated successfully!');
                    fetchPlaces();
                    setTimeout(() => {
                        setShowModal(false);
                        setSuccess('');
                    }, 1500);
                }
            } else {
                const response = await api.post('/places', formData);
                if (response.data.success) {
                    setSuccess('Place created successfully!');
                    fetchPlaces();
                    setTimeout(() => {
                        setShowModal(false);
                        setSuccess('');
                    }, 1500);
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save place');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this place? This will also delete all associated content.')) return;

        try {
            await api.delete(`/places/${id}`);
            setSuccess('Place deleted successfully!');
            fetchPlaces();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError('Failed to delete place');
        }
    };

    const handlePhotoUpload = async (e) => {
        e.preventDefault();
        if (!photoFile) {
            setError('Please select a photo to upload');
            return;
        }

        const formData = new FormData();
        formData.append('photo', photoFile);
        formData.append('caption', photoCaption);

        try {
            const response = await api.post(
                `/photos/${selectedPlaceForPhotos._id}/photos`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );
            if (response.data.success) {
                setSuccess('Photo uploaded successfully!');
                setPhotoFile(null);
                setPhotoCaption('');
                await fetchPhotos(selectedPlaceForPhotos._id);
                setTimeout(() => setSuccess(''), 3000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to upload photo');
        }
    };

    const handlePhotoDelete = async (photoId) => {
        if (!window.confirm('Are you sure you want to delete this photo?')) return;

        try {
            const response = await api.delete(`/photos/${selectedPlaceForPhotos._id}/photos/${photoId}`);
            if (response.data.success) {
                setSuccess('Photo deleted successfully!');
                await fetchPhotos(selectedPlaceForPhotos._id);
                setTimeout(() => setSuccess(''), 3000);
            }
        } catch (err) {
            setError('Failed to delete photo');
        }
    };

    const handlePhotoCaptionUpdate = async (photoId, newCaption) => {
        try {
            const response = await api.put(`/photos/${selectedPlaceForPhotos._id}/photos/${photoId}`, {
                caption: newCaption
            });
            if (response.data.success) {
                setSuccess('Caption updated successfully!');
                await fetchPhotos(selectedPlaceForPhotos._id);
                setTimeout(() => setSuccess(''), 3000);
            }
        } catch (err) {
            setError('Failed to update caption');
        }
    };

    return (
        <div className="places-management">
            <header className="admin-header">
                <div className="container">
                    <div className="header-content">
                        <div>
                            <h1>Manage Places</h1>
                            <p className="text-muted">Add, edit, or remove palace locations and manage photos</p>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                            <button onClick={openCreateModal} className="btn btn-primary btn-sm">
                                + Add Place
                            </button>
                            <Link to="/admin/dashboard" className="btn btn-outline btn-sm">
                                ← Back to Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container" style={{ padding: 'var(--spacing-xl) var(--spacing-lg)' }}>
                {error && (
                    <div className="alert alert-error" style={{ marginBottom: 'var(--spacing-md)' }}>
                        {error}
                    </div>
                )}
                {success && (
                    <div className="alert alert-success" style={{ marginBottom: 'var(--spacing-md)' }}>
                        {success}
                    </div>
                )}

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading places...</p>
                    </div>
                ) : (
                    <div className="places-grid">
                        {places.map((place) => (
                            <div key={place._id} className="place-card card">
                                {place.imageUrl && (
                                    <img src={place.imageUrl} alt={place.name} className="place-card-image" />
                                )}
                                <div className="place-card-content">
                                    <h3>{place.name}</h3>
                                    <p className="text-sm text-muted">{place.description.substring(0, 100)}...</p>
                                    <div className="place-card-meta">
                                        <span className="badge badge-secondary">
                                            Coords: ({place.coordinates.x}, {place.coordinates.y})
                                        </span>
                                        <span className={`badge ${place.isActive ? 'badge-low' : 'badge-high'}`}>
                                            {place.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                        {place.photos && place.photos.length > 0 && (
                                            <span className="badge badge-primary">
                                                📷 {place.photos.length} photos
                                            </span>
                                        )}
                                    </div>
                                    <div className="place-card-actions">
                                        <button
                                            onClick={() => openPhotoModal(place)}
                                            className="btn btn-sm btn-outline"
                                        >
                                            📷 Photos
                                        </button>
                                        <button
                                            onClick={() => openEditModal(place)}
                                            className="btn btn-sm btn-outline"
                                        >
                                            Edit
                                        </button>
                                        <Link to={`/place/${place._id}`} className="btn btn-sm btn-outline">
                                            View
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(place._id)}
                                            className="btn btn-sm btn-danger"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Place Create/Edit Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editingPlace ? 'Edit Place' : 'Create New Place'}</h2>
                            <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                {error && <div className="alert alert-error">{error}</div>}
                                {success && <div className="alert alert-success">{success}</div>}

                                <div className="form-group">
                                    <label className="form-label">Place Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-input"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="e.g., Durbar Hall"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Description *</label>
                                    <textarea
                                        name="description"
                                        className="form-textarea"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        required
                                        rows="4"
                                        placeholder="Enter place description..."
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Image URL</label>
                                    <input
                                        type="url"
                                        name="imageUrl"
                                        className="form-input"
                                        value={formData.imageUrl}
                                        onChange={handleInputChange}
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">X Coordinate *</label>
                                        <input
                                            type="number"
                                            name="coordinates.x"
                                            className="form-input"
                                            value={formData.coordinates.x}
                                            onChange={handleInputChange}
                                            required
                                            step="0.1"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Y Coordinate *</label>
                                        <input
                                            type="number"
                                            name="coordinates.y"
                                            className="form-input"
                                            value={formData.coordinates.y}
                                            onChange={handleInputChange}
                                            required
                                            step="0.1"
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">
                                        <input
                                            type="checkbox"
                                            name="isActive"
                                            checked={formData.isActive}
                                            onChange={handleInputChange}
                                            style={{ marginRight: 'var(--spacing-xs)' }}
                                        />
                                        Active
                                    </label>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingPlace ? 'Update Place' : 'Create Place'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Photo Management Modal */}
            {showPhotoModal && selectedPlaceForPhotos && (
                <div className="modal-overlay" onClick={() => setShowPhotoModal(false)}>
                    <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Manage Photos - {selectedPlaceForPhotos.name}</h2>
                            <button className="modal-close" onClick={() => setShowPhotoModal(false)}>×</button>
                        </div>
                        <div className="modal-body">
                            {error && <div className="alert alert-error">{error}</div>}
                            {success && <div className="alert alert-success">{success}</div>}

                            {/* Upload Form */}
                            <form onSubmit={handlePhotoUpload} className="photo-upload-form">
                                <h3>Upload New Photo</h3>
                                <div className="form-group">
                                    <label className="form-label">Select Photo *</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setPhotoFile(e.target.files[0])}
                                        className="form-input"
                                    />
                                    <small className="text-muted">Max size: 5MB. Formats: JPEG, PNG, GIF, WebP</small>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Caption (Optional)</label>
                                    <input
                                        type="text"
                                        value={photoCaption}
                                        onChange={(e) => setPhotoCaption(e.target.value)}
                                        className="form-input"
                                        placeholder="Enter photo caption..."
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary">
                                    Upload Photo
                                </button>
                            </form>

                            {/* Photo Gallery */}
                            <div className="photo-gallery">
                                <h3>Existing Photos ({photos.length})</h3>
                                {photos.length === 0 ? (
                                    <p className="text-muted">No photos uploaded yet.</p>
                                ) : (
                                    <div className="photo-grid">
                                        {photos.map((photo) => (
                                            <div key={photo._id} className="photo-item">
                                                <img
                                                    src={`http://localhost:5000${photo.url}`}
                                                    alt={photo.caption}
                                                    className="photo-thumbnail"
                                                />
                                                <div className="photo-info">
                                                    <input
                                                        type="text"
                                                        defaultValue={photo.caption}
                                                        onBlur={(e) => {
                                                            if (e.target.value !== photo.caption) {
                                                                handlePhotoCaptionUpdate(photo._id, e.target.value);
                                                            }
                                                        }}
                                                        className="form-input form-input-sm"
                                                        placeholder="Add caption..."
                                                    />
                                                    <button
                                                        onClick={() => handlePhotoDelete(photo._id)}
                                                        className="btn btn-sm btn-danger"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button onClick={() => setShowPhotoModal(false)} className="btn btn-outline">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PlacesManagement;
