import { io, Socket } from 'socket.io-client';
import { SOCKET_SERVER_URL } from './constants';

// In a real application, you might pass authentication tokens here
// const socket: Socket = io(SOCKET_SERVER_URL, {
//   auth: {
//     token: localStorage.getItem('jwtToken'), // Or from AuthContext
//   },
//   autoConnect: false, // Connect manually when needed
// });

// For this demo, no auth needed, autoConnect set to false
export const socket: Socket = io(SOCKET_SERVER_URL, {
  autoConnect: false,
});

socket.onAny((event, ...args) => {
  console.log(`Socket event: ${event}`, args);
});
