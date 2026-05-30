import { Router } from 'express';
import prisma from '../utils/prisma';

const router = Router();

// GET /api/bodymap/status — get muscle training status
router.get('/status', async (req, res) => {
    try {
        const userId = (req as any).userId;

        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const workouts = await prisma.workout.findMany({
            where: { user_id: userId, date: { gte: sevenDaysAgo } },
            include: {
                exercises: {
                    include: { exercise: true }
                }
            }
        });

        // Build muscle status map
        const muscleStatus: Record<string, { lastTrained: Date, count: number }> = {};

        for (const workout of workouts) {
            for (const we of workout.exercises) {
                const muscles = we.exercise.target_muscles as string[];
                for (const muscle of muscles) {
                    if (!muscleStatus[muscle]) {
                        muscleStatus[muscle] = { lastTrained: workout.date, count: 0 };
                    }
                    muscleStatus[muscle].count += 1;
                    if (workout.date > muscleStatus[muscle].lastTrained) {
                        muscleStatus[muscle].lastTrained = workout.date;
                    }
                }
            }
        }

        res.status(200).json(muscleStatus);

    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch body map status' });
    }
});

export default router;