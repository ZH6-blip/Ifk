import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const upsertWorkerProfile = async (req: Request, res: Response) => {
  const userId = req.auth!.userId;
  const data = req.body;

  const profile = await prisma.workerProfile.upsert({
    where: { userId },
    update: data,
    create: { ...data, userId },
  });

  return res.json(profile);
};

export const nearbyJobs = async (req: Request, res: Response) => {
  const { city, state, skill } = req.query;

  const jobs = await prisma.job.findMany({
    where: {
      city: city as string,
      state: state as string,
      isOpen: true,
      requiredSkills: skill ? { has: String(skill) } : undefined,
    },
    orderBy: { createdAt: "desc" },
  });

  return res.json(jobs);
};
