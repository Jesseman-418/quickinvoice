"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface LineItem {
  description: string
  quantity: number
  unitPrice: number
  amount: number
}

interface ClientOption {
  _id: string
  name: string
  email: string
}

export default function InvoiceForm() {
  const router = useRouter()
  const [clients, setClients] = useState<ClientOption[]>([])
  const [clientId, setClientId] = useState("")
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { description: "", quantity: 1, unitPrice: 0, amount: 0 },
  ])
  const [tax, setTax] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [dueDate, setDueDate] = useState("")
  const [notes, setNotes] = useState("")
  const [status, setStatus] = useState("draft")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/clients")
      .then((r) => r.json())
      .then((d) => setClients(d.clients || []))
  }, [])

  const updateItem = (i: number, field: string, value: string | number) => {
    const items = [...lineItems]
    ;(items[i] as any)[field] = value
    items[i].amount = items[i].quantity * items[i].unitPrice
    setLineItems(items)
  }

  const addItem = () => setLineItems([...lineItems, { description: "", quantity: 1, unitPrice: 0, amount: 0 }])
  const removeItem = (i: number) => setLineItems(lineItems.filter((_, idx) => idx !== i))

  const subtotal = lineItems.reduce((s, item) => s + item.amount, 0)
  const total = subtotal + (subtotal * tax) / 100 - discount

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId, lineItems, tax, discount, dueDate, notes, status }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      router.push("/invoices")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const inputClass = "bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Client *</label>
          <select className={`${inputClass} w-full`} value={clientId} onChange={(e) => setClientId(e.target.value)} required>
            <option value="">Select client</option>
            {clients.map((c) => (
              <option key={c._id} value={c._id}>{c.name} ({c.email})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Due Date *</label>
          <input type="date" className={`${inputClass} w-full`} value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm text-gray-400">Line Items</label>
          <button type="button" onClick={addItem} className="text-sm text-blue-400 hover:text-blue-300">+ Add Item</button>
        </div>
        <div className="space-y-3">
          {lineItems.map((item, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-end">
              <div className="col-span-5">
                {i === 0 && <label className="block text-xs text-gray-500 mb-1">Description</label>}
                <input className={`${inputClass} w-full`} placeholder="Service description" value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} required />
              </div>
              <div className="col-span-2">
                {i === 0 && <label className="block text-xs text-gray-500 mb-1">Qty</label>}
                <input type="number" min="0" step="1" className={`${inputClass} w-full`} value={item.quantity} onChange={(e) => updateItem(i, "quantity", +e.target.value)} required />
              </div>
              <div className="col-span-2">
                {i === 0 && <label className="block text-xs text-gray-500 mb-1">Price</label>}
                <input type="number" min="0" step="0.01" className={`${inputClass} w-full`} value={item.unitPrice} onChange={(e) => updateItem(i, "unitPrice", +e.target.value)} required />
              </div>
              <div className="col-span-2">
                {i === 0 && <label className="block text-xs text-gray-500 mb-1">Amount</label>}
                <div className={`${inputClass} w-full text-gray-400`}>${item.amount.toFixed(2)}</div>
              </div>
              <div className="col-span-1">
                {lineItems.length > 1 && (
                  <button type="button" onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 p-2">✕</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Tax (%)</label>
          <input type="number" min="0" step="0.1" className={`${inputClass} w-full`} value={tax} onChange={(e) => setTax(+e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Discount ($)</label>
          <input type="number" min="0" step="0.01" className={`${inputClass} w-full`} value={discount} onChange={(e) => setDiscount(+e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Status</label>
          <select className={`${inputClass} w-full`} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-1">Notes</label>
        <textarea className={`${inputClass} w-full`} rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Payment terms, thank you note..." />
      </div>

      <div className="bg-gray-800 rounded-xl p-4 space-y-2">
        <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between text-gray-400"><span>Tax ({tax}%)</span><span>${((subtotal * tax) / 100).toFixed(2)}</span></div>
        <div className="flex justify-between text-gray-400"><span>Discount</span><span>-${discount.toFixed(2)}</span></div>
        <div className="flex justify-between text-white font-bold text-lg border-t border-gray-700 pt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
      </div>

      <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-3 rounded-lg transition-colors">
        {loading ? "Creating..." : "Create Invoice"}
      </button>
    </form>
  )
}
