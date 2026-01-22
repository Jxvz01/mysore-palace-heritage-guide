import axios from 'axios';
import io from 'socket.io-client';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const SOCKET_URL = API_URL;

/**
 * Get current crowd data for all locations
 */
export const getCurrentCrowdData = async () => {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}/api/crowd/current`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

/**
 * Get historical crowd data for a specific location
 */
export const getLocationHistory = async (locationId, hours = 24, limit = 100) => {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}/api/crowd/history/${locationId}`, {
        params: { hours, limit },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

/**
 * Get list of monitored locations
 */
export const getMonitoredLocations = async () => {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}/api/crowd/locations`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

/**
 * Connect to WebSocket for real-time updates
 */
export const connectToCrowdSocket = (onUpdate) => {
    const socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling']
    });

    socket.on('connect', () => {
        console.log('Connected to crowd control WebSocket');
    });

    socket.on('crowdUpdate', (data) => {
        if (onUpdate) {
            onUpdate(data);
        }
    });

    socket.on('disconnect', () => {
        console.log('Disconnected from crowd control WebSocket');
    });

    socket.on('error', (error) => {
        console.error('WebSocket error:', error);
    });

    return socket;
};

export default {
    getCurrentCrowdData,
    getLocationHistory,
    getMonitoredLocations,
    connectToCrowdSocket
};
