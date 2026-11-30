import { NextResponse } from "next/server";
import { EXHIBITS } from "@/data/exhibits";

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export async function POST(request: Request) {
  let body: { imageBase64?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (typeof body.imageBase64 !== "string" || body.imageBase64.length < 32) {
    return NextResponse.json({ error: "Missing imageBase64" }, { status: 400 });
  }

  if (body.imageBase64.length > 6_000_000) {
    return NextResponse.json({ error: "Image payload too large" }, { status: 413 });
  }

  const base64Data = body.imageBase64.replace(/^data:image\/\w+;base64,/, "");
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      mode: "demo",
      exhibitId: EXHIBITS[0].id,
      confidence: 0.94,
      reason: "Demo recognition active — set GEMINI_API_KEY for live Vision AI.",
    });
  }

  const catalog = EXHIBITS.map((e) => ({
    id: e.id,
    title: e.title,
    hints: e.recognitionHints,
  }));

  const prompt = [
    "You are a museum exhibit recognizer. Look at the photo and match it to one of the supported exhibits below.",
    "Return strict JSON: {\"exhibitId\": string | null, \"confidence\": number, \"reason\": string}.",
    "Set exhibitId to null if the image does not clearly match any supported exhibit.",
    `Supported exhibits: ${JSON.stringify(catalog)}`,
  ].join("\n");

  const res = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            { inline_data: { mime_type: "image/jpeg", data: base64Data } },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    }),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: `Vision API error (${res.status})` },
      { status: 502 },
    );
  }

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";

  try {
    const parsed = JSON.parse(rawText) as {
      exhibitId?: string | null;
      confidence?: number;
      reason?: string;
    };
    const matched = EXHIBITS.find((e) => e.id === parsed.exhibitId);
    return NextResponse.json({
      mode: "live",
      exhibitId: matched ? matched.id : null,
      confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0,
      reason: parsed.reason ?? (matched ? "Visual match found." : "No supported exhibit detected."),
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected response format from Vision API" },
      { status: 502 },
    );
  }
}
