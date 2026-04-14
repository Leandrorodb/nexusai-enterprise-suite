import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/firebaseAdmin";

export async function GET(req: NextRequest) {
  try {
    const companyId = req.nextUrl.searchParams.get("companyId");
    if (!companyId) return NextResponse.json([], { status: 200 });

    const snap = await adminDb.collection("integrations").where("companyId", "==", companyId).get();
    const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("List Integrations Error:", error);
    return NextResponse.json([], { status: 200 }); // Return empty array safely
  }
}
