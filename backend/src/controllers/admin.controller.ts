import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const exploitationAnalytics = async (_req: Request, res: Response) => {
  const repeatOffenders = await prisma.complaint.groupBy({
    by: ["againstUserId"],
    _count: { againstUserId: true },
    having: { againstUserId: { _count: { gte: 2 } } },
  });

  const openComplaints = await prisma.complaint.count({ where: { status: "OPEN" } });

  const wageDelays = await prisma.payment.count({ where: { status: "PENDING" } });

  const regionWiseComplaints = await prisma.complaint.groupBy({
    by: ["againstUserId"],
    _count: true,
  });

  res.json({ repeatOffenders, openComplaints, wageDelays, regionWiseComplaints });
};
