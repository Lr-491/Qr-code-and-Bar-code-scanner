import { io } from "socket.io-client";

// Test en local sur pc
// const SERVER_URL = "http://localhost:3001";

//Test pour le téléphone
const SERVER_URL = "http://192.168.100.227:3001"; //Ip du travail

const socket = io(SERVER_URL, {
  autoConnect: true,
  reconnection: true,
  transports: ["websocket"], // ← même chose côté client
});

export default socket;