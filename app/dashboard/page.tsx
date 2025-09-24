"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import type { User } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserManagement } from "@/components/dashboard/user-management"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { VisaCaseManagement } from "@/components/dashboard/visa-case-management"
import { WorkflowBoard } from "@/components/dashboard/workflow-board"
import { AdminReports } from "@/components/dashboard/admin-reports"
import { SystemAdmin } from "@/components/dashboard/system-admin"
import { NotificationCenter } from "@/components/notifications/notification-center"

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    console.log("[v0] Dashboard useEffect starting")
    const currentUser = getCurrentUser()
    console.log("[v0] Current user:", currentUser)

    if (!currentUser) {
      router.push("/")
      return
    }

    // Only admin and operations can access dashboard
    if (currentUser.role !== "admin" && currentUser.role !== "operations") {
      router.push("/customer")
      return
    }

    setUser(currentUser)
    setLoading(false)
    console.log("[v0] Dashboard setup complete")
  }, [router])

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return null
  }

  console.log("[v0] Rendering dashboard for user:", user)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Visa Tracking System</h1>
              <span className="ml-4 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <NotificationCenter userId={user.id} />
              <span className="text-sm text-gray-700">Welcome, {user.name}</span>
              <Button variant="outline" onClick={logout}>
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="workflow">Workflow</TabsTrigger>
            <TabsTrigger value="cases">Cases</TabsTrigger>
            {user.role === "admin" && <TabsTrigger value="users">User Management</TabsTrigger>}
            <TabsTrigger value="reports">Reports</TabsTrigger>
            {user.role === "admin" && <TabsTrigger value="admin">System Admin</TabsTrigger>}
          </TabsList>

          <TabsContent value="overview">
          
            <DashboardStats />
          </TabsContent>

          <TabsContent value="workflow">
            <WorkflowBoard />
          </TabsContent>

          <TabsContent value="cases">
            <VisaCaseManagement />
          </TabsContent>

          {user.role === "admin" && (
            <TabsContent value="users">
              <UserManagement />
            </TabsContent>
          )}

          <TabsContent value="reports">
            <AdminReports />
          </TabsContent>

          {user.role === "admin" && (
            <TabsContent value="admin">
              <SystemAdmin />
            </TabsContent>
          )}
        </Tabs>
      </main>
    </div>
  )
}
