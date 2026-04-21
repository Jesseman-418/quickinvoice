"use client"
import { useEffect, useState } from "react"
import Navbar from "@/components/Navbar"
import ClientForm from "@/components/ClientForm"

interface Client {
  _id: string
  name: string
  email: string
  address: string
  phone: string
  createdAt: string
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Client | null>(null)

  const fetchClients = () => {
    fetch("/api/clients")
      .then((r) => r.json())
      .then((d) => setClients(d.clients || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchClients() }, [])

  const handleCreate = async (data: { name: string; email: string; address: string; phone: string }) => {
    const res = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error((await res.json()).error)
    setShowForm(false)
    fetchClients()
  }

  const handleUpdate = async (data: { name: string; email: string; address: string; phone: string }) => {
    if (!editing) return
    const res = await fetch(`/api/clients/${editing._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error((await res.json()).error)
    setEditing(null)
    fetchClients()
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this client?")) return
    await fetch(`/api/clients/${id}`, { method: "DELETE" })
    fetchClients()
  }

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">Clients</h1>
          <button
            onClick={() => { setShowForm(!showForm); setEditing(null) }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {showForm ? "Cancel" : "Add Client"}
          </button>
        </div>

        {(showForm || editing) && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6 max-w-lg">
            <h2 className="text-lg font-semibold mb-4">{editing ? "Edit Client" : "New Client"}</h2>
            <ClientForm
              initial={editing ? { name: editing.name, email: editing.email, address: editing.address, phone: editing.phone } : undefined}
              onSubmit={editing ? handleUpdate : handleCreate}
              submitLabel={editing ? "Update Client" : "Add Client"}
            />
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-gray-800 rounded-xl animate-pulse" />)}
          </div>
        ) : clients.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">No clients yet</p>
            <p className="text-sm mt-1">Add your first client to start creating invoices</p>
          </div>
        ) : (
          <div className="space-y-3">
            {clients.map((client) => (
              <div key={client._id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center justify-between">
                <div>
                  <p className="font-medium">{client.name}</p>
                  <p className="text-sm text-gray-400">{client.email}</p>
                  {client.phone && <p className="text-sm text-gray-500">{client.phone}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditing(client); setShowForm(false) }} className="text-sm text-blue-400 hover:text-blue-300 px-3 py-1">Edit</button>
                  <button onClick={() => handleDelete(client._id)} className="text-sm text-red-400 hover:text-red-300 px-3 py-1">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
