"use client"

import {
  ChevronDown,
  Download,
  FileText,
  Loader2,
  Package,
  Receipt,
  Truck,
} from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import type { OrderPayment } from "@/features/orders/types/order.types"
import {
  useGenerateOrderDocumentMutation,
  useGetOrderDocumentsQuery,
  type DocumentType,
  type OrderDocument,
} from "../../../documents/api/documents.api"

// Supported order-level document types rendered in the collapsible document list
const documentOptions: {
  type: DocumentType
  label: string
  description: string
  icon: typeof FileText
}[] = [
  {
    type: "INVOICE",
    label: "Invoice",
    description: "Customer-facing order invoice with item prices and totals.",
    icon: FileText,
  },
  {
    type: "PACKING_SLIP",
    label: "Packing slip",
    description: "Warehouse copy for picking and packing. Prices are hidden.",
    icon: Package,
  },
  {
    type: "SHIPPING_LABEL",
    label: "Shipping label",
    description: "Recipient and delivery address label.",
    icon: Truck,
  },
  {
    type: "DELIVERY_SLIP",
    label: "Delivery slip",
    description: "Order handover document for delivery.",
    icon: FileText,
  },
]

// Builds the backend endpoint URL for previewing or downloading a generated document
function documentUrl(documentId: string, action: "preview" | "download") {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? ""
  return `${baseUrl}/documents/${documentId}/${action}`
}

// Renders preview, download, and generate/regenerate controls for a document entry
function DocumentActions({
  document,
  label,
  canGenerate,
  isGenerating,
  onGenerate,
}: {
  document?: OrderDocument
  label: string
  canGenerate: boolean
  isGenerating: boolean
  onGenerate: () => void
}) {
  return (
    <div className="flex shrink-0 items-center gap-2 sm:justify-end">
      {document?.status === "GENERATED" && (
        <>
          <Button
            asChild
            size="sm"
            variant="outline"
            title={`Preview ${label}`}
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
            title={`Download ${label}`}
          >
            <a href={documentUrl(document.id, "download")}>
              <Download className="size-4" />
            </a>
          </Button>
        </>
      )}
      {canGenerate && (
        <Button
          size="sm"
          variant={document ? "outline" : "default"}
          disabled={isGenerating}
          onClick={onGenerate}
          title={document ? `Regenerate ${label}` : `Generate ${label}`}
        >
          {isGenerating && <Loader2 className="size-4 animate-spin" />}
          {document ? "Regenerate" : "Generate"}
        </Button>
      )}
    </div>
  )
}

