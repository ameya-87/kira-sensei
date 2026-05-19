import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = body.email?.toString().trim().toLowerCase();
    const password = body.password?.toString();
    const name = body.name?.toString().trim() || null;
    const targetLevel = body.targetLevel?.toString() || "N5";

    if (!email || !password || password.length < 6) {
      return NextResponse.json(
        { error: "Email and password (min 6 characters) are required." },
        { status: 400 },
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash,
        profile: {
          create: { targetLevel },
        },
      },
    });

    return NextResponse.json({ id: user.id, email: user.email }, { status: 201 });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Registration failed. Is the database running?" },
      { status: 500 },
    );
  }
}
