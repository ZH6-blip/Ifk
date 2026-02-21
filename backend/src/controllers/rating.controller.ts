import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const createRating = async (req: Request, res: Response) => {
  const givenByUserId = req.auth!.userId;
  const rating = await prisma.rating.create({
    data: {
      ...req.body,
      givenByUserId,
    },
  });

  return res.status(201).json(rating);
};
