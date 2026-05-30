import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if email already taken
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            res.status(409).json({ error: 'Email already registered' });
            return;
        }

        // Hash password
        const password_hash = await bcrypt.hash(password, 10);

        // Create user
        const user = await prisma.user.create({
            data: {
                username,
                email,
                password_hash,
            },
        });

        // Create token
        const token = jwt.sign({ userId: user.id }, 'secret', { expiresIn: '7d' });

        res.status(201).json({
            token,
            user: { id: user.id, username: user.username, level: user.level, rank: user.rank },
        });

    } catch (error) {
        res.status(500).json({ error: 'Registration failed' });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        // Verify password
        const validPassword = await bcrypt.compare(password, user.password_hash);

        if (!validPassword) {
            res.status(401).json({ error: 'Invalid password' });
            return;
        }

        // Create token
        const token = jwt.sign({ userId: user.id }, 'secret', { expiresIn: '7d' });

        res.status(200).json({
            token,
            user: { id: user.id, username: user.username, level: user.level, rank: user.rank },
        });

    } catch (error) {
        res.status(500).json({ error: 'Login failed' });
    }
});

export default router;