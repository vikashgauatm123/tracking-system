"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Phone, Mail, Clock, MessageSquare, Send, CheckCircle, HelpCircle } from "lucide-react"

export function CustomerSupport() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    subject: "",
    category: "",
    message: "",
    priority: "medium",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true)
      setFormData({ subject: "", category: "", message: "", priority: "medium" })
      setTimeout(() => setSubmitted(false), 5000)
    }, 500)
  }

  return (
    <div className="space-y-6">
      {submitted && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">
            Your support request has been submitted successfully! We'll get back to you within 24 hours.
          </AlertDescription>
        </Alert>
      )}

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <CardHeader>
            <Phone className="h-8 w-8 text-blue-600 mx-auto" />
            <CardTitle className="text-lg">Phone Support</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600">+1 (555) 123-4567</p>
            <p className="text-sm text-gray-600 mt-2">Monday - Friday</p>
            <p className="text-sm text-gray-600">9:00 AM - 6:00 PM EST</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Mail className="h-8 w-8 text-green-600 mx-auto" />
            <CardTitle className="text-lg">Email Support</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-bold text-green-600">support@visatracking.com</p>
            <p className="text-sm text-gray-600 mt-2">Response within</p>
            <p className="text-sm text-gray-600">24 hours</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Clock className="h-8 w-8 text-purple-600 mx-auto" />
            <CardTitle className="text-lg">Business Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-medium text-purple-600">Monday - Friday</p>
            <p className="text-sm text-gray-600">9:00 AM - 6:00 PM EST</p>
            <p className="text-sm font-medium text-purple-600 mt-2">Saturday</p>
            <p className="text-sm text-gray-600">10:00 AM - 2:00 PM EST</p>
          </CardContent>
        </Card>
      </div>

      {/* Support Request Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5" />
            <span>Submit Support Request</span>
          </CardTitle>
          <CardDescription>
            Need help with your visa application? Send us a message and we'll get back to you as soon as possible.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="status_inquiry">Status Inquiry</SelectItem>
                    <SelectItem value="document_issue">Document Issue</SelectItem>
                    <SelectItem value="payment_question">Payment Question</SelectItem>
                    <SelectItem value="appointment_scheduling">Appointment Scheduling</SelectItem>
                    <SelectItem value="technical_support">Technical Support</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value })}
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
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Brief description of your issue"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Please provide detailed information about your issue or question..."
                rows={5}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              <Send className="h-4 w-4 mr-2" />
              Submit Support Request
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <HelpCircle className="h-5 w-5" />
            <span>Frequently Asked Questions</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-900">How long does visa processing take?</h4>
              <p className="text-sm text-gray-600 mt-1">
                Processing times vary by visa type and current workload. Tourist visas typically take 5-7 business days,
                while business visas may take 7-10 business days.
              </p>
            </div>
            <Separator />
            <div>
              <h4 className="font-medium text-gray-900">Can I track my application status online?</h4>
              <p className="text-sm text-gray-600 mt-1">
                Yes! Use your tracking number on this portal to get real-time updates on your application status.
              </p>
            </div>
            <Separator />
            <div>
              <h4 className="font-medium text-gray-900">What if my application is delayed?</h4>
              <p className="text-sm text-gray-600 mt-1">
                If your application exceeds the expected processing time, please contact our support team. We'll
                investigate and provide you with an updated timeline.
              </p>
            </div>
            <Separator />
            <div>
              <h4 className="font-medium text-gray-900">How will I be notified when my visa is ready?</h4>
              <p className="text-sm text-gray-600 mt-1">
                We'll send you email and SMS notifications when your visa status changes. Make sure your contact
                information is up to date in your profile.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
