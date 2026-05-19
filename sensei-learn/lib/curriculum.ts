import { prisma } from "@/lib/prisma";

export async function getN5Roadmap() {
  try {
    return await prisma.roadmap.findFirst({
      where: { level: "N5" },
      include: {
        units: {
          orderBy: { order: "asc" },
          include: {
            lessons: { orderBy: { order: "asc" } },
          },
        },
      },
    });
  } catch {
    return null;
  }
}

export async function getLessonBySlug(slug: string) {
  try {
    return await prisma.lesson.findFirst({
      where: { slug },
      include: {
        unit: { include: { roadmap: true } },
        contents: true,
        exercises: true,
      },
    });
  } catch {
    return null;
  }
}

export async function getUserDashboard(userId: string) {
  const profile = await prisma.userProfile.findUnique({ where: { userId } });
  const attempts = await prisma.userAttempt.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { exercise: { include: { lesson: true } } },
  });
  const correctCount = await prisma.userAttempt.count({
    where: { userId, isCorrect: true },
  });
  return { profile, attempts, correctCount };
}
