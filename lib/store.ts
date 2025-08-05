'use client';

import { create } from 'zustand';
import { User, Workspace, Conversation, Order, Product, Notification, DashboardMetrics } from '@/types';

interface AppState {
  // User & Workspace
  user: User | null;
  workspace: Workspace | null;
  
  // Data
  conversations: Conversation[];
  orders: Order[];
  products: Product[];
  notifications: Notification[];
  metrics: DashboardMetrics | null;
  
  // UI State
  sidebarOpen: boolean;
  selectedConversation: string | null;
  selectedOrder: string | null;
  
  // Actions
  setUser: (user: User | null) => void;
  setWorkspace: (workspace: Workspace | null) => void;
  setConversations: (conversations: Conversation[]) => void;
  setOrders: (orders: Order[]) => void;
  setProducts: (products: Product[]) => void;
  setNotifications: (notifications: Notification[]) => void;
  setMetrics: (metrics: DashboardMetrics) => void;
  setSidebarOpen: (open: boolean) => void;
  setSelectedConversation: (id: string | null) => void;
  setSelectedOrder: (id: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  user: null,
  workspace: null,
  conversations: [],
  orders: [],
  products: [],
  notifications: [],
  metrics: null,
  sidebarOpen: true,
  selectedConversation: null,
  selectedOrder: null,
  
  // Actions
  setUser: (user) => set({ user }),
  setWorkspace: (workspace) => set({ workspace }),
  setConversations: (conversations) => set({ conversations }),
  setOrders: (orders) => set({ orders }),
  setProducts: (products) => set({ products }),
  setNotifications: (notifications) => set({ notifications }),
  setMetrics: (metrics) => set({ metrics }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setSelectedConversation: (selectedConversation) => set({ selectedConversation }),
  setSelectedOrder: (selectedOrder) => set({ selectedOrder }),
}));