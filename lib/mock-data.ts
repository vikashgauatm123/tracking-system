import type { Customer, VisaCase, User, VisaStatus, Notification } from "./types"

export const mockUsers: User[] = [
  {
    id: "1",
    username: "admin",
    email: "admin@visatracking.com",
    name: "System Administrator",
    role: "admin",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    username: "customer",
    email: "customer@example.com",
    name: "Customer User",
    role: "customer",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "3",
    username: "operations",
    email: "ops@visatracking.com",
    name: "Operations Manager",
    role: "operations",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
]

export const mockCustomers: Customer[] = [
  {
    id: "c1",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1-555-0123",
    passportNumber: "US123456789",
    nationality: "United States",
    createdAt: new Date("2024-08-01"),
    updatedAt: new Date("2024-08-01"),
  },
  {
    id: "c2",
    name: "Maria Garcia",
    email: "maria.garcia@email.com",
    phone: "+1-555-0124",
    passportNumber: "MX987654321",
    nationality: "Mexico",
    createdAt: new Date("2024-08-02"),
    updatedAt: new Date("2024-08-02"),
  },
  {
    id: "c3",
    name: "Ahmed Hassan",
    email: "ahmed.hassan@email.com",
    phone: "+1-555-0125",
    passportNumber: "EG456789123",
    nationality: "Egypt",
    createdAt: new Date("2024-08-03"),
    updatedAt: new Date("2024-08-03"),
  },
]

export const mockVisaCases: VisaCase[] = [
  {
    id: "v1",
    trackingNumber: "VT2024080001",
    customerId: "c1",
    customer: mockCustomers[0],
    visaType: "Tourist Visa",
    applicationDate: new Date("2024-08-20"),
    expectedCompletionDate: new Date("2024-08-30"),
    currentStatus: "at_stamping_department",
    priority: "medium",
    notes: "Standard processing",
    documents: [],
    statusHistory: [
      {
        id: "sh1",
        visaCaseId: "v1",
        status: "received_from_customer",
        notes: "Initial submission received",
        updatedBy: "3",
        updatedByUser: mockUsers[2],
        timestamp: new Date("2024-08-20T09:00:00"),
      },
      {
        id: "sh2",
        visaCaseId: "v1",
        status: "sent_to_stamping",
        notes: "Sent to stamping department",
        updatedBy: "3",
        updatedByUser: mockUsers[2],
        timestamp: new Date("2024-08-21T14:30:00"),
      },
      {
        id: "sh3",
        visaCaseId: "v1",
        status: "at_stamping_department",
        notes: "Currently being processed",
        updatedBy: "3",
        updatedByUser: mockUsers[2],
        timestamp: new Date("2024-08-22T10:15:00"),
      },
    ],
    createdAt: new Date("2024-08-20"),
    updatedAt: new Date("2024-08-22"),
  },
  {
    id: "v2",
    trackingNumber: "VT2024080002",
    customerId: "c2",
    customer: mockCustomers[1],
    visaType: "Business Visa",
    applicationDate: new Date("2024-08-21"),
    expectedCompletionDate: new Date("2024-08-31"),
    currentStatus: "ready_for_pickup",
    priority: "high",
    notes: "Expedited processing requested",
    documents: [],
    statusHistory: [
      {
        id: "sh4",
        visaCaseId: "v2",
        status: "received_from_customer",
        notes: "Expedited submission received",
        updatedBy: "3",
        updatedByUser: mockUsers[2],
        timestamp: new Date("2024-08-21T11:00:00"),
      },
      {
        id: "sh5",
        visaCaseId: "v2",
        status: "sent_to_stamping",
        notes: "Expedited processing requested",
        updatedBy: "3",
        updatedByUser: mockUsers[2],
        timestamp: new Date("2024-08-21T15:00:00"),
      },
      {
        id: "sh6",
        visaCaseId: "v2",
        status: "at_stamping_department",
        notes: "Priority processing",
        updatedBy: "3",
        updatedByUser: mockUsers[2],
        timestamp: new Date("2024-08-22T09:00:00"),
      },
      {
        id: "sh7",
        visaCaseId: "v2",
        status: "received_from_stamping",
        notes: "Stamping completed",
        updatedBy: "3",
        updatedByUser: mockUsers[2],
        timestamp: new Date("2024-08-23T16:30:00"),
      },
      {
        id: "sh8",
        visaCaseId: "v2",
        status: "ready_for_pickup",
        notes: "Ready for customer pickup",
        updatedBy: "3",
        updatedByUser: mockUsers[2],
        timestamp: new Date("2024-08-24T09:00:00"),
      },
    ],
    createdAt: new Date("2024-08-21"),
    updatedAt: new Date("2024-08-24"),
  },
]

export const mockNotifications: Notification[] = [
  {
    id: "n1",
    visaCaseId: "v1",
    type: "status_update",
    title: "Status Update",
    message: "Your visa application VT2024080001 is now at the stamping department",
    isRead: false,
    createdAt: new Date("2024-08-24T10:30:00"),
  },
  {
    id: "n2",
    visaCaseId: "v2",
    type: "completion",
    title: "Visa Ready",
    message: "Great news! Your visa VT2024080002 is ready for pickup",
    isRead: false,
    createdAt: new Date("2024-08-24T09:15:00"),
  },
  {
    id: "n3",
    visaCaseId: "v1",
    type: "delay_alert",
    title: "Processing Delay",
    message: "Your visa application VT2024080001 is experiencing a slight delay",
    isRead: true,
    createdAt: new Date("2024-08-23T14:20:00"),
  },
  {
    id: "n4",
    visaCaseId: "v2",
    type: "urgent",
    title: "Urgent: Document Required",
    message: "Additional documentation needed for VT2024080002. Please contact us immediately.",
    isRead: false,
    createdAt: new Date("2024-08-23T11:45:00"),
  },
]

// Helper functions for mock data operations
export const getVisaCaseByTrackingNumber = (trackingNumber: string): VisaCase | undefined => {
  return mockVisaCases.find((visaCase) => visaCase.trackingNumber === trackingNumber)
}

export const getVisaCasesByStatus = (status: VisaStatus): VisaCase[] => {
  return mockVisaCases.filter((visaCase) => visaCase.currentStatus === status)
}

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find((user) => user.id === id)
}

export const getCustomerById = (id: string): Customer | undefined => {
  return mockCustomers.find((customer) => customer.id === id)
}

// Helper functions for notifications
export const getNotificationsByUser = (userId: string): Notification[] => {
  // In a real app, this would filter by user's cases
  return mockNotifications
}

export const getUnreadNotificationsCount = (userId: string): number => {
  return getNotificationsByUser(userId).filter((n) => !n.isRead).length
}

export const markNotificationAsRead = (notificationId: string): void => {
  const notification = mockNotifications.find((n) => n.id === notificationId)
  if (notification) {
    notification.isRead = true
  }
}
