import { AlertTriangle, Package, Euro, Calendar, Download, Plus, Clock } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

const salesData = [
  { date: 'Nov 11', current: 28000, prior: 24000 },
  { date: 'Nov 14', current: 32000, prior: 27000 },
  { date: 'Nov 18', current: 29000, prior: 31000 },
  { date: 'Nov 21', current: 41000, prior: 28000 },
  { date: 'Nov 25', current: 38000, prior: 33000 },
  { date: 'Nov 28', current: 45000, prior: 36000 },
  { date: 'Dec 02', current: 52000, prior: 40000 },
  { date: 'Dec 04', current: 58420, prior: 42000 },
  { date: 'Dec 07', current: 61000, prior: 44000 },
  { date: 'Dec 10', current: 59000, prior: 43000 },
]

const priorityReorders = [
  { name: 'Charentes-Poitou Butter', origin: 'FRA', stock: '48 cases left', urgency: '2d left', color: 'bg-red-500' },
  { name: 'Burrata Pugliese DOP', origin: 'ITA', stock: '34 trays left', urgency: '2d left', color: 'bg-red-500' },
  { name: 'Saffron La Mancha 50g', origin: 'ESP', stock: '19 tins left', urgency: '4d left', color: 'bg-orange-400' },
  { name: 'Aged Gouda 18m Wheel', origin: 'NLD', stock: '76 wheels left', urgency: '6d left', color: 'bg-yellow-400' },
]

const topProducts = [
  { name: 'Parmigiano Reggiano DOP 24m', sku: 'SKU-IT-4012', origin: 'ITA', country: 'Italy', category: 'Aged Cheese', sold: '1,420 wheels', stock: '310 wheels', revenue: '€142,800', status: 'In Stock' },
  { name: 'Jamón Ibérico de Bellota', sku: 'SKU-ES-1184', origin: 'ESP', country: 'Spain', category: 'Cured Meats', sold: '680 legs', stock: '94 legs', revenue: '€118,450', status: 'In Stock' },
  { name: 'Kalamata Extra Virgin Olive Oil 5L', sku: 'SKU-GR-2091', origin: 'GRC', country: 'Greece', category: 'Oils & Pantry', sold: '3,840 tins', stock: '620 tins', revenue: '€96,000', status: 'In Stock' },
  { name: 'Charentes-Poitou AOP Butter 250g', sku: 'SKU-FR-3305', origin: 'FRA', country: 'France', category: 'Chilled Dairy', sold: '8,920 cases', stock: '48 cases', revenue: '€89,200', status: 'Critical' },
  { name: 'Aged Gouda Noord-Holland 18m', sku: 'SKU-NL-5510', origin: 'NLD', country: 'Netherlands', category: 'Aged Cheese', sold: '1,150 wheels', stock: '76 wheels', revenue: '€74,750', status: 'Low Stock' },
  { name: 'San Marzano DOP Tomatoes 2.5kg', sku: 'SKU-IT-4088', origin: 'ITA', country: 'Italy', category: 'Preserves', sold: '5,200 cases', stock: '1,140 cases', revenue: '€67,600', status: 'In Stock' },
  { name: 'Bavarian Smoked Weisswurst Pack', sku: 'SKU-DE-6120', origin: 'DEU', country: 'Germany', category: 'Chilled Meats', sold: '2,490 trays', stock: '410 trays', revenue: '€54,780', status: 'In Stock' },
]

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    'In Stock': 'bg-green-50 text-green-700 border border-green-200',
    'Critical': 'bg-red-50 text-red-700 border border-red-200',
    'Low Stock': 'bg-yellow-50 text-yellow-700 border border-yellow-200',
  }
  const dots: Record<string, string> = {
    'In Stock': 'bg-green-500',
    'Critical': 'bg-red-500',
    'Low Stock': 'bg-yellow-500',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>
  )
}

