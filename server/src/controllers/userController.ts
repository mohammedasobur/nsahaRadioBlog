import { Request, Response } from "express";
import User from "../models/User";

export const getAllUsers = async (req: Request, res: Response) => {
  res.json({ status: "success", data: await User.find() });
};

export const getUserById = async (req: Request, res: Response) => {
  res.json({ status: "success", data: await User.findById(req.params.id) });
};

export const updateUserRole = async (req: Request, res: Response) => {
  res.json({
    status: "success",
    data: await User.findByIdAndUpdate(
      req.params.id,
      { role: req.body.role },
      { new: true },
    ),
  });
};

export const updateUserStatus = async (req: Request, res: Response) => {
  res.json({
    status: "success",
    data: await User.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true },
    ),
  });
};
export const deleteUser = async (req: Request, res: Response) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).json(null);
};
