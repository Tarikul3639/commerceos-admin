"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Permission } from "@/config/permissions.config"
import { useGetSidebarSummaryQuery } from "@/features/dashboard/sidebar-summary.api"

import { navigation } from "@/config/navigation.config"
import { cn } from "@/lib/utils"
import { usePermission } from "@/hooks/use-permission"

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function SidebarNavigation() {
  const pathname = usePathname()
  const { has } = usePermission()
  const { data: summary } = useGetSidebarSummaryQuery(undefined, {
    skip: !has(Permission.DASHBOARD_READ),
    pollingInterval: 30_000,
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
  })

  // Badge values are intentionally capped to keep the sidebar layout stable.
  const renderCount = (key?: string) => {
    if (!key || !summary) return null
    const count = summary[key as keyof typeof summary]
    if (typeof count !== "number" || count <= 0) return null

    return (
      <Badge
        variant="secondary"
        className="ml-auto h-5 min-w-5 px-1.5 text-[10px] tabular-nums"
      >
        {count > 99 ? "99+" : count}
      </Badge>
    )
  }

  return (
    <SidebarContent>
      {navigation.map((group) => {
        const visibleItems = group.items.filter((item) => {
          const hasVisibleChild =
            item.children?.some(
              (child) => !child.permission || has(child.permission)
            ) ?? false

          return !item.permission || has(item.permission) || hasVisibleChild
        })

        if (visibleItems.length === 0) {
          return null
        }

        return (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {visibleItems.map((item, itemIndex) => {
                  const Icon = item.icon
                  const itemKey = item.href ?? `${item.title}-${itemIndex}`

                  const visibleChildren = item.children?.filter(
                    (child) => !child.permission || has(child.permission)
                  )

                  const hasChildren = Boolean(visibleChildren?.length)

                  // Prefer the most specific matching route so a parent route
                  // (e.g. Transactions) does not stay active on nested pages.
                  const activeChildHref = visibleChildren
                    ?.filter(
                      (child) =>
                        Boolean(child.href) &&
                        (pathname === child.href ||
                          pathname.startsWith(`${child.href}/`))
                    )
                    .sort(
                      (a, b) => (b.href?.length ?? 0) - (a.href?.length ?? 0)
                    )[0]?.href

                  const isChildActive = Boolean(activeChildHref)
                  const isActive =
                    Boolean(item.href) &&
                    (pathname === item.href ||
                      (item.href !== "/dashboard" &&
                        pathname.startsWith(`${item.href}/`)))
                  const isParentActive = isActive || isChildActive

                  if (hasChildren) {
                    return (
                      <Collapsible
                        key={`${itemKey}-${isParentActive}`}
                        asChild
                        defaultOpen={isChildActive || isActive}
                        className="group/collapsible"
                      >
                        <SidebarMenuItem>
                          <CollapsibleTrigger asChild>
                            <SidebarMenuButton
                              isActive={isParentActive}
                              tooltip={item.title}
                              className="px-3 py-4.5"
                            >
                              {Icon && (
                                <Icon
                                  className={cn(
                                    isParentActive && "text-primary",
                                    "size-4.5!"
                                  )}
                                />
                              )}

                              <span>{item.title}</span>
                              {renderCount(item.badgeKey)}

                              <ChevronRight className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                            </SidebarMenuButton>
                          </CollapsibleTrigger>

                          <CollapsibleContent>
                            <SidebarMenuSub>
                              {visibleChildren?.map((child, childIndex) => {
                                const ChildIcon = child.icon
                                const childKey =
                                  child.href ?? `${child.title}-${childIndex}`

                                const isChildItemActive =
                                  Boolean(child.href) &&
                                  child.href === activeChildHref

                                return (
                                  <SidebarMenuSubItem key={childKey}>
                                    <SidebarMenuSubButton
                                      asChild={Boolean(child.href)}
                                      isActive={isChildItemActive}
                                    >
                                      {child.href ? (
                                        <Link href={child.href}>
                                          {ChildIcon && (
                                            <ChildIcon
                                              className={cn(
                                                isChildItemActive &&
                                                  "text-primary",
                                                "size-4"
                                              )}
                                            />
                                          )}
                                          <span>{child.title}</span>
                                          {renderCount(child.badgeKey)}
                                        </Link>
                                      ) : (
                                        <span>
                                          {ChildIcon && (
                                            <ChildIcon className="size-4" />
                                          )}
                                          <span>{child.title}</span>
                                        </span>
                                      )}
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                )
                              })}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </SidebarMenuItem>
                      </Collapsible>
                    )
                  }

                  return (
                    <SidebarMenuItem key={itemKey}>
                      {item.href ? (
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          tooltip={item.title}
                          className="px-3 py-4.5"
                        >
                          <Link href={item.href}>
                            {Icon && (
                              <Icon
                                className={cn(
                                  isActive && "text-primary",
                                  "size-4.5!"
                                )}
                              />
                            )}
                            <span>{item.title}</span>
                            {renderCount(item.badgeKey)}
                          </Link>
                        </SidebarMenuButton>
                      ) : (
                        <SidebarMenuButton
                          tooltip={item.title}
                          className="px-3 py-4.5"
                        >
                          {Icon && <Icon className="size-4.5!" />}
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      )}
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )
      })}
    </SidebarContent>
  )
}
