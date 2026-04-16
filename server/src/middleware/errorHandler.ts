import { Request, Response, NextFunction } from 'express';
export class AppError extends Error { constructor(public message: string, public statusCode: number) { super(message); } }
export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  res.status(err.statusCode || 500).json({ status: 'error', message: err.message });
};
