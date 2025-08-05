"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import {
  mockUser,
  mockWorkspace,
  mockMetrics,
  mockNotifications,
} from "@/lib/mock-data";
// AUTH COMMENTED OUT - Landing page temporarily disabled
// import LandingPage from '@/components/landing/landing-page';

export default function Home() {
  const { setUser, setWorkspace, setMetrics, setNotifications } = useAppStore();

  useEffect(() => {
    // Initialize mock data - AUTH DISABLED: Always set user data
    setUser(mockUser);
    setWorkspace(mockWorkspace);
    setMetrics(mockMetrics);
    setNotifications(mockNotifications);
  }, [setUser, setWorkspace, setMetrics, setNotifications]);

  // AUTH COMMENTED OUT - Always redirect to dashboard
  // Show landing page if not authenticated
  // if (!user) {
  //   return <LandingPage />;
  // }

  // Redirect authenticated users to dashboard
  if (typeof window !== "undefined") {
    window.location.href = "/dashboard";
  }

  // AUTH COMMENTED OUT - Show loading instead of landing page
  // return <LandingPage />;
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Loading...</h2>
        <p className="text-muted-foreground">Redirecting to dashboard...</p>
      </div>
    </div>
  );
}
