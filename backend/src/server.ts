import "dotenv/config";
import express from "express";
import { connectDatabase } from "./config/db.js"
import { createServer } from "node:http";
import { Server } from "socket.io";

const PORT = process.env.PORT || 8000;

const app = express();

// Explicitly create HTTP server
const httpServer = createServer(app);

// Attach Socket.IO to that HTTP server
const io = new Server(httpServer, {
  cors: {
    origin: `${process.env.FRONTEND_URL}`,
  },
});


// Express middleware/routes
app.use(express.json());

// REST API routes
// app.use("/api/meetings", meetingRoutes);

// Socket.IO
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Server message
app.get("/", (req, res) => {
  res.send(`Helllo, Zevia Server is running!`);
});

app.get("/login", (req, res) => {
  res.status(404).send("Login page served");
});

app.get("/ajm", (req, res) => {
  res.status(404).send("Ajmal Hussain is here!");
});


try {
  // Connect Database
  await connectDatabase();

  // Start the same HTTP server
  httpServer.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Failed to start server:", error);
  process.exit(1);
}