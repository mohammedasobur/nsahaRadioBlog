import { Request, Response } from 'express';
import Ad from '../models/Ad';
export const getActiveAds = async (req: Request, res: Response) => { res.json({ status: 'success', data: await Ad.find({ position: req.query.position, status: 'active' }) }); };
export const createAd = async (req: Request, res: Response) => { res.status(201).json({ status: 'success', data: await Ad.create(req.body) }); };
export const getAllAds = async (req: Request, res: Response) => { res.json({ status: 'success', data: await Ad.find() }); };
export const updateAd = async (req: Request, res: Response) => { res.json({ status: 'success', data: await Ad.findByIdAndUpdate(req.params.id, req.body, { new: true }) }); };
export const deleteAd = async (req: Request, res: Response) => { await Ad.findByIdAndDelete(req.params.id); res.status(204).json(null); };
export const trackImpression = async (req: Request, res: Response) => { await Ad.findByIdAndUpdate(req.params.id, { $inc: { impressions: 1 } }); res.json({ status: 'success' }); };
export const trackClick = async (req: Request, res: Response) => { await Ad.findByIdAndUpdate(req.params.id, { $inc: { clicks: 1 } }); res.json({ status: 'success' }); };
