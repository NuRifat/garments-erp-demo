import React, { useState } from 'react';
import {
  TrendingUp,
  ShoppingCart,
  Wallet,
  Boxes,
  Ship,
  Truck,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { useErp } from '../context/ErpContext';
import { REVENUE_CHART_DATA, LINE_PRODUCTION_DATA } from '../data/mockData';
import {
  Card,
  KpiCard,
  Badge,
  Button,
  fmtBDT,
  fmtUSD,
  fmtNum,
} from '../components/ui/Primitives';

export default function DashboardPage({ onNavigate }) {
  const {
    company,
    products,
    salesOrders,
    lcs,
    accounts,
    vehicles,
    trips,
    employees,
    attendance,
  } = useErp();
  const [period, setPeriod] = useState('month');

  const cashAndBank = accounts
    .filter((a) => a.subGroup === 'Cash & Bank')
    .reduce((sum, a) => sum + a.balance, 0);

  const rawMaterialValue = products
    .filter((p) => p.type === 'Raw Material')
    .reduce((sum, p) => sum + p.stock * p.unitPrice, 0);

  const finishedGoodsValue = products
    .filter((p) => p.type === 'Finished Goods')
    .reduce((sum, p) => sum + p.stock * p.unitPrice, 0);

  const lowStockItems = products.filter((p) => p.stock <= p.reorder);
  const activeLcs = lcs.filter((l) => l.status !== 'CLOSED');
  const lcTotalUsd = activeLcs.reduce((sum, l) => sum + l.amountUsd, 0);
  const activeTrips = trips.filter((t) => t.status === 'In Transit').length;
  const presentCount = attendance.filter((a) => a.status === 'Present' || a.status === 'Late').length;

  const totalSales = period === 'today' ? 1840000 : 63270000;
  const totalPurchase = period === 'today' ? 640000 : 35730000;
  const grossMargin = period === 'today' ? '21.4%' : '23.8%';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
            Operations Overview
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {company.name} · {company.factoryUnit}
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex bg-white border border-sky-200 rounded-lg p-0.5">
            {[
              { id: 'today', label: 'Today' },
              { id: 'month', label: 'This Month' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPeriod(p.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition cursor-pointer ${
                  period === p.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-sky-700'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigate('sales', 'sales-order')}
          >
            New Order
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label={period === 'today' ? "Today's Export / Sales" : 'Monthly Revenue'}
          value={fmtBDT(totalSales)}
          trend={period === 'today' ? '+6.2%' : '+11.4%'}
          sub={`Gross margin ${grossMargin}`}
          icon={TrendingUp}
          tone="sky"
        />
        <KpiCard
          label={period === 'today' ? "Today's Purchases" : 'Raw Material Spend'}
          value={fmtBDT(totalPurchase)}
          trend={period === 'today' ? '-2.1%' : '+4.8%'}
          trendUp={false}
          sub="Fabric, yarn, trims & packing"
          icon={ShoppingCart}
          tone="blue"
        />
        <KpiCard
          label="Cash & Bank Balance"
          value={fmtBDT(cashAndBank)}
          sub="4 active accounts"
          icon={Wallet}
          tone="green"
        />
        <KpiCard
          label="Total Inventory Value"
          value={fmtBDT(rawMaterialValue + finishedGoodsValue)}
          sub={`${lowStockItems.length} items below reorder`}
          icon={Boxes}
          tone="teal"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Revenue vs. Raw Material Spend
              </h2>
              <p className="text-xs text-slate-500">
                Last 6 months in BDT Crore (Export + Local)
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-sky-500" />
                Sales
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
                Purchase
              </span>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_CHART_DATA} margin={{ top: 5, right: 8, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="purGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.14} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0f2fe" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #bae6fd',
                    boxShadow: '0 4px 12px rgba(2,132,199,0.08)',
                    fontSize: '12px',
                  }}
                  formatter={(value) => [`৳${value} Cr`, '']}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  name="Sales"
                  stroke="#0284c7"
                  strokeWidth={2.2}
                  fill="url(#salesGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="purchase"
                  name="Purchase"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#purGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="mb-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Ready Garment Stock (PCS)
            </h2>
            <p className="text-xs text-slate-500">
              Finished Goods Depot by category
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={LINE_PRODUCTION_DATA} margin={{ top: 5, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                  formatter={(val) => [`${fmtNum(val)} pcs`, 'Stock']}
                />
                <Bar dataKey="output" fill="#0ea5e9" radius={[5, 5, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Snapshot Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Ship size={16} className="text-slate-500" />
              <h3 className="text-sm font-semibold text-slate-900">Active Import / B2B LCs</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('lc', 'import-lcs')}
              className="text-xs font-medium text-blue-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Manage <ArrowRight size={12} />
            </button>
          </div>
          <div className="text-2xl font-semibold text-slate-900 tabular-nums">
            {fmtUSD(lcTotalUsd, 0)}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {activeLcs.length} open/in-transit letters of credit
          </p>
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
            {activeLcs.slice(0, 2).map((lc) => (
              <div key={lc.id} className="flex items-center justify-between text-xs gap-2">
                <div className="min-w-0">
                  <div className="font-medium text-slate-800 truncate">{lc.id}</div>
                  <div className="text-slate-500 truncate">{lc.item}</div>
                </div>
                <Badge>{lc.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-slate-500" />
              <h3 className="text-sm font-semibold text-slate-900">Fleet & Workforce</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('transport', null)}
              className="text-xs font-medium text-blue-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Fleet <ArrowRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-1">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="text-[11px] text-slate-500 font-medium">Vehicles Ready</div>
              <div className="text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
                {vehicles.filter((v) => v.status === 'Available').length}/{vehicles.length}
              </div>
              <div className="text-[11px] text-slate-500">{activeTrips} trip in transit</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="text-[11px] text-slate-500 font-medium">Staff Present</div>
              <div className="text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
                {presentCount}/{attendance.length}
              </div>
              <div className="text-[11px] text-slate-500">{employees.length} active staff</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-amber-600" />
              <h3 className="text-sm font-semibold text-slate-900">Low Stock Alerts</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('inventory', 'stock')}
              className="text-xs font-medium text-blue-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Inventory <ArrowRight size={12} />
            </button>
          </div>
          {lowStockItems.length === 0 ? (
            <p className="text-xs text-slate-500">All raw materials are above reorder level.</p>
          ) : (
            <div className="space-y-2.5">
              {lowStockItems.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/70 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-900 truncate">{item.name}</div>
                    <div className="text-[11px] text-slate-500">
                      Reorder level: {fmtNum(item.reorder)} {item.unit}
                    </div>
                  </div>
                  <Badge tone="warning">
                    {fmtNum(item.stock)} {item.unit}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Recent Buyer Orders & Cash Liquidity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2" padding="p-0">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Recent Buyer Orders</h3>
              <p className="text-xs text-slate-500">Active export & local garment orders</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sales', 'sales-order')}
              className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
            >
              View all orders
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-2.5 font-semibold">Order</th>
                  <th className="px-5 py-2.5 font-semibold">Buyer & Style</th>
                  <th className="px-5 py-2.5 font-semibold text-right">Qty</th>
                  <th className="px-5 py-2.5 font-semibold text-right">Value</th>
                  <th className="px-5 py-2.5 font-semibold">Ship Date</th>
                  <th className="px-5 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {salesOrders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3 font-medium text-slate-900 whitespace-nowrap">
                      {order.id}
                    </td>
                    <td className="px-5 py-3 min-w-[200px]">
                      <div className="font-medium text-slate-800">{order.customer}</div>
                      <div className="text-xs text-slate-500">{order.style}</div>
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums whitespace-nowrap">
                      {fmtNum(order.qty)} pcs
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums font-medium whitespace-nowrap">
                      {fmtBDT(order.totalBdt)}
                    </td>
                    <td className="px-5 py-3 text-slate-600 whitespace-nowrap text-xs">
                      {order.shipDate}
                    </td>
                    <td className="px-5 py-3">
                      <Badge>{order.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900">Cash & Bank Accounts</h3>
            <button
              type="button"
              onClick={() => onNavigate('accounting', 'cash-bank')}
              className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
            >
              Book
            </button>
          </div>
          <div className="space-y-3">
            {accounts
              .filter((a) => a.subGroup === 'Cash & Bank')
              .map((acc) => (
                <div
                  key={acc.code}
                  className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0 gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-800 truncate">{acc.name}</div>
                    <div className="text-[11px] text-slate-400">Code {acc.code}</div>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                    {fmtBDT(acc.balance)}
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
