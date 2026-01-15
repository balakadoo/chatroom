import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

export const api = {
  // Room endpoints
  createRoom: async (name) => {
    const response = await axios.post(`${API_BASE_URL}/rooms`, { name });
    return response.data;
  },

  getAllRooms: async () => {
    const response = await axios.get(`${API_BASE_URL}/rooms`);
    return response.data;
  },

  getRoomMessages: async (roomId) => {
    const response = await axios.get(`${API_BASE_URL}/rooms/${roomId}/messages`);
    return response.data;
  },
};