"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import StatsCard from "@/components/StatsCard"
import StatusBadge from "@/components/StatusBadge"

interface Stats {
  totalRevenue: number
  outstanding: number
  overdueCount: number
  totalInvoices: number
  clientCount: number
  statusCounts: Record<string, number>
  recentInvoices: any[]
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/dashboard/stats")
      .then((r) => r.json())
      .then((d) => setStats(d))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-800 rounded w-48" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => <div key={i} className="h-28 bg-gray-800 rounded-xl" />)}
            </div>
          </div>
        </div>
      </>
    )
  }

  if (!stats) return null

  const fmt = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <Link href="/invoices/new" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            New Invoice
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard title="Total Revenue" value={fmt(stats.totalRevenue)} accent="text-green-400" />
          <StatsCard title="Outstanding" value={fmt(stats.outstanding)} accent="text-yellow-400" />
          <StatsCard title="Overdue" value={stats.overdueCount} accent="text-red-400" subtitle={`of ${stats.totalInvoices} invoices`} />
          <StatsCard title="Clients" value={stats.clientCount} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">Invoice Status</h2>
            <div className="space-y-3">
              {Object.entries(stats.statusCounts).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <StatusBadge status={status} />
                  <span className="text-gray-400">{count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Invoices</h2>
            {stats.recentInvoices.length === 0 ? (
              <p className="text-gray-500 text-sm">No invoices yet.</p>
            ) : (
              <div className="space-y-3">
                {stats.recentInvoices.map((inv: any) => (
                  <Link key={inv._id} href={`/invoices/${inv._id}`} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-800 transition-colors">
                    <div>
                      <span className="font-medium">{inv.invoiceNumber}</span>
                      <span className="text-gray-400 text-sm ml-2">{inv.clientId?.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm">${inv.total.toFixed(2)}</span>
                      <StatusBadge status={inv.status} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
