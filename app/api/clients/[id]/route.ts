import { NextRequest, NextResponse } from "next/server"
import { getAuthUser } from "@/lib/auth"
import { connectDB } from "@/lib/mongodb"
import Client from "@/lib/models/Client"

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    await connectDB()
    const client = await Client.findOne({ _id: params.id, userId: auth.userId })
    if (!client) return NextResponse.json({ error: "Client not found" }, { status: 404 })

    return NextResponse.json({ client })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const body = await req.json()
    await connectDB()

    const client = await Client.findOneAndUpdate(
      { _id: params.id, userId: auth.userId },
      { $set: body },
      { new: true }
    )
    if (!client) return NextResponse.json({ error: "Client not found" }, { status: 404 })

    return NextResponse.json({ client })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await getAuthUser()
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    await connectDB()
    const client = await Client.findOneAndDelete({ _id: params.id, userId: auth.userId })
    if (!client) return NextResponse.json({ error: "Client not found" }, { status: 404 })

    return NextResponse.json({ message: "Client deleted" })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
