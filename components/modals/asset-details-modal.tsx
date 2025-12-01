"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { QRCodeSVG } from "qrcode.react"
import { Download } from "lucide-react"

interface Asset {
  id: string
  name: string
  category: string
  datePurchased: string
  cost: number
  department: string
  status: "Active" | "Inactive" | "Maintenance"
}

interface AssetDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  asset: Asset | null
}

export function AssetDetailsModal({ open, onOpenChange, asset }: AssetDetailsModalProps) {
  if (!asset) return null

  const handleDownloadQR = () => {
    const canvas = document.getElementById("qr-code-canvas") as HTMLCanvasElement
    if (canvas) {
      const url = canvas.toDataURL("image/png")
      const a = document.createElement("a")
      a.href = url
      a.download = `${asset.name}-qr-code.png`
      a.click()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Asset Details</DialogTitle>
          <DialogDescription>Complete information about this asset</DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Asset Name</p>
              <p className="mt-1 text-base font-semibold">{asset.name}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground">Category</p>
              <p className="mt-1 text-base">{asset.category}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground">Department</p>
              <p className="mt-1 text-base">{asset.department}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground">Date Purchased</p>
              <p className="mt-1 text-base">
                {new Date(asset.datePurchased).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground">Cost</p>
              <p className="mt-1 text-base font-semibold">${asset.cost.toFixed(2)}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground">Status</p>
              <span
                className={`mt-1 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  asset.status === "Active"
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : asset.status === "Maintenance"
                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                }`}
              >
                {asset.status}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border bg-muted/30 p-6">
            <div className="rounded-lg bg-white p-4">
              <QRCodeSVG id="qr-code-canvas" value={`asset-${asset.id}`} size={180} level="H" includeMargin />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Asset QR Code</p>
              <p className="mt-1 text-xs text-muted-foreground">Scan to view asset details</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleDownloadQR}>
              <Download className="mr-2 h-4 w-4" />
              Download QR Code
            </Button>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
