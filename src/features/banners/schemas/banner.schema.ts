import { z } from "zod"

import {
  BannerMediaType,
  BannerPosition,
  BannerType,
} from "../types/banners.types"

const imageUrlSchema = z.string().url("Upload a valid banner image")
const publicIdSchema = z.string().min(1, "Upload a valid banner image")
const videoUrlSchema = z.string().url("Enter a valid YouTube or video URL")

export const bannerSchema = z
  .object({
    title: z.string().trim().max(255, "Title must not exceed 255 characters"),
    mediaType: z.enum(BannerMediaType),
    imageUrl: z.union([z.literal(""), imageUrlSchema]),
    imagePublicId: z.union([z.literal(""), publicIdSchema]),
    mobileImageUrl: z.union([z.literal(""), imageUrlSchema]),
    mobileImagePublicId: z.union([z.literal(""), publicIdSchema]),
    videoUrl: z.union([z.literal(""), videoUrlSchema]),
    videoPublicId: z.string(),
    type: z.enum(BannerType),
    position: z.enum(BannerPosition),
    link: z.string().max(500, "Link must not exceed 500 characters"),
    openInNewTab: z.boolean(),
    sortOrder: z
      .string()
      .regex(/^\d+$/, "Sort order must be a non-negative whole number"),
    isActive: z.boolean(),
    startAt: z.string(),
    endAt: z.string(),
  })
  .superRefine((values, context) => {
    if (values.mediaType === BannerMediaType.IMAGE) {
      if (!values.imageUrl || !values.imagePublicId) {
        context.addIssue({
          code: "custom",
          path: ["imageUrl"],
          message: "A desktop banner image is required.",
        })
      }
      if (
        Boolean(values.mobileImageUrl) !== Boolean(values.mobileImagePublicId)
      ) {
        context.addIssue({
          code: "custom",
          path: ["mobileImageUrl"],
          message: "Upload both the mobile image and its Cloudinary reference.",
        })
      }
      if (values.videoUrl || values.videoPublicId) {
        context.addIssue({
          code: "custom",
          path: ["videoUrl"],
          message: "Remove video media before saving an image banner.",
        })
      }
    } else if (!values.videoUrl) {
      context.addIssue({
        code: "custom",
        path: ["videoUrl"],
        message: "Add a YouTube URL or upload a video.",
      })
    }

    if (
      values.startAt &&
      values.endAt &&
      new Date(values.startAt).getTime() > new Date(values.endAt).getTime()
    ) {
      context.addIssue({
        code: "custom",
        path: ["endAt"],
        message: "End date must be after the start date.",
      })
    }
  })

export type BannerFormValues = z.infer<typeof bannerSchema>
