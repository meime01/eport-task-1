"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { UsersTable } from "@/components/admin/users-table"
import { CategoriesTable } from "@/components/admin/categories-table"
import { DepartmentsTable } from "@/components/admin/departments-table"
import { AssetsTable } from "@/components/admin/assets-table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = getCurrentUser()
    if (!user) {
      router.push("/login")
    } else if (user.role !== "admin") {
      router.push("/user")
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
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="mt-2 text-muted-foreground">Manage users, categories, departments, and assets</p>
        </div>

        <Tabs defaultValue="users" className="space-y-4">
          <TabsList>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="categories">Asset Categories</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
            <TabsTrigger value="assets">Assets</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-4">
            <UsersTable />
          </TabsContent>

          <TabsContent value="categories" className="space-y-4">
            <CategoriesTable />
          </TabsContent>

          <TabsContent value="departments" className="space-y-4">
            <DepartmentsTable />
          </TabsContent>

          <TabsContent value="assets" className="space-y-4">
            <AssetsTable />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
