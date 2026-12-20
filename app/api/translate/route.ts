import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function detectScriptSource(text: string): string {
  if (/[\u0900-\u097F]/.test(text)) return "hi"; // Devanagari
  if (/[\u0A00-\u0A7F]/.test(text)) return "pa"; // Gurmukhi
  if (/[\u0980-\u09FF]/.test(text)) return "bn"; // Bengali
  if (/[\u0A80-\u0AFF]/.test(text)) return "gu"; // Gujarati
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta"; // Tamil
  if (/[\u0C00-\u0C7F]/.test(text)) return "te"; // Telugu
  if (/[\u0600-\u06FF]/.test(text)) return "ur"; // Arabic/Urdu
  return "en";
}

async function tryGoogleTranslate(text: string, source: string, target: string): Promise<string | null> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
      source
    )}&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, {
      cache: "no-store",
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map((chunk: [string]) => chunk?.[0] || "").join("")
      : "";
    return translated || null;
  } catch {
    return null;
  }
}

async function tryMyMemory(text: string, source: string, target: string): Promise<string | null> {
  try {
    const sl = source === "auto" ? detectScriptSource(text) : source;
    if (sl === target) return text;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(
      `${sl}|${target}`
    )}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    const translated = data?.responseData?.translatedText;
    if (typeof translated === "string" && translated.trim() && data?.responseStatus !== 429) {
      return translated;
    }
    return null;
  } catch {
    return null;
  }
}

async function tryLingva(text: string, source: string, target: string): Promise<string | null> {
  try {
    const sl = source === "auto" ? "auto" : source;
    const url = `https://lingva.ml/api/v1/${encodeURIComponent(sl)}/${encodeURIComponent(target)}/${encodeURIComponent(
      text
    )}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data?.translation === "string" && data.translation.trim() ? data.translation : null;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = typeof body?.text === "string" ? body.text.trim() : "";
    const source = typeof body?.source === "string" && body.source ? body.source : "auto";
    const target = typeof body?.target === "string" && body.target ? body.target : "hi";

    if (!text) {
      return NextResponse.json({ success: false, error: "Please enter text to translate." }, { status: 400 });
    }

    const translatedText =
      (await tryGoogleTranslate(text, source, target)) ??
      (await tryMyMemory(text, source, target)) ??
      (await tryLingva(text, source, target));

    if (!translatedText) {
      return NextResponse.json(
        { success: false, error: "Translation service is busy right now. Please try again in a moment." },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      translatedText,
      detectedSource: source === "auto" ? detectScriptSource(text) : source,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Translation failed. Please try again." },
      { status: 500 }
    );
  }
}
