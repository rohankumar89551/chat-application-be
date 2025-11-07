const express = require("express");
const { WebSocketServer } = require("ws");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 8000;

// Start HTTP server for WebSocket to attach
const server = app.listen(PORT, () => {
  console.log("✅ Server running on port", PORT);
});

// Create WebSocket server
const wss = new WebSocketServer({ server });

// ✅ Broadcast to ALL clients
function broadcast(data) {
  const msg = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === client.OPEN) {
      console.log("Heyyyy");
      client.send(msg);
    }
  });
}

wss.on("connection", (ws) => {
  console.log("🔌 Client connected");

  // ✅ When FE sends a msg → receive here
  ws.on("message", (raw) => {
    const data = JSON.parse(raw.toString());
    console.log("📩 Data received:", data);

    // ✅ Send same data to ALL clients (including sender)
    broadcast(data);
  });

  ws.on("close", () => {
    console.log("❌ Client disconnected");
  });
});
