import { NextResponse } from "next/server"
import { getAuthUser } from "@/lib/auth"
import { connectDB } from "@/lib/mongodb"
import Invoice from "@/lib/models/Invoice"
import Client from "@/lib/models/Client"

export async function GET() {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    await connectDB()

    const [invoices, clientCount] = await Promise.all([
      Invoice.find({ userId: auth.userId }),
      Client.countDocuments({ userId: auth.userId }),
    ])

    const totalRevenue = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0)
    const outstanding = invoices
      .filter((inv) => ["sent", "partial", "overdue"].includes(inv.status))
      .reduce((sum, inv) => sum + (inv.total - inv.paidAmount), 0)

    const now = new Date()
    const overdue = invoices.filter(
      (inv) => inv.dueDate < now && !["paid", "draft"].includes(inv.status)
    ).length

    const statusCounts = { draft: 0, sent: 0, paid: 0, partial: 0, overdue: 0 }
    invoices.forEach((inv) => {
      statusCounts[inv.status as keyof typeof statusCounts]++
    })

    const recent = await Invoice.find({ userId: auth.userId })
      .populate("clientId", "name")
      .sort({ createdAt: -1 })
      .limit(5)

    return NextResponse.json({
      totalRevenue,
      outstanding,
      overdueCount: overdue,
      totalInvoices: invoices.length,
      clientCount,
      statusCounts,
      recentInvoices: recent,
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
