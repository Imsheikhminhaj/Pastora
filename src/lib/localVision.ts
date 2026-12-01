"use client";

import type { MobileNet } from "@tensorflow-models/mobilenet";

type VectorEntry = {
  id: string;
  q: number[];
};

type VectorIndex = {
  model: string;
  dim: number;
  items: VectorEntry[];
};

const MATCH_THRESHOLD = 0.48;

let modelPromise: Promise<MobileNet> | null = null;
let indexPromise: Promise<VectorIndex> | null = null;

async function getModel(): Promise<MobileNet> {
  if (!modelPromise) {
    modelPromise = (async () => {
      const tf = await import("@tensorflow/tfjs");
      await tf.ready();
      const mobilenet = await import("@tensorflow-models/mobilenet");
      return mobilenet.load({ version: 2, alpha: 0.5 });
    })();
  }
  return modelPromise;
}

async function getVectorIndex(): Promise<VectorIndex> {
  if (!indexPromise) {
    indexPromise = fetch("/data/exhibit-vectors.json").then((res) => {
      if (!res.ok) throw new Error("Could not load exhibit vectors");
      return res.json() as Promise<VectorIndex>;
    });
  }
  return indexPromise;
}

function loadImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to decode image"));
    img.src = dataUrl;
  });
}

function cosineDot(unitVec: number[], scaledIntVec: number[]): number {
  let sum = 0;
  const len = Math.min(unitVec.length, scaledIntVec.length);
  for (let i = 0; i < len; i++) {
    sum += unitVec[i] * (scaledIntVec[i] / 1000);
  }
  return sum;
}

export type LocalVisionMatch = {
  exhibitId: string | null;
  confidence: number;
  reason: string;
};

export async function identifyWithFreeLocalAI(
  imageDataUrl: string,
  onStatus?: (msg: string) => void,
): Promise<LocalVisionMatch> {
  onStatus?.("Loading Free On-Device AI…");
  const [model, index, img] = await Promise.all([
    getModel(),
    getVectorIndex(),
    loadImage(imageDataUrl),
  ]);

  onStatus?.("Analyzing visual features locally…");
  const embedding = model.infer(img, true);
  const raw = Array.from(await embedding.data());
  embedding.dispose();

  const norm = Math.hypot(...raw) || 1;
  const unitVec = raw.map((v) => v / norm);

  let bestId: string | null = null;
  let bestScore = 0;

  for (const entry of index.items) {
    const score = cosineDot(unitVec, entry.q);
    if (score > bestScore) {
      bestScore = score;
      bestId = entry.id;
    }
  }

  if (!bestId || bestScore < MATCH_THRESHOLD) {
    return {
      exhibitId: null,
      confidence: bestScore,
      reason: "No supported exhibit clearly recognized — frame the artifact closer or pick below.",
    };
  }

  return {
    exhibitId: bestId,
    confidence: Math.min(0.99, bestScore),
    reason: "Matched locally via Free On-Device Vision AI (no API key required).",
  };
}
