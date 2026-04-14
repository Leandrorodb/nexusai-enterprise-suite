import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { adminAuth } from '@/lib/firebase/firebaseAdmin';

// Initialize the standard Gemini SDK 
const apiKey = process.env.GEMINI_API_KEY || '';

export async function POST(req: NextRequest) {
  try {
    // 1. Mandatory Authentication Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Acesso negado. Autenticação na plataforma é obrigatória.' }, { status: 401 });
    }

    const token = authHeader.split('Bearer ')[1];
    let decodedToken;
    try {
      decodedToken = await adminAuth.verifyIdToken(token);
    } catch (err) {
      console.error('Invalid ID Token:', err);
      return NextResponse.json({ error: 'Sessão inválida ou expirada. Faça login novamente.' }, { status: 401 });
    }

    // 2. Parse Body Payload
    const body = await req.json();
    const { message, systemInstruction, temperature, complex_tasks, history, companyId } = body;

    if (!message || !apiKey) {
      return NextResponse.json({ 
        error: !apiKey 
          ? 'Servidor instável: GEMINI_API_KEY não configurada.' 
          : 'Missing message.' 
      }, { status: 400 });
    }

    // 3. Model Selection & Initialization
    const selectedModel = complex_tasks ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // 4. Harden AI Context Prompt & Guardrails
    const model = genAI.getGenerativeModel({
      model: selectedModel,
      systemInstruction: systemInstruction || "Você é um assistente útil e direto da NexusAI.",
    });

    // Parse History securely (avoid massive memory leaks by restricting recent context)
    const formattedHistory = (history || []).slice(-10).map((msg: any) => ({
      role: msg.role === 'agent' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    // Start Chat and Send Message config
    const chat = model.startChat({
      history: formattedHistory,
      generationConfig: {
        temperature: Math.min(Math.max((temperature || 0.7), 0.1), 1.0),
        maxOutputTokens: 800, // Secure ceiling to prevent infinity draining
      }
    });

    const result = await chat.sendMessage([{ text: message }]);
    const agentReply = result.response.text();

    return NextResponse.json({ 
      success: true, 
      reply: agentReply,
      model_used: selectedModel
    });

  } catch (error: any) {
    console.error('API /agents/chat Error:', error);
    return NextResponse.json({ error: 'Erro de formatação ou falha na nuvem da Google. Tente novamente mais tarde.' }, { status: 500 });
  }
}
