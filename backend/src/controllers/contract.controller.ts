import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const createContract = async (req: Request, res: Response) => {
  const employerId = req.auth!.userId;
  const contract = await prisma.contract.create({
    data: {
      ...req.body,
      employerId,
      employerSignedAt: new Date(),
      status: "DRAFT",
    },
  });
  return res.status(201).json(contract);
};

export const acceptContract = async (req: Request, res: Response) => {
  const workerId = req.auth!.userId;
  const { id } = req.params;

  const contract = await prisma.contract.update({
    where: { id },
    data: {
      workerId,
      workerAcceptedAt: new Date(),
      status: "ACCEPTED",
    },
  });

  return res.json(contract);
};

export const markAttendance = async (req: Request, res: Response) => {
  const markedByUserId = req.auth!.userId;
  const { contractId, date, status, notes } = req.body;

  const attendance = await prisma.attendance.upsert({
    where: { contractId_date: { contractId, date: new Date(date) } },
    update: { status, notes, markedByUserId },
    create: { contractId, date: new Date(date), status, notes, markedByUserId },
  });

  return res.json(attendance);
};
