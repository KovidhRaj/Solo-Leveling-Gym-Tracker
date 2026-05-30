import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import prisma from '../utils/prisma';

const router = Router();

// Set up multer for avatar uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/avatars');
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
    fileFilter: (req, file, cb) => {
        const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowed.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Only images are allowed'));
        }
    },
});

// GET /api/user/profile — get full profile
router.get('/profile', async (req, res) => {
    try {
        const userId = (req as any).userId;
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true, username: true, email: true, bio: true,
                avatar_url: true, level: true, xp: true, rank: true, created_at: true,
            },
        });

        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});

// PATCH /api/user/profile — update bio
router.patch('/profile', async (req, res) => {
    try {
        const userId = (req as any).userId;
        const { bio } = req.body;

        const user = await prisma.user.update({
            where: { id: userId },
            data: { bio },
            select: {
                id: true, username: true, email: true, bio: true,
                avatar_url: true, level: true, xp: true, rank: true,
            },
        });

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// POST /api/user/avatar — upload profile photo
router.post('/avatar', upload.single('avatar'), async (req, res) => {
    try {
        const userId = (req as any).userId;

        if (!req.file) {
            res.status(400).json({ error: 'No file uploaded' });
            return;
        }

        const avatar_url = `/uploads/avatars/${req.file.filename}`;

        const user = await prisma.user.update({
            where: { id: userId },
            data: { avatar_url },
        });

        res.status(200).json({ avatar_url });
    } catch (error) {
        res.status(500).json({ error: 'Failed to upload avatar' });
    }
});

export default router;