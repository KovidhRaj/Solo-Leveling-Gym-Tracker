import { Router } from 'express';
import prisma from '../utils/prisma';

const router = Router();

//GET /api/stats - get user's stats, level and rank

router.get('/', async (req, res) => {
    try {
        const userId = (req as any).userId;

        let stats = await prisma.stats.findUnique({
            where: { user_id: userId }
        })

        if (!stats) {
            const stats = await prisma.stats.create({
                data: { user_id: userId, strength: 0, endurance: 0, agility: 0, vitality: 0 }
            })
        }
        const user = await prisma.user.findUnique({ where: { id: userId }, select: { level: true, xp: true, rank: true } });

        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        res.status(200).json({ stats, level: user.level, xp: user.xp, rank: user.rank })
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' })
    }
});

// PATCH /api/stats/update - uupdate stats after workout

router.patch('/update', async (req, res) => {
    try {
        const userId = (req as any).userId;

        const { strength, endurance, agility, vitality } = req.body

        const stats = await prisma.stats.update({
            where: { user_id: userId },
            data: {
                strength: { increment: strength || 0 },
                endurance: { increment: endurance || 0 },
                agility: { increment: agility || 0 },
                vitality: { increment: vitality || 0 },
            }
        })

        const user = await prisma.user.findUnique({ where: { id: userId } })
        if (!user) {
            res.status(404).json({ error: 'User not found!' });
            return;
        }
        const xpForNextLevel = user.level * 80;
        if (user.xp >= xpForNextLevel) {
            let newRank = "E";
            const newLevel = user.level + 1;

            if (newLevel >= 50) newRank = "National";
            else if (newLevel >= 40) newRank = "SS";
            else if (newLevel >= 30) newRank = "S";
            else if (newLevel >= 25) newRank = "A";
            else if (newLevel >= 20) newRank = "B";
            else if (newLevel >= 15) newRank = "C";
            else if (newLevel >= 10) newRank = "D";
            else newRank = "E";

            await prisma.user.update({
                where: { id: userId },
                data: {
                    level: { increment: 1 },
                    rank: newRank,
                }
            });
        }

        res.status(200).json(stats);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update stats' });
    }
});

export default router;