import { Router } from 'express'
import prisma from '../utils/prisma'

const router = Router();

// POST /api/workouts - start a new workout

router.post('/', async (req, res) => {
    try {
        const userId = (req as any).userId

        const workout = await prisma.workout.create({
            data: { user_id: userId, date: new Date(), duration_minutes: 0, total_xp_earned: 0 }
        })
        res.status(200).json(workout)
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create workout' });

    }
});

// GET /api/workouts - get all your past workout

router.get('/', async (req, res) => {
    try {
        const userId = (req as any).userId

        const workout = await prisma.workout.findMany({ where: { user_id: userId } })
        res.status(200).json(workout)
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch workouts' });
    }
});

// GET /api/workouts/:id - get one workout with exercise  and sets
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const workout = await prisma.workout.findUnique({
            where: { id },
            include: {
                exercises: {
                    include: {
                        exercise: true,
                        sets: true
                    }
                }
            }
        })

        if (!workout) {
            res.status(404).json({ error: 'Workout not found!' });
            return;
        }
        res.status(200).json(workout)

    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch workout' });
    }

});

// POST /api/workouts/:id/exercises - add an exercise to a workout
router.post('/:id/exercises', async (req, res) => {
    try {
        const { id } = req.params;

        const { exercise_id, order } = req.body;

        const workoutExercise = await prisma.workoutExercise.create({
            data: { workout_id: id, exercise_id, order }
        })

        res.status(200).json(workoutExercise)
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add exercise' });
    }
});

// POST /api/workouts/:workoutExerciseId/sets - add a set
router.post('/:workoutExerciseId/sets', async (req, res) => {
    try {
        const { workoutExerciseId } = req.params;

        const { set_number, weight_kg, reps, rpe } = req.body;

        const workoutSet = await prisma.workoutSet.create({
            data: { workout_exercise_id: workoutExerciseId, set_number, weight_kg, reps, rpe }
        });

        res.status(200).json(workoutSet);

    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add set' });
    }
});

export default router;