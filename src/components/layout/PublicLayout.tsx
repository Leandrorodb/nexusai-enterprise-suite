import { PublicHeader } from "./PublicHeader";
import { PublicFooter } from "./PublicFooter";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-hero">
      <PublicHeader />
      <main className="flex-1 pt-16 md:pt-18">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
