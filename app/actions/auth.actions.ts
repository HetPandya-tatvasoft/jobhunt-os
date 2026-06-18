"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { validateUser } from "../lib/auth";
import { createSessionToken, destroySession } from "../lib/session";
import { LoginSchema } from "../lib/validations/auth";
import { ActionResponse } from "../types/action";
import { LoginResponseUser } from "../types/auth";

export async function login(
  formData: FormData
): Promise<ActionResponse<LoginResponseUser>> {
  const validatedFields = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Please correct the errors in the form.",
      validationErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;

  const user = await validateUser(email, password);

  if (!user) {
    return {
      success: false,
      error: "Invalid Credentials",
    };
  }

  const token = await createSessionToken(user.id);

  const cookieStore = await cookies();

  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  const userData: LoginResponseUser = {
    email: user.email,
    id: user.id,
    name: user.name,
  };

  //   redirect("/dashboard");
  return {
    success: true,
    data: userData,
    message: "Login Successful",
  };
}

export async function logout() {
  await destroySession();

  redirect("/login");
}
