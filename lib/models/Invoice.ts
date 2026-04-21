import mongoose, { Schema, Document } from "mongoose"

export interface ILineItem {
  description: string
  quantity: number
  unitPrice: number
  amount: number
}

export interface IInvoice extends Document {
  userId: mongoose.Types.ObjectId
  clientId: mongoose.Types.ObjectId
  invoiceNumber: string
  lineItems: ILineItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  status: "draft" | "sent" | "paid" | "partial" | "overdue"
  dueDate: Date
  paidAmount: number
  notes: string
  createdAt: Date
}

const LineItemSchema = new Schema<ILineItem>(
  {
    description: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    unitPrice: { type: Number, required: true, min: 0 },
    amount: { type: Number, required: true },
  },
  { _id: false }
)

const InvoiceSchema = new Schema<IInvoice>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true },
  invoiceNumber: { type: String, required: true, unique: true },
  lineItems: { type: [LineItemSchema], required: true },
  subtotal: { type: Number, required: true },
  tax: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ["draft", "sent", "paid", "partial", "overdue"],
    default: "draft",
  },
  dueDate: { type: Date, required: true },
  paidAmount: { type: Number, default: 0 },
  notes: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
})

export default mongoose.models.Invoice || mongoose.model<IInvoice>("Invoice", InvoiceSchema)
