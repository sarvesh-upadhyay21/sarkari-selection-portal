import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import JobAlertSubscriber from "@/models/JobAlertSubscriber";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email || "").trim().toLowerCase();
    const phone = String(body?.phone || "").trim();
    const categories = Array.isArray(body?.categories) ? body.categories.map(String) : ["Latest Jobs"];
    const plan = body?.plan === "annual_100" ? "annual_100" : "free";
    const channels = {
      email: Boolean(body?.channels?.email ?? true),
      push: Boolean(body?.channels?.push ?? false),
      sms: Boolean(body?.channels?.sms ?? (plan === "annual_100" && Boolean(phone))),
    };

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    if (plan === "annual_100" && (!phone || phone.replace(/\D/g, "").length < 10)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid 10-digit mobile number for SMS/WhatsApp alerts." },
        { status: 400 }
      );
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({
        success: true,
        persisted: false,
        message:
          plan === "annual_100"
            ? "Priority ₹100/year alert request saved in preview mode (connect MONGODB_URI & payment gateway for live billing)."
            : "Alert preferences saved in preview mode (connect MONGODB_URI for server persistence).",
        subscriber: { email, phone, categories, channels, plan },
      });
    }

    const doc = await JobAlertSubscriber.findOneAndUpdate(
      { email },
      {
        email,
        phone,
        categories,
        channels,
        plan,
        status: plan === "annual_100" ? "pending_payment" : "active",
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({
      success: true,
      persisted: true,
      message:
        plan === "annual_100"
          ? "Registered for ₹100/year Job Alert Pass! Payment gateway integration will activate instant SMS/Mail."
          : "Subscribed to Free Job Alerts successfully!",
      subscriber: {
        email: doc.email,
        categories: doc.categories,
        plan: doc.plan,
        status: doc.status,
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to save subscription";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
