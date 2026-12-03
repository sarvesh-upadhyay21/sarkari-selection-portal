import { NextResponse } from "next/server";
import { runRollingSarkariSync } from "@/lib/scraper/sarkariCrawler";

export async function handleSarkariSync(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorized =
    process.env.NODE_ENV !== "production" ||
    Boolean(secret && request.headers.get("authorization") === `Bearer ${secret}`);

  if (!authorized) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const snapshot = await runRollingSarkariSync({
      requirePersistentStorage: process.env.NODE_ENV === "production",
    });
    return NextResponse.json({
      success: true,
      message: `Synced live Sarkari Selection updates (v${snapshot.version}). Retained latest 3 versions in MongoDB.`,
      snapshot,
    });
  } catch (error: unknown) {
    console.error("[Sarkari sync] Error:", error);
    const message = error instanceof Error ? error.message : "Failed to sync live Sarkari Selection updates";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
