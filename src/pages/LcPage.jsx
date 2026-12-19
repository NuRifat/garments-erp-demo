import React, { useState, useMemo } from 'react';
import {
  Plus,
  Check,
  ArrowRight,
  Ship,
  Landmark,
  FileSpreadsheet,
  TrendingUp,
  Printer,
  Download,
  Eye,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useErp } from '../context/ErpContext';
import {
  Card,
  KpiCard,
  Badge,
  Button,
  DataTable,
  SectionHeader,
  SearchInput,
  Modal,
  Input,
  Select,
  Tabs,
  fmtUSD,
  fmtBDT,
  fmtNum,
} from '../components/ui/Primitives';

const STEPS = [
  ['OPENED', 'Opened'],
  ['SHIPPED', 'Shipped'],
  ['PORT_ARRIVED', 'At Port'],
  ['CUSTOMS_CLEARED', 'Customs'],
  ['RECEIVED', 'Received'],
  ['CLOSED', 'Closed'],
];

const NEXT_STAGE = {
  OPENED: 'SHIPPED',
  SHIPPED: 'PORT_ARRIVED',
  PORT_ARRIVED: 'CUSTOMS_CLEARED',
  CUSTOMS_CLEARED: 'RECEIVED',
  RECEIVED: 'CLOSED',
};

const STAGE_ACTION = {
  SHIPPED: 'Mark Shipped',
  PORT_ARRIVED: 'Mark Port Arrived',
  CUSTOMS_CLEARED: 'Mark Customs Cleared',
  RECEIVED: 'Mark Received',
  CLOSED: 'Close LC',
};

const STAGE_LABEL = Object.fromEntries(STEPS);

const calcLc = (lc) => {
  const goodsBdt = Number(lc.amountUsd || 0) * Number(lc.exchangeRate || 119.5);
  const landedExtras =
    Number(lc.freightCost || 0) +
    Number(lc.customsDuty || 0) +
    Number(lc.cnfAndPort || 0) +
    Number(lc.bankCharges || 0) +
    Number(lc.overheadCost || 0);
  const totalLanded = goodsBdt + landedExtras;
  const unitCost = lc.quantity > 0 ? totalLanded / lc.quantity : 0;
  const totalReturn = Number(lc.realizedSales || 0) + Number(lc.closingStockValue || 0);
  const netProfit = totalReturn - totalLanded;
  const marginPct = totalReturn > 0 ? (netProfit / totalReturn) * 100 : 0;
  return { goodsBdt, landedExtras, totalLanded, unitCost, totalReturn, netProfit, marginPct };
};