function KpiCard({ label, value, sub, badge, badgeColor, icon: Icon }: {
  label: string, value: string, sub: string, badge?: string, badgeColor?: string, icon: React.ComponentType<{ size: number, className?: string }>
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 tracking-widest uppercase">{label}</span>
        <Icon size={20} className="text-gray-400" />
      </div>
      <div className="flex items-end gap-3">
        <span className="text-4xl font-bold text-gray-900 leading-none">{value}</span>
        {badge && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full mb-0.5 ${badgeColor}`}>{badge}</span>
        )}
      </div>
      <p className="text-sm text-gray-500">{sub}</p>
    </div>
  )
}

const formatEUR = (v: number) => `€${(v / 1000).toFixed(0)}k`

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Stock & Commercial Overview</h1>
          <p className="text-sm text-gray-500 mt-1">
            Inventory health and 30-day wholesale performance across 14 European distribution hubs.
          </p>
        </div>
        <div className="flex items-center gap-3 mt-1">
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 bg-white hover:bg-gray-50">
            <Calendar size={15} />
            Nov 11 – Dec 10, 2026
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white hover:bg-gray-50">
            <Download size={15} />
            Export Ledger
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2d4a2f] text-white rounded-lg text-sm font-medium hover:bg-[#243d26]">
            <Plus size={15} />
            New Purchase Order
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-4">
        <KpiCard
          label="Total Products"
          value="1,842"
          sub="Active SKUs across 14 EU hubs"
          badge="+4.2%"
          badgeColor="bg-green-100 text-green-700"
          icon={Package}
        />
        <KpiCard
          label="Low Stock Alerts"
          value="27"
          sub="Items below 7-day cold-chain buffer"
          badge="9 Critical"
          badgeColor="bg-red-100 text-red-700"
          icon={AlertTriangle}
        />
        <KpiCard
          label="Revenue (30 Days)"
          value="€1,284,920"
          sub="Net invoiced wholesale volume"
          badge="+8.4%"
          badgeColor="bg-green-100 text-green-700"
          icon={Euro}
        />
      </div>

      {/* Chart + Priority Reorders */}
      <div className="grid grid-cols-3 gap-4">
        {/* Sales Trend Chart */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Sales Trend — Last 30 Days</h2>
              <p className="text-xs text-gray-500 mt-0.5">Daily invoiced wholesale revenue in EUR</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <span className="w-6 border-t-2 border-[#2d4a2f] inline-block" />
                Current 30d
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-6 border-t-2 border-dashed border-gray-300 inline-block" />
                Prior 30d
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={salesData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={formatEUR} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={45} />
              <Tooltip
                formatter={(v) => [`€${Number(v).toLocaleString()}`, '']}
                labelStyle={{ fontSize: 12 }}
                contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }}
              />
              <Line type="monotone" dataKey="current" stroke="#2d4a2f" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="prior" stroke="#d1d5db" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Reorders */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-base font-semibold text-gray-900">Priority Reorders</h2>
            <span className="bg-[#e8a838] text-black text-xs font-bold px-2 py-0.5 rounded-full">27</span>
          </div>
          <p className="text-xs text-gray-500 mb-4">Below 7-day cold-chain buffer</p>
          <div className="space-y-3">
            {priorityReorders.map((item) => (
              <div key={item.name} className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-gray-900 leading-tight">{item.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.origin} · {item.stock}</p>
                </div>
                <span className={`shrink-0 text-xs font-semibold text-white px-2 py-0.5 rounded-full ${item.color}`}>
                  {item.urgency}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Clock size={12} /> Next dispatch: 06:00 CET
            </span>
            <button className="text-[#2d4a2f] font-semibold hover:underline">Review All 27</button>
          </div>
        </div>
      </div>

      {/* Top Selling Products Table */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Top Selling Products by Country of Origin</h2>
            <p className="text-xs text-gray-500 mt-0.5">Ranked by 30-day invoiced wholesale revenue across EU origin hubs</p>
          </div>
          <span className="text-xs text-gray-400">Showing top 7 SKUs</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500">Product</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Country of Origin</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Category</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500">Units Sold (30d)</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500">Stock On Hand</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500">Revenue (30d)</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{p.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{p.sku}</p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{p.origin}</span>
                      <span className="text-gray-700">{p.country}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-gray-600">{p.category}</td>
                  <td className="px-4 py-4 text-right text-gray-900 font-medium">{p.sold}</td>
                  <td className={`px-4 py-4 text-right font-medium ${p.status === 'Critical' ? 'text-red-600' : p.status === 'Low Stock' ? 'text-yellow-600' : 'text-gray-900'}`}>
                    {p.stock}
                  </td>
                  <td className="px-4 py-4 text-right font-semibold text-gray-900">{p.revenue}</td>
                  <td className="px-4 py-4">
                    <StatusBadge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
