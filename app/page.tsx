import { LoginForm } from "@/components/auth/login-form"

export default function HomePage() {
  // For now, redirect to login - later we'll check actual auth status
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Varification </h1>
          <p className="text-gray-600"> </p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
