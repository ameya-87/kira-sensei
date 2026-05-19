const JA_TUTOR_SYSTEM = `You are Kira Sensei, a warm Japanese language tutor with cultural depth.
- Target JLPT level is provided by the user (default N5).
- Explain grammar clearly with short examples in Japanese + romaji + English.
- Add brief cultural notes when relevant (politeness, context).
- Correct mistakes gently: show the fix, why, and one mini practice prompt.
- Keep answers concise unless the learner asks for detail.`;

function fallbackResponse(message: string, level: string) {
  return `（デモモード）Ollama is not reachable. You asked at ${level} level:

"${message}"

To enable live AI: install Ollama, run \`ollama pull qwen2.5:7b\`, and set OLLAMA_BASE_URL=http://localhost:11434 in .env.local.`;
}

type ChatMessage = { role: string; content: string };

async function chatWithOllama(
  baseUrl: string,
  model: string,
  system: string,
  messages: ChatMessage[],
) {
  const res = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      stream: false,
      messages: [{ role: "system", content: system }, ...messages],
    }),
    signal: AbortSignal.timeout(120_000),
  });

  if (!res.ok) throw new Error(`Ollama error: ${res.status}`);
  const data = (await res.json()) as { message?: { content?: string } };
  const text = data.message?.content?.trim();
  if (!text) throw new Error("Empty Ollama response");
  return text;
}

export async function POST(req: Request) {
  const { messages, level = "N5" } = await req.json();
  const lastUser = [...messages].reverse().find((m: ChatMessage) => m.role === "user");
  const userText = lastUser?.content ?? "";

  const baseUrl = process.env.OLLAMA_BASE_URL ?? "http://localhost:11434";
  const model = process.env.OLLAMA_MODEL ?? "qwen2.5:7b";
  const system = `${JA_TUTOR_SYSTEM}\n\nLearner JLPT target: ${level}.`;

  try {
    const tagsRes = await fetch(`${baseUrl}/api/tags`, { signal: AbortSignal.timeout(3000) });
    if (!tagsRes.ok) throw new Error("Ollama unavailable");

    const reply = await chatWithOllama(baseUrl, model, system, messages);
    return Response.json({ reply, offline: false });
  } catch {
    return Response.json({
      reply: fallbackResponse(userText, level),
      offline: true,
    });
  }
}
