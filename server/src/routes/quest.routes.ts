import { Router } from 'express';
import prisma from '../utils/prisma';

const router = Router();

// GET /api/quests/daily - get today's quests
router.get('/daily', async (req, res) => {
    try {
        const userId = (req as any).userId;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const dailyQuest = await prisma.dailyQuest.findMany({
            where: { user_id: userId, date: { gte: today } }
        });

        res.status(200).json(dailyQuest);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch quests' });
    }
});

//POST /api/quests/generate - generate new daily quests
router.post('/generate', async (req, res) => {
    try {
        const userId = (req as any).userId;

        const questTemplates = [
            { description: '100 Push-ups', target_value: 100 },
            { description: '100 Sit-ups', target_value: 100 },
            { description: '100 Squats', target_value: 100 },
            { description: '10km Run', target_value: 10 },
        ]
        const dailyQuest = await prisma.dailyQuest.createMany({
            data: questTemplates.map(q => ({
                user_id: userId,
                date: new Date(),
                description: q.description,
                target_value: q.target_value,
                current_value: 0,
                completed: false,
            }))
        })

        res.status(201).json({ message: 'Task Completed Successfully' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to generate quests' });
    }
});

// PATCH /api/quests/:id/progress - update quest progress

router.patch('/:id/progress', async (req, res) => {
    try {
        const userId = (req as any).userId;
        const { id } = req.params;

        const { current_value } = req.body;

        const quest = await prisma.dailyQuest.findUnique({
            where: { id }
        })
        if (!quest) {
            res.status(404).json({ error: 'Quest not found' });
            return;
        }

        const completed = current_value >= quest.target_value;

        const updatedQuest = await prisma.dailyQuest.update({
            where: { id },
            data: { current_value, completed }
        })

        if (completed && !quest.completed) {
            await prisma.user.update({
                where: { id: userId },
                data: { xp: { increment: 50 } }
            })
        }
        res.status(200).json(updatedQuest);

    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update quest' });
    }
});

export default router;