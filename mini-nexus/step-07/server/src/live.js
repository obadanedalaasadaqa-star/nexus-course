const { Server } = require('socket.io');
const { loadUser } = require('./session');

let io = null;

// Each phone joins its own private room. The server only sends; phones never do.
function startLive(server, db) {
  io = new Server(server, { cors: { origin: '*' } });
  io.use(async (socket, next) => {
    const user = await loadUser(db, socket.handshake.auth?.token ?? '').catch(() => null);
    if (!user) return next(new Error('unauthorized'));
    socket.join(`user:${user.id}`);
    next();
  });
  return io;
}

const emitToUser = (userId, event, data) => io?.to(`user:${userId}`).emit(event, data);

module.exports = { startLive, emitToUser };
