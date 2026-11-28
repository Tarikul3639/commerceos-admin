"use client"

import { createColumnHelper } from "@tanstack/react-table"
import Link from "next/link"

import {
  type DataTableFeatures,
  DataTableColumnHeader,
} from "@/components/data-table"
import { AppImage } from "@/components/media"
import type { ProductPerformanceItem } from "../types/product-performance.types"

const columnHelper = createColumnHelper<
  DataTableFeatures,
  ProductPerformanceItem
>()

export const productPerformanceColumns = columnHelper.columns([
  columnHelper.accessor("productName", {
    id: "product",
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Product" />
    ),
    sortFn: "sortFn_text",
    cell: ({ row }) => {
      const product = row.original

      return (
        <div className="flex min-w-0 items-center gap-3">
          <AppImage
            name={product.productName}
            image={product.productImage}
            className="size-11 shrink-0 rounded-sm after:rounded-sm"
          />
          <Link
            href={`/dashboard/products/${product.productId}`}
            className="max-w-[260px] truncate font-medium hover:text-primary hover:underline"
          >
            {product.productName}
          </Link>
        </div>
      )
    },
  }),
  columnHelper.accessor("wishlistUsers", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Wishlist users" />
    ),
    sortFn: "sortFn_alphanumeric",
    cell: ({ getValue }) => (
      <span className="tabular-nums">{getValue().toLocaleString("en-BD")}</span>
    ),
  }),
  columnHelper.accessor("cartUsers", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Cart users" />
    ),
    sortFn: "sortFn_alphanumeric",
    cell: ({ getValue }) => (
      <span className="tabular-nums">{getValue().toLocaleString("en-BD")}</span>
    ),
  }),
  columnHelper.accessor("cartQuantity", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Cart quantity" />
    ),
    sortFn: "sortFn_alphanumeric",
    cell: ({ getValue }) => (
      <span className="tabular-nums">{getValue().toLocaleString("en-BD")}</span>
    ),
  }),
  columnHelper.accessor("orderedUsers", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Ordered users" />
    ),
    sortFn: "sortFn_alphanumeric",
    cell: ({ getValue }) => (
      <span className="tabular-nums">{getValue().toLocaleString("en-BD")}</span>
    ),
  }),
  columnHelper.accessor("orderedQuantity", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Ordered quantity" />
    ),
    sortFn: "sortFn_alphanumeric",
    cell: ({ getValue }) => (
      <span className="tabular-nums">{getValue().toLocaleString("en-BD")}</span>
    ),
  }),
  columnHelper.accessor("orderAmount", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Order amount" />
    ),
    sortFn: "sortFn_alphanumeric",
    cell: ({ getValue }) => (
      <span className="font-medium tabular-nums">
        ৳
        {Number(getValue()).toLocaleString("en-BD", {
          maximumFractionDigits: 0,
        })}
      </span>
    ),
  }),
])
