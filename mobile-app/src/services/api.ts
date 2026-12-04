import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  CalendarEventItem,
  FALLBACK_CALENDAR,
  FALLBACK_CATEGORIES,
  ISarkariCategories,
  PostDetailData,
} from "../data/typingData";

const API_BASE_KEY = "sarkari_mobile_api_base";
const DEFAULT_API_BASE = "http://10.0.2.2:3000";

export async function getApiBaseUrl(): Promise<string> {
  try {
    const saved = await AsyncStorage.getItem(API_BASE_KEY);
    return saved?.trim() || DEFAULT_API_BASE;
  } catch {
    return DEFAULT_API_BASE;
  }
}

export async function setApiBaseUrl(url: string): Promise<void> {
  const cleaned = url.trim().replace(/\/+$/, "");
  await AsyncStorage.setItem(API_BASE_KEY, cleaned || DEFAULT_API_BASE);
}

async function fetchJsonWithTimeout<T>(url: string, options?: RequestInit, timeoutMs = 6000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    const data = await res.json();
    return data as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchPortalUpdates(): Promise<{
  live: boolean;
  categories: ISarkariCategories;
  hotUpdates: Array<{ title: string; slug?: string }>;
}> {
  try {
    const base = await getApiBaseUrl();
    const json = await fetchJsonWithTimeout<{
      success: boolean;
      snapshot?: { categories?: ISarkariCategories; hotUpdates?: Array<{ title: string; slug?: string }> };
    }>(`${base}/api/sarkari-updates`);
    if (json.success && json.snapshot?.categories) {
      return {
        live: true,
        categories: json.snapshot.categories,
        hotUpdates: json.snapshot.hotUpdates || json.snapshot.categories.latestJob.slice(0, 8),
      };
    }
  } catch {
    // fallback gracefully
  }
  return {
    live: false,
    categories: FALLBACK_CATEGORIES,
    hotUpdates: [
      ...FALLBACK_CATEGORIES.latestJob.slice(0, 4),
      ...FALLBACK_CATEGORIES.admitCard.slice(0, 2),
      ...FALLBACK_CATEGORIES.result.slice(0, 2),
    ],
  };
}

export async function fetchPostDetail(slug: string, fallbackTitle?: string): Promise<PostDetailData> {
  try {
    const base = await getApiBaseUrl();
    const json = await fetchJsonWithTimeout<{ success: boolean; detail?: PostDetailData }>(
      `${base}/api/post-detail?slug=${encodeURIComponent(slug)}${
        fallbackTitle ? `&title=${encodeURIComponent(fallbackTitle)}` : ""
      }`
    );
    if (json.success && json.detail) {
      return json.detail;
    }
  } catch {
    // fallback offline detail
  }

  return {
    slug,
    boardName: "Sarkari Selection Portal",
    postTitle: fallbackTitle || slug.replace(/-/g, " ").toUpperCase(),
    shortDetails:
      "Connect your mobile app to your live backend server URL in More > Server Settings to load live scraped dates, vacancies, and official links.",
    importantDates: [
      { label: "Application Status", value: "Active / Check Official Portal" },
      { label: "Admit Card / Exam Date", value: "As per Official Schedule" },
    ],
    applicationFee: [
      { category: "General / OBC / EWS", fee: "As per Notification" },
      { category: "SC / ST / PwD", fee: "As per Notification" },
    ],
    ageLimit: {
      minAge: "18 Years",
      maxAge: "27–32 Years (Post-wise)",
      relaxationRules: "Age relaxation as per government rules.",
    },
    vacancyDetails: [
      {
        postName: fallbackTitle || "Notified Post",
        totalPost: "Refer Official PDF",
        eligibility: "10+2 / Graduation / Required Skill Test",
      },
    ],
    howToFill: [
      "Read the full official recruitment notification carefully.",
      "Prepare your passport photo and signature using Student Tools > Photo & Signature Resizer.",
      "Submit your form before the cutoff date and download the confirmation PDF.",
    ],
    importantLinks: [{ title: "Official Portal", url: "https://ssc.gov.in/", actionText: "Open Portal" }],
  };
}

export async function fetchExamCalendar(): Promise<{ live: boolean; events: CalendarEventItem[] }> {
  try {
    const base = await getApiBaseUrl();
    const json = await fetchJsonWithTimeout<{ success: boolean; events?: CalendarEventItem[] }>(
      `${base}/api/exam-calendar`
    );
    if (json.success && Array.isArray(json.events) && json.events.length > 0) {
      return { live: true, events: json.events };
    }
  } catch {
    // offline fallback
  }
  return { live: false, events: FALLBACK_CALENDAR };
}

export async function subscribeJobAlerts(payload: {
  email: string;
  phone: string;
  categories: string[];
  plan: "free" | "annual_100";
  channels: { email: boolean; push: boolean; sms: boolean };
}): Promise<{ success: boolean; message: string }> {
  try {
    const base = await getApiBaseUrl();
    const json = await fetchJsonWithTimeout<{ success: boolean; message?: string; error?: string }>(
      `${base}/api/job-alerts`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    if (json.success) {
      return { success: true, message: json.message || "Job Alerts Activated!" };
    }
    return { success: false, message: json.error || "Could not save alert subscription." };
  } catch {
    await AsyncStorage.setItem("sarkari_mobile_alert_prefs", JSON.stringify(payload));
    return {
      success: true,
      message:
        payload.plan === "annual_100"
          ? "Saved ₹100/year Job Alert request locally! Connect live API server in More tab to sync."
          : "Free Job Alert preferences saved locally!",
    };
  }
}
