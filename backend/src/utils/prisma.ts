import { PrismaClient } from "@prisma/client";

// Typed as any to keep scaffold buildable before prisma generate/migrate is run in target infra.
export const prisma: any = new PrismaClient();
