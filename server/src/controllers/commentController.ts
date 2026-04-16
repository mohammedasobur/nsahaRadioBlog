import { Request, Response } from 'express';
import Comment from '../models/Comment';
export const getCommentsByPost = async (req: Request, res: Response) => { res.json({ status: 'success', data: await Comment.find({ post: req.params.postId, status: 'approved' }).populate('author') }); };
export const createComment = async (req: Request, res: Response) => { res.status(201).json({ status: 'success', data: await Comment.create({ ...req.body, post: req.params.postId, author: (req as any).user?.id }) }); };
export const updateCommentStatus = async (req: Request, res: Response) => { res.json({ status: 'success', data: await Comment.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }) }); };
export const toggleLike = async (req: Request, res: Response) => { const c = await Comment.findById(req.params.id); const uid = (req as any).user.id; if (c!.likedBy.includes(uid)) { c!.likedBy = c!.likedBy.filter((id: any) => id.toString() !== uid); c!.likes -= 1; } else { c!.likedBy.push(uid); c!.likes += 1; } await c!.save(); res.json({ status: 'success', data: c }); };
export const deleteComment = async (req: Request, res: Response) => { await Comment.findByIdAndDelete(req.params.id); res.status(204).json(null); };
export const getAllComments = async (req: Request, res: Response) => { res.json({ status: 'success', data: await Comment.find().populate('author post') }); };
