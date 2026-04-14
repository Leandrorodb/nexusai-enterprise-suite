import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ClientAccount() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold tracking-tight">Conta</h1>
      <div className="glass rounded-xl p-6 space-y-5">
        <h2 className="font-semibold">Dados da Empresa</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><Label>Empresa</Label><Input value="Grupo Ascend" readOnly className="mt-1.5" /></div>
          <div><Label>CNPJ</Label><Input value="12.345.678/0001-90" readOnly className="mt-1.5" /></div>
          <div><Label>Plano</Label><Input value="Growth" readOnly className="mt-1.5" /></div>
          <div><Label>Cliente desde</Label><Input value="Novembro 2025" readOnly className="mt-1.5" /></div>
        </div>
      </div>
      <div className="glass rounded-xl p-6 space-y-5">
        <h2 className="font-semibold">Contato Principal</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><Label>Nome</Label><Input value="Fernanda Almeida" readOnly className="mt-1.5" /></div>
          <div><Label>E-mail</Label><Input value="fernanda@grupoascend.com.br" readOnly className="mt-1.5" /></div>
          <div><Label>Cargo</Label><Input value="Diretora Comercial" readOnly className="mt-1.5" /></div>
          <div><Label>Telefone</Label><Input value="(11) 98765-4321" readOnly className="mt-1.5" /></div>
        </div>
      </div>
      <div className="glass rounded-xl p-6 space-y-4">
        <h2 className="font-semibold">Preferências</h2>
        <p className="text-sm text-muted-foreground">Notificações por e-mail estão ativadas. Para ajustes, entre em contato com seu Customer Success.</p>
      </div>
    </div>
  );
}
