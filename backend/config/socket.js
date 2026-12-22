const { Server } = require('socket.io')

function initSocket(server) {
  return new Server(server, {
    cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true },
  })
}

module.exports = { initSocket }
