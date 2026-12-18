require("dotenv").config();
const http = require("http");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const app = require("./app");
const { startMarketFeed } = require("./services/marketdataService");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  socket.on("disconnect", () => console.log("Client disconnected:", socket.id));
});

mongoose
  .connect(uri)
  .then(() => {
    console.log("DB connected!");
    startMarketFeed(io);
    server.listen(PORT, () => console.log(`App started on port ${PORT}`));
  })
  .catch((err) => console.error("DB connection failed:", err.message));