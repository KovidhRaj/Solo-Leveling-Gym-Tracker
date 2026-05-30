import { Router } from 'express';
import prisma from '../utils/prisma';

const router = Router();

// GET /api/exercise - fetch all exercise
router.get('/', async (req, res) => {
    try {
        const { muscle, equipment, difficulty } = req.query;

        const exercises = await prisma.exercise.findMany();

        res.status(200).json(exercises);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch exercises' });
    }
});

// GET /api/exercises/:id - fetch one exercise by ID

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const exercise = await prisma.exercise.findUnique({
            where: { id },
        });

        if (!exercise) {
            res.status(404).json({ error: 'Id not found' });
            return;
        }
        res.status(200).json(exercise)

    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch exercise' });

    }
});

export default router;