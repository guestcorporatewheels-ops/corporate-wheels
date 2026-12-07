export interface KieMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

/**
 * Minimal client for kie.ai's OpenAI-compatible chat completions API.
 * Each model is served from its own route and the model is chosen by the URL, e.g.
 * https://api.kie.ai/gemini-3-8-flash-openai/v1/chat/completions
 * (the old /gemini-2.5-flash/ route was retired by kie.ai in 2026 — "The channel is not supported").
 */
export async function kieChatCompletion(
  messages: KieMessage[],
  opts?: { temperature?: number },
): Promise<string> {
  const apiKey = process.env.KIE_API_KEY;
  if (!apiKey) {
    throw new Error("KIE_API_KEY is not configured");
  }
  // Ignore a stale KIE_MODEL_ROUTE (e.g. "gemini-2.5-flash") left in the hosting settings:
  // only "-openai" routes speak the chat-completions format.
  const configured = process.env.KIE_MODEL_ROUTE ?? "";
  const modelRoute = configured.endsWith("-openai") ? configured : "gemini-3-8-flash-openai";
  const url = `https://api.kie.ai/${modelRoute}/v1/chat/completions`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      temperature: opts?.temperature ?? 0.4,
      // Short concierge answers don't need extended thinking; keeps replies fast and cheap.
      reasoning_effort: "low",
      messages: messages.map((m) => ({
        role: m.role,
        content: [{ type: "text", text: m.content }],
      })),
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`kie.ai request failed (${res.status}): ${text.slice(0, 500)}`);
  }

  const data = (await res.json()) as {
    code?: number;
    msg?: string;
    choices?: { message?: { content?: unknown } }[];
  };
  // kie.ai reports errors as HTTP 200 with a non-200 "code" and no choices.
  if (!data.choices && data.code && data.code !== 200) {
    throw new Error(`kie.ai error ${data.code}: ${data.msg ?? "unknown"}`);
  }
  const content = data.choices?.[0]?.message?.content;

  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) =>
        part && typeof part === "object" && "text" in part
          ? String((part as { text?: unknown }).text ?? "")
          : "",
      )
      .join("")
      .trim();
  }
  return "";
}
