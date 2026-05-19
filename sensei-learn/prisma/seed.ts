import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type LessonSeed = {
  slug: string;
  title: string;
  order: number;
  objectives: string[];
  theory: string;
  exercise: {
    id: string;
    prompt: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  };
};

const unit1Lessons: LessonSeed[] = [
  {
    slug: "a-row",
    title: "あ row (a, i, u, e, o)",
    order: 1,
    objectives: ["Read あいうえお", "Pronounce short vowels"],
    theory:
      "Japanese has five vowels: あ (a), い (i), う (u), え (e), お (o). Each hiragana is one mora.",
    exercise: {
      id: "a-row-ex-1",
      prompt: "Which hiragana is 'i'?",
      options: ["あ", "い", "う", "え"],
      correctAnswer: "い",
      explanation: "い is the vowel 'i'.",
    },
  },
  {
    slug: "ka-row",
    title: "か row",
    order: 2,
    objectives: ["Read かきくけこ"],
    theory: "The か row adds K: か ka, き ki, く ku, け ke, こ ko.",
    exercise: {
      id: "ka-row-ex-1",
      prompt: "Which hiragana is 'ku'?",
      options: ["か", "き", "く", "け"],
      correctAnswer: "く",
      explanation: "く = ku.",
    },
  },
];

const unit2Lessons: LessonSeed[] = [
  {
    slug: "katakana-intro",
    title: "Katakana introduction",
    order: 1,
    objectives: ["Read アイウエオ"],
    theory:
      "Katakana is used for loanwords. ア a, イ i, ウ u, エ e, オ o mirror hiragana sounds.",
    exercise: {
      id: "katakana-ex-1",
      prompt: "Katakana for 'a'?",
      options: ["ア", "イ", "ウ", "エ"],
      correctAnswer: "ア",
      explanation: "ア = a.",
    },
  },
];

const unit3Lessons: LessonSeed[] = [
  {
    slug: "desu",
    title: "です — polite copula",
    order: 1,
    objectives: ["Use です in polite sentences"],
    theory:
      "です follows nouns/adjectives in polite speech. Negative polite: ではありません.",
    exercise: {
      id: "desu-ex-1",
      prompt: "Polite negative of です?",
      options: ["です", "ではありません", "だ", "じゃない"],
      correctAnswer: "ではありません",
      explanation: "Formal negative copula.",
    },
  },
];

async function seedUnit(
  roadmapId: string,
  unitId: string,
  unitTitle: string,
  unitOrder: number,
  lessons: LessonSeed[],
) {
  const unit = await prisma.unit.upsert({
    where: { id: unitId },
    update: { title: unitTitle, order: unitOrder },
    create: { id: unitId, roadmapId, title: unitTitle, order: unitOrder },
  });

  for (const L of lessons) {
    const lesson = await prisma.lesson.upsert({
      where: { unitId_slug: { unitId: unit.id, slug: L.slug } },
      update: {
        title: L.title,
        order: L.order,
        objectives: L.objectives,
      },
      create: {
        unitId: unit.id,
        title: L.title,
        slug: L.slug,
        order: L.order,
        objectives: L.objectives,
      },
    });

    await prisma.lessonContent.upsert({
      where: { id: `${L.slug}-theory` },
      update: { body: L.theory },
      create: {
        id: `${L.slug}-theory`,
        lessonId: lesson.id,
        type: "theory",
        body: L.theory,
      },
    });

    await prisma.exercise.upsert({
      where: { id: L.exercise.id },
      update: {
        prompt: L.exercise.prompt,
        options: L.exercise.options,
        correctAnswer: L.exercise.correctAnswer,
        explanation: L.exercise.explanation,
      },
      create: {
        id: L.exercise.id,
        lessonId: lesson.id,
        type: "mcq",
        prompt: L.exercise.prompt,
        options: L.exercise.options,
        correctAnswer: L.exercise.correctAnswer,
        explanation: L.exercise.explanation,
      },
    });
  }
}

async function main() {
  const ja = await prisma.language.upsert({
    where: { code: "ja" },
    update: {},
    create: { code: "ja", name: "Japanese" },
  });

  const roadmap = await prisma.roadmap.upsert({
    where: { id: "n5-roadmap-seed" },
    update: {},
    create: {
      id: "n5-roadmap-seed",
      languageId: ja.id,
      title: "JLPT N5 Foundation",
      level: "N5",
    },
  });

  await seedUnit(roadmap.id, "n5-unit-1", "Hiragana", 1, unit1Lessons);
  await seedUnit(roadmap.id, "n5-unit-2", "Katakana", 2, unit2Lessons);
  await seedUnit(roadmap.id, "n5-unit-3", "Basic grammar", 3, unit3Lessons);

  console.log("Seed complete: N5 roadmap with 4 lessons");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
