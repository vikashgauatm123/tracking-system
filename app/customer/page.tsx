"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import type { User } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { CustomerTrackingForm } from "@/components/customer/customer-tracking-form"
import { VisaApplicationForm } from "@/components/customer/visa-application-form"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomerSupport } from "@/components/customer/customer-support"
import { CustomerProfile } from "@/components/customer/customer-profile"
import { NotificationSettings } from "@/components/notifications/notification-settings"
import { NotificationCenter } from "@/components/notifications/notification-center"

export default function CustomerPage() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/")
      return
    }

    setUser(currentUser)
    setLoading(false)
  }, [router])

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">VT</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Visa Tracking Portal</h1>
                <p className="text-xs text-gray-500">Real-time visa application tracking</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <NotificationCenter userId={user.id} />
              <div className="text-right">
                <p className="text-sm font-medium text-gray-700">{user.name}</p>
                <p className="text-xs text-gray-500">Customer Portal</p>
              </div>
              <Button variant="outline" onClick={logout} size="sm">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="apply" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="apply">Apply for Visa</TabsTrigger>
            <TabsTrigger value="tracking">Track Application</TabsTrigger>
            <TabsTrigger value="profile">My Profile</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>

          <TabsContent value="apply">
            <VisaApplicationForm />
          </TabsContent>

          <TabsContent value="tracking">
            <CustomerTrackingForm />
          </TabsContent>

          <TabsContent value="profile">
            <CustomerProfile user={user} />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationSettings />
          </TabsContent>

          <TabsContent value="support">
            <CustomerSupport />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
