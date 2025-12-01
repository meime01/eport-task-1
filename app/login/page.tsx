import { LoginForm } from "@/components/auth/login-form"

export const metadata = {
  title: "Login - Asset Manager",
  description: "Sign in to your account",
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Asset Manager</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to manage your assets</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
