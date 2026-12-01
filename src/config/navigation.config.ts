import type { LucideIcon } from "lucide-react"

import {
  Bell,
  Boxes,
  Bot,
  ChartNoAxesCombined,
  ClipboardList,
  CreditCard,
  Heart,
  LayoutDashboard,
  Mail,
  Megaphone,
  Package,
  Settings2,
  ShoppingCart,
  Store,
  Tags,
  UserCog,
  Users,
} from "lucide-react"

import { Permission } from "@/config/permissions.config"

export interface NavigationItem {
  title: string
  href?: string
  icon?: LucideIcon
  permission?: Permission
  badgeKey?: string
  children?: NavigationItem[]
}

export interface NavigationGroup {
  title: string
  items: NavigationItem[]
}

export const navigation: NavigationGroup[] = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        permission: Permission.DASHBOARD_READ,
      },
      {
        title: "Analytics",
        href: "/dashboard/analytics",
        icon: ChartNoAxesCombined,
        permission: Permission.ANALYTICS_READ,
        children: [
          {
            title: "Overview",
            href: "/dashboard/analytics",
            permission: Permission.ANALYTICS_READ,
          },
          {
            title: "Product Performance",
            href: "/dashboard/analytics/products",
            permission: Permission.ANALYTICS_READ,
          },
        ],
      },
    ],
  },
  {
    title: "Sales",
    items: [
      {
        title: "Orders",
        icon: ShoppingCart,
        permission: Permission.ORDER_READ,
        badgeKey: "orders",
        children: [
          {
            title: "All Orders",
            href: "/dashboard/orders",
            permission: Permission.ORDER_READ,
            badgeKey: "orders",
          },
          {
            title: "Returns",
            href: "/dashboard/returns",
            permission: Permission.ORDER_READ,
            badgeKey: "returns",
          },
          {
            title: "Abandoned Checkouts",
            href: "/dashboard/checkouts",
            permission: Permission.ORDER_READ,
          },
          {
            title: "Documents",
            href: "/dashboard/documents",
            permission: Permission.ORDER_READ,
          },
        ],
      },
      {
        title: "Payments",
        icon: CreditCard,
        permission: Permission.ORDER_READ,
        badgeKey: "payments",
        children: [
          {
            title: "Transactions",
            href: "/dashboard/payments",
            permission: Permission.ORDER_READ,
            badgeKey: "payments",
          },
          {
            title: "Gateway Balances",
            href: "/dashboard/payments/balances",
            permission: Permission.SETTING_READ,
          },
        ],
      },
    ],
  },
  {
    title: "Catalog",
    items: [
      {
        title: "Products",
        icon: Package,
        permission: Permission.PRODUCT_READ,
        badgeKey: "products",
        children: [
          {
            title: "All Products",
            href: "/dashboard/products",
            permission: Permission.PRODUCT_READ,
            badgeKey: "products",
          },
          {
            title: "Create Product",
            href: "/dashboard/products/create",
            permission: Permission.PRODUCT_CREATE,
          },
          {
            title: "Categories",
            href: "/dashboard/categories",
            permission: Permission.CATEGORY_READ,
            badgeKey: "categories",
          },
          {
            title: "Brands",
            href: "/dashboard/brands",
            permission: Permission.BRAND_READ,
            badgeKey: "brands",
          },
          {
            title: "Size Guides",
            href: "/dashboard/size-guides",
            permission: Permission.PRODUCT_READ,
            badgeKey: "sizeGuides",
          },
        ],
      },
    ],
  },
  {
    title: "Inventory & Purchasing",
    items: [
      {
        title: "Inventory",
        icon: Boxes,
        permission: Permission.STOCK_READ,
        badgeKey: "stock",
        children: [
          {
            title: "Stock",
            href: "/dashboard/stock",
            permission: Permission.STOCK_READ,
            badgeKey: "stock",
          },
          {
            title: "Stock Reservations",
            href: "/dashboard/stock-reservations",
            permission: Permission.STOCK_READ,
            badgeKey: "stockReservations",
          },
        ],
      },
      {
        title: "Purchases",
        icon: ClipboardList,
        permission: Permission.PURCHASE_READ,
        badgeKey: "purchases",
        children: [
          {
            title: "All Purchases",
            href: "/dashboard/purchases",
            permission: Permission.PURCHASE_READ,
            badgeKey: "purchases",
          },
          {
            title: "Create Purchase",
            href: "/dashboard/purchases/create",
            permission: Permission.PURCHASE_CREATE,
          },
          {
            title: "Purchase Returns",
            href: "/dashboard/purchase-returns",
            permission: Permission.PURCHASE_READ,
            badgeKey: "purchaseReturns",
          },
        ],
      },
      {
        title: "Suppliers",
        href: "/dashboard/suppliers",
        icon: Store,
        permission: Permission.SUPPLIER_READ,
        badgeKey: "suppliers",
      },
    ],
  },
  {
    title: "Customers",
    items: [
      {
        title: "Customer Directory",
        href: "/dashboard/customers",
        icon: Users,
        permission: Permission.CUSTOMER_READ,
        badgeKey: "customers",
      },
      {
        title: "Carts",
        href: "/dashboard/carts",
        icon: ShoppingCart,
        permission: Permission.CART_READ,
        badgeKey: "carts",
      },
      {
        title: "Wishlists",
        href: "/dashboard/wishlists",
        icon: Heart,
        permission: Permission.WISHLIST_READ,
        badgeKey: "wishlists",
      },
    ],
  },
  {
    title: "Marketing & Content",
    items: [
      {
        title: "Discounts",
        href: "/dashboard/discounts",
        icon: Tags,
        permission: Permission.DISCOUNT_READ,
        badgeKey: "discounts",
      },
      {
        title: "Banners",
        href: "/dashboard/banners",
        icon: LayoutDashboard,
        permission: Permission.BANNER_READ,
        badgeKey: "banners",
      },
      {
        title: "Announcements",
        href: "/dashboard/features/announcement",
        icon: Megaphone,
        permission: Permission.SETTING_READ,
      },
    ],
  },
  {
    title: "Communication",
    items: [
      {
        title: "Messages",
        href: "/dashboard/messages",
        icon: Mail,
        permission: Permission.MESSAGES_READ,
        badgeKey: "messages",
      },
      {
        title: "Notifications",
        href: "/dashboard/notifications",
        icon: Bell,
        permission: Permission.NOTIFICATION_READ,
        badgeKey: "notifications",
      },
    ],
  },
  {
    title: "People & Access",
    items: [
      {
        title: "Users",
        href: "/dashboard/users",
        icon: Users,
        permission: Permission.USER_READ,
        badgeKey: "users",
      },
      {
        title: "Employees",
        href: "/dashboard/employees",
        icon: UserCog,
        permission: Permission.USER_READ,
        badgeKey: "employees",
      },
      {
        title: "Permissions",
        href: "/dashboard/permissions",
        icon: UserCog,
        permission: Permission.PERMISSION_READ,
        badgeKey: "permissions",
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        title: "Activity Logs",
        href: "/dashboard/activity-logs",
        icon: ClipboardList,
        permission: Permission.ACTIVITY_LOG_READ,
        badgeKey: "activityLogs",
      },
      {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings2,
        permission: Permission.SETTING_READ,
        children: [
          {
            title: "General",
            href: "/dashboard/settings/general",
            permission: Permission.SETTING_READ,
          },
          {
            title: "Payments",
            href: "/dashboard/settings/payment-gateways",
            permission: Permission.SETTING_READ,
          },
          {
            title: "Shipping",
            href: "/dashboard/settings/shipping",
            permission: Permission.SETTING_READ,
          },
          {
            title: "Messaging",
            href: "/dashboard/settings/messaging",
            permission: Permission.SETTING_READ,
          },
          {
            title: "AI",
            href: "/dashboard/settings/ai",
            icon: Bot,
            permission: Permission.SETTING_READ,
          },
          {
            title: "Security",
            href: "/dashboard/settings/security",
            permission: Permission.SETTING_READ,
          },
        ],
      },
    ],
  },
]
