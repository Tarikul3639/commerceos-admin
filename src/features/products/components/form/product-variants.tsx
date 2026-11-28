"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Loader2, Plus, Sparkles } from "lucide-react"
import { toast } from "sonner"

import { getErrorMessage } from "@/lib/utils/error"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { useGetProductVariantsQuery } from "../../api/product-variant-api"
import {
  useGenerateProductVariantsMutation,
  useGetProductOptionsQuery,
} from "../../api/product-option-api"

import type {
  GeneratedVariantRequest,
  ProductVariant,
  VariantOptions,
} from "../../types/product-variant.types"
import {
  getCombinations,
  sameCombination,
} from "../../utils/product-variant-combinations"
import {
  generateInternalBarcode,
  generateSku,
} from "../../utils/variant-identifiers"
import { ProductVariantDeleteDialog } from "./product-variant-delete-dialog"
import { useFocusProductVariant } from "../../hooks/use-focus-product-variant"
import { useProductVariantDeletion } from "../../hooks/use-product-variant-deletion"
import { VariantEditDialog } from "./variant-edit-dialog"
import { VariantList } from "./variant-list"

type Props = {
  productId: string
  productName: string
}

/** Coordinates product option/variant data, generation, editing, and focused deletion UI. */
export function ProductVariants({ productId, productName }: Props) {
  const searchParams = useSearchParams()
  const targetSku = searchParams.get("sku")

  const {
    data: productOptions = [],
    isLoading: isLoadingOptions,
    isError: isOptionsError,
  } = useGetProductOptionsQuery(productId)

  const {
    data: variants = [],
    isLoading: isLoadingVariants,
    isError: isVariantsError,
    refetch: refetchVariants,
  } = useGetProductVariantsQuery(productId)

  const [generateVariants, { isLoading: isGenerating }] =
    useGenerateProductVariantsMutation()

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingVariant, setEditingVariant] = useState<ProductVariant | null>(
    null
  )
  const [search, setSearch] = useState("")
  const deletion = useProductVariantDeletion(productId)

  useFocusProductVariant(targetSku, isLoadingVariants, variants)

  const optionIds = useMemo(
    () => productOptions.map((option) => option.id),
    [productOptions]
  )
  const allCombinationsGenerated = useMemo(() => {
    if (
      productOptions.length === 0 ||
      productOptions.some((option) => option.values.length === 0)
    )
      return false

    const combinations = getCombinations(productOptions)
    return (
      combinations.length > 0 &&
      combinations.every((combination) =>
        variants.some((variant) =>
          sameCombination(variant.options, combination, optionIds)
        )
      )
    )
  }, [productOptions, variants, optionIds])

  const createIdentifierPreview = (selection: VariantOptions) => {
    const labels = productOptions.flatMap((option) => {
      const selected = option.values.find(
        (value) => value.id === selection[option.id]
      )
      return selected ? [selected.label] : []
    })
    return {
      sku: generateSku(productName, labels),
      barcode: generateInternalBarcode(),
    }
  }

  const handleGenerate = async () => {
    if (productOptions.some((option) => option.values.length === 0)) {
      toast.error(
        "Add at least one value to every option before generating variants"
      )
      return
    }

    const combinations = getCombinations(productOptions)
    const missing = combinations.filter(
      (combination) =>
        !variants.some((variant) =>
          sameCombination(variant.options, combination, optionIds)
        )
    )

    if (missing.length === 0) {
      toast.info("All available combinations already exist")
      return
    }
    if (missing.length > 500) {
      toast.error("You can generate up to 500 variants at a time")
      return
    }

    const generated: GeneratedVariantRequest[] = missing.map((combination) => ({
      ...createIdentifierPreview(combination),
      options: combination,
    }))

    try {
      await generateVariants({ productId, variants: generated }).unwrap()
      toast.success(`${generated.length} variants generated`)
    } catch (error) {
      toast.error("Unable to generate variants", {
        description: getErrorMessage(error),
      })
    }
  }

  return (
    <div className="space-y-5">
      {isLoadingOptions ? (
        <div className="flex items-center gap-2 rounded-lg border p-4 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Loading product options...
        </div>
      ) : isOptionsError ? (
        <Alert variant="destructive">
          <AlertTitle>Options could not be loaded</AlertTitle>
          <AlertDescription>
            Refresh the page before creating variants.
          </AlertDescription>
        </Alert>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {variants.length} {variants.length === 1 ? "variant" : "variants"}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => void handleGenerate()}
                  disabled={
                    isGenerating ||
                    isLoadingVariants ||
                    productOptions.length === 0 ||
                    allCombinationsGenerated
                  }
                  aria-label="Generate missing combinations"
                >
                  {isGenerating ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Sparkles className="size-4" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Generate missing combinations</p>
              </TooltipContent>
            </Tooltip>
            <Button
              type="button"
              size="sm"
              onClick={() => setIsCreateOpen(true)}
              disabled={isLoadingVariants}
            >
              <Plus className="size-4" />
              Create variant
            </Button>
          </div>
        </div>
      )}

      <VariantList
        variants={variants}
        productOptions={productOptions}
        isLoading={isLoadingVariants}
        isError={isVariantsError}
        search={search}
        deletingId={deletion.deletingId}
        editingId={editingVariant?.id ?? null}
        onSearchChange={setSearch}
        onRetry={() => void refetchVariants()}
        onEdit={setEditingVariant}
        onDelete={deletion.openDelete}
      />

      <VariantEditDialog
        productId={productId}
        productName={productName}
        variant={editingVariant}
        variants={variants}
        productOptions={productOptions}
        open={isCreateOpen || !!editingVariant}
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateOpen(false)
            setEditingVariant(null)
          }
        }}
      />

      <ProductVariantDeleteDialog {...deletion.dialogProps} />
    </div>
  )
}
