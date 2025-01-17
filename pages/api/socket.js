import { Server } from 'socket.io';

const ioHandler = (req, res) => {
  if (!res.socket.server.io) {
    console.log('Setting up Socket.IO...');
    const io = new Server(res.socket.server);
    res.socket.server.io = io;

    io.on('connection', (socket) => {
      socket.on('joinRoom', (room) => {
        socket.join(room);
      });

      socket.on('chatMessage', (room, msg) => {
        socket.to(room).emit('chatMessage', msg);
      });

      socket.on('disconnect', () => {
        console.log('User disconnected');
      });
    });
  }
  res.end();
};

export default ioHandler;
