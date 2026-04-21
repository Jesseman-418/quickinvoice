"use client"
import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import InvoicePreview from "@/components/InvoicePreview"

export default function InvoiceDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [invoice, setInvoice] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  const fetchInvoice = () => {
    fetch(`/api/invoices/${id}`)
      .then((r) => r.json())
      .then((d) => setInvoice(d.invoice))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchInvoice() }, [id])

  const updateStatus = async (status: string, paidAmount?: number) => {
    setUpdating(true)
    const body: any = { status }
    if (paidAmount !== undefined) body.paidAmount = paidAmount
    await fetch(`/api/invoices/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    fetchInvoice()
    setUpdating(false)
  }

  const handleMarkPaid = () => updateStatus("paid", invoice.total)

  const handlePartialPayment = () => {
    const amount = prompt("Enter payment amount:")
    if (!amount) return
    const paid = parseFloat(amount)
    if (isNaN(paid) || paid <= 0) return
    const newPaid = invoice.paidAmount + paid
    updateStatus(newPaid >= invoice.total ? "paid" : "partial", newPaid)
  }

  const handleDelete = async () => {
    if (!confirm("Delete this invoice?")) return
    await fetch(`/api/invoices/${id}`, { method: "DELETE" })
    router.push("/invoices")
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="h-96 bg-gray-800 rounded-xl animate-pulse" />
        </div>
      </>
    )
  }

  if (!invoice) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8 text-center text-gray-500">Invoice not found</div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6 print:hidden">
          <button onClick={() => router.back()} className="text-gray-400 hover:text-white text-sm transition-colors">
            &larr; Back
          </button>
          <div className="flex gap-2">
            {invoice.status !== "paid" && (
              <>
                <button
                  onClick={handlePartialPayment}
                  disabled={updating}
                  className="bg-yellow-600 hover:bg-yellow-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  Record Payment
                </button>
                <button
                  onClick={handleMarkPaid}
                  disabled={updating}
                  className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  Mark as Paid
                </button>
              </>
            )}
            {invoice.status === "draft" && (
              <button
                onClick={() => updateStatus("sent")}
                disabled={updating}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                Mark as Sent
              </button>
            )}
            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
        <InvoicePreview invoice={invoice} />
      </div>
    </>
  )
}
