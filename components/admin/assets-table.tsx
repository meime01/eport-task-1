"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Download, Search, Eye } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { AssetDetailsModal } from "@/components/modals/asset-details-modal"
import { DeleteConfirmationModal } from "@/components/modals/delete-confirmation-modal"

interface Asset {
  id: string
  name: string
  category: string
  datePurchased: string
  cost: number
  department: string
  status: "Active" | "Inactive" | "Maintenance"
}

export function AssetsTable() {
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState("")
  const [assets, setAssets] = useState<Asset[]>([
    {
      id: "1",
      name: "Dell XPS 15 Laptop",
      category: "Computer Hardware",
      datePurchased: "2024-01-15",
      cost: 1499.99,
      department: "Information Technology",
      status: "Active",
    },
    {
      id: "2",
      name: "Office Desk",
      category: "Office Furniture",
      datePurchased: "2024-02-20",
      cost: 599.99,
      department: "Human Resources",
      status: "Active",
    },
    {
      id: "3",
      name: "Microsoft Office 365",
      category: "Software Licenses",
      datePurchased: "2024-03-01",
      cost: 149.99,
      department: "Finance",
      status: "Active",
    },
  ])
  const [detailsModalOpen, setDetailsModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)

  const handleDelete = () => {
    if (selectedAsset) {
      setAssets(assets.filter((asset) => asset.id !== selectedAsset.id))
      toast({
        title: "Asset deleted",
        description: "The asset has been removed successfully.",
      })
    }
  }

  const handleDeleteClick = (asset: Asset) => {
    setSelectedAsset(asset)
    setDeleteModalOpen(true)
  }

  const handleViewDetails = (asset: Asset) => {
    setSelectedAsset(asset)
    setDetailsModalOpen(true)
  }

  const handleExport = () => {
    // Simple CSV export
    const csv = [
      ["Name", "Category", "Date Purchased", "Cost", "Department", "Status"],
      ...assets.map((a) => [a.name, a.category, a.datePurchased, a.cost, a.department, a.status]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "assets.csv"
    a.click()

    toast({
      title: "Export successful",
      description: "Assets have been exported to CSV.",
    })
  }

  const filteredAssets = assets.filter(
    (asset) =>
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Assets</CardTitle>
              <CardDescription>Manage all organizational assets</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleExport}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create New
              </Button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date Purchased</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAssets.map((asset) => (
                  <TableRow key={asset.id}>
                    <TableCell className="font-medium">{asset.name}</TableCell>
                    <TableCell>{asset.category}</TableCell>
                    <TableCell>{new Date(asset.datePurchased).toLocaleDateString()}</TableCell>
                    <TableCell>${asset.cost.toFixed(2)}</TableCell>
                    <TableCell>{asset.department}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          asset.status === "Active"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : asset.status === "Maintenance"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                        }`}
                      >
                        {asset.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleViewDetails(asset)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteClick(asset)}>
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

      <AssetDetailsModal open={detailsModalOpen} onOpenChange={setDetailsModalOpen} asset={selectedAsset} />

      <DeleteConfirmationModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={handleDelete}
        title="Delete Asset"
        description="Are you sure you want to delete this asset?"
        itemName={selectedAsset?.name}
      />
    </>
  )
}
