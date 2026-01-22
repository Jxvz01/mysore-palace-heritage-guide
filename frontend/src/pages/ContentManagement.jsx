import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './ContentManagement.css';

const ContentManagement = () => {
    const [contents, setContents] = useState([]);
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPlace, setSelectedPlace] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingContent, setEditingContent] = useState(null);
    const [formData, setFormData] = useState({
        placeId: '',
        style: 'short',
        title: '',
        text: '',
        audioUrl: '',
        readingTime: 60
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [contentsRes, placesRes] = await Promise.all([
                api.get('/content'),
                api.get('/places')
            ]);

            if (contentsRes.data.success) setContents(contentsRes.data.data);
            if (placesRes.data.success) setPlaces(placesRes.data.data);
        } catch (err) {
            console.error('Error fetching data:', err);
            setError('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const openCreateModal = () => {
        setEditingContent(null);
        setFormData({
            placeId: '',
            style: 'short',
            title: '',
            text: '',
            audioUrl: '',
            readingTime: 60
        });
        setShowModal(true);
        setError('');
        setSuccess('');
    };

    const openEditModal = (content) => {
        setEditingContent(content);
        setFormData({
            placeId: content.placeId._id,
            style: content.style,
            title: content.title,
            text: content.text,
            audioUrl: content.audioUrl || '',
            readingTime: content.readingTime
        });
        setShowModal(true);
        setError('');
        setSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            if (editingContent) {
                // Update existing content
                const response = await api.put(`/content/${editingContent._id}`, {
                    title: formData.title,
                    text: formData.text,
                    audioUrl: formData.audioUrl,
                    readingTime: formData.readingTime
                });
                if (response.data.success) {
                    setSuccess('Content updated successfully!');
                    fetchData();
                    setTimeout(() => {
                        setShowModal(false);
                        setSuccess('');
                    }, 1500);
                }
            } else {
                // Create new content
                const response = await api.post('/content', formData);
                if (response.data.success) {
                    setSuccess('Content created successfully!');
                    fetchData();
                    setTimeout(() => {
                        setShowModal(false);
                        setSuccess('');
                    }, 1500);
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save content');
        }
    };

    const handleDelete = async (contentId) => {
        if (!window.confirm('Are you sure you want to delete this content?')) return;

        try {
            const response = await api.delete(`/content/${contentId}`);
            if (response.data.success) {
                setSuccess('Content deleted successfully!');
                fetchData();
                setTimeout(() => setSuccess(''), 3000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete content');
        }
    };

    const filteredContents = selectedPlace
        ? contents.filter(c => c.placeId._id === selectedPlace)
        : contents;

    const groupedByPlace = filteredContents.reduce((acc, content) => {
        const placeName = content.placeId.name;
        if (!acc[placeName]) acc[placeName] = [];
        acc[placeName].push(content);
        return acc;
    }, {});

    return (
        <div className="content-management">
            <header className="admin-header">
                <div className="container">
                    <div className="header-content">
                        <div>
                            <h1>Manage Content</h1>
                            <p className="text-muted">Create, update, and delete content for all 4 styles</p>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                            <button onClick={openCreateModal} className="btn btn-primary btn-sm">
                                + Add Content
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

                <div className="form-group" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label className="form-label">Filter by Place:</label>
                    <select
                        className="form-select"
                        value={selectedPlace}
                        onChange={(e) => setSelectedPlace(e.target.value)}
                    >
                        <option value="">All Places</option>
                        {places.map(place => (
                            <option key={place._id} value={place._id}>{place.name}</option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gap: 'var(--spacing-xl)' }}>
                        {Object.entries(groupedByPlace).map(([placeName, placeContents]) => (
                            <div key={placeName} className="card">
                                <h2 className="card-title">{placeName}</h2>
                                <div className="grid grid-2" style={{ gap: 'var(--spacing-md)' }}>
                                    {placeContents.map(content => (
                                        <div key={content._id} className="content-item">
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                                                <h4>{content.title}</h4>
                                                <span className={`badge badge-${content.style === 'short' ? 'primary' : content.style === 'casual' ? 'secondary' : content.style === 'descriptive' ? 'medium' : 'high'}`}>
                                                    {content.style}
                                                </span>
                                            </div>
                                            <p className="text-sm text-muted">{content.text.substring(0, 150)}...</p>
                                            <div className="text-sm text-muted mt-sm">
                                                Reading time: {content.readingTime}s
                                            </div>
                                            <div className="content-actions">
                                                <button
                                                    onClick={() => openEditModal(content)}
                                                    className="btn btn-sm btn-outline"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(content._id)}
                                                    className="btn btn-sm btn-danger"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Modal for Create/Edit */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editingContent ? 'Edit Content' : 'Create New Content'}</h2>
                            <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                {error && <div className="alert alert-error">{error}</div>}
                                {success && <div className="alert alert-success">{success}</div>}

                                <div className="form-group">
                                    <label className="form-label">Place *</label>
                                    <select
                                        name="placeId"
                                        className="form-select"
                                        value={formData.placeId}
                                        onChange={handleInputChange}
                                        required
                                        disabled={editingContent !== null}
                                    >
                                        <option value="">Select a place</option>
                                        {places.map(place => (
                                            <option key={place._id} value={place._id}>{place.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Style *</label>
                                    <select
                                        name="style"
                                        className="form-select"
                                        value={formData.style}
                                        onChange={handleInputChange}
                                        required
                                        disabled={editingContent !== null}
                                    >
                                        <option value="short">Short</option>
                                        <option value="casual">Casual</option>
                                        <option value="descriptive">Descriptive</option>
                                        <option value="story">Story</option>
                                    </select>
                                    {editingContent && (
                                        <small className="text-muted">Place and Style cannot be changed when editing</small>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Title *</label>
                                    <input
                                        type="text"
                                        name="title"
                                        className="form-input"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter content title"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Content Text *</label>
                                    <textarea
                                        name="text"
                                        className="form-textarea"
                                        value={formData.text}
                                        onChange={handleInputChange}
                                        required
                                        rows="8"
                                        placeholder="Enter the content text..."
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Audio URL (Optional)</label>
                                    <input
                                        type="url"
                                        name="audioUrl"
                                        className="form-input"
                                        value={formData.audioUrl}
                                        onChange={handleInputChange}
                                        placeholder="https://example.com/audio.mp3"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Reading Time (seconds) *</label>
                                    <input
                                        type="number"
                                        name="readingTime"
                                        className="form-input"
                                        value={formData.readingTime}
                                        onChange={handleInputChange}
                                        required
                                        min="10"
                                        max="600"
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingContent ? 'Update Content' : 'Create Content'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContentManagement;
