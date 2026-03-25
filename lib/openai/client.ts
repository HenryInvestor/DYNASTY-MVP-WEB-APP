type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export async function openaiJson<T extends JsonValue>(
  params: {
    model?: string;
    system: string;
    user: string;
    // MVP: expect OpenAI to respond with a JSON object string.
    // Later you can upgrade to function calling / structured outputs.
    maxTokens?: number;
  }
): Promise<T> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing OPENAI_API_KEY");
  }

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: params.model ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: params.system },
        { role: "user", content: params.user }
      ],
      temperature: 0.3,
      max_tokens: params.maxTokens ?? 800,
      response_format: { type: "json_object" }
    })
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`OpenAI error: ${res.status} ${text}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string") {
    throw new Error("OpenAI response missing JSON content");
  }

  return JSON.parse(content) as T;
}

