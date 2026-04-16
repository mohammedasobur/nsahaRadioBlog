import { Request, Response } from 'express';
import Tag from '../models/Tag';
export const getAllTags = async (req: Request, res: Response) => { res.json({ status: 'success', data: await Tag.find() }); };
export const createTag = async (req: Request, res: Response) => { res.status(201).json({ status: 'success', data: await Tag.create(req.body) }); };
export const deleteTag = async (req: Request, res: Response) => { await Tag.findByIdAndDelete(req.params.id); res.status(204).json(null); };
