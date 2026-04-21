"use client"
import Navbar from "@/components/Navbar"
import InvoiceForm from "@/components/InvoiceForm"

export default function NewInvoicePage() {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">New Invoice</h1>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <InvoiceForm />
        </div>
      </div>
    </>
  )
}
