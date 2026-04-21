import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6 px-4">
        <h1 className="text-5xl font-bold">
          <span className="text-blue-400">Quick</span>Invoice
        </h1>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          Create professional invoices, track payments, and manage clients — all in one place.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
            Get Started
          </Link>
          <Link href="/login" className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
            Sign In
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 max-w-2xl mx-auto text-left">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="text-2xl mb-2">📄</div>
            <h3 className="font-semibold mb-1">Create Invoices</h3>
            <p className="text-sm text-gray-400">Line items, tax, discounts. Auto-numbered.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="text-2xl mb-2">💰</div>
            <h3 className="font-semibold mb-1">Track Payments</h3>
            <p className="text-sm text-gray-400">Paid, partial, overdue. Real-time status.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold mb-1">Dashboard</h3>
            <p className="text-sm text-gray-400">Revenue stats and outstanding balance at a glance.</p>
          </div>
        </div>
      </div>
    </main>
  )
}
