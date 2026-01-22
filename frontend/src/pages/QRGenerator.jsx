import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './QRGenerator.css';

/**
 * QR Code Generator Page
 * Generates QR codes for all palace locations
 */
const QRGenerator = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    // Auto-detect the current host for QR codes
    // This will use the same IP/domain that the admin is currently accessing
    const defaultBaseUrl = window.location.hostname === 'localhost'
        ? 'http://192.168.43.201:3000'  // Use actual network IP when on localhost
        : `${window.location.protocol}//${window.location.host}`;
    const [baseUrl, setBaseUrl] = useState(defaultBaseUrl);

    useEffect(() => {
        fetchPlaces();
    }, []);

    const fetchPlaces = async () => {
        try {
            const response = await api.get('/places');
            if (response.data.success) {
                setPlaces(response.data.data);
            }
        } catch (err) {
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const getQRCodeUrl = (placeId) => {
        const url = `${baseUrl}/place/${placeId}`;
        // Using QR Server API - free QR code generation
        return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;
    };

    const downloadQRCode = (placeId, placeName) => {
        const url = getQRCodeUrl(placeId);
        const link = document.createElement('a');
        link.href = url;
        link.download = `QR-${placeName.replace(/\s+/g, '-')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const printQRCode = (placeId) => {
        const url = getQRCodeUrl(placeId);
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
      <html>
        <head>
          <title>Print QR Code</title>
          <style>
            body { 
              display: flex; 
              justify-content: center; 
              align-items: center; 
              min-height: 100vh;
              margin: 0;
              font-family: Arial, sans-serif;
            }
            .qr-print {
              text-align: center;
              padding: 40px;
            }
            img { 
              width: 400px; 
              height: 400px;
              margin: 20px 0;
            }
            h2 { 
              margin-top: 20px;
              color: #8B4513;
            }
            p {
              color: #666;
              margin: 10px 0;
            }
          </style>
        </head>
        <body>
          <div class="qr-print">
            <h1>Smart Heritage Guide</h1>
            <h2>Mysore Palace</h2>
            <img src="${url}" alt="QR Code" />
            <p>Scan to explore this location</p>
          </div>
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
                window.close();
              }, 500);
            };
          </script>
        </body>
      </html>
    `);
        printWindow.document.close();
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading places...</p>
            </div>
        );
    }

    return (
        <div className="qr-generator">
            <header className="qr-header">
                <div className="container">
                    <Link to="/admin/dashboard" className="back-link">
                        ← Back to Dashboard
                    </Link>
                    <h1>QR Code Generator</h1>
                    <p>Generate and print QR codes for palace locations</p>
                </div>
            </header>

            <main className="container" style={{ padding: 'var(--spacing-xl) var(--spacing-lg)' }}>
                <div className="url-config card">
                    <h3>Base URL Configuration</h3>
                    <p className="text-muted">
                        For production, change this to your deployed website URL (e.g., https://mysorepalace.com)
                    </p>
                    <input
                        type="text"
                        className="form-input"
                        value={baseUrl}
                        onChange={(e) => setBaseUrl(e.target.value)}
                        placeholder="https://yourwebsite.com"
                    />
                </div>

                <div className="qr-grid">
                    {places.map((place) => {
                        const placeUrl = `${baseUrl}/place/${place._id}`;
                        return (
                            <div key={place._id} className="qr-card card">
                                <h3>{place.name}</h3>
                                <div className="qr-image-container">
                                    <img
                                        src={getQRCodeUrl(place._id)}
                                        alt={`QR Code for ${place.name}`}
                                        className="qr-image"
                                    />
                                </div>
                                <div className="qr-url">
                                    <strong>URL:</strong>
                                    <code>{placeUrl}</code>
                                </div>
                                <div className="qr-actions">
                                    <button
                                        onClick={() => downloadQRCode(place._id, place.name)}
                                        className="btn btn-primary btn-sm"
                                    >
                                        📥 Download
                                    </button>
                                    <button
                                        onClick={() => printQRCode(place._id)}
                                        className="btn btn-secondary btn-sm"
                                    >
                                        🖨️ Print
                                    </button>
                                    <a
                                        href={placeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-outline btn-sm"
                                    >
                                        🔗 Test
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="instructions card mt-xl">
                    <h3>📋 Instructions for Physical Deployment</h3>
                    <ol>
                        <li><strong>Update Base URL:</strong> Change to your production domain before generating</li>
                        <li><strong>Download QR Codes:</strong> Click "Download" for each location</li>
                        <li><strong>Print:</strong> Use "Print" button or print downloaded images at 300x300px minimum</li>
                        <li><strong>Laminate:</strong> Protect QR codes with lamination for durability</li>
                        <li><strong>Mount:</strong> Place at eye level near each palace location</li>
                        <li><strong>Test:</strong> Scan with multiple phones to ensure they work</li>
                    </ol>

                    <div className="alert alert-info mt-md">
                        <strong>💡 Pro Tip:</strong> Add text below the QR code like "Scan to explore Durbar Hall"
                        to encourage visitors to scan!
                    </div>
                </div>
            </main>
        </div>
    );
};

export default QRGenerator;
