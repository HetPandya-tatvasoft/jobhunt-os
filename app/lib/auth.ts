import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

export async function validateUser(email: string, password: string) {
  const user = await prisma.users.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    return null;
  }

  const isValidPassword = await bcrypt.compare(password, user.password_hash);

  if (!isValidPassword) {
    return null;
  }

  return user;
}


