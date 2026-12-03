import { handleSarkariSync } from "@/lib/scraper/syncRoute";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export function GET(request: Request) {
  return handleSarkariSync(request);
}

export function POST(request: Request) {
  return handleSarkariSync(request);
}
