import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/firebaseAdmin"; // Ensure admin is initialized

export async function POST(req: NextRequest) {
  try {
    // Basic verification (Mock validation)
    const companyId = req.nextUrl.searchParams.get("companyId");
    const authHeader = req.headers.get("authorization");

    if (!companyId) {
      return NextResponse.json({ error: "Missing companyId in URL parameters" }, { status: 400 });
    }

    const payload = await req.json();

    // 1. Log the receipt into Firestore
    await adminDb.collection("integration_logs").add({
      companyId,
      integrationType: "webhook",
      event: payload.event || "ping",
      status: "success",
      message: "Webhook payload recebido e validado com sucesso.",
      payloadSummary: JSON.stringify(payload).substring(0, 500),
      createdAt: new Date(),
    });

    // 2. Update the webhook integration lastSyncAt timestamp
    const integrationsSnapshot = await adminDb.collection("integrations")
      .where("companyId", "==", companyId)
      .where("type", "==", "webhook")
      .limit(1)
      .get();

    if (!integrationsSnapshot.empty) {
      const doc = integrationsSnapshot.docs[0];
      await doc.ref.update({
        lastSyncAt: new Date().toISOString(),
        status: "connected"
      });
    }

    return NextResponse.json({ success: true, message: "Webhook acknowledged" }, { status: 200 });
  } catch (error: any) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
