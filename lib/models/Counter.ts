import mongoose, { Schema, Document } from "mongoose"

interface ICounter extends Document {
  name: string
  seq: number
}

const CounterSchema = new Schema<ICounter>({
  name: { type: String, required: true, unique: true },
  seq: { type: Number, default: 0 },
})

const Counter = mongoose.models.Counter || mongoose.model<ICounter>("Counter", CounterSchema)

export async function getNextInvoiceNumber(userId: string): Promise<string> {
  const counter = await Counter.findOneAndUpdate(
    { name: `invoice_${userId}` },
    { $inc: { seq: 1 } },
    { upsert: true, new: true }
  )
  return `INV-${String(counter.seq).padStart(4, "0")}`
}
