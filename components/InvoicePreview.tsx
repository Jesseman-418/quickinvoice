"use client"
import StatusBadge from "./StatusBadge"

interface LineItem {
  description: string
  quantity: number
  unitPrice: number
  amount: number
}

interface Client {
  name: string
  email: string
  address?: string
  phone?: string
}

interface Invoice {
  _id: string
  invoiceNumber: string
  clientId: Client
  lineItems: LineItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  status: string
  dueDate: string
  paidAmount: number
  notes: string
  createdAt: string
}

export default function InvoicePreview({ invoice }: { invoice: Invoice }) {
  const isOverdue = new Date(invoice.dueDate) < new Date() && !["paid", "draft"].includes(invoice.status)
  const client = invoice.clientId

  const handlePrint = () => window.print()

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 print:bg-white print:text-black print:border-none">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-blue-400 print:text-blue-600">QuickInvoice</h1>
          <p className="text-gray-500 text-sm mt-1">Invoice {invoice.invoiceNumber}</p>
        </div>
        <div className="text-right">
          <StatusBadge status={isOverdue ? "overdue" : invoice.status} />
          <p className="text-sm text-gray-400 mt-2">
            Created: {new Date(invoice.createdAt).toLocaleDateString()}
          </p>
          <p className={`text-sm mt-1 ${isOverdue ? "text-red-400 font-medium" : "text-gray-400"}`}>
            Due: {new Date(invoice.dueDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="mb-8">
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Bill To</p>
        <p className="font-medium">{client.name}</p>
        <p className="text-sm text-gray-400">{client.email}</p>
        {client.address && <p className="text-sm text-gray-400">{client.address}</p>}
        {client.phone && <p className="text-sm text-gray-400">{client.phone}</p>}
      </div>

      <table className="w-full mb-6">
        <thead>
          <tr className="border-b border-gray-800 print:border-gray-300">
            <th className="text-left text-xs text-gray-500 uppercase py-2">Description</th>
            <th className="text-right text-xs text-gray-500 uppercase py-2">Qty</th>
            <th className="text-right text-xs text-gray-500 uppercase py-2">Price</th>
            <th className="text-right text-xs text-gray-500 uppercase py-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lineItems.map((item, i) => (
            <tr key={i} className="border-b border-gray-800/50 print:border-gray-200">
              <td className="py-3">{item.description}</td>
              <td className="py-3 text-right text-gray-400">{item.quantity}</td>
              <td className="py-3 text-right text-gray-400">${item.unitPrice.toFixed(2)}</td>
              <td className="py-3 text-right">${item.amount.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="ml-auto w-64 space-y-2">
        <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>${invoice.subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between text-gray-400"><span>Tax ({invoice.tax}%)</span><span>${((invoice.subtotal * invoice.tax) / 100).toFixed(2)}</span></div>
        {invoice.discount > 0 && (
          <div className="flex justify-between text-gray-400"><span>Discount</span><span>-${invoice.discount.toFixed(2)}</span></div>
        )}
        <div className="flex justify-between font-bold text-lg border-t border-gray-700 pt-2 print:border-gray-300">
          <span>Total</span><span>${invoice.total.toFixed(2)}</span>
        </div>
        {invoice.paidAmount > 0 && (
          <>
            <div className="flex justify-between text-green-400"><span>Paid</span><span>${invoice.paidAmount.toFixed(2)}</span></div>
            <div className="flex justify-between text-yellow-400 font-medium">
              <span>Balance Due</span><span>${(invoice.total - invoice.paidAmount).toFixed(2)}</span>
            </div>
          </>
        )}
      </div>

      {invoice.notes && (
        <div className="mt-8 pt-6 border-t border-gray-800 print:border-gray-300">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Notes</p>
          <p className="text-sm text-gray-400">{invoice.notes}</p>
        </div>
      )}

      <div className="mt-8 print:hidden">
        <button onClick={handlePrint} className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors">
          Print / Save PDF
        </button>
      </div>
    </div>
  )
}
