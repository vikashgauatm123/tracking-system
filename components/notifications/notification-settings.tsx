"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Bell, Mail, MessageSquare, Settings, CheckCircle } from "lucide-react"

export function NotificationSettings() {
  const [saved, setSaved] = useState(false)
  const [emailSettings, setEmailSettings] = useState({
    statusUpdates: true,
    completionAlerts: true,
    delayNotifications: true,
    urgentAlerts: true,
    weeklyReports: false,
    marketingEmails: false,
  })

  const [smsSettings, setSmsSettings] = useState({
    statusUpdates: false,
    completionAlerts: true,
    delayNotifications: true,
    urgentAlerts: true,
  })

  const [pushSettings, setPushSettings] = useState({
    statusUpdates: true,
    completionAlerts: true,
    delayNotifications: true,
    urgentAlerts: true,
    browserNotifications: true,
  })

  const [contactInfo, setContactInfo] = useState({
    email: "customer@example.com",
    phone: "+1 (555) 123-4567",
    preferredTime: "business_hours",
    timezone: "EST",
  })

  const handleSave = () => {
    // Simulate save operation
    setTimeout(() => {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }, 500)
  }

  const handleEmailSettingChange = (setting: string, value: boolean) => {
    setEmailSettings((prev) => ({ ...prev, [setting]: value }))
  }

  const handleSmsSettingChange = (setting: string, value: boolean) => {
    setSmsSettings((prev) => ({ ...prev, [setting]: value }))
  }

  const handlePushSettingChange = (setting: string, value: boolean) => {
    setPushSettings((prev) => ({ ...prev, [setting]: value }))
  }

  return (
    <div className="space-y-6">
      {saved && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">
            Notification settings have been saved successfully!
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Notification Preferences</span>
          </CardTitle>
          <CardDescription>
            Customize how and when you receive notifications about your visa applications
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="email" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="sms">SMS</TabsTrigger>
          <TabsTrigger value="push">Push</TabsTrigger>
          <TabsTrigger value="contact">Contact Info</TabsTrigger>
        </TabsList>

        <TabsContent value="email" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>Email Notifications</span>
              </CardTitle>
              <CardDescription>Choose which email notifications you'd like to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Status Updates</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when your visa application status changes
                    </p>
                  </div>
                  <Switch
                    checked={emailSettings.statusUpdates}
                    onCheckedChange={(checked) => handleEmailSettingChange("statusUpdates", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Completion Alerts</Label>
                    <p className="text-sm text-muted-foreground">Receive alerts when your visa is ready for pickup</p>
                  </div>
                  <Switch
                    checked={emailSettings.completionAlerts}
                    onCheckedChange={(checked) => handleEmailSettingChange("completionAlerts", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Delay Notifications</Label>
                    <p className="text-sm text-muted-foreground">Get notified if there are delays in processing</p>
                  </div>
                  <Switch
                    checked={emailSettings.delayNotifications}
                    onCheckedChange={(checked) => handleEmailSettingChange("delayNotifications", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Urgent Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Important notifications requiring immediate attention
                    </p>
                  </div>
                  <Switch
                    checked={emailSettings.urgentAlerts}
                    onCheckedChange={(checked) => handleEmailSettingChange("urgentAlerts", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Weekly Reports</Label>
                    <p className="text-sm text-muted-foreground">Weekly summary of your application progress</p>
                  </div>
                  <Switch
                    checked={emailSettings.weeklyReports}
                    onCheckedChange={(checked) => handleEmailSettingChange("weeklyReports", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Marketing Emails</Label>
                    <p className="text-sm text-muted-foreground">Promotional offers and service updates</p>
                  </div>
                  <Switch
                    checked={emailSettings.marketingEmails}
                    onCheckedChange={(checked) => handleEmailSettingChange("marketingEmails", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sms" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>SMS Notifications</span>
              </CardTitle>
              <CardDescription>Configure SMS alerts for important updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <Bell className="h-4 w-4" />
                <AlertDescription>
                  SMS notifications may incur charges from your mobile carrier. We recommend enabling only critical
                  alerts.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Status Updates</Label>
                    <p className="text-sm text-muted-foreground">SMS when status changes</p>
                  </div>
                  <Switch
                    checked={smsSettings.statusUpdates}
                    onCheckedChange={(checked) => handleSmsSettingChange("statusUpdates", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Completion Alerts</Label>
                    <p className="text-sm text-muted-foreground">SMS when visa is ready</p>
                  </div>
                  <Switch
                    checked={smsSettings.completionAlerts}
                    onCheckedChange={(checked) => handleSmsSettingChange("completionAlerts", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Delay Notifications</Label>
                    <p className="text-sm text-muted-foreground">SMS for processing delays</p>
                  </div>
                  <Switch
                    checked={smsSettings.delayNotifications}
                    onCheckedChange={(checked) => handleSmsSettingChange("delayNotifications", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Urgent Alerts</Label>
                    <p className="text-sm text-muted-foreground">Critical notifications only</p>
                  </div>
                  <Switch
                    checked={smsSettings.urgentAlerts}
                    onCheckedChange={(checked) => handleSmsSettingChange("urgentAlerts", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="push" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Push Notifications</span>
              </CardTitle>
              <CardDescription>In-app and browser notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Browser Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Show notifications in your browser even when the app is closed
                    </p>
                  </div>
                  <Switch
                    checked={pushSettings.browserNotifications}
                    onCheckedChange={(checked) => handlePushSettingChange("browserNotifications", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Status Updates</Label>
                    <p className="text-sm text-muted-foreground">In-app notifications for status changes</p>
                  </div>
                  <Switch
                    checked={pushSettings.statusUpdates}
                    onCheckedChange={(checked) => handlePushSettingChange("statusUpdates", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Completion Alerts</Label>
                    <p className="text-sm text-muted-foreground">Notifications when visa is ready</p>
                  </div>
                  <Switch
                    checked={pushSettings.completionAlerts}
                    onCheckedChange={(checked) => handlePushSettingChange("completionAlerts", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Delay Notifications</Label>
                    <p className="text-sm text-muted-foreground">Alerts for processing delays</p>
                  </div>
                  <Switch
                    checked={pushSettings.delayNotifications}
                    onCheckedChange={(checked) => handlePushSettingChange("delayNotifications", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Urgent Alerts</Label>
                    <p className="text-sm text-muted-foreground">Critical notifications</p>
                  </div>
                  <Switch
                    checked={pushSettings.urgentAlerts}
                    onCheckedChange={(checked) => handlePushSettingChange("urgentAlerts", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>Keep your contact details up to date for notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredTime">Preferred Contact Time</Label>
                  <Select
                    value={contactInfo.preferredTime}
                    onValueChange={(value) => setContactInfo({ ...contactInfo, preferredTime: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="business_hours">Business Hours (9 AM - 6 PM)</SelectItem>
                      <SelectItem value="morning">Morning (6 AM - 12 PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12 PM - 6 PM)</SelectItem>
                      <SelectItem value="evening">Evening (6 PM - 10 PM)</SelectItem>
                      <SelectItem value="anytime">Anytime</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={contactInfo.timezone}
                    onValueChange={(value) => setContactInfo({ ...contactInfo, timezone: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EST">Eastern Time (EST)</SelectItem>
                      <SelectItem value="CST">Central Time (CST)</SelectItem>
                      <SelectItem value="MST">Mountain Time (MST)</SelectItem>
                      <SelectItem value="PST">Pacific Time (PST)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="px-8">
          Save Preferences
        </Button>
      </div>
    </div>
  )
}
