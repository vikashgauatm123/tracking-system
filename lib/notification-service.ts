import type { VisaCase, Notification, User } from "./types"

export class NotificationService {
  // Mock notification templates
  private static templates = {
    status_update: {
      title: "Status Update",
      message: (trackingNumber: string, status: string) =>
        `Your visa application ${trackingNumber} status has been updated to ${status.replace(/_/g, " ")}`,
    },
    completion: {
      title: "Visa Ready",
      message: (trackingNumber: string) => `Great news! Your visa ${trackingNumber} is ready for pickup`,
    },
    delay_alert: {
      title: "Processing Delay",
      message: (trackingNumber: string) =>
        `Your visa application ${trackingNumber} is experiencing a slight delay. We'll keep you updated.`,
    },
    urgent: {
      title: "Urgent: Action Required",
      message: (trackingNumber: string, details: string) =>
        `Urgent: ${details} for application ${trackingNumber}. Please contact us immediately.`,
    },
  }

  // Send email notification (mock implementation)
  static async sendEmail(to: string, subject: string, message: string, template = "default"): Promise<boolean> {
    console.log(`[EMAIL] To: ${to}, Subject: ${subject}, Message: ${message}`)

    // Mock email sending delay
    await new Promise((resolve) => setTimeout(resolve, 100))

    // Mock success rate (95% success)
    return Math.random() > 0.05
  }

  // Send SMS notification (mock implementation)
  static async sendSMS(to: string, message: string): Promise<boolean> {
    console.log(`[SMS] To: ${to}, Message: ${message}`)

    // Mock SMS sending delay
    await new Promise((resolve) => setTimeout(resolve, 150))

    // Mock success rate (90% success)
    return Math.random() > 0.1
  }

  // Create in-app notification
  static createNotification(visaCaseId: string, type: Notification["type"], customMessage?: string): Notification {
    const template = this.templates[type]

    return {
      id: `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      visaCaseId,
      type,
      title: template.title,
      message: customMessage || template.message("VT2024080001", "at stamping department"),
      isRead: false,
      createdAt: new Date(),
    }
  }

  // Send notification for status change
  static async notifyStatusChange(
    visaCase: VisaCase,
    newStatus: string,
    user: User,
    notificationPreferences: {
      email: boolean
      sms: boolean
      push: boolean
    },
  ): Promise<void> {
    const message = this.templates.status_update.message(visaCase.trackingNumber, newStatus)

    // Send email notification
    if (notificationPreferences.email && user.email) {
      await this.sendEmail(user.email, "Visa Status Update", message)
    }

    // Send SMS notification
    if (notificationPreferences.sms) {
      // In a real app, you'd get the phone number from user profile
      await this.sendSMS("+1234567890", message)
    }

    // Create in-app notification
    if (notificationPreferences.push) {
      const notification = this.createNotification(visaCase.id, "status_update", message)

      // In a real app, you'd save this to the database
      console.log("[IN-APP NOTIFICATION]", notification)
    }
  }

  // Send completion notification
  static async notifyCompletion(
    visaCase: VisaCase,
    user: User,
    notificationPreferences: {
      email: boolean
      sms: boolean
      push: boolean
    },
  ): Promise<void> {
    const message = this.templates.completion.message(visaCase.trackingNumber)

    if (notificationPreferences.email && user.email) {
      await this.sendEmail(user.email, "Visa Ready for Pickup", message)
    }

    if (notificationPreferences.sms) {
      await this.sendSMS("+1234567890", message)
    }

    if (notificationPreferences.push) {
      const notification = this.createNotification(visaCase.id, "completion", message)
      console.log("[IN-APP NOTIFICATION]", notification)
    }
  }

  // Send delay alert
  static async notifyDelay(
    visaCase: VisaCase,
    user: User,
    reason: string,
    notificationPreferences: {
      email: boolean
      sms: boolean
      push: boolean
    },
  ): Promise<void> {
    const message = `${this.templates.delay_alert.message(visaCase.trackingNumber)} Reason: ${reason}`

    if (notificationPreferences.email && user.email) {
      await this.sendEmail(user.email, "Processing Delay Alert", message)
    }

    if (notificationPreferences.sms) {
      await this.sendSMS("+1234567890", message)
    }

    if (notificationPreferences.push) {
      const notification = this.createNotification(visaCase.id, "delay_alert", message)
      console.log("[IN-APP NOTIFICATION]", notification)
    }
  }

  // Send urgent notification
  static async notifyUrgent(
    visaCase: VisaCase,
    user: User,
    details: string,
    notificationPreferences: {
      email: boolean
      sms: boolean
      push: boolean
    },
  ): Promise<void> {
    const message = this.templates.urgent.message(visaCase.trackingNumber, details)

    // Always send urgent notifications regardless of preferences
    if (user.email) {
      await this.sendEmail(user.email, "URGENT: Action Required", message)
    }

    await this.sendSMS("+1234567890", message)

    const notification = this.createNotification(visaCase.id, "urgent", message)
    console.log("[URGENT IN-APP NOTIFICATION]", notification)
  }
}
