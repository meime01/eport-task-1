"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, Eye } from "lucide-react"
import { AssetDetailsModal } from "@/components/modals/asset-details-modal"

interface Asset {
  id: string
  name: string
  category: string
  datePurchased: string
  cost: number
  department: string
  status: "Active" | "Inactive" | "Maintenance"
}

export function MyAssetsTable() {
  const [assets] = useState<Asset[]>([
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
      name: "iPhone 15 Pro",
      category: "Mobile Devices",
      datePurchased: "2024-03-10",
      cost: 999.99,
      department: "Information Technology",
      status: "Active",
    },
  ])
  const [detailsModalOpen, setDetailsModalOpen] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)

  const handleViewDetails = (asset: Asset) => {
    setSelectedAsset(asset)
    setDetailsModalOpen(true)
  }

  if (assets.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>My Assets</CardTitle>
          <CardDescription>Assets assigned to you</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Package className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No assets found</h3>
            <p className="mt-2 text-sm text-muted-foreground">You don't have any assets assigned yet.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>My Assets</CardTitle>
          <CardDescription>Assets assigned to you</CardDescription>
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
                {assets.map((asset) => (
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
                      <Button variant="ghost" size="icon" onClick={() => handleViewDetails(asset)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AssetDetailsModal open={detailsModalOpen} onOpenChange={setDetailsModalOpen} asset={selectedAsset} />
    </>
  )
}
