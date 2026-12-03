import type { PortalDataResponse } from "@/lib/typingData";

const UPDATES_STORAGE_KEY = "rv_sarkari_updates_cache_v1";
const POST_STORAGE_PREFIX = "rv_post_detail_cache_v1:";
const REVALIDATE_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

interface CachedUpdatesEntry {
  data: PortalDataResponse;
  fetchedAt: number;
  signature: string;
}

let memoryUpdatesCache: CachedUpdatesEntry | null = null;
let inflightUpdatesPromise: Promise<PortalDataResponse | null> | null = null;

const memoryPostCache = new Map<string, { detail: unknown; fetchedAt: number }>();
const inflightPostPromises = new Map<string, Promise<{ success: boolean; detail?: unknown; error?: string }>>();

function buildUpdatesSignature(data: PortalDataResponse): string {
  const syncedAt = (data.snapshot as { syncedAt?: string } | undefined)?.syncedAt ?? "";
  const versionsKey = JSON.stringify(data.versions ?? []);
  const hotCount = data.snapshot?.hotUpdates?.length ?? 0;
  return `${syncedAt}|${versionsKey}|${hotCount}`;
}

export function getCachedSarkariUpdates(): PortalDataResponse | null {
  if (memoryUpdatesCache) {
    return memoryUpdatesCache.data;
  }
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(UPDATES_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedUpdatesEntry;
    if (parsed?.data?.success) {
      memoryUpdatesCache = parsed;
      return parsed.data;
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function saveSarkariUpdatesCache(data: PortalDataResponse): void {
  const entry: CachedUpdatesEntry = {
    data,
    fetchedAt: Date.now(),
    signature: buildUpdatesSignature(data),
  };
  memoryUpdatesCache = entry;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(UPDATES_STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage quota errors
    }
  }
}

export async function fetchSarkariUpdatesCached(options?: { force?: boolean }): Promise<{
  data: PortalDataResponse | null;
  changed: boolean;
}> {
  const existing = memoryUpdatesCache ?? (getCachedSarkariUpdates() ? memoryUpdatesCache : null);
  const isFresh = existing && Date.now() - existing.fetchedAt < REVALIDATE_INTERVAL_MS;

  if (!options?.force && isFresh && existing) {
    return { data: existing.data, changed: false };
  }

  if (!inflightUpdatesPromise) {
    inflightUpdatesPromise = fetch("/api/sarkari-updates")
      .then((res) => res.json())
      .then((json: PortalDataResponse) => (json?.success ? json : null))
      .catch(() => null)
      .finally(() => {
        inflightUpdatesPromise = null;
      });
  }

  const freshData = await inflightUpdatesPromise;
  if (!freshData) {
    return { data: existing?.data ?? null, changed: false };
  }

  const newSignature = buildUpdatesSignature(freshData);
  const changed = !existing || existing.signature !== newSignature;
  saveSarkariUpdatesCache(freshData);
  return { data: freshData, changed };
}

export function getCachedPostDetail<T>(slug: string): T | null {
  const mem = memoryPostCache.get(slug);
  if (mem) return mem.detail as T;
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(`${POST_STORAGE_PREFIX}${slug}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { detail: T; fetchedAt: number };
    if (parsed?.detail) {
      memoryPostCache.set(slug, parsed);
      return parsed.detail;
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export async function fetchPostDetailCached<T>(
  slug: string
): Promise<{ success: boolean; detail?: T; error?: string }> {
  const cached = getCachedPostDetail<T>(slug);
  if (cached) {
    return { success: true, detail: cached };
  }

  let promise = inflightPostPromises.get(slug);
  if (!promise) {
    promise = fetch(`/api/post-detail?slug=${encodeURIComponent(slug)}`)
      .then((res) => res.json())
      .then((json: { success: boolean; detail?: T; error?: string }) => {
        if (json?.success && json.detail) {
          const entry = { detail: json.detail, fetchedAt: Date.now() };
          memoryPostCache.set(slug, entry);
          if (typeof window !== "undefined") {
            try {
              window.sessionStorage.setItem(`${POST_STORAGE_PREFIX}${slug}`, JSON.stringify(entry));
            } catch {
              // Ignore storage quota errors
            }
          }
        }
        return json;
      })
      .finally(() => {
        inflightPostPromises.delete(slug);
      });
    inflightPostPromises.set(slug, promise);
  }

  return promise as Promise<{ success: boolean; detail?: T; error?: string }>;
}
