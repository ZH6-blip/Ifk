import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const upsertEmployerProfile = async (req: Request, res: Response) => {
  const userId = req.auth!.userId;
  const profile = await prisma.employerProfile.upsert({
    where: { userId },
    update: req.body,
    create: { ...req.body, userId },
  });

  return res.json(profile);
};

export const createJob = async (req: Request, res: Response) => {
  const employerId = req.auth!.userId;
  const job = await prisma.job.create({ data: { ...req.body, employerId } });
  return res.status(201).json(job);
};
