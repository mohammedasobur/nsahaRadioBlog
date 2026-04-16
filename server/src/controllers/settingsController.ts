import { Request, Response } from 'express';
import SiteSettings from '../models/SiteSettings';
export const getPublicSettings = async (req: Request, res: Response) => { res.json({ status: 'success', data: await (SiteSettings as any).getGlobal() }); };
export const getAdminSettings = async (req: Request, res: Response) => { res.json({ status: 'success', data: await (SiteSettings as any).getGlobal() }); };
export const updateSettings = async (req: Request, res: Response) => { res.json({ status: 'success', data: await SiteSettings.findOneAndUpdate({ key: 'global' }, req.body, { new: true }) }); };
