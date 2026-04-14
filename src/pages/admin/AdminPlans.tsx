import { plans } from "@/data/mockData";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminPlans() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Planos</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map(plan => (
          <div key={plan.id} className={cn("glass rounded-xl p-6 transition-all", plan.highlight && "border-primary/40")}>
            <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{plan.subtitle}</p>
            <p className="text-2xl font-bold mb-4">{plan.price}<span className="text-sm text-muted-foreground font-normal">{plan.period}</span></p>
            <ul className="space-y-2">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
