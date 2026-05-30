import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer')) {
            res.status(401).json({ error: 'Access denied' });
            return;
        }
        const token = authHeader?.split(' ')[1];

        const decoded = jwt.verify(token, 'secret') as { userId: string };
        (req as any).userId = decoded.userId;

        next();

    }
    catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

export default authMiddleware;