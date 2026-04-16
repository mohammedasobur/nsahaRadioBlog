import { Request, Response } from 'express';
import User from '../models/User';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
export const register = async (req: Request, res: Response) => {
  const user = await User.create(req.body);
  const token = jwt.sign({ id: user._id, role: user.role }, env.JWT_SECRET);
  res.status(201).json({ status: 'success', accessToken: token, data: { user } });
};
export const login = async (req: Request, res: Response) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await (user as any).comparePassword(req.body.password))) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, role: user.role }, env.JWT_SECRET);
  res.status(200).json({ status: 'success', accessToken: token, data: { user } });
};
export const getMe = async (req: Request, res: Response) => {
  const user = await User.findById((req as any).user.id);
  res.status(200).json({ status: 'success', data: { user } });
};
