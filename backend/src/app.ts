import express from 'express';
import cors from 'cors';
import authRoutes from './modules/auth/auth.routes';
import userRoutes from './modules/users/user.routes';
import problemRoutes from './modules/problems/problem.routes';
import matchmakingRoutes from './modules/matchmaking/matchmaking.routes';
import teamRoutes from './modules/teams/team.routes';
import notificationRoutes from './modules/notifications/notification.routes';
import leaderboardRoutes from './modules/leaderboard/leaderboard.routes';
import statsRoutes from './modules/stats/stats.routes';
import hackathonRoutes from './modules/hackathons/hackathon.routes';

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/problems', problemRoutes);
app.use('/api/v1/matchmaking', matchmakingRoutes);
app.use('/api/v1/teams', teamRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/leaderboard', leaderboardRoutes);
app.use('/api/v1/stats', statsRoutes);
app.use('/api/v1/hackathons', hackathonRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

export default app;
