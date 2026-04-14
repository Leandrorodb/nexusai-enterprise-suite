import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getModeById, MODES, type ModeConfig } from "@/lib/modes";

// All valid mode IDs — used to validate stored value
const VALID_MODE_IDS = new Set(MODES.map(m => m.id));

/** Resolve a mode_id safely — never returns undefined or invalid */
function resolveMode(data: Record<string, any>): ModeConfig {
  const raw =
    data?.mode_id ||
    data?.modeId ||
    data?.mode?.id ||
    "";
  const sanitized = raw.toLowerCase().trim();
  // If stored value is not a valid mode, fall back to "geral"
  const validId = VALID_MODE_IDS.has(sanitized) ? sanitized : "geral";
  return getModeById(validId);
}

export function useCompanyData() {
  const { currentMembership } = useAuth();
  const companyId = currentMembership?.company_id;
  const queryClient = useQueryClient();

  const companyQuery = useQuery({
    queryKey: ["company", companyId],
    queryFn: async () => {
      if (!companyId) return null;
      try {
        const companySnap = await getDoc(doc(db, "companies", companyId));
        if (!companySnap.exists()) return null;
        const data = companySnap.data();

        // Plan — attempt Firestore, graceful fallback
        let plan: any = null;
        if (data.plan_id) {
          try {
            const planSnap = await getDoc(doc(db, "plans", data.plan_id));
            if (planSnap.exists()) plan = { id: planSnap.id, ...planSnap.data() };
          } catch {}
        }

        // ── Mode resolution — always resolves to a valid ModeConfig ──
        const modeConfig = resolveMode(data);
        const modeId = modeConfig.id; // canonical, validated ID

        return {
          id: companySnap.id,
          ...data,
          // Always write back the canonical mode_id
          mode_id: modeId,
          // Full config object — no Firestore lookup needed
          modeConfig,
          // Legacy compat — keep mode.name readable from old code
          mode: { id: modeId, name: modeConfig.name },
          plan,
        };
      } catch (err) {
        console.warn("useCompanyData: Firestore error:", err);
        return null;
      }
    },
    enabled: !!companyId,
    staleTime: 30_000,
  });

  /** Persist a new mode for this workspace, then invalidate cache */
  async function updateCompanyMode(newModeId: string): Promise<void> {
    if (!companyId) throw new Error("No company ID");
    // Validate before persisting
    const sanitized = newModeId.toLowerCase().trim();
    if (!VALID_MODE_IDS.has(sanitized)) throw new Error(`Invalid mode: ${newModeId}`);
    await updateDoc(doc(db, "companies", companyId), { mode_id: sanitized });
    await queryClient.invalidateQueries({ queryKey: ["company", companyId] });
  }

  return {
    company: companyQuery.data,
    isLoading: companyQuery.isLoading,
    companyId,
    updateCompanyMode,
    refetchCompany: () => queryClient.invalidateQueries({ queryKey: ["company", companyId] }),
  };
}
