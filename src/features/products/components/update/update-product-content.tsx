"use client"

import Link from "next/link"
import { View } from "lucide-react"
import { useParams } from "next/navigation"
import { PageContainer } from "@/components/layout/page-container"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PermissionDenied } from "@/components/shared/permission-denied"
import { usePermission } from "@/hooks/use-permission"
import { Permission } from "@/config/permissions.config"
import { LoadingState } from "@/components/shared/loading-state"
import { ErrorState } from "@/components/shared/error-state"
import { useGetProductDetailsQuery } from "../../api/product.api"
import { UpdateProductForm } from "./update-product-form"

export function UpdateProductContent() {
  const canUpdate = usePermission().has(Permission.PRODUCT_UPDATE)
  const { id: productId } = useParams<{ id: string }>()

  const {
    data: product,
    isLoading,
    isError,
    refetch,
  } = useGetProductDetailsQuery(productId, { skip: !canUpdate })

  if (!canUpdate) return <PermissionDenied />

  if (isLoading) {
    return <LoadingState message="Loading product details..." />
  }

  if (isError || !product) {
    return (
      <ErrorState
        title="Failed to load product"
        message="Unable to fetch product details."
        onRetry={() => refetch()}
      />
    )
  }

  const title = `${product.name.slice(0, 20)}${product.name.length > 20 ? "..." : ""}`
  const label = `${product.name.slice(0, 10)}${product.name.length > 10 ? "..." : ""}`

  return (
    <PageContainer
      title={title}
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Products", href: "/dashboard/products" },
        {
          label: `Update ${label}`,
          href: `/dashboard/products/${productId}/update`,
        },
      ]}
      pageHeaderAction={
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              asChild
              variant="outline"
              size="icon"
              aria-label="View product details"
            >
              <Link href={`/dashboard/products/${productId}`}>
                <View className="size-4" />
              </Link>
            </Button>
          </TooltipTrigger>
          <TooltipContent>View product details</TooltipContent>
        </Tooltip>
      }
    >
      <UpdateProductForm productId={productId} product={product} />
    </PageContainer>
  )
}
