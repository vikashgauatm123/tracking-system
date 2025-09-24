"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { getVisaCaseByTrackingNumber } from "@/lib/mock-data"
import type { VisaCase } from "@/lib/types"
import { Search, Calendar, User, FileText, Clock, MapPin, Phone, Mail, CheckCircle, AlertCircle } from "lucide-react"

export function CustomerTrackingForm() {
  const [trackingNumber, setTrackingNumber] = useState("")
  const [visaCase, setVisaCase] = useState<VisaCase | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!trackingNumber.trim()) {
      setError("Please enter a tracking number")
      return
    }

    setLoading(true)
    setError("")

    // Simulate API call delay
    setTimeout(() => {
      const foundCase = getVisaCaseByTrackingNumber(trackingNumber.trim())
      if (foundCase) {
        setVisaCase(foundCase)
        setError("")
      } else {
        setVisaCase(null)
        setError("No visa case found with this tracking number")
      }
      setLoading(false)
    }, 500)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "received_from_customer":
        return "bg-blue-500"
      case "sent_to_stamping":
        return "bg-yellow-500"
      case "at_stamping_department":
        return "bg-orange-500"
      case "received_from_stamping":
        return "bg-purple-500"
      case "ready_for_pickup":
        return "bg-green-500"
      case "completed":
        return "bg-gray-500"
      case "on_hold":
        return "bg-red-500"
      case "cancelled":
        return "bg-red-600"
      default:
        return "bg-gray-400"
    }
  }

  const formatStatus = (status: string) => {
    return status.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
  }

  const getProgressPercentage = (status: string) => {
    const statusOrder = [
      "received_from_customer",
      "sent_to_stamping",
      "at_stamping_department",
      "received_from_stamping",
      "ready_for_pickup",
      "completed",
    ]
    const currentIndex = statusOrder.indexOf(status)
    if (currentIndex === -1) return 0
    return ((currentIndex + 1) / statusOrder.length) * 100
  }

  const getEstimatedDays = (status: string) => {
    const estimates: Record<string, number> = {
      received_from_customer: 7,
      sent_to_stamping: 5,
      at_stamping_department: 3,
      received_from_stamping: 2,
      ready_for_pickup: 1,
      completed: 0,
    }
    return estimates[status] || 0
  }

  const isOverdue = (visaCase: VisaCase) => {
    return (
      visaCase.expectedCompletionDate &&
      visaCase.expectedCompletionDate < new Date() &&
      visaCase.currentStatus !== "completed"
    )
  }

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <Card className="border-2 border-dashed border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <Search className="h-5 w-5 text-blue-600" />
            <span>Track Your Visa Application</span>
          </CardTitle>
          <CardDescription>
            Enter your tracking number to get real-time updates on your visa processing status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <div className="flex-1">
              <Label htmlFor="tracking" className="sr-only">
                Tracking Number
              </Label>
              <Input
                id="tracking"
                placeholder="Enter your tracking number (e.g., VT2024080001)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="text-center text-lg font-mono"
              />
            </div>
            <Button onClick={handleSearch} disabled={loading} size="lg" className="px-8">
              <Search className="h-4 w-4 mr-2" />
              {loading ? "Searching..." : "Track"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {visaCase && (
        <div className="space-y-6">
          {/* Status Overview */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Application Status</span>
                  </CardTitle>
                  <CardDescription>Tracking Number: {visaCase.trackingNumber}</CardDescription>
                </div>
                <div className="text-right">
                  <Badge
                    variant={visaCase.currentStatus === "completed" ? "default" : "secondary"}
                    className="text-sm px-3 py-1"
                  >
                    {formatStatus(visaCase.currentStatus)}
                  </Badge>
                  {isOverdue(visaCase) && (
                    <div className="mt-1">
                      <Badge variant="destructive" className="text-xs">
                        Overdue
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Processing Progress</span>
                    <span>{Math.round(getProgressPercentage(visaCase.currentStatus))}% Complete</span>
                  </div>
                  <Progress value={getProgressPercentage(visaCase.currentStatus)} className="h-3" />
                </div>

                {/* Key Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium">Applied</p>
                      <p className="text-sm text-gray-600">{visaCase.applicationDate.toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Clock className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium">Estimated Completion</p>
                      <p className="text-sm text-gray-600">
                        {getEstimatedDays(visaCase.currentStatus) > 0
                          ? `${getEstimatedDays(visaCase.currentStatus)} days remaining`
                          : "Processing complete"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <FileText className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="text-sm font-medium">Visa Type</p>
                      <p className="text-sm text-gray-600">{visaCase.visaType}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Status Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Processing Timeline</CardTitle>
              <CardDescription>Detailed history of your visa application processing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {visaCase.statusHistory.map((history, index) => {
                  const isCompleted =
                    index < visaCase.statusHistory.length - 1 || visaCase.currentStatus === "completed"
                  const isCurrent =
                    index === visaCase.statusHistory.length - 1 && visaCase.currentStatus !== "completed"

                  return (
                    <div key={history.id} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 relative">
                        <div
                          className={`w-4 h-4 rounded-full border-2 ${
                            isCompleted
                              ? "bg-green-500 border-green-500"
                              : isCurrent
                                ? `${getStatusColor(history.status)} border-white`
                                : "bg-gray-200 border-gray-300"
                          } flex items-center justify-center`}
                        >
                          {isCompleted && <CheckCircle className="h-3 w-3 text-white" />}
                        </div>
                        {index < visaCase.statusHistory.length - 1 && (
                          <div
                            className={`absolute top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-8 ${
                              isCompleted ? "bg-green-500" : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm font-medium ${isCurrent ? "text-blue-600" : "text-gray-900"}`}>
                            {formatStatus(history.status)}
                          </p>
                          <p className="text-sm text-gray-500">
                            {history.timestamp.toLocaleDateString()} at {history.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{history.notes}</p>
                        {isCurrent && (
                          <div className="mt-2 p-2 bg-blue-50 rounded-md">
                            <p className="text-xs text-blue-700 font-medium">Current Status</p>
                            <p className="text-xs text-blue-600">
                              Estimated completion: {getEstimatedDays(history.status)} days
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Customer Information & Contact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Your Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium">{visaCase.customer.name}</p>
                    <p className="text-xs text-gray-500">Full Name</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium">{visaCase.customer.passportNumber}</p>
                    <p className="text-xs text-gray-500">Passport Number</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium">{visaCase.customer.nationality}</p>
                    <p className="text-xs text-gray-500">Nationality</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>Keep your contact details updated</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium">{visaCase.customer.email}</p>
                    <p className="text-xs text-gray-500">Email Address</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium">{visaCase.customer.phone}</p>
                    <p className="text-xs text-gray-500">Phone Number</p>
                  </div>
                </div>
                <Separator />
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Update Contact Information
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Important Notes */}
          {visaCase.notes && (
            <Card className="border-l-4 border-l-yellow-500 bg-yellow-50">
              <CardHeader>
                <CardTitle className="text-yellow-800">Important Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-yellow-700">{visaCase.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Next Steps */}
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-800">What Happens Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-blue-700">
                {visaCase.currentStatus === "received_from_customer" && (
                  <p>Your application is being reviewed and will be sent to the stamping department soon.</p>
                )}
                {visaCase.currentStatus === "sent_to_stamping" && (
                  <p>Your application has been sent to the stamping department and is in queue for processing.</p>
                )}
                {visaCase.currentStatus === "at_stamping_department" && (
                  <p>
                    Your visa is currently being processed at the stamping department. This typically takes 2-3 business
                    days.
                  </p>
                )}
                {visaCase.currentStatus === "received_from_stamping" && (
                  <p>Great news! Your visa has been processed and returned. We're preparing it for pickup/delivery.</p>
                )}
                {visaCase.currentStatus === "ready_for_pickup" && (
                  <p>
                    Your visa is ready! Please visit our office during business hours or wait for delivery if arranged.
                  </p>
                )}
                {visaCase.currentStatus === "completed" && (
                  <p>Your visa application has been completed successfully. Thank you for choosing our services!</p>
                )}
                {visaCase.currentStatus === "on_hold" && (
                  <p>Your application is temporarily on hold. Our team will contact you with further instructions.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Demo Information */}
      <Card className="bg-gray-50 border-gray-200">
        <CardHeader>
          <CardTitle className="text-gray-700">Demo Information</CardTitle>
          <CardDescription>Use these sample tracking numbers to explore the system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-mono font-medium">VT2024080001</span>
                <Badge variant="secondary" className="text-xs">
                  At Stamping
                </Badge>
              </div>
              <p className="text-xs text-gray-600">Tourist Visa - John Smith</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-mono font-medium">VT2024080002</span>
                <Badge variant="default" className="text-xs">
                  Ready for Pickup
                </Badge>
              </div>
              <p className="text-xs text-gray-600">Business Visa - Maria Garcia</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
