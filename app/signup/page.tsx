import { SignupForm } from "@/components/auth/signup-form"
import Link from "next/link"

export const metadata = {
  title: "Sign Up - Asset Manager",
  description: "Create a new account",
}

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Asset Manager</h1>
          <p className="mt-2 text-sm text-muted-foreground">Create your account to get started</p>
        </div>
        <SignupForm />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
