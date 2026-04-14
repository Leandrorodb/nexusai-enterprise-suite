import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/firebaseAdmin";

export async function POST(req: NextRequest) {
  try {
    const { companyId, type, disconnect } = await req.json();

    if (!companyId || !type) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const integrationsRef = adminDb.collection("integrations");
    const snapshot = await integrationsRef.where("companyId", "==", companyId).where("type", "==", type).limit(1).get();

    if (disconnect) {
      if (!snapshot.empty) {
        await snapshot.docs[0].ref.update({ status: "not_connected", externalAccountId: null });
      }
      return NextResponse.json({ success: true, status: "not_connected" });
    }

    const payload = {
      companyId,
      type,
      status: type === "webhook" ? "connected" : "connecting",
      externalAccountId: type === "webhook" ? "Endpoint Criado" : null,
      lastSyncAt: new Date().toISOString(),
      updatedAt: new Date()
    };

    if (!snapshot.empty) {
      await snapshot.docs[0].ref.update(payload);
    } else {
      await integrationsRef.add({ ...payload, createdAt: new Date() });
    }

    // Auto-resolve mock delay for others
    if (type !== "webhook") {
      setTimeout(async () => {
        try {
          const snap2 = await integrationsRef.where("companyId", "==", companyId).where("type", "==", type).limit(1).get();
          if (!snap2.empty) {
             await snap2.docs[0].ref.update({
               status: "connected",
               externalAccountId: `acc_${Math.floor(Math.random() * 99999)}`
             });
          }
        } catch(_) {}
      }, 2500);
    }

    return NextResponse.json({ success: true, status: payload.status });
  } catch (error: any) {
    console.error("Toggle Integration Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
