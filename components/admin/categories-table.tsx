"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { CreateCategoryModal } from "@/components/modals/create-category-modal"
import { DeleteConfirmationModal } from "@/components/modals/delete-confirmation-modal"

interface Category {
  id: string
  name: string
}

export function CategoriesTable() {
  const { toast } = useToast()
  const [categories, setCategories] = useState<Category[]>([
    { id: "1", name: "Computer Hardware" },
    { id: "2", name: "Office Furniture" },
    { id: "3", name: "Software Licenses" },
    { id: "4", name: "Mobile Devices" },
  ])
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)

  const handleDelete = () => {
    if (selectedCategory) {
      setCategories(categories.filter((cat) => cat.id !== selectedCategory.id))
      toast({
        title: "Category deleted",
        description: "The category has been removed successfully.",
      })
    }
  }

  const handleDeleteClick = (category: Category) => {
    setSelectedCategory(category)
    setDeleteModalOpen(true)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Asset Categories</CardTitle>
              <CardDescription>Organize assets by category</CardDescription>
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
                {categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteClick(category)}>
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

      <CreateCategoryModal
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
        onCategoryCreated={(category) => setCategories([...categories, category])}
      />

      <DeleteConfirmationModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={handleDelete}
        title="Delete Category"
        description="Are you sure you want to delete this category?"
        itemName={selectedCategory?.name}
      />
    </>
  )
}
