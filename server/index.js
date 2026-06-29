import { createServer } from "https";
import { Server } from "socket.io";
import selfsigned from "selfsigned";

// Génère un certificat auto-signé
const attrs = [{ name: "commonName", value: "localhost" }];
const pems = selfsigned.generate(attrs, { days: 365 });

const httpServer = createServer({
  key: pems.private,
  cert: pems.cert,
});

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`Client connecté : ${socket.id}`);

  socket.on("new_scan", (data) => {
    console.log("Nouveau scan reçu :", data);
    socket.broadcast.emit("scan_received", data);
  });

  socket.on("disconnect", () => {
    console.log(`Client déconnecté : ${socket.id}`);
  });
});

const PORT = 3001;
httpServer.listen(PORT, () => {
  console.log(`Serveur WebSocket lancé sur le port ${PORT}`);
});