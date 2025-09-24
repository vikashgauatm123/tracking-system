"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockVisaCases } from "@/lib/mock-data"
import type { VisaCase, VisaStatus } from "@/lib/types"
import { Clock, User } from "lucide-react"

export function WorkflowBoard() {
  const [cases] = useState<VisaCase[]>(mockVisaCases)

  const statusColumns: { status: VisaStatus; title: string; color: string }[] = [
    { status: "received_from_customer", title: "Received", color: "bg-blue-100 border-blue-200" },
    { status: "sent_to_stamping", title: "Sent to Stamping", color: "bg-yellow-100 border-yellow-200" },
    { status: "at_stamping_department", title: "At Stamping", color: "bg-orange-100 border-orange-200" },
    { status: "received_from_stamping", title: "Received Back", color: "bg-purple-100 border-purple-200" },
    { status: "ready_for_pickup", title: "Ready for Pickup", color: "bg-green-100 border-green-200" },
    { status: "completed", title: "Completed", color: "bg-gray-100 border-gray-200" },
  ]

  const getCasesByStatus = (status: VisaStatus) => {
    return cases.filter((visaCase) => visaCase.currentStatus === status)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "border-l-red-500"
      case "high":
        return "border-l-orange-500"
      case "medium":
        return "border-l-blue-500"
      case "low":
        return "border-l-gray-500"
      default:
        return "border-l-gray-500"
    }
  }

  const getDaysInStatus = (visaCase: VisaCase) => {
    const lastUpdate = visaCase.statusHistory[visaCase.statusHistory.length - 1]
    const daysDiff = Math.floor((new Date().getTime() - lastUpdate.timestamp.getTime()) / (1000 * 3600 * 24))
    return daysDiff
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Workflow Board</h2>
          <p className="text-muted-foreground">Visual overview of all visa cases by processing stage</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statusColumns.map((column) => {
          const columnCases = getCasesByStatus(column.status)
          return (
            <Card key={column.status} className={`${column.color} min-h-[400px]`}>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  {column.title}
                  <Badge variant="secondary" className="ml-2">
                    {columnCases.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {columnCases.map((visaCase) => (
                  <Card
                    key={visaCase.id}
                    className={`p-3 bg-white shadow-sm border-l-4 ${getPriorityColor(visaCase.priority)} hover:shadow-md transition-shadow cursor-pointer`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-gray-600">{visaCase.trackingNumber}</p>
                        <Badge
                          variant={
                            visaCase.priority === "urgent" || visaCase.priority === "high" ? "destructive" : "secondary"
                          }
                          className="text-xs"
                        >
                          {visaCase.priority.toUpperCase()}
                        </Badge>
                      </div>

                      <div>
                        <p className="font-medium text-sm">{visaCase.customer.name}</p>
                        <p className="text-xs text-gray-500">{visaCase.visaType}</p>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {getDaysInStatus(visaCase)}d
                        </div>
                        <div className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {visaCase.customer.nationality.slice(0, 2).toUpperCase()}
                        </div>
                      </div>

                      {visaCase.expectedCompletionDate && (
                        <div className="text-xs text-gray-500">
                          Due: {visaCase.expectedCompletionDate.toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </Card>
                ))}

                {columnCases.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <p className="text-sm">No cases</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* On Hold and Cancelled Cases */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-red-50 border-red-200">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center justify-between text-red-800">
              On Hold
              <Badge variant="destructive">{getCasesByStatus("on_hold").length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {getCasesByStatus("on_hold").map((visaCase) => (
                <div key={visaCase.id} className="flex items-center justify-between p-2 bg-white rounded border">
                  <div>
                    <p className="text-sm font-medium">{visaCase.trackingNumber}</p>
                    <p className="text-xs text-gray-500">{visaCase.customer.name}</p>
                  </div>
                  <Badge variant="destructive" className="text-xs">
                    {getDaysInStatus(visaCase)}d
                  </Badge>
                </div>
              ))}
              {getCasesByStatus("on_hold").length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No cases on hold</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-50 border-gray-200">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center justify-between text-gray-800">
              Cancelled
              <Badge variant="secondary">{getCasesByStatus("cancelled").length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {getCasesByStatus("cancelled").map((visaCase) => (
                <div key={visaCase.id} className="flex items-center justify-between p-2 bg-white rounded border">
                  <div>
                    <p className="text-sm font-medium">{visaCase.trackingNumber}</p>
                    <p className="text-xs text-gray-500">{visaCase.customer.name}</p>
                  </div>
                  <p className="text-xs text-gray-500">{visaCase.updatedAt.toLocaleDateString()}</p>
                </div>
              ))}
              {getCasesByStatus("cancelled").length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No cancelled cases</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
