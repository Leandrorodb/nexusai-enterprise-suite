"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, onAuthStateChange } from "firebase/auth";
import { auth, db } from "@/lib/firebase/firebase";
import { doc, getDoc, collection, query, where, getDocs, onSnapshot } from "firebase/firestore";

export type AppRole = "owner" | "admin" | "manager" | "operator" | "master_admin";

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  job_title: string | null;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  mode_id: string | null;
  plan_id: string | null;
  status: string;
  onboarding_completed: boolean;
}

export interface Membership {
  id: string;
  company_id: string;
  role: AppRole;
  status: string;
  company?: Company;
}

interface AuthContextType {
  user: User | null;
  session: any | null;
  profile: Profile | null;
  memberships: Membership[];
  currentMembership: Membership | null;
  roles: AppRole[];
  loading: boolean;
  isMasterAdmin: boolean;
  setCurrentCompanyId: (id: string) => void;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentCompanyId, setCurrentCompanyId] = useState<string | null>(null);

  const isMasterAdmin = roles.includes("master_admin");

  const currentMembership = memberships.find(m => m.company_id === currentCompanyId) || memberships[0] || null;

  const fetchUserData = async (currentUser: User) => {
    try {
      // 1. Fetch Profile
      const profileRef = doc(db, "users", currentUser.uid);
      const profileSnap = await getDoc(profileRef);
      if (profileSnap.exists()) {
        setProfile({ id: profileSnap.id, ...profileSnap.data() } as Profile);
        
        // 2. Extrac Roles (could be inside profile data)
        const profileData = profileSnap.data();
        if (profileData.roles) {
          setRoles(profileData.roles);
        }
      }

      // 3. Fetch Memberships
      const memsRef = collection(db, "memberships");
      const q = query(memsRef, where("user_id", "==", currentUser.uid), where("status", "==", "active"));
      
      const unsubscribeMems = onSnapshot(q, async (querySnapshot) => {
        const mems: Membership[] = [];
        for (const docSnap of querySnapshot.docs) {
          const memData = docSnap.data();
          // Fetch Company Data for this membership
          const companyRef = doc(db, "companies", memData.company_id);
          const compSnap = await getDoc(companyRef);
          
          mems.push({
            id: docSnap.id,
            ...memData,
            company: compSnap.exists() ? { id: compSnap.id, ...compSnap.data() } as Company : undefined
          } as Membership);
        }
        setMemberships(mems);
        if (!currentCompanyId && mems.length > 0) {
          setCurrentCompanyId(mems[0].company_id);
        }
      });
      
      return unsubscribeMems;
    } catch (err) {
      console.warn("Aviso de conexão via AuthContext (Offline/Quota):", err);
    }
  };

  const refreshProfile = async () => {
    if (user) await fetchUserData(user);
  };

  useEffect(() => {
    let unsubscribeMems: any = null;
    
    auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        unsubscribeMems = await fetchUserData(currentUser);
      } else {
        setProfile(null);
        setMemberships([]);
        setRoles([]);
        setCurrentCompanyId(null);
        if(unsubscribeMems && typeof unsubscribeMems === 'function') unsubscribeMems();
      }
      setLoading(false);
    });

    return () => {
      if(unsubscribeMems && typeof unsubscribeMems === 'function') unsubscribeMems();
    };
  }, []);

  const signOut = async () => {
    await auth.signOut();
    setUser(null);
    setProfile(null);
    setMemberships([]);
    setRoles([]);
    setCurrentCompanyId(null);
  };

  return (
    <AuthContext.Provider value={{
      user, session: null, profile, memberships, currentMembership, roles, loading, isMasterAdmin,
      setCurrentCompanyId, signOut, refreshProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
