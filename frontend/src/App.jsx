import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Places from './pages/Places';
import PlaceDetail from './pages/PlaceDetail';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import PlacesManagement from './pages/PlacesManagement';
import ContentManagement from './pages/ContentManagement';
import Analytics from './pages/Analytics';
import QRGenerator from './pages/QRGenerator';
import CrowdControl from './pages/CrowdControl';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <div className="App">
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/places" element={<Places />} />
                <Route path="/place/:placeId" element={<PlaceDetail />} />

                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/places"
                    element={
                        <ProtectedRoute>
                            <PlacesManagement />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/content"
                    element={
                        <ProtectedRoute>
                            <ContentManagement />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/analytics"
                    element={
                        <ProtectedRoute>
                            <Analytics />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/qr-generator"
                    element={
                        <ProtectedRoute>
                            <QRGenerator />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/crowd-control"
                    element={
                        <ProtectedRoute>
                            <CrowdControl />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </div>
    );
}

export default App;
