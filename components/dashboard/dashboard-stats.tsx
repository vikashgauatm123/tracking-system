"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockVisaCases } from "@/lib/mock-data"
import type { DashboardStats as StatsType } from "@/lib/types"
import { Users, Clock, CheckCircle, AlertTriangle } from "lucide-react"

export function DashboardStats() {
  console.log("[v0] DashboardStats component starting")
  console.log("[v0] mockVisaCases:", mockVisaCases)

  // Calculate stats from mock data
  const stats: StatsType = {
    totalCases: mockVisaCases.length,
    activeCases: mockVisaCases.filter((c) => !["completed", "cancelled"].includes(c.currentStatus)).length,
    completedToday: mockVisaCases.filter(
      (c) => c.currentStatus === "completed" && c.updatedAt.toDateString() === new Date().toDateString(),
    ).length,
    overdueCase: mockVisaCases.filter(
      (c) => c.expectedCompletionDate && c.expectedCompletionDate < new Date() && c.currentStatus !== "completed",
    ).length,
    averageProcessingTime: 5.2, // Mock average in days
    statusBreakdown: mockVisaCases.reduce(
      (acc, visaCase) => {
        acc[visaCase.currentStatus] = (acc[visaCase.currentStatus] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    ),
  }

  console.log("[v0] Calculated stats:", stats)
  console.log("[v0] Status breakdown entries:", Object.entries(stats.statusBreakdown))

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCases}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Cases</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeCases}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedToday}</div>
            <p className="text-xs text-muted-foreground">Today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Cases</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.overdueCase}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Cases by Status</CardTitle>
          <CardDescription>Current distribution of visa cases across different processing stages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(stats.statusBreakdown).map(([status, count]) => {
              console.log("[v0] Rendering status entry:", { status, count })
              return (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-sm font-medium capitalize">{status.replace(/_/g, " ")}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{count} cases</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Processing Time */}
      <Card>
        <CardHeader>
          <CardTitle>Average Processing Time</CardTitle>
          <CardDescription>Current average time to complete visa processing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{stats.averageProcessingTime} days</div>
          <p className="text-sm text-muted-foreground mt-2">Based on completed cases in the last 30 days</p>
        </CardContent>
      </Card>
    </div>
  )
}
