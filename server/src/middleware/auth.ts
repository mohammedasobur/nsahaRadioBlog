import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
export const protect = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    const decoded = jwt.verify(token, env.JWT_SECRET) as any;
    (req as any).user = decoded;
    next();
  } catch (err) { res.status(401).json({ message: 'Invalid token' }); }
};
export const restrictTo = (...roles: string[]) => (req: Request, res: Response, next: NextFunction) => {
  if (!roles.includes((req as any).user.role)) return res.status(403).json({ message: 'Forbidden' });
  next();
};
