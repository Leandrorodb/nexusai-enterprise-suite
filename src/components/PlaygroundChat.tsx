"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { auth } from "@/lib/firebase/firebase";
import { Bot, User, Send, Loader2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "agent";
  content: string;
}

interface PlaygroundChatProps {
  agentConfig?: {
    name: string;
    system_instructions: string;
    tone: string;
    temperature: number;
    complex_tasks: boolean;
  };
}

export function PlaygroundChat({ agentConfig }: PlaygroundChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const newMsg: Message = { id: Date.now().toString(), role: "user", content: input };
    const currentHistory = [...messages];
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setLoading(true);

    try {
      let token = "";
      if (auth.currentUser) {
        token = await auth.currentUser.getIdToken();
      }

      // Formata as instruções unindo o contexto
      const systemInstruction = `Você é um agente chamado ${agentConfig?.name || 'Assistente'}.
Tom de voz: ${agentConfig?.tone || 'Profissional'}
Instruções Opcionais do Sistema: ${agentConfig?.system_instructions || 'Você é um assistente útil.'}
Seja direto, polido e siga estritamente o seu tom.`;

      const res = await fetch("/api/agents/chat", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          message: newMsg.content,
          systemInstruction,
          temperature: agentConfig?.temperature || 0.7,
          complex_tasks: agentConfig?.complex_tasks || false,
          history: currentHistory.map(m => ({ role: m.role, content: m.content }))
        }),
      });

      const data = await res.json();

      if (data.reply) {
        setMessages((prev) => [...prev, { id: Date.now().toString(), role: "agent", content: data.reply }]);
      } else {
        setMessages((prev) => [...prev, { id: Date.now().toString(), role: "agent", content: data.error || "Erro de comunicação com o Gemini Engine." }]);
      }
    } catch (err) {
      setMessages((prev) => [...prev, { id: Date.now().toString(), role: "agent", content: "Erro fatal de rede ou API de IA inativa." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px] border border-border rounded-xl glass overflow-hidden">
      <div className="p-4 border-b border-border bg-card/50 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow-primary">
          <Bot className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold leading-none text-primary">Nexus Engine (Playground)</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Conectado via Gemini {agentConfig?.complex_tasks ? 'Pro' : 'Flash'}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/30" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="h-full flex items-center justify-center text-muted-foreground text-sm flex-col gap-3">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <Bot className="h-8 w-8 text-primary/50" />
            </div>
            <p className="font-semibold text-foreground/70">Terminal pronto.</p>
            <p className="text-center max-w-xs">Envie uma mensagem para bater papo e testar o tom de voz do seu agente em tempo real.</p>
          </div>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-gradient-primary shadow-glow-primary text-white" : "bg-card border border-border text-foreground"}`}>
              {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>
            <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${msg.role === "user" ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-card border border-border text-foreground rounded-tl-none shadow-sm"}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-card border border-border text-foreground flex items-center justify-center shrink-0">
              <Bot className="h-4 w-4" />
            </div>
            <div className="max-w-[80%] rounded-2xl p-3 bg-card border border-border text-foreground rounded-tl-none flex items-center gap-2 shadow-sm">
              <Loader2 className="h-4 w-4 animate-spin opacity-50" />
              <span className="text-sm opacity-50">Sintetizando inteligência...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-border bg-card/50">
        <div className="relative">
          <Input 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Teste uma saudação com seu agente..." 
            className="pr-12 bg-background border-border h-12"
            disabled={loading}
          />
          <Button 
            type="submit" 
            size="icon" 
            className="absolute right-2 top-2 h-8 w-8 bg-gradient-primary rounded-lg shadow-glow-primary hover:opacity-90 transition-all hover:scale-105"
            disabled={!input.trim() || loading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
