const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

io.on('connection', (socket) => {
  socket.on('orderPlaced', (order) => {
    io.emit('orderStatusUpdate', order);
  });
});

server.listen(4000, () => console.log('QuickBite backend running on port 4000'));
