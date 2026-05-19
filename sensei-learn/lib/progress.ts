import { prisma } from "@/lib/prisma";

const XP_PER_CORRECT = 10;

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function daysBetween(a: Date, b: Date) {
  const ms = startOfDay(a).getTime() - startOfDay(b).getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export async function recordExerciseAttempt(
  userId: string,
  exerciseId: string,
  answer: string,
  isCorrect: boolean,
  skill: string,
) {
  const now = new Date();

  await prisma.userAttempt.create({
    data: { userId, exerciseId, answer, isCorrect },
  });

  if (!isCorrect) {
    await prisma.mistakeLog.create({
      data: {
        userId,
        skill,
        detail: answer,
        source: "lesson",
      },
    });
  }

  const profile = await prisma.userProfile.findUnique({ where: { userId } });
  if (!profile) return;

  let streak = profile.streak;
  if (profile.lastStudyAt) {
    const gap = daysBetween(now, profile.lastStudyAt);
    if (gap === 0) {
      // same day
    } else if (gap === 1) {
      streak += 1;
    } else {
      streak = 1;
    }
  } else {
    streak = 1;
  }

  await prisma.userProfile.update({
    where: { userId },
    data: {
      streak,
      lastStudyAt: now,
      xp: profile.xp + (isCorrect ? XP_PER_CORRECT : 0),
    },
  });
}
