"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, Database, Shield, Activity, Server, AlertTriangle, CheckCircle } from "lucide-react"

export function SystemAdmin() {
  const [systemSettings, setSystemSettings] = useState({
    maintenanceMode: false,
    autoBackup: true,
    emailNotifications: true,
    smsNotifications: false,
    debugMode: false,
  })

  const [auditLogs] = useState([
    {
      id: "1",
      timestamp: new Date("2024-08-24T10:30:00"),
      user: "admin",
      action: "User Created",
      details: "Created new user: john.doe",
      ip: "192.168.1.100",
      status: "success",
    },
    {
      id: "2",
      timestamp: new Date("2024-08-24T09:15:00"),
      user: "operations",
      action: "Status Update",
      details: "Updated case VT2024080001 status to completed",
      ip: "192.168.1.101",
      status: "success",
    },
    {
      id: "3",
      timestamp: new Date("2024-08-24T08:45:00"),
      user: "system",
      action: "Backup",
      details: "Automated database backup completed",
      ip: "localhost",
      status: "success",
    },
    {
      id: "4",
      timestamp: new Date("2024-08-23T16:20:00"),
      user: "admin",
      action: "Login Failed",
      details: "Failed login attempt for user: unknown_user",
      ip: "203.0.113.1",
      status: "warning",
    },
  ])

  const [systemHealth] = useState({
    database: { status: "healthy", responseTime: "12ms", connections: 15 },
    server: { status: "healthy", cpu: "23%", memory: "45%", uptime: "15 days" },
    storage: { status: "healthy", used: "2.3GB", available: "47.7GB" },
    backup: { status: "healthy", lastBackup: "2 hours ago", nextBackup: "in 22 hours" },
  })

  const handleSettingChange = (setting: string, value: boolean) => {
    setSystemSettings((prev) => ({ ...prev, [setting]: value }))
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "error":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "healthy":
      case "success":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Healthy
          </Badge>
        )
      case "warning":
        return (
          <Badge variant="destructive" className="bg-yellow-100 text-yellow-800">
            Warning
          </Badge>
        )
      case "error":
        return <Badge variant="destructive">Error</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>System Administration</span>
          </CardTitle>
          <CardDescription>Manage system settings, monitor health, and view audit logs</CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="health" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="health">System Health</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        <TabsContent value="health" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Database</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-2">
                  {getStatusIcon(systemHealth.database.status)}
                  {getStatusBadge(systemHealth.database.status)}
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>Response: {systemHealth.database.responseTime}</p>
                  <p>Connections: {systemHealth.database.connections}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Server</CardTitle>
                <Server className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-2">
                  {getStatusIcon(systemHealth.server.status)}
                  {getStatusBadge(systemHealth.server.status)}
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>CPU: {systemHealth.server.cpu}</p>
                  <p>Memory: {systemHealth.server.memory}</p>
                  <p>Uptime: {systemHealth.server.uptime}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Storage</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-2">
                  {getStatusIcon(systemHealth.storage.status)}
                  {getStatusBadge(systemHealth.storage.status)}
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>Used: {systemHealth.storage.used}</p>
                  <p>Available: {systemHealth.storage.available}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Backup</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-2">
                  {getStatusIcon(systemHealth.backup.status)}
                  {getStatusBadge(systemHealth.backup.status)}
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>Last: {systemHealth.backup.lastBackup}</p>
                  <p>Next: {systemHealth.backup.nextBackup}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>System Performance</CardTitle>
              <CardDescription>Real-time system metrics and performance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>CPU Usage</span>
                    <span>23%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: "23%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Memory Usage</span>
                    <span>45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: "45%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Disk Usage</span>
                    <span>4.6%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "4.6%" }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
                <CardDescription>Configure system-wide settings and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">Temporarily disable user access</p>
                  </div>
                  <Switch
                    checked={systemSettings.maintenanceMode}
                    onCheckedChange={(checked) => handleSettingChange("maintenanceMode", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto Backup</Label>
                    <p className="text-sm text-muted-foreground">Automatic daily database backups</p>
                  </div>
                  <Switch
                    checked={systemSettings.autoBackup}
                    onCheckedChange={(checked) => handleSettingChange("autoBackup", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Debug Mode</Label>
                    <p className="text-sm text-muted-foreground">Enable detailed error logging</p>
                  </div>
                  <Switch
                    checked={systemSettings.debugMode}
                    onCheckedChange={(checked) => handleSettingChange("debugMode", checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure system notification preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send email alerts for system events</p>
                  </div>
                  <Switch
                    checked={systemSettings.emailNotifications}
                    onCheckedChange={(checked) => handleSettingChange("emailNotifications", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send SMS alerts for critical events</p>
                  </div>
                  <Switch
                    checked={systemSettings.smsNotifications}
                    onCheckedChange={(checked) => handleSettingChange("smsNotifications", checked)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adminEmail">Admin Email</Label>
                  <Input id="adminEmail" placeholder="admin@visatracking.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adminPhone">Admin Phone</Label>
                  <Input id="adminPhone" placeholder="+1 (555) 123-4567" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure security and access control settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                  <Input id="sessionTimeout" type="number" defaultValue="30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                  <Input id="maxLoginAttempts" type="number" defaultValue="5" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="allowedIPs">Allowed IP Addresses (comma-separated)</Label>
                <Textarea id="allowedIPs" placeholder="192.168.1.0/24, 10.0.0.0/8" rows={3} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Audit Logs</CardTitle>
              <CardDescription>System activity and security audit trail</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-sm">
                        {log.timestamp.toLocaleDateString()} {log.timestamp.toLocaleTimeString()}
                      </TableCell>
                      <TableCell>{log.user}</TableCell>
                      <TableCell>{log.action}</TableCell>
                      <TableCell className="max-w-xs truncate">{log.details}</TableCell>
                      <TableCell className="font-mono text-sm">{log.ip}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(log.status)}
                          <span className="capitalize text-sm">{log.status}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Database Maintenance</CardTitle>
                <CardDescription>Database optimization and backup operations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-transparent" variant="outline">
                  <Database className="h-4 w-4 mr-2" />
                  Run Database Backup
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  Optimize Database
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Shield className="h-4 w-4 mr-2" />
                  Check Database Integrity
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Maintenance</CardTitle>
                <CardDescription>System cleanup and maintenance operations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-transparent" variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  Clear System Cache
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Database className="h-4 w-4 mr-2" />
                  Clean Log Files
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Server className="h-4 w-4 mr-2" />
                  Restart Services
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Maintenance Schedule</CardTitle>
              <CardDescription>Scheduled maintenance tasks and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    task: "Daily Database Backup",
                    schedule: "Every day at 2:00 AM",
                    lastRun: "2024-08-24 02:00",
                    status: "success",
                  },
                  {
                    task: "Weekly Log Cleanup",
                    schedule: "Every Sunday at 3:00 AM",
                    lastRun: "2024-08-18 03:00",
                    status: "success",
                  },
                  {
                    task: "Monthly System Update",
                    schedule: "First Sunday of month",
                    lastRun: "2024-08-04 01:00",
                    status: "success",
                  },
                  {
                    task: "Quarterly Security Audit",
                    schedule: "Every 3 months",
                    lastRun: "2024-07-01 09:00",
                    status: "warning",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.task}</p>
                      <p className="text-sm text-muted-foreground">{item.schedule}</p>
                      <p className="text-xs text-muted-foreground">Last run: {item.lastRun}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(item.status)}
                      {getStatusBadge(item.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
