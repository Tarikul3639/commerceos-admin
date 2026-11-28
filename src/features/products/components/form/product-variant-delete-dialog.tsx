"use client"

import { Loader2 } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { ProductVariant } from "../../types/product-variant.types"

type Props = {
  variant: ProductVariant | null
  error: string | null
  canDeactivate: boolean
  isLoading: boolean
  onOpenChange: (open: boolean) => void
  onCancel: () => void
  onConfirmDelete: () => void
  onDeactivate: () => void
}

/** Presents delete confirmation, business-rule feedback, and the safe deactivate action. */
export function ProductVariantDeleteDialog({
  variant,
  error,
  canDeactivate,
  isLoading,
  onOpenChange,
  onCancel,
  onConfirmDelete,
  onDeactivate,
}: Props) {
  return (
    <Dialog open={!!variant} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete product variant?</DialogTitle>
          <DialogDescription>
            {variant
              ? `You are about to permanently delete variant ${variant.sku}.`
              : "Review this action before continuing."}
          </DialogDescription>
        </DialogHeader>

        {error ? (
          <Alert variant="destructive">
            <AlertTitle>Variant cannot be deleted</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : (
          <p className="text-sm text-muted-foreground">
            This action cannot be undone. Existing order history and active
            stock reservations are protected.
          </p>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
            onClick={onCancel}
          >
            Cancel
          </Button>
          {canDeactivate ? (
            <Button type="button" disabled={isLoading} onClick={onDeactivate}>
              {isLoading ? <Loader2 className="size-4 animate-spin" /> : null}
              Deactivate variant
            </Button>
          ) : !error ? (
            <Button
              type="button"
              variant="destructive"
              disabled={isLoading}
              onClick={onConfirmDelete}
            >
              {isLoading ? <Loader2 className="size-4 animate-spin" /> : null}
              Delete variant
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
