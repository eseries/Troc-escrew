import express from 'express';
import http from 'http';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDB } from './config/database';
import { initSocket } from './sockets/socket';

// Routes
import authRoutes from './routes/authRoutes';
import escrowRoutes from './routes/escrowRoutes';
import verifyRoutes from './routes/verifyRoutes';
import chatRoutes from './routes/chatRoutes';
import walletRoutes from './routes/walletRoutes';

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/escrow', escrowRoutes);
app.use('/api/verify', verifyRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/wallet', walletRoutes);

app.get('/', (req, res) => {
  res.send('Troc.ng API is running...');
});

const PORT = process.env.PORT || 5000;

export const startServer = async () => {
  try {
    await connectDB();
    if (process.env.NODE_ENV !== 'test') {
      server.listen(PORT, () => {
        console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
      });
    }
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

if (process.env.NODE_ENV !== 'test') {
  startServer();
}

export { app, server };
