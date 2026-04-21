const colors: Record<string, string> = {
  draft: "bg-gray-700 text-gray-300",
  sent: "bg-blue-900 text-blue-300",
  paid: "bg-green-900 text-green-300",
  partial: "bg-yellow-900 text-yellow-300",
  overdue: "bg-red-900 text-red-300",
}

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[status] || colors.draft}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}
