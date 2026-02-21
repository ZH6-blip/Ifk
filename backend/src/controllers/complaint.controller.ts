import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const fileComplaint = async (req: Request, res: Response) => {
  const filedByUserId = req.auth!.userId;
  const complaint = await prisma.complaint.create({
    data: { ...req.body, filedByUserId },
  });

  return res.status(201).json(complaint);
};

export const listComplaints = async (_req: Request, res: Response) => {
  const complaints = await prisma.complaint.findMany({ orderBy: { createdAt: "desc" } });
  return res.json(complaints);
};

export const resolveComplaint = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { resolutionNotes } = req.body;
  const resolvedByUserId = req.auth!.userId;

  const complaint = await prisma.complaint.update({
    where: { id },
    data: { status: "RESOLVED", resolutionNotes, resolvedByUserId },
  });

  return res.json(complaint);
};
