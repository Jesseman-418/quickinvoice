import { NextRequest, NextResponse } from "next/server"
import { getAuthUser } from "@/lib/auth"
import { connectDB } from "@/lib/mongodb"
import Invoice from "@/lib/models/Invoice"

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    await connectDB()
    const invoice = await Invoice.findOne({ _id: params.id, userId: auth.userId }).populate("clientId")
    if (!invoice) return NextResponse.json({ error: "Invoice not found" }, { status: 404 })

    return NextResponse.json({ invoice })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const body = await req.json()

    if (body.lineItems) {
      for (const item of body.lineItems) {
        item.amount = item.quantity * item.unitPrice
      }
      body.subtotal = body.lineItems.reduce((sum: number, item: any) => sum + item.amount, 0)
      body.total = body.subtotal + (body.subtotal * (body.tax || 0) / 100) - (body.discount || 0)
    }

    await connectDB()
    const invoice = await Invoice.findOneAndUpdate(
      { _id: params.id, userId: auth.userId },
      { $set: body },
      { new: true }
    ).populate("clientId")

    if (!invoice) return NextResponse.json({ error: "Invoice not found" }, { status: 404 })

    return NextResponse.json({ invoice })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    await connectDB()
    const invoice = await Invoice.findOneAndDelete({ _id: params.id, userId: auth.userId })
    if (!invoice) return NextResponse.json({ error: "Invoice not found" }, { status: 404 })

    return NextResponse.json({ message: "Invoice deleted" })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
