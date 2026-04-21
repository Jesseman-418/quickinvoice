interface Props {
  title: string
  value: string | number
  subtitle?: string
  accent?: string
}

export default function StatsCard({ title, value, subtitle, accent = "text-blue-400" }: Props) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <p className="text-sm text-gray-400 mb-1">{title}</p>
      <p className={`text-3xl font-bold ${accent}`}>{value}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  )
}
