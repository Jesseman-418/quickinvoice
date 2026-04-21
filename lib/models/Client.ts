import mongoose, { Schema, Document } from "mongoose"

export interface IClient extends Document {
  userId: mongoose.Types.ObjectId
  name: string
  email: string
  address: string
  phone: string
  createdAt: Date
}

const ClientSchema = new Schema<IClient>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  address: { type: String, default: "" },
  phone: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
})

export default mongoose.models.Client || mongoose.model<IClient>("Client", ClientSchema)
