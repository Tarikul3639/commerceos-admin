"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { PageContainer } from "@/components/layout/page-container"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { Permission } from "@/config/permissions.config"
import { getErrorMessage } from "@/lib/utils/error"
import { usePermission } from "@/hooks/use-permission"
import { useCreateBannerMutation } from "../../api/banners.api"
import type { BannerFormValues } from "../../schemas/banner.schema"
import { BannerMediaType } from "../../types/banners.types"
import { BannerForm } from "../shared/banner-form"

export function CreateBannerContent() {
  const router = useRouter()
  const permission = usePermission()
  const canCreate = permission.has(Permission.BANNER_CREATE)
  const [createBanner, { isLoading }] = useCreateBannerMutation()

  const handleSubmit = async (values: BannerFormValues) => {
    if (!canCreate) return

    const media =
      values.mediaType === BannerMediaType.IMAGE
        ? {
            imageUrl: values.imageUrl,
            imagePublicId: values.imagePublicId,
            mobileImageUrl: values.mobileImageUrl || null,
            mobileImagePublicId: values.mobileImagePublicId || null,
            videoUrl: null,
            videoPublicId: null,
          }
        : {
            imageUrl: null,
            imagePublicId: null,
            mobileImageUrl: null,
            mobileImagePublicId: null,
            videoUrl: values.videoUrl,
            videoPublicId: values.videoPublicId || null,
          }

    try {
      const banner = await createBanner({
        title: values.title || undefined,
        mediaType: values.mediaType,
        ...media,
        type: values.type,
        position: values.position,
        link: values.link.trim() || undefined,
        openInNewTab: values.openInNewTab,
        sortOrder: Number(values.sortOrder),
        isActive: values.isActive,
        startAt: values.startAt
          ? new Date(values.startAt).toISOString()
          : undefined,
        endAt: values.endAt ? new Date(values.endAt).toISOString() : undefined,
      }).unwrap()

      toast.success("Banner created successfully")
      router.push(`/dashboard/banners/${banner.id}`)
    } catch (error) {
      toast.error(getErrorMessage(error) || "Failed to create banner")
    }
  }

  return (
    <PageContainer
      access={canCreate}
      accessFallback={<UnauthorizedContent />}
      title="Create Banner"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Banners", href: "/dashboard/banners" },
        { label: "Create Banner" },
      ]}
    >
      <BannerForm
        onSubmit={handleSubmit}
        onCancel={() => router.push("/dashboard/banners")}
        submitLabel="Create Banner"
        isLoading={isLoading}
      />
    </PageContainer>
  )
}
