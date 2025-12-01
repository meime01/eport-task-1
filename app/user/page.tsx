"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { MyAssetsTable } from "@/components/user/my-assets-table"
import { CreateAssetForm } from "@/components/user/create-asset-form"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function UserPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = getCurrentUser()
    if (!user) {
      router.push("/login")
    } else if (user.role === "admin") {
      router.push("/admin")
    } else {
      setIsLoading(false)
    }
  }, [router])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout role="user">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Dashboard</h1>
          <p className="mt-2 text-muted-foreground">View and manage your assigned assets</p>
        </div>

        <Tabs defaultValue="my-assets" className="space-y-4">
          <TabsList>
            <TabsTrigger value="my-assets">My Assets</TabsTrigger>
            <TabsTrigger value="create">Create Asset</TabsTrigger>
          </TabsList>

          <TabsContent value="my-assets" className="space-y-4">
            <MyAssetsTable />
          </TabsContent>

          <TabsContent value="create" className="space-y-4">
            <CreateAssetForm />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
