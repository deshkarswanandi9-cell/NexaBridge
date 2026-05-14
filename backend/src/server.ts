import http from 'http';
import app from './app';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import prisma from './config/prisma';

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join_team', (teamId: string) => {
    socket.join(`team:${teamId}`);
    console.log(`Socket ${socket.id} joined team:${teamId}`);
  });

  socket.on('send_message', async (data: { teamId: string; senderId: string; content: string }) => {
    try {
      const message = await prisma.message.create({
        data: {
          team_id: data.teamId,
          sender_id: data.senderId,
          content: data.content,
          message_type: 'text',
        },
        include: { sender: { select: { id: true, name: true, avatar_url: true } } },
      });
      io.to(`team:${data.teamId}`).emit('message_received', message);
    } catch (err) {
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  socket.on('typing', (data: { teamId: string; userName: string }) => {
    socket.to(`team:${data.teamId}`).emit('user_typing', { userName: data.userName });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`✅ NexaBridge backend running on port ${PORT}`);
});
