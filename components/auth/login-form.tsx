"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function LoginForm() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [role, setRole] = useState("customer")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (isSignUp) {
      if (password !== confirmPassword) {
        setError("Passwords do not match")
        setLoading(false)
        return
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters long")
        setLoading(false)
        return
      }

      // Check if username already exists (mock check)
      const existingUsers = ["admin", "customer", "operations"]
      if (existingUsers.includes(username.toLowerCase())) {
        setError("Username already exists")
        setLoading(false)
        return
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        username,
        role,
        name,
        email,
        createdAt: new Date().toISOString(),
      }

      // Store user in localStorage (in real app, this would be API call)
      const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]")
      users.push(newUser)
      localStorage.setItem("registeredUsers", JSON.stringify(users))

      // Auto login after signup
      localStorage.setItem("user", JSON.stringify(newUser))

      if (role === "customer") {
        router.push("/customer")
      } else {
        router.push("/dashboard")
      }
    } else {
      // Check default demo accounts first
      if (username === "admin" && password === "admin") {
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: "1",
            username: "admin",
            role: "admin",
            name: "System Administrator",
          }),
        )
        router.push("/dashboard")
      } else if (username === "customer" && password === "customer") {
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: "2",
            username: "customer",
            role: "customer",
            name: "Customer User",
          }),
        )
        router.push("/customer")
      } else if (username === "operations" && password === "operations") {
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: "3",
            username: "operations",
            role: "operations",
            name: "Operations User",
          }),
        )
        router.push("/dashboard")
      } else {
        // Check registered users
        const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]")
        const user = users.find((u: any) => u.username === username)

        if (user) {
          // In real app, you'd verify password hash
          localStorage.setItem("user", JSON.stringify(user))
          if (user.role === "customer") {
            router.push("/customer")
          } else {
            router.push("/dashboard")
          }
        } else {
          setError("Invalid username or password")
        }
      }
    }

    setLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isSignUp ? "Sign Up" : "Sign In"}</CardTitle>
        <CardDescription>
          {isSignUp
            ? "Create a new account to access the visa tracking system"
            : "Enter your credentials to access the visa tracking system"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {isSignUp && (
            <>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Account Type</Label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="customer">Customer</option>
                  <option value="operations">Operations Staff</option>
                </select>
              </div>
            </>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (isSignUp ? "Creating Account..." : "Signing in...") : isSignUp ? "Create Account" : "Sign In"}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <Button
            variant="link"
            onClick={() => {
              setIsSignUp(!isSignUp)
              setError("")
              setUsername("")
              setPassword("")
              setConfirmPassword("")
              setName("")
              setEmail("")
            }}
            className="text-sm"
          >
            {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
          </Button>
        </div>

        {!isSignUp && (
          <div className="mt-4 text-sm text-gray-600">
            <p>Demo credentials:</p>
            <p>Admin: admin/admin</p>
            <p>Customer: customer/customer</p>
            <p>Operations: operations/operations</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
