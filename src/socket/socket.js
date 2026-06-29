import { io } from "socket.io-client";

// Test en local sur pc
// const SERVER_URL = "http://localhost:3001";

//Test pour le téléphone
const SERVER_URL = "https://192.168.158.30:3001";

const socket = io(SERVER_URL, {
  autoConnect: true,
  reconnection: true,
});

export default socket;