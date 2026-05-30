import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.routes';
import authMiddleware from './middleware/auth';
import exerciseRoutes from './routes/exercise.routes';
import workoutRoutes from './routes/workout.routes';
import questRoutes from './routes/quest.routes';
import statsRoute from './routes/stats.routes';
import bodymapRoutes from './routes/bodymap.routes';
import userRoutes from './routes/user.routes';

const app = express();

// Serve uploaded files as static
app.use('/uploads', express.static('uploads'));

//middleware
app.use(express.json());
app.use(cors({ origin: ['http://localhost:5173', 'https://gym.kovidev.dpdns.org', 'http://gym.kovidev.dpdns.org'], credentials: true }));
app.use(morgan('dev'));
app.use(cookieParser());

// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'Arise!' });
})
app.use('/api/auth', authRoutes);
app.use('/api/exercises', authMiddleware, exerciseRoutes);
app.use('/api/workouts', authMiddleware, workoutRoutes);
app.use('/api/quests', authMiddleware, questRoutes);
app.use('/api/stats', authMiddleware, statsRoute);
app.use('/api/bodymap', authMiddleware, bodymapRoutes);
app.use('/api/user', authMiddleware, userRoutes);


// Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Error:', err.message);
    res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});


export default app;