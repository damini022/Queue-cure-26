const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

app.use(cors());
app.use(express.json());

// Queue Data
let queue = [];
let currentToken = null;
let tokenCounter = 1;
let avgTime = 10;

// Home Route
app.get("/", (req, res) => {
    res.send("Queue Cure Backend Running");
});

// Send Queue State
function sendQueueUpdate() {
    io.emit("queueUpdate", {
        currentToken,
        queue,
        avgTime
    });
}

// View Queue
app.get("/queue", (req, res) => {
    res.json({
        currentToken,
        queue,
        avgTime
    });
});

// Add Patient
app.get("/add-patient", (req, res) => {

    const patient = {
        token: tokenCounter++
    };

    queue.push(patient);

    sendQueueUpdate();

    res.json(patient);
});

// Call Next
app.get("/add-patient", (req, res) => {

    const name = req.query.name || "Unknown";

    const patient = {
        token: tokenCounter++,
        name: name
    };

    queue.push(patient);

    res.json(patient);

});

// Socket Connection
io.on("connection", (socket) => {

    console.log("User Connected");

    socket.emit("queueUpdate", {
        currentToken,
        queue,
        avgTime
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected");
    });

});

// Start Server
server.listen(5000, () => {
    console.log("Server running on port 5000");
});