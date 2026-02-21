import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import { issueOtp, signToken } from "../services/auth.service";
import { UserRole } from "../types/auth";

export const requestOtp = async (req: Request, res: Response) => {
  const { phoneNumber, role } = req.body as { phoneNumber: string; role: UserRole };
  const { otp, expiresAt } = issueOtp();

  // OTP is generated server-side; production should route through SMS provider.
  const user = await prisma.user.upsert({
    where: { phoneNumber },
    update: { otpCode: otp, otpExpiresAt: expiresAt, role },
    create: { phoneNumber, role, otpCode: otp, otpExpiresAt: expiresAt },
  });

  return res.json({ message: "OTP issued", userId: user.id, debugOtp: otp });
};

export const verifyOtp = async (req: Request, res: Response) => {
  const { phoneNumber, otp } = req.body as { phoneNumber: string; otp: string };
  const user = await prisma.user.findUnique({ where: { phoneNumber } });

  if (!user || user.otpCode !== otp || !user.otpExpiresAt || user.otpExpiresAt < new Date()) {
    return res.status(400).json({ message: "Invalid or expired OTP" });
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { isPhoneVerified: true, otpCode: null, otpExpiresAt: null },
  });

  const token = signToken(user.id, user.role);
  return res.json({ token, role: user.role, userId: user.id });
};
