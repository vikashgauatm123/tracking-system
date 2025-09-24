"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { mockVisaCases, mockCustomers } from "@/lib/mock-data"
import { getCurrentUser } from "@/lib/auth"
import { NotificationService } from "@/lib/notification-service"
import type { VisaCase, Customer, VisaStatus, StatusHistory } from "@/lib/types"
import { Plus, Eye, Search, Filter, ArrowRight, Clock } from "lucide-react"

export function VisaCaseManagement() {
  const [cases, setCases] = useState<VisaCase[]>(mockVisaCases)
  const [customers] = useState<Customer[]>(mockCustomers)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isStatusUpdateDialogOpen, setIsStatusUpdateDialogOpen] = useState(false)
  const [selectedCase, setSelectedCase] = useState<VisaCase | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [statusUpdateData, setStatusUpdateData] = useState({
    newStatus: "" as VisaStatus,
    notes: "",
  })
  const [formData, setFormData] = useState({
    customerId: "",
    visaType: "",
    priority: "medium" as "low" | "medium" | "high" | "urgent",
    notes: "",
    expectedCompletionDate: "",
  })

  const filteredCases = cases.filter((visaCase) => {
    const matchesSearch =
      visaCase.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visaCase.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visaCase.visaType.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || visaCase.currentStatus === statusFilter

    return matchesSearch && matchesStatus
  })

  const generateTrackingNumber = () => {
    const date = new Date()
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    const sequence = String(cases.length + 1).padStart(3, "0")
    return `VT${year}${month}${day}${sequence}`
  }

  const handleCreateCase = () => {
    const customer = customers.find((c) => c.id === formData.customerId)
    if (!customer) return

    const newCase: VisaCase = {
      id: `case_${Date.now()}`,
      trackingNumber: generateTrackingNumber(),
      customerId: formData.customerId,
      customer,
      visaType: formData.visaType,
      applicationDate: new Date(),
      expectedCompletionDate: formData.expectedCompletionDate ? new Date(formData.expectedCompletionDate) : undefined,
      currentStatus: "received_from_customer",
      priority: formData.priority,
      notes: formData.notes,
      documents: [],
      statusHistory: [
        {
          id: `history_${Date.now()}`,
          visaCaseId: `case_${Date.now()}`,
          status: "received_from_customer",
          notes: "Case created and received from customer",
          updatedBy: "3",
          updatedByUser: {
            id: "3",
            username: "operations",
            name: "Operations Manager",
            role: "operations",
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          timestamp: new Date(),
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setCases([...cases, newCase])
    setFormData({
      customerId: "",
      visaType: "",
      priority: "medium",
      notes: "",
      expectedCompletionDate: "",
    })
    setIsCreateDialogOpen(false)
  }

  const getStatusColor = (status: VisaStatus) => {
    switch (status) {
      case "received_from_customer":
        return "secondary"
      case "sent_to_stamping":
        return "default"
      case "at_stamping_department":
        return "default"
      case "received_from_stamping":
        return "default"
      case "ready_for_pickup":
        return "default"
      case "completed":
        return "default"
      case "on_hold":
        return "destructive"
      case "cancelled":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "destructive"
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const formatStatus = (status: string) => {
    return status.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
  }

  const handleViewCase = (visaCase: VisaCase) => {
    setSelectedCase(visaCase)
    setIsViewDialogOpen(true)
  }

  const getValidNextStatuses = (currentStatus: VisaStatus): VisaStatus[] => {
    const statusFlow: Record<VisaStatus, VisaStatus[]> = {
      received_from_customer: ["sent_to_stamping", "on_hold", "cancelled"],
      sent_to_stamping: ["at_stamping_department", "on_hold", "cancelled"],
      at_stamping_department: ["received_from_stamping", "on_hold", "cancelled"],
      received_from_stamping: ["ready_for_pickup", "on_hold"],
      ready_for_pickup: ["completed", "on_hold"],
      completed: [],
      on_hold: [
        "received_from_customer",
        "sent_to_stamping",
        "at_stamping_department",
        "received_from_stamping",
        "ready_for_pickup",
      ],
      cancelled: [],
    }
    return statusFlow[currentStatus] || []
  }

  const handleStatusUpdate = async () => {
    if (!selectedCase || !statusUpdateData.newStatus) return

    const currentUser = getCurrentUser()
    if (!currentUser) return

    const newStatusHistory: StatusHistory = {
      id: `history_${Date.now()}`,
      visaCaseId: selectedCase.id,
      status: statusUpdateData.newStatus,
      notes: statusUpdateData.notes || `Status updated to ${formatStatus(statusUpdateData.newStatus)}`,
      updatedBy: currentUser.id,
      updatedByUser: currentUser,
      timestamp: new Date(),
    }

    const updatedCase: VisaCase = {
      ...selectedCase,
      currentStatus: statusUpdateData.newStatus,
      statusHistory: [...selectedCase.statusHistory, newStatusHistory],
      updatedAt: new Date(),
    }

    setCases(cases.map((c) => (c.id === selectedCase.id ? updatedCase : c)))
    setSelectedCase(updatedCase)

    // Send notification for status change
    await NotificationService.notifyStatusChange(updatedCase, statusUpdateData.newStatus, currentUser, {
      email: true,
      sms: false,
      push: true,
    })

    // Send completion notification if status is completed
    if (statusUpdateData.newStatus === "completed") {
      await NotificationService.notifyCompletion(updatedCase, currentUser, {
        email: true,
        sms: true,
        push: true,
      })
    }

    setStatusUpdateData({ newStatus: "" as VisaStatus, notes: "" })
    setIsStatusUpdateDialogOpen(false)
  }

  const handleUpdateStatus = (visaCase: VisaCase) => {
    setSelectedCase(visaCase)
    setStatusUpdateData({ newStatus: "" as VisaStatus, notes: "" })
    setIsStatusUpdateDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Visa Case Management</CardTitle>
              <CardDescription>Create, view, and manage all visa applications</CardDescription>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Case
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Visa Case</DialogTitle>
                  <DialogDescription>Enter the details for a new visa application</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customer">Customer</Label>
                      <Select
                        value={formData.customerId}
                        onValueChange={(value) => setFormData({ ...formData, customerId: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select customer" />
                        </SelectTrigger>
                        <SelectContent>
                          {customers.map((customer) => (
                            <SelectItem key={customer.id} value={customer.id}>
                              {customer.name} - {customer.passportNumber}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="visaType">Visa Type</Label>
                      <Select
                        value={formData.visaType}
                        onValueChange={(value) => setFormData({ ...formData, visaType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select visa type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Tourist Visa">Tourist Visa</SelectItem>
                          <SelectItem value="Business Visa">Business Visa</SelectItem>
                          <SelectItem value="Student Visa">Student Visa</SelectItem>
                          <SelectItem value="Work Visa">Work Visa</SelectItem>
                          <SelectItem value="Transit Visa">Transit Visa</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority</Label>
                      <Select
                        value={formData.priority}
                        onValueChange={(value: "low" | "medium" | "high" | "urgent") =>
                          setFormData({ ...formData, priority: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="expectedDate">Expected Completion</Label>
                      <Input
                        id="expectedDate"
                        type="date"
                        value={formData.expectedCompletionDate}
                        onChange={(e) => setFormData({ ...formData, expectedCompletionDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Enter any additional notes or special instructions"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    />
                  </div>
                  <Button onClick={handleCreateCase} className="w-full">
                    Create Case
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search and Filter */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by tracking number, customer name, or visa type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="received_from_customer">Received from Customer</SelectItem>
                  <SelectItem value="sent_to_stamping">Sent to Stamping</SelectItem>
                  <SelectItem value="at_stamping_department">At Stamping Department</SelectItem>
                  <SelectItem value="received_from_stamping">Received from Stamping</SelectItem>
                  <SelectItem value="ready_for_pickup">Ready for Pickup</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="on_hold">On Hold</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Cases Table */}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tracking Number</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Visa Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Applied</TableHead>
                <TableHead>Expected</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCases.map((visaCase) => (
                <TableRow key={visaCase.id}>
                  <TableCell className="font-medium">{visaCase.trackingNumber}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{visaCase.customer.name}</div>
                      <div className="text-sm text-muted-foreground">{visaCase.customer.passportNumber}</div>
                    </div>
                  </TableCell>
                  <TableCell>{visaCase.visaType}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(visaCase.currentStatus)}>
                      {formatStatus(visaCase.currentStatus)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getPriorityColor(visaCase.priority)}>{visaCase.priority.toUpperCase()}</Badge>
                  </TableCell>
                  <TableCell>{visaCase.applicationDate.toLocaleDateString()}</TableCell>
                  <TableCell>
                    {visaCase.expectedCompletionDate ? visaCase.expectedCompletionDate.toLocaleDateString() : "N/A"}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" onClick={() => handleViewCase(visaCase)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleUpdateStatus(visaCase)}>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredCases.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">No visa cases found matching your criteria.</div>
          )}
        </CardContent>
      </Card>

      {/* Status Update Dialog */}
      <Dialog open={isStatusUpdateDialogOpen} onOpenChange={setIsStatusUpdateDialogOpen}>
        <DialogContent className="max-w-2xl">
          {selectedCase && (
            <>
              <DialogHeader>
                <DialogTitle>Update Case Status</DialogTitle>
                <DialogDescription>
                  Update the status for case {selectedCase.trackingNumber} - {selectedCase.customer.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                {/* Current Status */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Current Status</p>
                    <Badge variant={getStatusColor(selectedCase.currentStatus)} className="mt-1">
                      {formatStatus(selectedCase.currentStatus)}
                    </Badge>
                  </div>
                  <Clock className="h-5 w-5 text-gray-400" />
                </div>

                {/* Status Workflow */}
                <div className="space-y-4">
                  <Label>Next Status</Label>
                  <Select
                    value={statusUpdateData.newStatus}
                    onValueChange={(value: VisaStatus) =>
                      setStatusUpdateData({ ...statusUpdateData, newStatus: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select next status" />
                    </SelectTrigger>
                    <SelectContent>
                      {getValidNextStatuses(selectedCase.currentStatus).map((status) => (
                        <SelectItem key={status} value={status}>
                          {formatStatus(status)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {getValidNextStatuses(selectedCase.currentStatus).length === 0 && (
                    <p className="text-sm text-muted-foreground">No further status updates available for this case.</p>
                  )}
                </div>

                {/* Status Update Notes */}
                <div className="space-y-2">
                  <Label htmlFor="statusNotes">Notes (Optional)</Label>
                  <Textarea
                    id="statusNotes"
                    placeholder="Add notes about this status update..."
                    value={statusUpdateData.notes}
                    onChange={(e) => setStatusUpdateData({ ...statusUpdateData, notes: e.target.value })}
                    rows={3}
                  />
                </div>

                {/* Workflow Guide */}
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Workflow Guide</h4>
                  <div className="text-xs text-blue-700 space-y-1">
                    <p>
                      • <strong>Received from Customer</strong> → Sent to Stamping
                    </p>
                    <p>
                      • <strong>Sent to Stamping</strong> → At Stamping Department
                    </p>
                    <p>
                      • <strong>At Stamping Department</strong> → Received from Stamping
                    </p>
                    <p>
                      • <strong>Received from Stamping</strong> → Ready for Pickup
                    </p>
                    <p>
                      • <strong>Ready for Pickup</strong> → Completed
                    </p>
                    <p>
                      • Any status can be put <strong>On Hold</strong> or <strong>Cancelled</strong>
                    </p>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button onClick={handleStatusUpdate} disabled={!statusUpdateData.newStatus} className="flex-1">
                    Update Status
                  </Button>
                  <Button variant="outline" onClick={() => setIsStatusUpdateDialogOpen(false)} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* View Case Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedCase && (
            <>
              <DialogHeader>
                <DialogTitle>Visa Case Details</DialogTitle>
                <DialogDescription>Tracking Number: {selectedCase.trackingNumber}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                {/* Case Overview */}
                <div className="grid grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Customer Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <strong>Name:</strong> {selectedCase.customer.name}
                      </div>
                      <div>
                        <strong>Email:</strong> {selectedCase.customer.email}
                      </div>
                      <div>
                        <strong>Phone:</strong> {selectedCase.customer.phone}
                      </div>
                      <div>
                        <strong>Passport:</strong> {selectedCase.customer.passportNumber}
                      </div>
                      <div>
                        <strong>Nationality:</strong> {selectedCase.customer.nationality}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Case Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <strong>Visa Type:</strong> {selectedCase.visaType}
                      </div>
                      <div>
                        <strong>Current Status:</strong>{" "}
                        <Badge variant={getStatusColor(selectedCase.currentStatus)}>
                          {formatStatus(selectedCase.currentStatus)}
                        </Badge>
                      </div>
                      <div>
                        <strong>Priority:</strong>{" "}
                        <Badge variant={getPriorityColor(selectedCase.priority)}>
                          {selectedCase.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <div>
                        <strong>Applied:</strong> {selectedCase.applicationDate.toLocaleDateString()}
                      </div>
                      {selectedCase.expectedCompletionDate && (
                        <div>
                          <strong>Expected:</strong> {selectedCase.expectedCompletionDate.toLocaleDateString()}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Status History */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Status History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedCase.statusHistory.map((history) => (
                        <div key={history.id} className="flex items-start space-x-4 pb-4 border-b last:border-b-0">
                          <div className="flex-shrink-0">
                            <div className="w-3 h-3 bg-blue-500 rounded-full mt-2" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-gray-900">{formatStatus(history.status)}</p>
                              <p className="text-sm text-gray-500">
                                {history.timestamp.toLocaleDateString()} at {history.timestamp.toLocaleTimeString()}
                              </p>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{history.notes}</p>
                            <p className="text-xs text-gray-500 mt-1">Updated by: {history.updatedByUser.name}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Notes */}
                {selectedCase.notes && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{selectedCase.notes}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
