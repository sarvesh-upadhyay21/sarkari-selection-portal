import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import PostDetail from "@/models/PostDetail";
import { getActiveSarkariSnapshot } from "@/lib/scraper/sarkariCrawler";
import { getItemSlug } from "@/lib/typingData";

export const dynamic = "force-dynamic";

export interface CalendarEventItem {
  slug: string;
  title: string;
  boardName: string;
  type: "last-date" | "admit-card" | "exam-date" | "result";
  dateLabel: string;
  dateValue: string;
}

function classifyDateLabel(label: string): CalendarEventItem["type"] {
  const lower = label.toLowerCase();
  if (/last\s*date|apply\s*last|closing/i.test(lower)) return "last-date";
  if (/admit\s*card|hall\s*ticket/i.test(lower)) return "admit-card";
  if (/result|merit/i.test(lower)) return "result";
  return "exam-date";
}

export async function GET() {
  try {
    const events: CalendarEventItem[] = [];
    const seen = new Set<string>();

    const db = await connectToDatabase();
    if (db) {
      const details = await PostDetail.find({})
        .sort({ updatedAt: -1 })
        .limit(40)
        .select("slug boardName postTitle importantDates")
        .lean();

      for (const detail of details) {
        if (!Array.isArray(detail.importantDates)) continue;
        for (const d of detail.importantDates) {
          if (!d?.label || !d?.value) continue;
          if (/last|exam|admit|result/i.test(d.label)) {
            const type = classifyDateLabel(d.label);
            const key = `${detail.slug}-${type}-${d.label}`;
            if (!seen.has(key)) {
              seen.add(key);
              events.push({
                slug: detail.slug,
                title: detail.postTitle,
                boardName: detail.boardName || "Recruitment Update",
                type,
                dateLabel: d.label,
                dateValue: d.value,
              });
            }
          }
        }
      }
    }

    // Supplement with live snapshot entries so the calendar is always populated
    const { snapshot } = await getActiveSarkariSnapshot();
    const cats = snapshot?.categories;
    const addSnapshotItems = (
      items: typeof cats.latestJob | undefined,
      type: CalendarEventItem["type"],
      defaultLabel: string,
      defaultValue: string
    ) => {
      if (!items) return;
      for (const item of items.slice(0, 12)) {
        const slug = getItemSlug(item);
        const alreadyHasType = events.some((e) => e.slug === slug && e.type === type);
        if (!alreadyHasType) {
          events.push({
            slug,
            title: item.title,
            boardName: "Sarkari Selection Live",
            type,
            dateLabel: defaultLabel,
            dateValue: item.date || defaultValue,
          });
        }
      }
    };

    addSnapshotItems(cats?.latestJob, "last-date", "Application Active", "Check Notification");
    addSnapshotItems(cats?.admitCard, "admit-card", "Admit Card Status", "Available Now");
    addSnapshotItems(cats?.result, "result", "Result Status", "Declared");

    return NextResponse.json({
      success: true,
      events,
      syncedAt: snapshot?.fetchedAt || new Date().toISOString(),
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to load exam calendar";
    return NextResponse.json({ success: false, error: message, events: [] }, { status: 500 });
  }
}
