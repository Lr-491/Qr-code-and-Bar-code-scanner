import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
  transports: ["websocket"], // ← on force WebSocket pur, pas de polling HTTP
});

io.on("connection", (socket) => {
  console.log(`Client connecté : ${socket.id}`);

  socket.on("new_scan", (data) => {
    console.log(" Nouveau scan reçu :", data);
    socket.broadcast.emit("scan_received", data);
  });

  socket.on("disconnect", () => {
    console.log(` Client déconnecté : ${socket.id}`);
  });
});

const PORT = 3001;
httpServer.listen(PORT, () => {
  console.log(` Serveur WebSocket lancé sur le port ${PORT}`);
});