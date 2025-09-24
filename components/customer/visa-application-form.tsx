"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, CheckCircle } from "lucide-react"
import { mockVisaCases, mockCustomers } from "@/lib/mock-data"
import type { VisaCase, Customer } from "@/lib/types"

interface ApplicationData {
  personalInfo: {
    fullName: string
    email: string
    phone: string
    passportNumber: string
    nationality: string
    dateOfBirth: string
  }
  visaDetails: {
    type: string
    purpose: string
    duration: string
    priority: "standard" | "urgent" | "express"
  }
  documents: {
    passport: File | null
    photo: File | null
    supportingDocs: File[]
  }
  additionalInfo: string
}

export function VisaApplicationForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      passportNumber: "",
      nationality: "",
      dateOfBirth: "",
    },
    visaDetails: {
      type: "",
      purpose: "",
      duration: "",
      priority: "standard",
    },
    documents: {
      passport: null,
      photo: null,
      supportingDocs: [],
    },
    additionalInfo: "",
  })
  const [submittedApplication, setSubmittedApplication] = useState<VisaCase | null>(null)

  const visaTypes = ["Tourist Visa", "Business Visa", "Student Visa", "Work Visa", "Transit Visa", "Family Visit Visa"]

  const handlePersonalInfoChange = (field: string, value: string) => {
    setApplicationData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }))
  }

  const handleVisaDetailsChange = (field: string, value: string) => {
    setApplicationData((prev) => ({
      ...prev,
      visaDetails: { ...prev.visaDetails, [field]: value },
    }))
  }

  const handleFileUpload = (field: string, file: File | File[]) => {
    setApplicationData((prev) => ({
      ...prev,
      documents: { ...prev.documents, [field]: file },
    }))
  }

  const generateTrackingNumber = () => {
    return `VT${Date.now().toString().slice(-8)}`
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Create new customer if needed
    const newCustomer: Customer = {
      id: `cust_${Date.now()}`,
      name: applicationData.personalInfo.fullName,
      email: applicationData.personalInfo.email,
      phone: applicationData.personalInfo.phone,
      passportNumber: applicationData.personalInfo.passportNumber,
      nationality: applicationData.personalInfo.nationality,
      dateOfBirth: applicationData.personalInfo.dateOfBirth,
      createdAt: new Date().toISOString(),
    }

    // Create new visa case
    const newCase: VisaCase = {
      id: `case_${Date.now()}`,
      trackingNumber: generateTrackingNumber(),
      customerId: newCustomer.id,
      customer: newCustomer,
      visaType: applicationData.visaDetails.type,
      purpose: applicationData.visaDetails.purpose,
      priority: applicationData.visaDetails.priority,
      status: "received",
      submissionDate: new Date().toISOString(),
      estimatedCompletion: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      documents: [
        { name: "Passport Copy", type: "passport", uploadedAt: new Date().toISOString() },
        { name: "Passport Photo", type: "photo", uploadedAt: new Date().toISOString() },
      ],
      statusHistory: [
        {
          status: "received",
          timestamp: new Date().toISOString(),
          notes: "Application received and initial review completed",
          updatedBy: "system",
        },
      ],
      notes: applicationData.additionalInfo,
    }

    // Add to mock data (in real app, this would be API call)
    mockCustomers.push(newCustomer)
    mockVisaCases.push(newCase)

    setSubmittedApplication(newCase)
    setIsSubmitting(false)
  }

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return (
          applicationData.personalInfo.fullName &&
          applicationData.personalInfo.email &&
          applicationData.personalInfo.phone &&
          applicationData.personalInfo.passportNumber
        )
      case 2:
        return applicationData.visaDetails.type && applicationData.visaDetails.purpose
      case 3:
        return applicationData.documents.passport && applicationData.documents.photo
      default:
        return true
    }
  }

  if (submittedApplication) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl text-green-700">Application Submitted Successfully!</CardTitle>
          <CardDescription>Your visa stamping application has been received and is being processed.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Your Tracking Information</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-700">Tracking Number:</span>
                <span className="font-mono font-bold text-blue-900">{submittedApplication.trackingNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Application ID:</span>
                <span className="font-mono text-blue-900">{submittedApplication.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Estimated Completion:</span>
                <span className="text-blue-900">
                  {new Date(submittedApplication.estimatedCompletion).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Next Steps:</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>Your application will be reviewed within 24 hours</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>You'll receive email notifications for status updates</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>Use the tracking number to check status anytime</span>
              </li>
            </ul>
          </div>

          <div className="flex space-x-3">
            <Button
              onClick={() => {
                setSubmittedApplication(null)
                setCurrentStep(1)
                setApplicationData({
                  personalInfo: {
                    fullName: "",
                    email: "",
                    phone: "",
                    passportNumber: "",
                    nationality: "",
                    dateOfBirth: "",
                  },
                  visaDetails: { type: "", purpose: "", duration: "", priority: "standard" },
                  documents: { passport: null, photo: null, supportingDocs: [] },
                  additionalInfo: "",
                })
              }}
              variant="outline"
              className="flex-1"
            >
              Submit Another Application
            </Button>
            <Button
              onClick={() => {
                // Switch to tracking tab - in real app this would use router or context
                const trackingTab = document.querySelector('[value="tracking"]') as HTMLElement
                trackingTab?.click()
              }}
              className="flex-1"
            >
              Track This Application
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
                }`}
              >
                {step}
              </div>
              {step < 4 && <div className={`w-24 h-1 mx-2 ${currentStep > step ? "bg-blue-600" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-sm">
          <span className={currentStep >= 1 ? "text-blue-600 font-medium" : "text-gray-500"}>Personal Info</span>
          <span className={currentStep >= 2 ? "text-blue-600 font-medium" : "text-gray-500"}>Visa Details</span>
          <span className={currentStep >= 3 ? "text-blue-600 font-medium" : "text-gray-500"}>Documents</span>
          <span className={currentStep >= 4 ? "text-blue-600 font-medium" : "text-gray-500"}>Review & Submit</span>
        </div>
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>
            {currentStep === 1 && "Personal Information"}
            {currentStep === 2 && "Visa Details"}
            {currentStep === 3 && "Document Upload"}
            {currentStep === 4 && "Review & Submit"}
          </CardTitle>
          <CardDescription>
            {currentStep === 1 && "Please provide your personal details as they appear on your passport"}
            {currentStep === 2 && "Select your visa type and provide travel details"}
            {currentStep === 3 && "Upload required documents for your visa application"}
            {currentStep === 4 && "Review your application before submitting"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={applicationData.personalInfo.fullName}
                  onChange={(e) => handlePersonalInfoChange("fullName", e.target.value)}
                  placeholder="As shown on passport"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={applicationData.personalInfo.email}
                  onChange={(e) => handlePersonalInfoChange("email", e.target.value)}
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={applicationData.personalInfo.phone}
                  onChange={(e) => handlePersonalInfoChange("phone", e.target.value)}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="passportNumber">Passport Number *</Label>
                <Input
                  id="passportNumber"
                  value={applicationData.personalInfo.passportNumber}
                  onChange={(e) => handlePersonalInfoChange("passportNumber", e.target.value)}
                  placeholder="A12345678"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nationality">Nationality</Label>
                <Input
                  id="nationality"
                  value={applicationData.personalInfo.nationality}
                  onChange={(e) => handlePersonalInfoChange("nationality", e.target.value)}
                  placeholder="United States"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={applicationData.personalInfo.dateOfBirth}
                  onChange={(e) => handlePersonalInfoChange("dateOfBirth", e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 2: Visa Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="visaType">Visa Type *</Label>
                  <Select
                    value={applicationData.visaDetails.type}
                    onValueChange={(value) => handleVisaDetailsChange("type", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select visa type" />
                    </SelectTrigger>
                    <SelectContent>
                      {visaTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Processing Priority</Label>
                  <Select
                    value={applicationData.visaDetails.priority}
                    onValueChange={(value) => handleVisaDetailsChange("priority", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard (7-10 days)</SelectItem>
                      <SelectItem value="urgent">Urgent (3-5 days)</SelectItem>
                      <SelectItem value="express">Express (1-2 days)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="purpose">Purpose of Visit *</Label>
                <Input
                  id="purpose"
                  value={applicationData.visaDetails.purpose}
                  onChange={(e) => handleVisaDetailsChange("purpose", e.target.value)}
                  placeholder="Tourism, Business meeting, Conference, etc."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration of Stay</Label>
                <Input
                  id="duration"
                  value={applicationData.visaDetails.duration}
                  onChange={(e) => handleVisaDetailsChange("duration", e.target.value)}
                  placeholder="2 weeks, 1 month, etc."
                />
              </div>
            </div>
          )}

          {/* Step 3: Documents */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Passport Copy *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">Upload passport copy</p>
                    <Input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => e.target.files?.[0] && handleFileUpload("passport", e.target.files[0])}
                      className="hidden"
                      id="passport-upload"
                    />
                    <Label htmlFor="passport-upload" className="cursor-pointer">
                      <Button variant="outline" size="sm" asChild>
                        <span>Choose File</span>
                      </Button>
                    </Label>
                    {applicationData.documents.passport && (
                      <p className="text-xs text-green-600 mt-2">✓ {applicationData.documents.passport.name}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Passport Photo *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">Upload passport photo</p>
                    <Input
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      onChange={(e) => e.target.files?.[0] && handleFileUpload("photo", e.target.files[0])}
                      className="hidden"
                      id="photo-upload"
                    />
                    <Label htmlFor="photo-upload" className="cursor-pointer">
                      <Button variant="outline" size="sm" asChild>
                        <span>Choose File</span>
                      </Button>
                    </Label>
                    {applicationData.documents.photo && (
                      <p className="text-xs text-green-600 mt-2">✓ {applicationData.documents.photo.name}</p>
                    )}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Supporting Documents (Optional)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Upload additional documents</p>
                  <p className="text-xs text-gray-500 mb-2">
                    Travel itinerary, hotel bookings, invitation letters, etc.
                  </p>
                  <Input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={(e) => e.target.files && handleFileUpload("supportingDocs", Array.from(e.target.files))}
                    className="hidden"
                    id="supporting-docs-upload"
                  />
                  <Label htmlFor="supporting-docs-upload" className="cursor-pointer">
                    <Button variant="outline" size="sm" asChild>
                      <span>Choose Files</span>
                    </Button>
                  </Label>
                  {applicationData.documents.supportingDocs.length > 0 && (
                    <p className="text-xs text-green-600 mt-2">
                      ✓ {applicationData.documents.supportingDocs.length} files selected
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div>
                      <strong>Name:</strong> {applicationData.personalInfo.fullName}
                    </div>
                    <div>
                      <strong>Email:</strong> {applicationData.personalInfo.email}
                    </div>
                    <div>
                      <strong>Phone:</strong> {applicationData.personalInfo.phone}
                    </div>
                    <div>
                      <strong>Passport:</strong> {applicationData.personalInfo.passportNumber}
                    </div>
                    {applicationData.personalInfo.nationality && (
                      <div>
                        <strong>Nationality:</strong> {applicationData.personalInfo.nationality}
                      </div>
                    )}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Visa Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div>
                      <strong>Type:</strong> {applicationData.visaDetails.type}
                    </div>
                    <div>
                      <strong>Purpose:</strong> {applicationData.visaDetails.purpose}
                    </div>
                    <div>
                      <strong>Priority:</strong>{" "}
                      <Badge
                        variant={
                          applicationData.visaDetails.priority === "express"
                            ? "destructive"
                            : applicationData.visaDetails.priority === "urgent"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {applicationData.visaDetails.priority}
                      </Badge>
                    </div>
                    {applicationData.visaDetails.duration && (
                      <div>
                        <strong>Duration:</strong> {applicationData.visaDetails.duration}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Passport Copy: {applicationData.documents.passport?.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Passport Photo: {applicationData.documents.photo?.name}</span>
                    </div>
                    {applicationData.documents.supportingDocs.length > 0 && (
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Supporting Documents: {applicationData.documents.supportingDocs.length} files</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                <Textarea
                  id="additionalInfo"
                  value={applicationData.additionalInfo}
                  onChange={(e) => setApplicationData((prev) => ({ ...prev, additionalInfo: e.target.value }))}
                  placeholder="Any additional information or special requests..."
                  rows={3}
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t">
            <Button
              variant="outline"
              onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
              disabled={currentStep === 1}
            >
              Previous
            </Button>
            {currentStep < 4 ? (
              <Button onClick={() => setCurrentStep((prev) => prev + 1)} disabled={!isStepValid(currentStep)}>
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || !isStepValid(currentStep)}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
