export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'manager' | 'agent';
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Workspace {
  id: string;
  name: string;
  domain: string;
  plan: 'starter' | 'professional' | 'enterprise';
  logo?: string;
  settings: WorkspaceSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceSettings {
  timezone: string;
  currency: string;
  language: string;
  integrations: {
    whatsapp: boolean;
    shopify: boolean;
    facebook: boolean;
    instagram: boolean;
  };
}

export interface Conversation {
  id: string;
  customerId: string;
  customer: Customer;
  channel: 'whatsapp' | 'facebook' | 'instagram' | 'email' | 'website';
  status: 'open' | 'pending' | 'resolved' | 'escalated';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedTo?: string;
  assignee?: User;
  subject: string;
  lastMessage: Message;
  messageCount: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderType: 'customer' | 'agent' | 'system';
  content: string;
  attachments: Attachment[];
  timestamp: Date;
  isRead: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  location?: string;
  tags: string[];
  totalOrders: number;
  totalSpent: number;
  lastActivity: Date;
  createdAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customer: Customer;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  currency: string;
  shipping: ShippingDetails;
  courier: CourierInfo;
  tracking?: TrackingInfo;
  payments: PaymentInfo[];
  notes?: string;
  timeline: OrderEvent[];
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'returned' 
  | 'cancelled';

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  image: string;
}

export interface ShippingDetails {
  address: Address;
  method: string;
  cost: number;
  estimatedDelivery: Date;
}

export interface CourierInfo {
  id: string;
  name: string;
  logo: string;
  trackingUrl: string;
}

export interface TrackingInfo {
  trackingNumber: string;
  status: string;
  location: string;
  estimatedDelivery: Date;
  events: TrackingEvent[];
}

export interface TrackingEvent {
  timestamp: Date;
  status: string;
  location: string;
  description: string;
}

export interface PaymentInfo {
  id: string;
  method: string;
  status: 'pending' | 'completed' | 'failed';
  amount: number;
  currency: string;
  timestamp: Date;
}

export interface OrderEvent {
  id: string;
  type: string;
  description: string;
  timestamp: Date;
  userId?: string;
  metadata?: any;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  compareAtPrice?: number;
  costPrice?: number;
  inventory: InventoryLevel[];
  variants: ProductVariant[];
  channels: SalesChannel[];
  category: string;
  tags: string[];
  status: 'active' | 'inactive' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  inventory: number;
  sku: string;
  weight: number;
  image?: string;
}

export interface InventoryLevel {
  location: string;
  available: number;
  committed: number;
  incoming: number;
}

export interface SalesChannel {
  id: string;
  platform: 'shopify' | 'woocommerce' | 'amazon' | 'ebay' | 'facebook';
  name: string;
  listingId: string;
  status: 'active' | 'inactive' | 'out_of_stock';
  sync: boolean;
  lastSync: Date;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
}

export interface SocialPost {
  id: string;
  platforms: ('facebook' | 'instagram' | 'twitter' | 'linkedin')[];
  content: {
    text: string;
    images: string[];
    videos?: string[];
    hashtags: string[];
  };
  scheduledFor?: Date;
  publishedAt?: Date;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  engagement: EngagementMetrics;
  linkedProducts?: string[];
  createdAt: Date;
}

export interface EngagementMetrics {
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  reach: number;
  impressions: number;
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  language: string;
  category: 'marketing' | 'utility' | 'authentication';
  status: 'approved' | 'pending' | 'rejected';
  content: {
    header?: {
      type: 'text' | 'image' | 'video';
      content: string;
    };
    body: string;
    footer?: string;
    buttons?: WhatsAppButton[];
  };
  variables: string[];
  createdAt: Date;
}

export interface WhatsAppButton {
  type: 'quick_reply' | 'url' | 'phone_number';
  text: string;
  url?: string;
  phone?: string;
}

export interface DashboardMetrics {
  totalOrders: number;
  activeTickets: number;
  socialEngagement: number;
  inventoryValue: number;
  revenueGrowth: number;
  customerSatisfaction: number;
  returnRate: number;
  automationSavings: number;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}