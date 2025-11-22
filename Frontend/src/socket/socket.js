// src/socket/socket.js
import { io } from 'socket.io-client';
import { BACKEND_BASE_URL } from '../utils/config';

let socket;

export const connectSocket = (token) => {
  if (!socket) {
    socket = io(BACKEND_BASE_URL, {
      auth: { token: `Bearer ${token}` },
    });
  }
  return socket;
};

export const getSocket = () => socket;
