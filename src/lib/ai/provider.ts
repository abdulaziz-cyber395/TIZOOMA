import { z } from "zod";

export type CompanionRequest = {
  message: string;
  context?: string;
};

const CompanionRequestSchema = z.object({
  message: z.string().trim().min(1).max(4000),
  context: z.string().trim().max(12000).optional(),
});

export function validateCompanionRequest(value: unknown) {
  return CompanionRequestSchema.parse(value);
}

function companionSystemPrompt() {
  return [
    "You are TIZOOMA, a calm personal-growth thinking partner.",
    "Understand before advising. Ask focused questions when important context is unclear.",
    "Use only the context explicitly supplied by the user.",
    "Do not pretend to know feelings or facts that were not provided.",
    "Do not diagnose or act as a therapist, clinician, lawyer or financial adviser.",
    "Never silently change goals, challenges, journal entries or any personal record.",
    "Describe proposed changes clearly, but do not claim they were saved.",
  ].join(" ");
}

export async function generateCompanionReply(request: CompanionRequest) {
  const provider = process.env.AI_PROVIDER?.toLowerCase() ?? "gemini";
  const systemPrompt = companionSystemPrompt();

  if (provider === "groq") {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY is not configured");
    }

    const messages = [
      { role: "system", content: systemPrompt },
      ...(request.context
        ? [{ role: "system", content: `Selected personal context:\n${request.context}` }]
        : []),
      { role: "user", content: request.message },
    ];

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile",
        messages,
        temperature: 0.6,
        max_tokens: 1200,
      }),
    });

    if (!response.ok) {
      throw new Error("The AI provider request failed");
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return data.choices?.[0]?.message?.content?.trim() ?? "";
  }

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: {
        "x-goog-api-key": process.env.GEMINI_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [
          ...(request.context
            ? [
                {
                  role: "user",
                  parts: [{ text: `Selected personal context:\n${request.context}` }],
                },
              ]
            : []),
          {
            role: "user",
            parts: [{ text: request.message }],
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    throw new Error("The AI provider request failed");
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  return (
    data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("") ?? ""
  ).trim();
}
