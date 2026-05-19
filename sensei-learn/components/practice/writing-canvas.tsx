"use client";

import { useRef, useState } from "react";

const prompts = {
  hiragana: ["あ", "い", "う", "か", "き"],
  katakana: ["ア", "イ", "ウ", "カ", "キ"],
  kanji: ["一", "二", "三", "日", "本"],
} as const;

export function WritingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [script, setScript] = useState<keyof typeof prompts>("hiragana");
  const [prompt, setPrompt] = useState<string>(prompts.hiragana[0]);

  function getCtx() {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext("2d");
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    ctx.fillStyle = "#1a1a25";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#6366f1";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }

  function startDraw(e: React.PointerEvent) {
    const ctx = getCtx();
    if (!ctx) return;
    setDrawing(true);
    const rect = canvasRef.current!.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  }

  function draw(e: React.PointerEvent) {
    if (!drawing) return;
    const ctx = getCtx();
    if (!ctx) return;
    const rect = canvasRef.current!.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  }

  function endDraw() {
    setDrawing(false);
  }

  return (
  <>
      <div className="mb-4 flex flex-wrap gap-2">
        {(Object.keys(prompts) as (keyof typeof prompts)[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setScript(s);
              setPrompt(prompts[s][0]);
              clearCanvas();
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium capitalize ${
              script === s
                ? "btn-gradient text-white"
                : "border border-[var(--border-color)] text-[var(--text-secondary)]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {prompts[script].map((char) => (
          <button
            key={char}
            type="button"
            onClick={() => {
              setPrompt(char);
              clearCanvas();
            }}
            className={`rounded-xl px-4 py-2 text-2xl ${
              prompt === char
                ? "bg-indigo-500/20 text-white ring-1 ring-indigo-400"
                : "bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
            }`}
          >
            {char}
          </button>
        ))}
      </div>
      <p className="mb-2 text-center text-6xl font-bold">{prompt}</p>
      <canvas
        ref={(el) => {
          canvasRef.current = el;
          if (el && el.dataset.ready !== "1") {
            el.dataset.ready = "1";
            el.width = el.clientWidth;
            el.height = 320;
            clearCanvas();
          }
        }}
        className="w-full touch-none rounded-2xl border border-[var(--border-color)]"
        onPointerDown={startDraw}
        onPointerMove={draw}
        onPointerUp={endDraw}
        onPointerLeave={endDraw}
      />
      <button
        type="button"
        onClick={clearCanvas}
        className="mt-4 rounded-full border border-[var(--border-hover)] px-5 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-white"
      >
        Clear canvas
      </button>
    </>
  );
}
