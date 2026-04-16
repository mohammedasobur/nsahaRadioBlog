import { Request, Response } from "express";
import { Readable } from "stream";
import cloudinary from "../config/cloudinary";
import Media from "../models/Media";
import { getPaginationParams, paginateQuery } from "../utils/pagination";

export const uploadMedia = async (req: Request, res: Response) => {
  const uploadStream = cloudinary.uploader.upload_stream({ folder: "nsaha" }, async (err, result) => {
    if (err) return res.status(500).json({ status: 'error', message: err.message });
    const media = await Media.create({ filename: result!.public_id, url: result!.secure_url, publicId: result!.public_id, type: result!.resource_type, mimeType: req.file!.mimetype, size: result!.bytes, uploadedBy: (req as any).user?.id });
    res.status(201).json({ status: "success", data: { media } });
  });
  const readable = new Readable(); readable.push(req.file!.buffer); readable.push(null); readable.pipe(uploadStream);
};
export const getAllMedia = async (req: Request, res: Response) => {
  const { page, limit, skip } = getPaginationParams(req.query.page, req.query.limit);
  const result = await paginateQuery(Media.find().skip(skip).limit(limit), Media.countDocuments(), page, limit);
  res.status(200).json({ status: "success", ...result });
};
export const updateMedia = async (req: Request, res: Response) => {
  const media = await Media.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json({ status: "success", data: { media } });
};
export const deleteMedia = async (req: Request, res: Response) => {
  const media = await Media.findById(req.params.id);
  if (media) {
    await cloudinary.uploader.destroy(media.publicId);
    await media.deleteOne();
  }
  res.status(204).json({ status: "success" });
};
