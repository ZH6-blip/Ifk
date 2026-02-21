import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { UserRole } from "../types/auth";

export const issueOtp = (): { otp: string; expiresAt: Date } => {
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
  return { otp, expiresAt };
};

export const signToken = (userId: string, role: UserRole) => {
  return jwt.sign({ userId, role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"],
  });
};
