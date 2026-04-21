import { NextRequest, NextResponse } from "next/server"
import { getAuthUser } from "@/lib/auth"
import { connectDB } from "@/lib/mongodb"
import Invoice from "@/lib/models/Invoice"
import { getNextInvoiceNumber } from "@/lib/models/Counter"

export async function GET() {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    await connectDB()
    const invoices = await Invoice.find({ userId: auth.userId })
      .populate("clientId", "name email")
      .sort({ createdAt: -1 })
    return NextResponse.json({ invoices })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { clientId, lineItems, tax, discount, dueDate, notes, status } = await req.json()

    if (!clientId || !lineItems?.length || !dueDate) {
      return NextResponse.json({ error: "Client, line items, and due date required" }, { status: 400 })
    }

    for (const item of lineItems) {
      if (!item.description || item.quantity == null || item.unitPrice == null) {
        return NextResponse.json({ error: "Each line item needs description, quantity, unitPrice" }, { status: 400 })
      }
      item.amount = item.quantity * item.unitPrice
    }

    const subtotal = lineItems.reduce((sum: number, item: any) => sum + item.amount, 0)
    const taxAmount = tax || 0
    const discountAmount = discount || 0
    const total = subtotal + (subtotal * taxAmount / 100) - discountAmount

    await connectDB()
    const invoiceNumber = await getNextInvoiceNumber(auth.userId)

    const invoice = await Invoice.create({
      userId: auth.userId,
      clientId,
      invoiceNumber,
      lineItems,
      subtotal,
      tax: taxAmount,
      discount: discountAmount,
      total,
      status: status || "draft",
      dueDate: new Date(dueDate),
      notes: notes || "",
    })

    return NextResponse.json({ invoice }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
