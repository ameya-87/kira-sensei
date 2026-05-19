export const siteConfig = {
  name: "Kira Sensei",
  tagline: "Your AI language Kira Sensei",
  description:
    "Learn Japanese step by step with structured roadmaps, JLPT prep, writing practice, and a cultural AI tutor.",
  links: {
    dashboard: "/dashboard",
    learn: "/learn",
    tutor: "/tutor",
    writing: "/practice/writing",
    voice: "/practice/voice",
    exam: "/exam/jlpt/n5",
  },
} as const;

export const features = [
  {
    number: "01",
    title: "Structured roadmap",
    description:
      "Progress from hiragana to JLPT levels with theory, drills, and checkpoints—never wonder what to study next.",
    tags: ["Units", "Lessons", "Checkpoints"],
  },
  {
    number: "02",
    title: "AI cultural tutor",
    description:
      "Practice with a Japanese Kira Sensei persona: keigo hints, cultural context, and explanations at your level.",
    tags: ["Chat", "RAG", "JLPT-aware"],
  },
  {
    number: "03",
    title: "Writing & worksheets",
    description:
      "Train hiragana, katakana, and kanji on a writing canvas. Get AI-generated worksheets cached for review.",
    tags: ["Canvas", "KanjiVG", "Printable"],
  },
  {
    number: "04",
    title: "Voice conversation",
    description:
      "Speak in scenario-based dialogues, get grammar and pronunciation feedback, and review mistakes later.",
    tags: ["STT", "TTS", "Scenarios"],
  },
] as const;

export const languages = [
  {
    code: "ja",
    name: "Japanese",
    status: "available" as const,
    exam: "JLPT N5–N2",
    gradient: "from-red-600 via-rose-500 to-amber-400",
  },
  {
    code: "fr",
    name: "French",
    status: "soon" as const,
    exam: "DELF",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    code: "es",
    name: "Spanish",
    status: "soon" as const,
    exam: "DELE",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    code: "de",
    name: "German",
    status: "soon" as const,
    exam: "Goethe",
    gradient: "from-emerald-500 to-teal-600",
  },
] as const;
