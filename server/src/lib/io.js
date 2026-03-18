let ioRef = null;

export function attachIo(io) {
  ioRef = io;

  io.on("connection", (socket) => {
    socket.on("join", ({ userId, role }) => {
      if (userId) socket.join(`user:${userId}`);
      if (role === "admin") socket.join("admins");
    });
  });
}

export function io() {
  if (!ioRef) throw new Error("Socket.IO not initialized");
  return ioRef;
}

