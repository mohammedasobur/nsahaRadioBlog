import { Request, Response } from 'express';
import Subscriber from '../models/Subscriber';
import Campaign from '../models/Campaign';
export const subscribe = async (req: Request, res: Response) => { res.status(201).json({ status: 'success', data: await Subscriber.create(req.body) }); };
export const unsubscribe = async (req: Request, res: Response) => { await Subscriber.findOneAndUpdate({ unsubscribeToken: req.params.token }, { status: 'unsubscribed' }); res.json({ status: 'success' }); };
export const getSubscribers = async (req: Request, res: Response) => { res.json({ status: 'success', data: await Subscriber.find() }); };
export const createCampaign = async (req: Request, res: Response) => { res.status(201).json({ status: 'success', data: await Campaign.create({ ...req.body, createdBy: (req as any).user.id }) }); };
export const sendCampaign = async (req: Request, res: Response) => { const c = await Campaign.findById(req.params.id); c!.status = 'sent'; await c!.save(); res.json({ status: 'success' }); };
