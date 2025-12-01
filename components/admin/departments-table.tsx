"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { CreateDepartmentModal } from "@/components/modals/create-department-modal"
import { DeleteConfirmationModal } from "@/components/modals/delete-confirmation-modal"

interface Department {
  id: string
  name: string
}

export function DepartmentsTable() {
  const { toast } = useToast()
  const [departments, setDepartments] = useState<Department[]>([
    { id: "1", name: "Information Technology" },
    { id: "2", name: "Human Resources" },
    { id: "3", name: "Finance" },
    { id: "4", name: "Operations" },
  ])
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null)

  const handleDelete = () => {
    if (selectedDepartment) {
      setDepartments(departments.filter((dept) => dept.id !== selectedDepartment.id))
      toast({
        title: "Department deleted",
        description: "The department has been removed successfully.",
      })
    }
  }

  const handleDeleteClick = (department: Department) => {
    setSelectedDepartment(department)
    setDeleteModalOpen(true)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Departments</CardTitle>
              <CardDescription>Manage organizational departments</CardDescription>
            </div>
            <Button onClick={() => setCreateModalOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create New
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departments.map((department) => (
                  <TableRow key={department.id}>
                    <TableCell className="font-medium">{department.name}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteClick(department)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <CreateDepartmentModal
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
        onDepartmentCreated={(department) => setDepartments([...departments, department])}
      />

      <DeleteConfirmationModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={handleDelete}
        title="Delete Department"
        description="Are you sure you want to delete this department?"
        itemName={selectedDepartment?.name}
      />
    </>
  )
}
