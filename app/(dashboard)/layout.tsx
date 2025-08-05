"use client";

import { useEffect } from "react";
// AUTH COMMENTED OUT
// import { useRouter } from 'next/navigation';
import { useAppStore } from "@/lib/store";
import {
  mockUser,
  mockWorkspace,
  mockMetrics,
  mockNotifications,
  mockConversations,
  mockOrders,
  mockProducts,
} from "@/lib/mock-data";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // AUTH COMMENTED OUT
  // const router = useRouter();
  const {
    setUser,
    setWorkspace,
    setMetrics,
    setNotifications,
    setConversations,
    setOrders,
    setProducts,
  } = useAppStore();

  useEffect(() => {
    // AUTH COMMENTED OUT - Always initialize mock data
    // Initialize mock data if not already set
    // if (!user) {
    setUser(mockUser);
    setWorkspace(mockWorkspace);
    setMetrics(mockMetrics);
    setNotifications(mockNotifications);
    setConversations(mockConversations);
    setOrders(mockOrders);
    setProducts(mockProducts);
    // }
  }, [
    setUser,
    setWorkspace,
    setMetrics,
    setNotifications,
    setConversations,
    setOrders,
    setProducts,
  ]);

  // AUTH COMMENTED OUT - Remove authentication check
  // Redirect to login if not authenticated
  // if (!user) {
  //   router.push('/auth/login');
  //   return null;
  // }

  return (
    <div className="h-screen flex bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-muted/30">{children}</main>
      </div>
    </div>
  );
}
