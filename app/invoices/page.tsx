"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import StatusBadge from "@/components/StatusBadge"

interface Invoice {
  _id: string
  invoiceNumber: string
  clientId: { name: string; email: string } | null
  total: number
  paidAmount: number
  status: string
  dueDate: string
  createdAt: string
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    fetch("/api/invoices")
      .then((r) => r.json())
      .then((d) => setInvoices(d.invoices || []))
      .finally(() => setLoading(false))
  }, [])

  const now = new Date()
  const displayed = invoices
    .map((inv) => ({
      ...inv,
      displayStatus: new Date(inv.dueDate) < now && !["paid", "draft"].includes(inv.status) ? "overdue" : inv.status,
    }))
    .filter((inv) => filter === "all" || inv.displayStatus === filter)

  const filters = ["all", "draft", "sent", "paid", "partial", "overdue"]

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Invoices</h1>
          <Link href="/invoices/new" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            New Invoice
          </Link>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-colors ${
                filter === f ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-gray-800 rounded-xl animate-pulse" />)}
          </div>
        ) : displayed.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">No invoices found</p>
            <p className="text-sm mt-1">{filter !== "all" ? "Try a different filter" : "Create your first invoice"}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {displayed.map((inv) => (
              <Link key={inv._id} href={`/invoices/${inv._id}`} className="block bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="font-medium">{inv.invoiceNumber}</span>
                      <span className="text-gray-400 text-sm ml-3">{inv.clientId?.name || "Unknown"}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-medium">${inv.total.toFixed(2)}</p>
                      {inv.paidAmount > 0 && inv.paidAmount < inv.total && (
                        <p className="text-xs text-gray-500">Paid: ${inv.paidAmount.toFixed(2)}</p>
                      )}
                    </div>
                    <StatusBadge status={inv.displayStatus} />
                    <div className="text-right text-sm text-gray-500 hidden sm:block w-24">
                      {new Date(inv.dueDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
