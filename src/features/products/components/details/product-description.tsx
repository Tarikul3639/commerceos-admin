"use client"

import DOMPurify from "dompurify"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ProductDescriptionProps {
  description: string | null
  brandName: string | null
  categoryName: string | null
  createdAt: string | Date | null
}

export function ProductDescription({
  description,
  brandName,
  categoryName,
  createdAt,
}: ProductDescriptionProps) {
  const cleanDescription = description
    ? DOMPurify.sanitize(description, {
        USE_PROFILES: {
          html: true,
        },
      })
    : null

  const formattedCreatedAt = createdAt
    ? new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(createdAt))
    : "Not available"

  const productInformation = [
    { label: "Brand", value: brandName || "Not specified" },
    { label: "Category", value: categoryName || "Not specified" },
    { label: "Created", value: formattedCreatedAt },
  ]

  return (
    <Card className="min-w-0">
      <CardHeader className="border-b">
        <CardTitle className="text-lg">Product Description</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="min-h-20 min-w-0">
          {cleanDescription ? (
            <div
              className="rich-text-content"
              dangerouslySetInnerHTML={{
                __html: cleanDescription,
              }}
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              No description available.
            </p>
          )}
        </div>

        <section className="space-y-3">
          <h3 className="text-sm font-semibold">Additional Information</h3>

          <dl className="divide-y border-y">
            {productInformation.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 py-3 text-sm sm:grid-cols-[140px_minmax(0,1fr)]"
              >
                <dt className="text-muted-foreground">{item.label}</dt>
                <dd className="min-w-0 font-medium break-words">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </CardContent>
    </Card>
  )
}
