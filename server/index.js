import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, isMongoConnected } from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend localhost
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    database: isMongoConnected ? 'MongoDB Connected' : 'In-Memory Driver (Active)',
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('MERN Task Management Express Backend API is running on localhost:5000');
});

// Start DB and Express Server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`  🚀 Task Manager API Server running on port ${PORT}`);
    console.log(`  🔗 Local API URL: http://localhost:${PORT}/api/tasks`);
    console.log(`====================================================`);
  });
};

startServer();
