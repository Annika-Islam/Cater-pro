"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getDemoSession, signOutDemo } from "@/lib/demo-api";
import { isDemoMode } from "@/lib/demo-api";
import { authClient } from "@/lib/auth-client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    if (isDemoMode()) {
      const activeUser = getDemoSession();
      setProfile(activeUser);
      setProfileLoading(false);
      return activeUser;
    }

    try {
      const session = await authClient.getSession();
      const activeUser = session?.data?.user || null;
      if (!activeUser) {
        setProfile(null);
        setProfileLoading(false);
        return null;
      }
      setProfile({
        id: activeUser.id,
        name: activeUser.name,
        email: activeUser.email,
        image: activeUser.image || "",
        role: activeUser.role || "customer",
        isActive: true,
      });
      setProfileLoading(false);
      return activeUser;
    } catch {
      setProfile(null);
      setProfileLoading(false);
      return null;
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const logout = async () => {
    if (isDemoMode()) {
      signOutDemo();
      setProfile(null);
      return;
    }
    await authClient.signOut();
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user: profile,
        loading: profileLoading,
        refreshProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
