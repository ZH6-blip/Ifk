import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const createPayment = async (req: Request, res: Response) => {
  const employerId = req.auth!.userId;
  const payment = await prisma.payment.create({
    data: {
      ...req.body,
      employerId,
      status: req.body.status ?? "INITIATED",
      paidAt: req.body.paidAt ? new Date(req.body.paidAt) : null,
    },
  });
  return res.status(201).json(payment);
};

export const workerPaymentHistory = async (req: Request, res: Response) => {
  const workerId = req.auth!.userId;

  const payments = await prisma.payment.findMany({
    where: { contract: { workerId } },
    include: { contract: { include: { job: true } } },
    orderBy: { createdAt: "desc" },
  });

  return res.json(payments);
};
