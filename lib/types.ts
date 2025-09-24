export interface User {
  id: string
  username: string
  email?: string
  name: string
  role: "admin" | "customer_service" | "operations" | "customer"
  createdAt: Date
  updatedAt: Date
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  passportNumber: string
  nationality: string
  createdAt: Date
  updatedAt: Date
}

export interface VisaCase {
  id: string
  trackingNumber: string
  customerId: string
  customer: Customer
  visaType: string
  applicationDate: Date
  expectedCompletionDate?: Date
  currentStatus: VisaStatus
  priority: "low" | "medium" | "high" | "urgent"
  notes: string
  documents: Document[]
  statusHistory: StatusHistory[]
  createdAt: Date
  updatedAt: Date
}

export type VisaStatus =
  | "received_from_customer"
  | "sent_to_stamping"
  | "at_stamping_department"
  | "received_from_stamping"
  | "ready_for_pickup"
  | "completed"
  | "on_hold"
  | "cancelled"

export interface StatusHistory {
  id: string
  visaCaseId: string
  status: VisaStatus
  notes: string
  updatedBy: string
  updatedByUser: User
  timestamp: Date
}

export interface Document {
  id: string
  visaCaseId: string
  fileName: string
  fileType: string
  fileSize: number
  uploadedBy: string
  uploadedAt: Date
}

export interface Notification {
  id: string
  visaCaseId: string
  type: "status_update" | "delay_alert" | "completion" | "urgent"
  title: string
  message: string
  isRead: boolean
  createdAt: Date
}

export interface DashboardStats {
  totalCases: number
  activeCases: number
  completedToday: number
  overdueCase: number
  averageProcessingTime: number
  statusBreakdown: Record<VisaStatus, number>
}
