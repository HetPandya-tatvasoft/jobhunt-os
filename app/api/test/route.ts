import { validateUser } from "@/app/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await validateUser("het.pandya2110@gmail.com", "Het@1234");

  return NextResponse.json({
    success: !!user,
  });
}
