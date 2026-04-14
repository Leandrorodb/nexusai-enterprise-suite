import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  requireMasterAdmin?: boolean;
  requireCompany?: boolean;
}

export function ProtectedRoute({ requireMasterAdmin, requireCompany }: ProtectedRouteProps) {
  const { user, loading, isMasterAdmin, currentMembership } = useAuth();
  const location = usePathname();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireMasterAdmin && !isMasterAdmin) {
    return <Navigate to="/app" replace />;
  }

  if (requireCompany && !currentMembership) {
    return <Navigate to="/onboarding" replace />;
  }

  return <Outlet />;
}
