import { auth } from "@/auth";
import { recordExerciseAttempt } from "@/lib/progress";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  try {
    const { exerciseId, answer } = await req.json();
    if (!exerciseId || answer === undefined) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const exercise = await prisma.exercise.findUnique({
      where: { id: exerciseId },
      include: { lesson: true },
    });
    if (!exercise) {
      return NextResponse.json({ error: "Exercise not found" }, { status: 404 });
    }

    const normalized = answer.toString().trim();
    const isCorrect = normalized === exercise.correctAnswer.trim();

    await recordExerciseAttempt(
      session.user.id,
      exercise.id,
      normalized,
      isCorrect,
      exercise.lesson.slug,
    );

    return NextResponse.json({
      isCorrect,
      correctAnswer: exercise.correctAnswer,
      explanation: exercise.explanation,
    });
  } catch (error) {
    console.error("Submit error:", error);
    return NextResponse.json({ error: "Could not save attempt" }, { status: 500 });
  }
}