// Collapsible order document panel for generating, previewing, and downloading PDFs and receipts
export function OrderDocuments({
  orderId,
  payments,
  canUpdate,
}: {
  orderId: string
  payments: OrderPayment[]
  canUpdate: boolean
}) {
  const {
    data: documents = [],
    isLoading,
    isError,
  } = useGetOrderDocumentsQuery(orderId)
  const [generateDocument, { isLoading: isGenerating }] =
    useGenerateOrderDocumentMutation()

  // Triggers document generation and surfaces feedback via toast notifications
  const handleGenerate = async (type: DocumentType, paymentId?: string) => {
    try {
      await generateDocument({ orderId, type, paymentId }).unwrap()
      toast.success(
        `${type.replaceAll("_", " ").toLowerCase()} generated successfully.`
      )
    } catch {
      toast.error("Unable to generate this document. Please try again.")
    }
  }

  // Finds the latest order-level document (not tied to a specific payment) for a given type
  const latestOrderDocument = (type: DocumentType) =>
    documents.find((document) => document.type === type && !document.paymentId)

  // Finds the latest receipt document associated with a specific payment record
  const latestPaymentDocument = (paymentId: string, type: DocumentType) =>
    documents.find(
      (document) => document.paymentId === paymentId && document.type === type
    )

  return (
    <Collapsible defaultOpen={false}>
      <Card>
        <CardHeader>
          <CollapsibleTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              className="group h-auto w-full justify-between py-1 text-left hover:bg-transparent"
            >
              <span className="flex items-center gap-2">
                <FileText className="size-4 text-muted-foreground" />
                <span className="text-base font-semibold">Documents</span>
              </span>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
          <CardDescription className="px-2">
            Generate, preview and download order, payment and refund documents.
            Each regeneration creates a new immutable version.
          </CardDescription>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className="space-y-1">
            {isLoading ? (
              <p className="py-3 text-sm text-muted-foreground">
                Loading documents...
              </p>
            ) : isError ? (
              <p className="py-3 text-sm text-destructive">
                Unable to load order documents.
              </p>
            ) : (
              <>
                {/* Standard order fulfillment and billing documents */}
                {documentOptions.map((option) => {
                  const document = latestOrderDocument(option.type)
                  const Icon = option.icon
                  return (
                    <div
                      key={option.type}
                      className="flex flex-col gap-3 border-b py-4 last:pb-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 rounded-md bg-muted p-2">
                          <Icon className="size-4 text-muted-foreground" />
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-medium">
                              {option.label}
                            </p>
                            {document && (
                              <Badge
                                variant={
                                  document.status === "GENERATED"
                                    ? "default"
                                    : document.status === "FAILED"
                                      ? "destructive"
                                      : "secondary"
                                }
                              >
                                {document.status.toLowerCase()}
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {option.description}
                          </p>
                          {document && (
                            <p className="text-xs text-muted-foreground">
                              {document.documentNumber} · v{document.version}
                            </p>
                          )}
                        </div>
                      </div>
                      <DocumentActions
                        document={document}
                        label={option.label}
                        canGenerate={canUpdate}
                        isGenerating={isGenerating}
                        onGenerate={() => void handleGenerate(option.type)}
                      />
                    </div>
                  )
                })}

                {/* Payment and refund receipts per order transaction */}
                <div className="space-y-3 pt-4">
                  <div className="flex items-center gap-2">
                    <Receipt className="size-4 text-muted-foreground" />
                    <p className="text-sm font-semibold">
                      Payment & refund receipts
                    </p>
                  </div>
                  {payments.length === 0 ? (
                    <p className="text-xs text-muted-foreground">
                      No payment transactions are recorded for this order.
                    </p>
                  ) : (
                    payments.map((payment) => {
                      const isRefund = payment.type === "REFUND"
                      const type: DocumentType = isRefund
                        ? "REFUND_RECEIPT"
                        : "PAYMENT_RECEIPT"
                      const label = isRefund
                        ? "Refund receipt"
                        : "Payment receipt"
                      const document = latestPaymentDocument(payment.id, type)
                      // Receipts can only be generated for settled (PAID) transactions when permitted
                      const canGenerate = canUpdate && payment.status === "PAID"

                      return (
                        <div
                          key={payment.id}
                          className="flex flex-col gap-3 border-b py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-medium">
                                {label} · {payment.method} / {payment.provider}
                              </p>
                              <Badge
                                variant={
                                  payment.status === "PAID"
                                    ? "default"
                                    : payment.status === "FAILED"
                                      ? "destructive"
                                      : "secondary"
                                }
                              >
                                {payment.status.toLowerCase()}
                              </Badge>
                              {document && (
                                <Badge variant="outline">
                                  v{document.version}
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {payment.currency}{" "}
                              {Number(payment.amount).toLocaleString("en-BD", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                              {" · "}
                              {new Date(payment.createdAt).toLocaleString()}
                            </p>
                            <p className="text-xs break-all text-muted-foreground">
                              Transaction:{" "}
                              {payment.transactionId || "Not available"}
                            </p>
                            {document && (
                              <p className="text-xs text-muted-foreground">
                                {document.documentNumber}
                              </p>
                            )}
                          </div>
                          <DocumentActions
                            document={document}
                            label={label}
                            canGenerate={canGenerate}
                            isGenerating={isGenerating}
                            onGenerate={() =>
                              void handleGenerate(type, payment.id)
                            }
                          />
                        </div>
                      )
                    })
                  )}
                </div>
              </>
            )}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}
