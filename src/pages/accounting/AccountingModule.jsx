import React, { useState } from 'react';
import { Plus, Download } from 'lucide-react';
import { useErp } from '../../context/ErpContext';
import {
  Card,
  KpiCard,
  Badge,
  Button,
  DataTable,
  SectionHeader,
  Modal,
  Input,
  Select,
  fmtBDT,
} from '../../components/ui/Primitives';

export default function AccountingModule({ activeSub }) {
  const { accounts, vouchers, setVouchers, customers, suppliers, notify, logAction } = useErp();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    type: 'Payment',
    debitAccount: accounts[0]?.name || '',
    creditAccount: accounts[1]?.name || '',
    party: '',
    amount: '',
    narration: '',
  });

  const cashBank = accounts.filter((a) => a.subGroup === 'Cash & Bank');
  const totalCash = cashBank.reduce((s, a) => s + a.balance, 0);
  const totalIncome = accounts.filter((a) => a.group === 'Income').reduce((s, a) => s + a.balance, 0);
  const totalExpense = accounts.filter((a) => a.group === 'Expense').reduce((s, a) => s + a.balance, 0);
  const netProfit = totalIncome - totalExpense;
  const totalAssets = accounts.filter((a) => a.group === 'Asset').reduce((s, a) => s + a.balance, 0);
  const totalLiabilities = accounts.filter((a) => a.group === 'Liability').reduce((s, a) => s + a.balance, 0);
  const totalEquity = accounts.filter((a) => a.group === 'Equity').reduce((s, a) => s + a.balance, 0);

  const handleCreateVoucher = (e) => {
    e.preventDefault();
    if (!form.amount) return;
    const v = {
      id: `JV-2026-${417 + vouchers.length}`,
      date: '2026-12-19',
      ...form,
      party: form.party || 'General',
      amount: Number(form.amount),
      status: 'Posted',
    };
    setVouchers((prev) => [v, ...prev]);
    logAction('Accounting', `Posted ${v.type} voucher ${v.id} (${fmtBDT(v.amount)})`);
    notify(`Voucher ${v.id} posted`);
    setModalOpen(false);
    setForm({ ...form, party: '', amount: '', narration: '' });
  };

  const titles = {
    overview: ['Accounting Overview', 'Live financial summary across export revenue, costs, and liquidity'],
    vouchers: ['Vouchers', 'Journal, payment, receipt, and contra voucher entries'],
    'cash-bank': ['Cash & Bank Book', 'Factory petty cash and LC/current bank balances'],
    ledger: ['General Ledger', 'Account-wise movement and running balances'],
    'party-details': ['Party Transactions', 'Buyer receivables and supplier payables'],
    'trial-balance': ['Trial Balance', 'Summary debit/credit balances across all accounts'],
    'profit-loss': ['Profit & Loss Statement', 'Income vs. COGS and factory operating expenses'],
    'balance-sheet': ['Balance Sheet', 'Assets, liabilities, and equity position'],
    'bank-reco': ['Bank Reconciliation', 'Match bank statement items with ERP vouchers'],
    reports: ['Financial Reports', 'Standard statements ready for audit & buyer compliance'],
    accounts: ['Chart of Accounts', 'Structured RMG chart of accounts by group'],
    books: ['Years & Opening Balances', 'Fiscal year configuration and opening balances'],
  };
  const [title, subtitle] = titles[activeSub] || titles.overview;

  return (
    <div className="space-y-5">
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <Button size="sm" variant="secondary" onClick={() => notify('Report exported (demo PDF/CSV)', 'info')}>
              <Download size={15} /> Export
            </Button>
            <Button size="sm" onClick={() => setModalOpen(true)}>
              <Plus size={15} /> New Voucher
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Cash & Bank" value={fmtBDT(totalCash)} sub="4 accounts" tone="sky" />
        <KpiCard label="Total Revenue" value={fmtBDT(totalIncome)} sub="Export + Local" tone="blue" />
        <KpiCard label="Total Expenses" value={fmtBDT(totalExpense)} sub="COGS + Labor + OpEx" tone="teal" />
        <KpiCard label="Net Profit (YTD)" value={fmtBDT(netProfit)} sub={`${((netProfit / totalIncome) * 100).toFixed(1)}% margin`} tone="green" />
      </div>

      {(activeSub === 'overview' || activeSub === 'vouchers') && (
        <Card padding="p-0">
          <div className="px-5 py-3.5 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">Recent Accounting Vouchers</h3>
          </div>
          <DataTable
            columns={[
              { key: 'id', label: 'Voucher No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'type', label: 'Type', render: (r) => <Badge tone="neutral">{r.type}</Badge> },
              { key: 'debitAccount', label: 'Debit / Credit', render: (r) => <div className="text-xs"><div className="font-medium text-slate-800">Dr: {r.debitAccount}</div><div className="text-slate-500">Cr: {r.creditAccount}</div></div> },
              { key: 'party', label: 'Party' },
              { key: 'amount', label: 'Amount', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.amount)}</span> },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={vouchers}
          />
        </Card>
      )}

      {activeSub === 'cash-bank' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cashBank.map((acc) => (
            <Card key={acc.code}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-slate-400 font-mono">Code {acc.code}</div>
                  <h3 className="text-base font-semibold text-slate-900 mt-0.5">{acc.name}</h3>
                </div>
                <Badge tone="success">Active</Badge>
              </div>
              <div className="text-2xl font-semibold text-slate-900 mt-4 tabular-nums">
                {fmtBDT(acc.balance)}
              </div>
            </Card>
          ))}
        </div>
      )}

      {(activeSub === 'ledger' || activeSub === 'accounts') && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'code', label: 'Code', nowrap: true, render: (r) => <span className="font-mono text-xs text-slate-500">{r.code}</span> },
              { key: 'name', label: 'Account Name', render: (r) => <span className="font-medium text-slate-900">{r.name}</span> },
              { key: 'group', label: 'Group', render: (r) => <Badge tone="neutral">{r.group}</Badge> },
              { key: 'subGroup', label: 'Sub-Group' },
              { key: 'balance', label: 'Balance', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.balance)}</span> },
            ]}
            rows={accounts}
            keyField="code"
          />
        </Card>
      )}

      {activeSub === 'party-details' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card padding="p-0">
            <div className="px-5 py-3.5 border-b border-slate-100"><h3 className="text-sm font-semibold text-slate-900">Buyer Receivables</h3></div>
            <DataTable
              columns={[
                { key: 'name', label: 'Buyer', render: (r) => <span className="font-medium text-slate-900">{r.name}</span> },
                { key: 'country', label: 'Country' },
                { key: 'receivable', label: 'Receivable', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.receivable)}</span> },
              ]}
              rows={customers}
            />
          </Card>
          <Card padding="p-0">
            <div className="px-5 py-3.5 border-b border-slate-100"><h3 className="text-sm font-semibold text-slate-900">Supplier Payables</h3></div>
            <DataTable
              columns={[
                { key: 'name', label: 'Supplier', render: (r) => <span className="font-medium text-slate-900">{r.name}</span> },
                { key: 'category', label: 'Category' },
                { key: 'balance', label: 'Payable', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.balance)}</span> },
              ]}
              rows={suppliers}
            />
          </Card>
        </div>
      )}

      {activeSub === 'trial-balance' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'code', label: 'Code', nowrap: true },
              { key: 'name', label: 'Account', render: (r) => <span className="font-medium text-slate-900">{r.name}</span> },
              { key: 'group', label: 'Group' },
              { key: 'dr', label: 'Debit (BDT)', align: 'right', render: (r) => (r.group === 'Asset' || r.group === 'Expense' ? fmtBDT(r.balance) : '—') },
              { key: 'cr', label: 'Credit (BDT)', align: 'right', render: (r) => (r.group === 'Liability' || r.group === 'Equity' || r.group === 'Income' ? fmtBDT(r.balance) : '—') },
            ]}
            rows={accounts}
            keyField="code"
          />
        </Card>
      )}

      {activeSub === 'profit-loss' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Revenue (Income)</h3>
            <div className="space-y-2.5 text-sm">
              {accounts.filter((a) => a.group === 'Income').map((a) => (
                <div key={a.code} className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-700">{a.name}</span>
                  <span className="font-medium tabular-nums">{fmtBDT(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 font-semibold text-slate-900">
                <span>Total Income</span>
                <span className="tabular-nums">{fmtBDT(totalIncome)}</span>
              </div>
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Expenses & COGS</h3>
            <div className="space-y-2.5 text-sm">
              {accounts.filter((a) => a.group === 'Expense').map((a) => (
                <div key={a.code} className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-700">{a.name}</span>
                  <span className="font-medium tabular-nums">{fmtBDT(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 font-semibold text-slate-900">
                <span>Total Expenses</span>
                <span className="tabular-nums">{fmtBDT(totalExpense)}</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-semibold mt-3">
                <span>Net Profit</span>
                <span className="tabular-nums">{fmtBDT(netProfit)}</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeSub === 'balance-sheet' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Assets</h3>
            <div className="space-y-2 text-sm">
              {accounts.filter((a) => a.group === 'Asset').map((a) => (
                <div key={a.code} className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-700">{a.name}</span>
                  <span className="font-medium tabular-nums">{fmtBDT(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 font-semibold text-slate-900">
                <span>Total Assets</span>
                <span className="tabular-nums">{fmtBDT(totalAssets)}</span>
              </div>
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Liabilities & Equity</h3>
            <div className="space-y-2 text-sm">
              {accounts.filter((a) => a.group === 'Liability' || a.group === 'Equity').map((a) => (
                <div key={a.code} className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-700">{a.name}</span>
                  <span className="font-medium tabular-nums">{fmtBDT(a.balance)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 font-semibold text-slate-900">
                <span>Total Liabilities & Equity</span>
                <span className="tabular-nums">{fmtBDT(totalLiabilities + totalEquity)}</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {(activeSub === 'bank-reco' || activeSub === 'reports' || activeSub === 'books') && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(activeSub === 'books'
            ? [
                { t: 'FY 2026–27 (Active)', d: '01 Jul 2026 – 30 Jun 2027 · Open for voucher posting', s: 'Active' },
                { t: 'FY 2025–26 (Audited)', d: '01 Jul 2025 – 30 Jun 2026 · Locked after final audit', s: 'Closed' },
              ]
            : activeSub === 'bank-reco'
            ? [
                { t: 'Dutch-Bangla Bank PLC', d: 'Book: ৳14,250,000 · Statement matched (0 pending)', s: 'Reconciled' },
                { t: 'City Bank PLC (Export/LC)', d: 'Book: ৳28,640,000 · 1 TT realization awaiting advice', s: 'Pending' },
                { t: 'BRAC Bank PLC (Payroll)', d: 'Book: ৳8,410,000 · Statement matched', s: 'Reconciled' },
              ]
            : [
                { t: 'Day Book Summary', d: 'Daily journal, payment, and receipt listing', s: 'Ready' },
                { t: 'Buyer Ageing Report', d: '0–30 / 31–60 / 60+ day export receivables', s: 'Ready' },
                { t: 'COGS & Garment Margin', d: 'Fabric, trims, and CM cost vs FOB revenue', s: 'Ready' },
              ]
          ).map((item) => (
            <Card key={item.t}>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-sm font-semibold text-slate-900">{item.t}</h3>
                <Badge>{item.s}</Badge>
              </div>
              <p className="text-xs text-slate-500">{item.d}</p>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Accounting Voucher"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={handleCreateVoucher}>Post Voucher</Button></>}
      >
        <form onSubmit={handleCreateVoucher} className="space-y-3.5">
          <Select label="Voucher Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option>Payment</option><option>Receipt</option><option>Journal</option><option>Contra</option>
          </Select>
          <Select label="Debit Account" value={form.debitAccount} onChange={(e) => setForm({ ...form, debitAccount: e.target.value })}>
            {accounts.map((a) => <option key={a.code}>{a.name}</option>)}
          </Select>
          <Select label="Credit Account" value={form.creditAccount} onChange={(e) => setForm({ ...form, creditAccount: e.target.value })}>
            {accounts.map((a) => <option key={a.code}>{a.name}</option>)}
          </Select>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Party / Ref" value={form.party} onChange={(e) => setForm({ ...form, party: e.target.value })} placeholder="Buyer or Supplier" />
            <Input label="Amount (BDT)" type="number" required value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          </div>
          <Input label="Narration" value={form.narration} onChange={(e) => setForm({ ...form, narration: e.target.value })} placeholder="Brief description of entry" />
        </form>
      </Modal>
    </div>
  );
}
