const ANTHROPIC_API_URL = "/.netlify/functions/anthropic";

export async function runAIAudit(text) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error(
      "Missing VITE_ANTHROPIC_API_KEY. Add it to your .env file."
    );
  }

  const response = await fetch(ANTHROPIC_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: `You are a cognitive bias expert trained in Kahneman's dual-process theory and Thaler's nudge framework. Analyze the following UX copy or survey text for cognitive biases.

Return ONLY valid JSON (no markdown, no preamble) in this exact format:
{
  "biasScore": <integer 0-100, higher = less biased>,
  "biases": [
    {
      "name": "<bias name>",
      "severity": "<high|medium|low>",
      "system": "<System 1|System 2>",
      "matched": "<the exact phrase that triggered this>",
      "explain": "<1-2 sentence explanation of why this is biased>",
      "fix": "<1 concrete rewrite suggestion>"
    }
  ]
}

Text to analyze:
"""
${text}
"""`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  const raw = data.content.map((c) => c.text || "").join("");
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}
