import { solutions } from "@/data/mockData";
import { Headphones, TrendingUp, Target, LifeBuoy, DollarSign, Heart, Calendar, Settings } from "lucide-react";

const iconMap: Record<string, any> = {
  "headphones": Headphones, "trending-up": TrendingUp, "target": Target,
  "life-buoy": LifeBuoy, "dollar-sign": DollarSign, "heart": Heart,
  "calendar": Calendar, "settings": Settings,
};

export default function AdminSolutions() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Catálogo de Soluções</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {solutions.map(sol => {
          const Icon = iconMap[sol.icon] || Settings;
          return (
            <div key={sol.id} className="glass rounded-xl p-5 hover:border-primary/20 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-primary/10"><Icon className="h-5 w-5 text-primary" /></div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{sol.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{sol.description}</p>
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>A partir de {sol.priceFrom}</span>
                    <span>Â·</span>
                    <span>{sol.idealFor}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