function StageTrack({ status }) {
  const at = STEPS.findIndex(([key]) => key === status);
  return (
    <ol className="flex items-center overflow-x-auto py-1">
      {STEPS.map(([key, label], i) => {
        const done = i < at || status === 'CLOSED';
        const current = i === at && status !== 'CLOSED';
        const lit = done || current;
        return (
          <li key={key} className="flex-1 min-w-[66px] relative text-center">
            {i > 0 && (
              <span
                className={`absolute top-2.5 right-1/2 w-full h-0.5 ${
                  lit ? 'bg-sky-500' : 'bg-slate-200'
                }`}
              />
            )}
            <span
              className={`relative z-10 inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold border-2 transition ${
                done
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : current
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'bg-white border-slate-200 text-slate-400'
              }`}
            >
              {done ? <Check size={11} strokeWidth={3} /> : i + 1}
            </span>
            <div
              className={`text-[10.5px] mt-1 whitespace-nowrap ${
                current
                  ? 'font-semibold text-sky-700'
                  : done
                  ? 'font-medium text-emerald-700'
                  : 'text-slate-400'
              }`}
            >
              {label}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function LcPage({ activeSub = 'import-lcs' }) {
  const { lcs, setLcs, lcExpenses, setLcExpenses, suppliers, notify, logAction } = useErp();

  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(null); // 'lc' | 'expense'
  const [detailLc, setDetailLc] = useState(null);
  const [detailTab, setDetailTab] = useState('costs');

  const [lcForm, setLcForm] = useState({
    lcType: 'Back-to-Back (Import)',
    proformaInvoice: '',
    bank: 'City Bank PLC — Gulshan Br.',
    supplier: suppliers[4]?.name || 'Zhejiang Rongsheng Textile',
    item: '',
    hsCode: '5209.42.00',
    masterLc: 'EXP-HM-2026-881',
    quantity: '10000',
    unit: 'YDS',
    amountUsd: '',
    port: 'Chattogram Sea Port',
    shipmentDate: '2027-01-18',
    expiryDate: '2027-02-28',
  });

  const [expForm, setExpForm] = useState({
    lcId: lcs[0]?.id || '',
    head: 'LC Opening Commission & Swift',
    bankOrVendor: 'City Bank PLC — Gulshan Br.',
    amount: '',
    status: 'Paid',
  });

  const filteredLcs = useMemo(() => {
    const q = search.toLowerCase();
    return lcs.filter((lc) => {
      if (stageFilter !== 'ALL' && lc.status !== stageFilter) return false;
      if (!q) return true;
      return (
        lc.id.toLowerCase().includes(q) ||
        lc.supplier.toLowerCase().includes(q) ||
        lc.item.toLowerCase().includes(q) ||
        lc.bank.toLowerCase().includes(q)
      );
    });
  }, [lcs, search, stageFilter]);

  const totals = useMemo(() => {
    return lcs.reduce(
      (acc, lc) => {
        const c = calcLc(lc);
        acc.usd += lc.amountUsd;
        acc.goodsBdt += c.goodsBdt;
        acc.extras += c.landedExtras;
        acc.totalLanded += c.totalLanded;
        acc.sales += Number(lc.realizedSales || 0);
        acc.closingStock += Number(lc.closingStockValue || 0);
        acc.profit += c.netProfit;
        return acc;
      },
      { usd: 0, goodsBdt: 0, extras: 0, totalLanded: 0, sales: 0, closingStock: 0, profit: 0 }
    );
  }, [lcs]);

  const chartData = lcs.map((lc) => {
    const c = calcLc(lc);
    return {
      name: lc.id.replace('LC-2026-', 'LC-'),
      cost: Math.round(c.totalLanded / 100000) / 10,
      revenue: Math.round(c.totalReturn / 100000) / 10,
    };
  });

  const handleOpenLc = (e) => {
    e.preventDefault();
    if (!lcForm.item.trim() || !lcForm.amountUsd) return;
    const newLc = {
      id: `LC-2026-0${426 + lcs.length}`,
      ...lcForm,
      proformaInvoice: lcForm.proformaInvoice || `PI-2026-${Math.floor(10 + Math.random() * 89)}`,
      quantity: Number(lcForm.quantity) || 10000,
      receivedQty: 0,
      amountUsd: Number(lcForm.amountUsd),
      exchangeRate: 119.5,
      openDate: '2026-12-19',
      status: 'OPENED',
      bankPaid: false,
      freightCost: 0,
      customsDuty: 0,
      cnfAndPort: 0,
      bankCharges: 35000,
      overheadCost: 0,
      realizedSales: 0,
      closingStockValue: Number(lcForm.amountUsd) * 119.5,
    };
    setLcs((prev) => [newLc, ...prev]);
    logAction('Letters of Credit', `Opened ${newLc.id} (${fmtUSD(newLc.amountUsd)})`);
    notify(`LC ${newLc.id} opened`);
    setModalOpen(null);
    setLcForm({ ...lcForm, item: '', amountUsd: '', proformaInvoice: '' });
  };

  const advanceStage = (lc) => {
    const next = NEXT_STAGE[lc.status];
    if (!next) return;
    setLcs((prev) =>
      prev.map((x) =>
        x.id === lc.id
          ? {
              ...x,
              status: next,
              receivedQty: next === 'RECEIVED' || next === 'CLOSED' ? x.quantity : x.receivedQty,
            }
          : x
      )
    );
    logAction('Letters of Credit', `Moved ${lc.id} to ${STAGE_LABEL[next]}`);
    notify(`${lc.id} → ${STAGE_LABEL[next]}`);
  };

  const markBankPaid = (lc) => {
    setLcs((prev) => prev.map((x) => (x.id === lc.id ? { ...x, bankPaid: true } : x)));
    logAction('Letters of Credit', `Recorded bank settlement for ${lc.id}`);
    notify(`Bank payment recorded for ${lc.id}`);
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!expForm.amount) return;
    const item = {
      id: `LCX-${108 + lcExpenses.length}`,
      date: '2026-12-19',
      ...expForm,
      amount: Number(expForm.amount),
    };
    setLcExpenses((prev) => [item, ...prev]);
    setLcs((prev) =>
      prev.map((l) =>
        l.id === item.lcId ? { ...l, bankCharges: Number(l.bankCharges || 0) + item.amount } : l
      )
    );
    logAction('Letters of Credit', `Added ${item.head} (${fmtBDT(item.amount)}) on ${item.lcId}`);
    notify(`Expense ${item.id} recorded`);
    setModalOpen(null);
    setExpForm({ ...expForm, amount: '' });
  };

  const titles = {
    'import-lcs': ['Import LCs', 'Track stage-by-stage progress, quantity received, and bank settlements'],
    expenses: ['LC Expenses & Bank', 'Opening commissions, swift fees, customs duty, C&F, freight & insurance'],
    report: ['LC Report', 'Consolidated landed cost and unit rate report across all LCs'],
    'profit-loss': ['LC Profit & Loss', 'Per-LC landed cost vs. sales realization and net margin'],
    'final-account': ['LC Final Account', 'Complete final account statement with printable view'],
  };
  const [title, subtitle] = titles[activeSub] || titles['import-lcs'];

  return (
    <div className="space-y-5">
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {activeSub === 'expenses' && (
              <Button size="sm" onClick={() => setModalOpen('expense')}>
                <Plus size={15} /> Add Expense / Bank Entry
              </Button>
            )}
            {(activeSub === 'report' || activeSub === 'final-account') && (
              <>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => notify('LC statement exported (demo CSV)', 'info')}
                >
                  <Download size={15} /> Export Excel
                </Button>
                <Button size="sm" variant="secondary" onClick={() => window.print()}>
                  <Printer size={15} /> Print
                </Button>
              </>
            )}
            <Button size="sm" onClick={() => setModalOpen('lc')}>
              <Plus size={15} /> Open LC
            </Button>
          </>
        }
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Total LC Value (USD)" value={fmtUSD(totals.usd, 0)} sub={`${lcs.length} total LCs`} icon={Ship} tone="sky" />
        <KpiCard label="Total Landed Cost" value={fmtBDT(totals.totalLanded)} sub={`Extras: ${fmtBDT(totals.extras)}`} icon={Landmark} tone="blue" />
        <KpiCard label="Realized Sales" value={fmtBDT(totals.sales)} sub="Export + domestic" icon={FileSpreadsheet} tone="teal" />
        <KpiCard
          label="Net LC Profit / Loss"
          value={fmtBDT(totals.profit)}
          sub={totals.profit >= 0 ? 'Overall Profit' : 'Overall Loss'}
          icon={TrendingUp}
          tone="green"
        />
      </div>

      {/* 1. Import LCs */}
      {activeSub === 'import-lcs' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search LC number, supplier, fabric, bank..."
              className="sm:w-80"
            />
            <Select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="sm:w-48"
            >
              <option value="ALL">All Stages</option>
              {STEPS.map(([k, l]) => (
                <option key={k} value={k}>{l}</option>
              ))}
            </Select>
          </div>

          <div className="space-y-4">
            {filteredLcs.map((lc) => {
              const c = calcLc(lc);
              const pct = lc.quantity > 0 ? Math.min(100, (lc.receivedQty / lc.quantity) * 100) : 0;
              const next = NEXT_STAGE[lc.status];
              return (
                <Card key={lc.id} className="space-y-4">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center flex-wrap gap-2">
                        <span className="text-base font-bold text-slate-900">{lc.id}</span>
                        <Badge tone="info">{lc.lcType}</Badge>
                        <Badge>{STAGE_LABEL[lc.status] || lc.status}</Badge>
                        {lc.bankPaid ? (
                          <Badge tone="success">Bank Paid</Badge>
                        ) : (
                          <Badge tone="warning">Bank Due</Badge>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        PI: <strong className="text-slate-700">{lc.proformaInvoice}</strong> · Master LC:{' '}
                        <strong className="text-slate-700">{lc.masterLc}</strong> · Opened {lc.openDate}
                      </p>
                    </div>
                    <div className="flex items-center flex-wrap gap-2">
                      <Button size="xs" variant="secondary" onClick={() => setDetailLc(lc)}>
                        <Eye size={13} /> Details
                      </Button>
                      {!lc.bankPaid && (
                        <Button size="xs" variant="secondary" onClick={() => markBankPaid(lc)}>
                          <Landmark size={13} /> Pay Bank
                        </Button>
                      )}
                      {next && (
                        <Button size="xs" variant="accent" onClick={() => advanceStage(lc)}>
                          {STAGE_ACTION[next]} <ArrowRight size={12} />
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Stage Tracker */}
                  <div className="pt-2 pb-1 px-1 rounded-xl bg-sky-50/40 border border-sky-100/70">
                    <StageTrack status={lc.status} />
                  </div>

                  {/* Facts Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div>
                      <div className="text-slate-500 font-medium">Supplier & Goods</div>
                      <div className="font-semibold text-slate-900 mt-0.5">{lc.supplier}</div>
                      <div className="text-slate-500 truncate">{lc.item}</div>
                    </div>
                    <div>
                      <div className="text-slate-500 font-medium">Issuing Bank & Port</div>
                      <div className="font-semibold text-slate-900 mt-0.5">{lc.bank}</div>
                      <div className="text-slate-500">{lc.port}</div>
                    </div>
                    <div>
                      <div className="text-slate-500 font-medium">LC Value & Landed Cost</div>
                      <div className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                        {fmtUSD(lc.amountUsd, 0)} · {fmtBDT(c.goodsBdt)}
                      </div>
                      <div className="text-emerald-700 font-medium tabular-nums">
                        Landed: {fmtBDT(c.totalLanded)}
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-500 font-medium">
                        <span>Received</span>
                        <span className="tabular-nums text-sky-700 font-semibold">{Math.round(pct)}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 mt-1.5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1 tabular-nums">
                        {fmtNum(lc.receivedQty)} / {fmtNum(lc.quantity)} {lc.unit}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. LC Expenses & Bank */}
      {activeSub === 'expenses' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Ref', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'lcId', label: 'LC Number', nowrap: true, render: (r) => <Badge tone="info">{r.lcId}</Badge> },
              { key: 'head', label: 'Expense / Charge Head', render: (r) => <span className="font-medium text-slate-900">{r.head}</span> },
              { key: 'bankOrVendor', label: 'Bank / Vendor' },
              { key: 'amount', label: 'Amount (BDT)', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.amount)}</span> },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={lcExpenses}
          />
        </Card>
      )}

      {/* 3. LC Report */}
      {activeSub === 'report' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'LC No', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              { key: 'supplier', label: 'Supplier & Item', render: (r) => <div><div className="font-medium text-slate-900">{r.supplier}</div><div className="text-xs text-slate-500">{r.item}</div></div> },
              { key: 'qty', label: 'Qty', align: 'right', nowrap: true, render: (r) => `${fmtNum(r.quantity)} ${r.unit}` },
              { key: 'usd', label: 'USD', align: 'right', render: (r) => fmtUSD(r.amountUsd, 0) },
              { key: 'goods', label: 'Goods (BDT)', align: 'right', render: (r) => fmtBDT(calcLc(r).goodsBdt) },
              { key: 'extras', label: 'Duty & Bank', align: 'right', render: (r) => fmtBDT(calcLc(r).landedExtras) },
              { key: 'landed', label: 'Total Landed', align: 'right', render: (r) => <span className="font-semibold text-slate-900">{fmtBDT(calcLc(r).totalLanded)}</span> },
              { key: 'unit', label: 'Cost / Unit', align: 'right', render: (r) => `${fmtBDT(calcLc(r).unitCost, 1)}` },
              { key: 'status', label: 'Stage', render: (r) => <Badge>{STAGE_LABEL[r.status] || r.status}</Badge> },
            ]}
            rows={lcs}
          />
        </Card>
      )}

      {/* 4. Profit & Loss */}
      {activeSub === 'profit-loss' && (
        <div className="space-y-4">
          <Card>
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-slate-900">LC Cost vs. Revenue Comparison (BDT Lakh)</h3>
              <p className="text-xs text-slate-500">Total Landed Cost compared with Realized Sales + Closing Stock Value</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0f2fe" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(val) => [`৳${val} L`, '']} contentStyle={{ borderRadius: '10px', border: '1px solid #bae6fd', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="cost" name="Landed Cost" fill="#38bdf8" radius={[4, 4, 0, 0]} maxBarSize={30} />
                  <Bar dataKey="revenue" name="Sales + Stock" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card padding="p-0">
            <DataTable
              columns={[
                { key: 'id', label: 'LC No', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
                { key: 'item', label: 'Goods' },
                { key: 'landed', label: 'Total Cost', align: 'right', render: (r) => fmtBDT(calcLc(r).totalLanded) },
                { key: 'sales', label: 'Realized Sales', align: 'right', render: (r) => fmtBDT(r.realizedSales) },
                { key: 'stock', label: 'Closing Stock', align: 'right', render: (r) => fmtBDT(r.closingStockValue) },
                {
                  key: 'profit',
                  label: 'Net P&L',
                  align: 'right',
                  render: (r) => {
                    const p = calcLc(r).netProfit;
                    return (
                      <span className={`font-semibold ${p >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {fmtBDT(p)}
                      </span>
                    );
                  },
                },
                {
                  key: 'margin',
                  label: 'Margin',
                  align: 'right',
                  render: (r) => {
                    const m = calcLc(r).marginPct;
                    return <Badge tone={m >= 0 ? 'success' : 'danger'}>{m.toFixed(1)}%</Badge>;
                  },
                },
              ]}
              rows={lcs}
            />
          </Card>
        </div>
      )}

      {/* 5. Final Account */}
      {activeSub === 'final-account' && (
        <Card padding="p-0">
          <div className="px-5 py-4 border-b border-sky-100 bg-gradient-to-r from-sky-50/70 to-emerald-50/50 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">LC Final Account Statement — FY 2026–27</h3>
              <p className="text-xs text-slate-500">Consolidated USD, Landed Cost, Sales Realization, Closing Stock & Net P&L</p>
            </div>
            <Badge tone="success">Audited Demo View</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-sky-50/70 border-b border-sky-100 text-[10.5px] uppercase tracking-wider text-sky-900/75">
                  <th className="px-4 py-3 font-semibold">LC / Supplier</th>
                  <th className="px-3 py-3 font-semibold text-right">USD</th>
                  <th className="px-3 py-3 font-semibold text-right">Goods (BDT)</th>
                  <th className="px-3 py-3 font-semibold text-right">Freight & Port</th>
                  <th className="px-3 py-3 font-semibold text-right">Customs & Bank</th>
                  <th className="px-3 py-3 font-semibold text-right">Total Landed</th>
                  <th className="px-3 py-3 font-semibold text-right">Sales</th>
                  <th className="px-3 py-3 font-semibold text-right">Closing Stock</th>
                  <th className="px-4 py-3 font-semibold text-right">Net P&L</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lcs.map((lc) => {
                  const c = calcLc(lc);
                  return (
                    <tr key={lc.id} className="hover:bg-sky-50/35">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="font-semibold text-slate-900">{lc.id}</div>
                        <div className="text-[11px] text-slate-500">{lc.supplier}</div>
                      </td>
                      <td className="px-3 py-3 text-right tabular-nums">{fmtUSD(lc.amountUsd, 0)}</td>
                      <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(c.goodsBdt)}</td>
                      <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(lc.freightCost + lc.cnfAndPort)}</td>
                      <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(lc.customsDuty + lc.bankCharges + lc.overheadCost)}</td>
                      <td className="px-3 py-3 text-right tabular-nums font-semibold text-slate-900">{fmtBDT(c.totalLanded)}</td>
                      <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(lc.realizedSales)}</td>
                      <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(lc.closingStockValue)}</td>
                      <td className={`px-4 py-3 text-right tabular-nums font-bold ${c.netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {fmtBDT(c.netProfit)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-gradient-to-r from-sky-50 to-emerald-50 border-t-2 border-sky-200 font-bold text-slate-900">
                  <td className="px-4 py-3">Grand Total</td>
                  <td className="px-3 py-3 text-right tabular-nums">{fmtUSD(totals.usd, 0)}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(totals.goodsBdt)}</td>
                  <td className="px-3 py-3 text-right tabular-nums" colSpan={2}>{fmtBDT(totals.extras)} (all extras)</td>
                  <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(totals.totalLanded)}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(totals.sales)}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{fmtBDT(totals.closingStock)}</td>
                  <td className={`px-4 py-3 text-right tabular-nums ${totals.profit >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {fmtBDT(totals.profit)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Card>
      )}

      {/* Open LC Modal */}
      <Modal
        open={modalOpen === 'lc'}
        onClose={() => setModalOpen(null)}
        title="Open Import / Back-to-Back LC"
        maxWidth="max-w-xl"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleOpenLc}>Open LC</Button></>}
      >
        <form onSubmit={handleOpenLc} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Select label="LC Type" value={lcForm.lcType} onChange={(e) => setLcForm({ ...lcForm, lcType: e.target.value })}>
            <option>Back-to-Back (Import)</option>
            <option>Local B2B LC</option>
            <option>Sight LC (Import)</option>
          </Select>
          <Input label="Proforma Invoice (PI)" value={lcForm.proformaInvoice} onChange={(e) => setLcForm({ ...lcForm, proformaInvoice: e.target.value })} placeholder="PI-2026-109" />
          <Input label="Issuing Bank" value={lcForm.bank} onChange={(e) => setLcForm({ ...lcForm, bank: e.target.value })} />
          <Select label="Supplier / Beneficiary" value={lcForm.supplier} onChange={(e) => setLcForm({ ...lcForm, supplier: e.target.value })}>
            {suppliers.map((s) => <option key={s.id}>{s.name}</option>)}
          </Select>
          <Input label="Goods Description" required value={lcForm.item} onChange={(e) => setLcForm({ ...lcForm, item: e.target.value })} placeholder="e.g. Cotton Twill Fabric (10,000 yds)" className="sm:col-span-2" />
          <Input label="Quantity" type="number" value={lcForm.quantity} onChange={(e) => setLcForm({ ...lcForm, quantity: e.target.value })} />
          <Select label="Unit" value={lcForm.unit} onChange={(e) => setLcForm({ ...lcForm, unit: e.target.value })}>
            <option>YDS</option><option>MTR</option><option>KG</option><option>PCS</option>
          </Select>
          <Input label="Master Export LC" value={lcForm.masterLc} onChange={(e) => setLcForm({ ...lcForm, masterLc: e.target.value })} />
          <Input label="LC Value (USD)" type="number" required value={lcForm.amountUsd} onChange={(e) => setLcForm({ ...lcForm, amountUsd: e.target.value })} placeholder="35000" />
          <Input label="Latest Shipment Date" type="date" value={lcForm.shipmentDate} onChange={(e) => setLcForm({ ...lcForm, shipmentDate: e.target.value })} />
          <Input label="Expiry Date" type="date" value={lcForm.expiryDate} onChange={(e) => setLcForm({ ...lcForm, expiryDate: e.target.value })} />
        </form>
      </Modal>

      {/* Add LC Expense Modal */}
      <Modal
        open={modalOpen === 'expense'}
        onClose={() => setModalOpen(null)}
        title="Record LC Expense / Bank Charge"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddExpense}>Save Entry</Button></>}
      >
        <form onSubmit={handleAddExpense} className="space-y-3.5">
          <Select label="LC Number" value={expForm.lcId} onChange={(e) => setExpForm({ ...expForm, lcId: e.target.value })}>
            {lcs.map((l) => <option key={l.id} value={l.id}>{l.id} — {l.item}</option>)}
          </Select>
          <Select label="Expense Head" value={expForm.head} onChange={(e) => setExpForm({ ...expForm, head: e.target.value })}>
            <option>LC Opening Commission & Swift</option>
            <option>Customs Duty & AIT</option>
            <option>Sea / Air Freight</option>
            <option>C&F & Port Demurrage</option>
            <option>Marine Insurance Cover</option>
            <option>Bank Settlement / Maturity</option>
          </Select>
          <Input label="Bank / Vendor" value={expForm.bankOrVendor} onChange={(e) => setExpForm({ ...expForm, bankOrVendor: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Amount (BDT)" type="number" required value={expForm.amount} onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })} />
            <Select label="Status" value={expForm.status} onChange={(e) => setExpForm({ ...expForm, status: e.target.value })}>
              <option>Paid</option><option>Due</option>
            </Select>
          </div>
        </form>
      </Modal>

      {/* LC Details Modal (matching reference LCDetailsPage.js tabs) */}
      <Modal
        open={Boolean(detailLc)}
        onClose={() => setDetailLc(null)}
        title={detailLc ? `${detailLc.id} — Full LC Ledger` : ''}
        subtitle={detailLc ? `${detailLc.supplier} · ${detailLc.bank}` : ''}
        maxWidth="max-w-2xl"
        footer={<Button variant="secondary" onClick={() => setDetailLc(null)}>Close</Button>}
      >
        {detailLc && (() => {
          const c = calcLc(detailLc);
          const relatedExp = lcExpenses.filter((e) => e.lcId === detailLc.id);
          return (
            <div className="space-y-4">
              <Tabs
                active={detailTab}
                onChange={setDetailTab}
                tabs={[
                  { id: 'costs', label: 'Costs Breakdown' },
                  { id: 'expenses', label: 'Bank & Expenses', count: relatedExp.length },
                  { id: 'summary', label: 'Profit & Stock' },
                ]}
              />
              {detailTab === 'costs' && (
                <div className="space-y-2 text-sm">
                  {[
                    ['LC Goods Value', c.goodsBdt],
                    ['Sea / Air Freight', detailLc.freightCost],
                    ['Customs Duty & AIT', detailLc.customsDuty],
                    ['C&F & Port Charges', detailLc.cnfAndPort],
                    ['Bank Commission & Swift', detailLc.bankCharges],
                    ['Allocated Factory Overhead', detailLc.overheadCost],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">{k}</span>
                      <span className="font-medium tabular-nums">{fmtBDT(v)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-3 rounded-lg bg-sky-50 border border-sky-100 font-bold text-slate-900">
                    <span>Total Landed Cost</span>
                    <span className="tabular-nums">{fmtBDT(c.totalLanded)}</span>
                  </div>
                </div>
              )}
              {detailTab === 'expenses' && (
                <DataTable
                  columns={[
                    { key: 'date', label: 'Date', nowrap: true },
                    { key: 'head', label: 'Head' },
                    { key: 'bankOrVendor', label: 'Payee' },
                    { key: 'amount', label: 'Amount', align: 'right', render: (r) => fmtBDT(r.amount) },
                    { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
                  ]}
                  rows={relatedExp}
                />
              )}
              {detailTab === 'summary' && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    ['Quantity Received', `${fmtNum(detailLc.receivedQty)} / ${fmtNum(detailLc.quantity)} ${detailLc.unit}`],
                    ['Landed Cost / Unit', fmtBDT(c.unitCost, 2)],
                    ['Realized Sales', fmtBDT(detailLc.realizedSales)],
                    ['Closing Stock Value', fmtBDT(detailLc.closingStockValue)],
                    ['Net Profit / Loss', fmtBDT(c.netProfit)],
                    ['Net Margin', `${c.marginPct.toFixed(1)}%`],
                  ].map(([k, v]) => (
                    <div key={k} className="p-3 rounded-lg bg-sky-50/50 border border-sky-100">
                      <div className="text-xs text-slate-500">{k}</div>
                      <div className="font-semibold text-slate-900 mt-0.5 tabular-nums">{v}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
