"use client"

import { useState } from "react"
import { toast } from "sonner"

import {
  useDeleteProductVariantMutation,
  useUpdateProductVariantMutation,
} from "../api/product-variant-api"
import { getErrorMessage } from "@/lib/utils/error"
import type { ProductVariant } from "../types/product-variant.types"

type DeleteErrorResponse = {
  data?: {
    code?: string
  }
}

/** Owns the variant delete/deactivate lifecycle and exposes state to its dialog. */
export function useProductVariantDeletion(productId: string) {
  const [deleteVariant] = useDeleteProductVariantMutation()
  const [updateVariant] = useUpdateProductVariantMutation()
  const [pendingDelete, setPendingDelete] = useState<ProductVariant | null>(
    null
  )
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [canDeactivate, setCanDeactivate] = useState(false)

  const openDelete = (variant: ProductVariant) => {
    setDeleteError(null)
    setCanDeactivate(false)
    setPendingDelete(variant)
  }

  const closeDialog = () => {
    if (deletingId) return
    setPendingDelete(null)
    setDeleteError(null)
    setCanDeactivate(false)
  }

  const handleError = (error: unknown) => {
    setDeleteError(getErrorMessage(error))
    setCanDeactivate(
      typeof error === "object" &&
        error !== null &&
        "data" in error &&
        (error as DeleteErrorResponse).data?.code ===
          "VARIANT_ORDER_HISTORY_LOCKED"
    )
  }

  const confirmDelete = async () => {
    if (!pendingDelete) return

    setDeletingId(pendingDelete.id)
    try {
      await deleteVariant({
        productId,
        variantId: pendingDelete.id,
      }).unwrap()
      toast.success("Variant deleted")
      setPendingDelete(null)
    } catch (error) {
      handleError(error)
    } finally {
      setDeletingId(null)
    }
  }

  const deactivateVariant = async () => {
    if (!pendingDelete) return

    setDeletingId(pendingDelete.id)
    try {
      await updateVariant({
        productId,
        variantId: pendingDelete.id,
        data: { isActive: false },
      }).unwrap()
      toast.success("Variant deactivated")
      setPendingDelete(null)
      setDeleteError(null)
      setCanDeactivate(false)
    } catch (error) {
      handleError(error)
    } finally {
      setDeletingId(null)
    }
  }

  return {
    openDelete,
    deletingId,
    dialogProps: {
      variant: pendingDelete,
      error: deleteError,
      canDeactivate,
      isLoading: Boolean(deletingId),
      onOpenChange: (open: boolean) => {
        if (!open) closeDialog()
      },
      onCancel: closeDialog,
      onConfirmDelete: confirmDelete,
      onDeactivate: deactivateVariant,
    },
  }
}
