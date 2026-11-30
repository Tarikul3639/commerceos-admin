"use client"

import { Download, FileText, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  useGenerateOrderDocumentMutation,
  useGetOrderDocumentsQuery,
} from "@/features/documents/api/documents.api"

function documentUrl(documentId: string, action: "preview" | "download") {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? ""
  return `${baseUrl}/documents/${documentId}/${action}`
}

// Keeps return-slip generation beside the return record it describes.
export function ReturnDocument({
  orderId,
  returnId,
  canUpdate,
}: {
  orderId: string
  returnId: string
  canUpdate: boolean
}) {
  const { data: documents = [], isLoading } = useGetOrderDocumentsQuery(orderId)
  const [generateDocument, { isLoading: isGenerating }] =
    useGenerateOrderDocumentMutation()
  const document = documents.find(
    (item) => item.type === "RETURN_SLIP" && item.status === "GENERATED"
  )

  const generate = async () => {
    try {
      await generateDocument({
        orderId,
        orderReturnId: returnId,
        type: "RETURN_SLIP",
      }).unwrap()
      toast.success("Return slip generated successfully.")
    } catch {
      toast.error("Unable to generate the return slip.")
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <FileText className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Return document</CardTitle>
        </div>
        <CardDescription>
          Generate a printable slip containing the returned items and reason.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">
              Loading return document...
            </p>
          ) : document ? (
            <>
              <p className="text-sm font-medium">{document.documentNumber}</p>
              <p className="text-xs text-muted-foreground">
                Version {document.version}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              No return slip generated yet.
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {document && (
            <>
              <Button
                asChild
                size="sm"
                variant="outline"
                title="Preview return slip"
              >
                <a
                  href={documentUrl(document.id, "preview")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Preview
                </a>
              </Button>
              <Button
                asChild
                size="icon-sm"
                variant="ghost"
                title="Download return slip"
              >
                <a href={documentUrl(document.id, "download")}>
                  <Download className="size-4" />
                </a>
              </Button>
            </>
          )}
          {canUpdate && (
            <Button
              size="sm"
              variant={document ? "outline" : "default"}
              disabled={isGenerating}
              onClick={() => void generate()}
              title={
                document ? "Regenerate return slip" : "Generate return slip"
              }
            >
              {isGenerating && <Loader2 className="size-4 animate-spin" />}
              {document ? "Regenerate" : "Generate"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
