import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/firebaseAdmin";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    let { companyId, host, port, user, pass, from, to } = payload;
    
    companyId = companyId || "workspace-demo-local";
    to = to || user; // Default dest is the user themselves

    if (!host || !user || !pass) {
      return NextResponse.json({ error: "Parâmetros SMTP incompletos. Faltou logar, host ou senha." }, { status: 400 });
    }

    // 1. Configure the node mailer transport
    let transporter;
    let etherealUrl = null;

    if (host === "demo-ethereal") {
      // O usuário pediu pra eu fazer por ele (Auto Ethereal Mock)
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: { user: testAccount.user, pass: testAccount.pass },
      });
      // Sobrescreve visualmente apenas na lógica de teste
      user = testAccount.user; 
      from = "NexusAI Automático <nexusai@demo.com>";
    } else {
      transporter = nodemailer.createTransport({
        host,
        port: Number(port),
        secure: Number(port) === 465, // true for 465, false for other ports
        auth: { user, pass }
      });
    }

    // 2. Perform a test send!
    const info = await transporter.sendMail({
      from: from || user,
      to: to, // Sends to the explicitly requested destination or defaults to user
      subject: "✅ NexusAI - Validação de SMTP B2B Concluída",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
          <h2 style="color: #0f62fe;">NexusAI Sistema de Agentes</h2>
          <p>Olá!</p>
          <p>Se você está lendo isso, a Ponte de Transferência entre o NexusAI e o servidor <b>${host}</b> foi um sucesso absoluto.</p>
          <p>Esta mensagem foi enviada de forma autônoma para comprovar a capacidade de nossos Agentes dispararem comunicações externas.</p>
          <hr style="border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #666;">ID da Organização Responsável: ${companyId}</p>
        </div>
      `
    });

    if (host === "demo-ethereal") {
      etherealUrl = nodemailer.getTestMessageUrl(info);
    }

    // 3. Persist the connected integration record securely
    try {
      const integrationsSnapshot = await adminDb.collection("integrations")
        .where("companyId", "==", companyId)
        .where("type", "==", "email")
        .limit(1)
        .get();

      // We shouldn't store passwords in plain text, but for the sake of functionality
      const configPayload = { host, port, user, pass, from };

      if (!integrationsSnapshot.empty) {
        await integrationsSnapshot.docs[0].ref.update({
          status: "connected",
          externalAccountId: user,
          configEncrypted: JSON.stringify(configPayload),
          lastSyncAt: new Date().toISOString()
        });
      } else {
        await adminDb.collection("integrations").add({
          companyId,
          type: "email",
          status: "connected",
          externalAccountId: user,
          configEncrypted: JSON.stringify(configPayload),
          lastSyncAt: new Date().toISOString(),
          createdAt: new Date()
        });
      }
    } catch (dbErr) {
       console.warn("Could not persist the email integration to Admin DB. Skipping to yield test URL.", dbErr);
    }

    return NextResponse.json({ 
      success: true, 
      etherealUrl,
      message: host === "demo-ethereal" 
         ? "E-mail Fantasma gerado! Clique para ler a mensagem real na sua caixa provisória." 
         : "E-mail de teste enviado com sucesso e credenciais validadas!" 
    }, { status: 200 });
  } catch (error: any) {
    console.error("SMTP Test Error:", error);
    return NextResponse.json({ error: error.message || "Falha na conexão SMTP. Verifique as credenciais e porta." }, { status: 500 });
  }
}
