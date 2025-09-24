"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { mockVisaCases } from "@/lib/mock-data"
import { Download, Calendar, TrendingUp, Users, Clock, FileText } from "lucide-react"

export function AdminReports() {
  const [dateRange, setDateRange] = useState("30")
  const [reportType, setReportType] = useState("overview")
  const [visaTypeFilter, setVisaTypeFilter] = useState("all")

  // Calculate report data
  const cases = mockVisaCases
  const totalCases = cases.length
  const completedCases = cases.filter((c) => c.currentStatus === "completed").length
  const activeCases = cases.filter((c) => !["completed", "cancelled"].includes(c.currentStatus)).length
  const averageProcessingTime = 5.2 // Mock data

  // Status distribution data for pie chart
  const statusData = [
    {
      name: "Received",
      value: cases.filter((c) => c.currentStatus === "received_from_customer").length,
      color: "#3b82f6",
    },
    {
      name: "Sent to Stamping",
      value: cases.filter((c) => c.currentStatus === "sent_to_stamping").length,
      color: "#eab308",
    },
    {
      name: "At Stamping",
      value: cases.filter((c) => c.currentStatus === "at_stamping_department").length,
      color: "#f97316",
    },
    {
      name: "Received Back",
      value: cases.filter((c) => c.currentStatus === "received_from_stamping").length,
      color: "#8b5cf6",
    },
    {
      name: "Ready for Pickup",
      value: cases.filter((c) => c.currentStatus === "ready_for_pickup").length,
      color: "#10b981",
    },
    { name: "Completed", value: cases.filter((c) => c.currentStatus === "completed").length, color: "#6b7280" },
  ]

  // Processing time trend data
  const trendData = [
    { month: "Jan", cases: 45, avgTime: 6.2 },
    { month: "Feb", cases: 52, avgTime: 5.8 },
    { month: "Mar", cases: 48, avgTime: 5.5 },
    { month: "Apr", cases: 61, avgTime: 5.1 },
    { month: "May", cases: 55, avgTime: 4.9 },
    { month: "Jun", cases: 67, avgTime: 5.2 },
  ]

  // Visa type distribution
  const visaTypeData = [
    { type: "Tourist", count: 35, percentage: 58 },
    { type: "Business", count: 15, percentage: 25 },
    { type: "Student", count: 8, percentage: 13 },
    { type: "Work", count: 2, percentage: 4 },
  ]

  // Performance metrics by user
  const userPerformanceData = [
    { user: "Operations Manager", processed: 45, avgTime: 4.8, efficiency: 95 },
    { user: "Customer Service Rep", processed: 32, avgTime: 5.2, efficiency: 88 },
    { user: "Admin User", processed: 23, avgTime: 5.5, efficiency: 82 },
  ]

  const handleExportReport = (format: string) => {
    // Mock export functionality
    console.log(`Exporting report in ${format} format`)
    // In a real app, this would generate and download the report
  }

  return (
    <div className="space-y-6">
      {/* Report Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Reports & Analytics</span>
          </CardTitle>
          <CardDescription>Comprehensive reporting and analytics for visa processing operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Label htmlFor="dateRange">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                  <SelectItem value="90">Last 90 days</SelectItem>
                  <SelectItem value="365">Last year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Label htmlFor="visaType">Visa Type</Label>
              <Select value={visaTypeFilter} onValueChange={setVisaTypeFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="tourist">Tourist</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="work">Work</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2 ml-auto">
              <Button variant="outline" onClick={() => handleExportReport("pdf")}>
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline" onClick={() => handleExportReport("excel")}>
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={reportType} onValueChange={setReportType} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="detailed">Detailed Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalCases}</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Cases</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeCases}</div>
                <p className="text-xs text-muted-foreground">Currently processing</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{completedCases}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Processing Time</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{averageProcessingTime} days</div>
                <p className="text-xs text-muted-foreground">-0.3 days from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Status Distribution</CardTitle>
                <CardDescription>Current cases by processing status</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    value: {
                      label: "Cases",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Visa Type Distribution</CardTitle>
                <CardDescription>Cases by visa type</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    count: {
                      label: "Cases",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={visaTypeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="type" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="count" fill="var(--color-count)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Performance Metrics</CardTitle>
              <CardDescription>Processing efficiency and performance by team member</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Cases Processed</TableHead>
                    <TableHead>Avg Processing Time</TableHead>
                    <TableHead>Efficiency Score</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userPerformanceData.map((user) => (
                    <TableRow key={user.user}>
                      <TableCell className="font-medium">{user.user}</TableCell>
                      <TableCell>{user.processed}</TableCell>
                      <TableCell>{user.avgTime} days</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${user.efficiency}%` }} />
                          </div>
                          <span className="text-sm">{user.efficiency}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            user.efficiency >= 90 ? "default" : user.efficiency >= 80 ? "secondary" : "destructive"
                          }
                        >
                          {user.efficiency >= 90 ? "Excellent" : user.efficiency >= 80 ? "Good" : "Needs Improvement"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Processing Time by Priority</CardTitle>
                <CardDescription>Average processing time by case priority</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { priority: "Urgent", time: 2.1, color: "bg-red-500" },
                    { priority: "High", time: 3.5, color: "bg-orange-500" },
                    { priority: "Medium", time: 5.2, color: "bg-blue-500" },
                    { priority: "Low", time: 7.8, color: "bg-gray-500" },
                  ].map((item) => (
                    <div key={item.priority} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${item.color}`} />
                        <span className="font-medium">{item.priority}</span>
                      </div>
                      <span className="text-sm text-gray-600">{item.time} days</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Targets</CardTitle>
                <CardDescription>Progress towards monthly processing goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Cases Processed</span>
                      <span>67/80</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "84%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Customer Satisfaction</span>
                      <span>92/95%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "97%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Processing Time Target</span>
                      <span>5.2/5.0 days</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "96%" }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Processing Trends</CardTitle>
              <CardDescription>Monthly trends in case volume and processing times</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  cases: {
                    label: "Cases",
                    color: "hsl(var(--chart-1))",
                  },
                  avgTime: {
                    label: "Avg Time (days)",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar yAxisId="left" dataKey="cases" fill="var(--color-cases)" name="Cases Processed" />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="avgTime"
                      stroke="var(--color-avgTime)"
                      name="Avg Processing Time"
                      strokeWidth={3}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Seasonal Patterns</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Q1 (Jan-Mar)</span>
                    <span className="text-sm font-medium">145 cases</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Q2 (Apr-Jun)</span>
                    <span className="text-sm font-medium">183 cases</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Q3 (Jul-Sep)</span>
                    <span className="text-sm font-medium text-green-600">+26% projected</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Peak Processing Days</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Monday</span>
                    <span className="text-sm font-medium">18 cases/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Tuesday</span>
                    <span className="text-sm font-medium">22 cases/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Wednesday</span>
                    <span className="text-sm font-medium text-green-600">25 cases/day</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Efficiency Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">This Month</span>
                    <span className="text-sm font-medium text-green-600">+5.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Last Month</span>
                    <span className="text-sm font-medium">+2.1%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">3 Months Ago</span>
                    <span className="text-sm font-medium">-1.3%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="detailed" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Case Report</CardTitle>
              <CardDescription>Comprehensive breakdown of all visa cases</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tracking Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Visa Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Processing Time</TableHead>
                    <TableHead>Priority</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cases.slice(0, 10).map((visaCase) => {
                    const processingDays = Math.floor(
                      (new Date().getTime() - visaCase.applicationDate.getTime()) / (1000 * 3600 * 24),
                    )
                    return (
                      <TableRow key={visaCase.id}>
                        <TableCell className="font-medium">{visaCase.trackingNumber}</TableCell>
                        <TableCell>{visaCase.customer.name}</TableCell>
                        <TableCell>{visaCase.visaType}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {visaCase.currentStatus.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                          </Badge>
                        </TableCell>
                        <TableCell>{processingDays} days</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              visaCase.priority === "urgent" || visaCase.priority === "high"
                                ? "destructive"
                                : "secondary"
                            }
                          >
                            {visaCase.priority.toUpperCase()}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
