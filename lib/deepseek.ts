import "server-only";
import type { DreamAnalysis } from "@/lib/types";

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";

export const DREAM_ANALYSIS_SYSTEM_PROMPT = `你是一名温和、克制、专业的梦境分析助手。
请基于用户输入的梦境内容生成分析。
不要做医学诊断。
不要夸大心理问题。
不要恐吓用户。
summary 必须为 50 字以内的梦境摘要。
emotions 必须是情绪标签数组。
keywords 必须是关键词数组。
insight 必须是 100 字以内的温和洞察。
suggestion 必须是一句记录或自我觉察建议。
输出必须是严格 JSON，不要 Markdown，不要解释文字。

JSON 格式：
{
  "summary": "",
  "emotions": [],
  "keywords": [],
  "insight": "",
  "suggestion": ""
}`;

function limit(value: string, length: number) {
  return Array.from(value.trim()).slice(0, length).join("");
}

function stringArray(value: unknown, field: string) {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) {
    throw new Error(`DeepSeek returned an invalid ${field} field`);
  }
  return value.map((item) => item.trim()).filter(Boolean).slice(0, 12);
}

function parseAnalysis(content: string): DreamAnalysis {
  const parsed: unknown = JSON.parse(content);
  if (!parsed || typeof parsed !== "object") throw new Error("DeepSeek returned invalid JSON");

  const result = parsed as Record<string, unknown>;
  if (
    typeof result.summary !== "string" ||
    typeof result.insight !== "string" ||
    typeof result.suggestion !== "string"
  ) {
    throw new Error("DeepSeek returned incomplete analysis");
  }

  return {
    summary: limit(result.summary, 50),
    emotions: stringArray(result.emotions, "emotions"),
    keywords: stringArray(result.keywords, "keywords"),
    insight: limit(result.insight, 100),
    suggestion: result.suggestion.trim()
  };
}

export async function analyzeDream(content: string): Promise<DreamAnalysis> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) throw new Error("DEEPSEEK_API_KEY is not configured");

  const response = await fetch(DEEPSEEK_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: DREAM_ANALYSIS_SYSTEM_PROMPT },
        { role: "user", content }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
      max_tokens: 500,
      stream: false
    }),
    signal: AbortSignal.timeout(45_000),
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`DeepSeek request failed (${response.status})`);
  }

  const body = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const result = body.choices?.[0]?.message?.content;
  if (!result) throw new Error("DeepSeek returned an empty response");
  return parseAnalysis(result);
}
