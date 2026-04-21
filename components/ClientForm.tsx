"use client"
import { useState } from "react"

interface Props {
  initial?: { name: string; email: string; address: string; phone: string }
  onSubmit: (data: { name: string; email: string; address: string; phone: string }) => Promise<void>
  submitLabel: string
}

export default function ClientForm({ initial, onSubmit, submitLabel }: Props) {
  const [form, setForm] = useState({
    name: initial?.name || "",
    email: initial?.email || "",
    address: initial?.address || "",
    phone: initial?.phone || "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      await onSubmit(form)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const inputClass = "w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <div>
        <label className="block text-sm text-gray-400 mb-1">Name *</label>
        <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Email *</label>
        <input className={inputClass} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Address</label>
        <input className={inputClass} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Phone</label>
        <input className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition-colors"
      >
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  )
}
