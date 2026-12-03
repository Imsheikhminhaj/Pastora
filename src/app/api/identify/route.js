import { NextResponse } from "next/server";
import { EXHIBITS } from "@/data/exhibits";
const GEMINI_MODELS = [
    "gemini-3-flash-preview",
    "gemini-3.8-flash",
    "gemini-3.5-flash",
    "gemini-flash-latest",
];
async function callGeminiModel(model, apiKey, prompt, mimeType, base64Data) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
        const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            { text: prompt },
                            { inline_data: { mime_type: mimeType, data: base64Data } },
                        ],
                    },
                ],
                generationConfig: {
                    responseMimeType: "application/json",
                    temperature: 0.1,
                },
            }),
        });
        if (!res.ok)
            return { ok: false, status: res.status };
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
        const parsed = JSON.parse(rawText);
        return { ok: true, parsed };
    }
    catch {
        return { ok: false, status: 500 };
    }
}
export async function POST(request) {
    let body;
    try {
        body = await request.json();
    }
    catch {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }
    if (typeof body.imageBase64 !== "string" || body.imageBase64.length < 32) {
        return NextResponse.json({ error: "Missing imageBase64" }, { status: 400 });
    }
    if (body.imageBase64.length > 6_000_000) {
        return NextResponse.json({ error: "Image payload too large" }, { status: 413 });
    }
    const mimeMatch = body.imageBase64.match(/^data:(image\/[\w+.-]+);base64,/);
    const mimeType = mimeMatch?.[1] ?? "image/jpeg";
    const base64Data = body.imageBase64.replace(/^data:image\/[\w+.-]+;base64,/, "");
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
        return NextResponse.json({
            mode: "fallback",
            reason: "Cloud Vision key not configured — switching to Free On-Device AI.",
        });
    }
    const catalog = EXHIBITS.map((e) => ({
        id: e.id,
        title: e.title,
        hints: e.recognitionHints,
    }));
    const prompt = [
        "You are a museum exhibit recognizer. Look at the photo and match it to one of the supported exhibits below.",
        'Return strict JSON: {"exhibitId": string | null, "confidence": number, "reason": string}.',
        "Set exhibitId to null if the image does not clearly match any supported exhibit.",
        `Supported exhibits: ${JSON.stringify(catalog)}`,
    ].join("\n");
    let lastStatus = 503;
    for (const model of GEMINI_MODELS) {
        const attempt = await callGeminiModel(model, apiKey, prompt, mimeType, base64Data);
        if (attempt.ok) {
            const matched = EXHIBITS.find((e) => e.id === attempt.parsed.exhibitId);
            return NextResponse.json({
                mode: "live",
                model,
                exhibitId: matched ? matched.id : null,
                confidence: typeof attempt.parsed.confidence === "number" ? attempt.parsed.confidence : 0,
                reason: attempt.parsed.reason ??
                    (matched ? "Visual match found." : "No supported exhibit detected."),
            });
        }
        lastStatus = attempt.status;
    }
    // Never block scanning on upstream Gemini 404/429/503 — fall back to free local vision
    return NextResponse.json({
        mode: "fallback",
        reason: `Cloud Vision unavailable (${lastStatus}) — using Free On-Device AI.`,
    });
}
