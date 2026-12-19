import React, { useState } from 'react';
import { Plus, Printer } from 'lucide-react';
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
  fmtUSD,
  fmtNum,
} from '../../components/ui/Primitives';

const SALES_VOUCHER_TYPES = [
  { id: 'SVT-1', name: 'Export Sales Order (FOB)', prefix: 'SO', mode: 'USD / BDT' },
  { id: 'SVT-2', name: 'Commercial Export Invoice', prefix: 'INV', mode: 'Export LC / TT' },
  { id: 'SVT-3', name: 'Local Garment Sales Invoice', prefix: 'LINV', mode: 'VAT Included' },
  { id: 'SVT-4', name: 'Delivery Challan / Dispatch', prefix: 'DO', mode: 'Auto Stock Out' },
];

export default function SalesModule({ activeSub, onChangeSub }) {
  const {
    company,
    customers,
    setCustomers,
    quotations,
    setQuotations,
    salesOrders,
    setSalesOrders,
    salesInvoices,
    receiptVouchers,
    deliveryOrders,
    salesReturns,
    notify,
    logAction,
  } = useErp();

  const [modalOpen, setModalOpen] = useState(null); // 'customer' | 'order' | 'quote'
  const [printInv, setPrintInv] = useState(null);
  const [cusForm, setCusForm] = useState({ name: '', type: 'Export Buyer', country: 'Germany', contact: '', email: '' });
  const [orderForm, setOrderForm] = useState({ customer: customers[0]?.name || '', style: '', colorSize: 'Assorted · S–XL', qty: '', fobUsd: '', shipDate: '2027-01-30' });
  const [quoteForm, setQuoteForm] = useState({ customer: customers[0]?.name || '', style: '', qty: '', fobUsd: '', validity: '2027-01-20' });

  const totalOrderVal = salesOrders.reduce((s, o) => s + o.totalBdt, 0);
  const totalReceivable = customers.reduce((s, c) => s + c.receivable, 0);
  const totalUnits = salesOrders.reduce((s, o) => s + o.qty, 0);

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!cusForm.name.trim()) return;
    const c = { id: `CUS-0${customers.length + 1}`, ...cusForm, creditLimit: 10000000, receivable: 0, status: 'Active' };
    setCustomers((prev) => [c, ...prev]);
    logAction('Sales', `Added buyer ${c.name}`);
    notify(`Buyer ${c.name} added`);
    setModalOpen(null);
  };

  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!orderForm.style.trim()) return;
    const qty = Number(orderForm.qty) || 10000;
    const fobUsd = Number(orderForm.fobUsd) || 4.5;
    const order = {
      id: `SO-${2615 + salesOrders.length}`,
      date: '2026-12-19',
      customer: orderForm.customer,
      style: orderForm.style,
      colorSize: orderForm.colorSize,
      qty,
      fobUsd,
      totalBdt: Math.round(qty * fobUsd * 119.5),
      shipDate: orderForm.shipDate,
      status: 'Confirmed',
    };
    setSalesOrders((prev) => [order, ...prev]);
    logAction('Sales', `Created buyer order ${order.id} (${order.customer})`);
    notify(`Sales order ${order.id} created`);
    setModalOpen(null);
  };

  const handleAddQuote = (e) => {
    e.preventDefault();
    if (!quoteForm.style.trim()) return;
    const qty = Number(quoteForm.qty) || 10000;
    const fobUsd = Number(quoteForm.fobUsd) || 4.2;
    const q = {
      id: `QT-2026-0${94 + quotations.length}`,
      date: '2026-12-19',
      customer: quoteForm.customer,
      style: quoteForm.style,
      qty,
      fobUsd,
      totalUsd: Math.round(qty * fobUsd),
      validity: quoteForm.validity,
      status: 'Quoted',
    };
    setQuotations((prev) => [q, ...prev]);
    logAction('Sales', `Sent quotation ${q.id} to ${q.customer}`);
    notify(`Quotation ${q.id} created`);
    setModalOpen(null);
  };

  const titles = {
    hub: ['Sales Dashboard', 'Export buyer orders, shipments, and receivable snapshot'],
    customers: ['Customer Ledger', 'International export buyers and local retail accounts'],
    'voucher-types': ['Sales Voucher Types', 'Series configuration for quotations, orders, and invoices'],
    quotation: ['Sales Quotation', 'FOB & CM price quotations sent to buyers'],
    'sales-order': ['Sales Orders', 'Confirmed garment POs with style, qty, and shipment date'],
    'receipt-voucher': ['Receipt Vouchers', 'Export LC realizations and buyer TT payments'],
    'delivery-order': ['Delivery Orders', 'Carton dispatch instructions linked to buyer orders'],
    'sales-challan': ['Sales Challan', 'Gate passes and port/warehouse dispatch challans'],
    'sales-invoice': ['Sales Invoices', 'Commercial export & local tax invoices with print view'],
    'sales-return': ['Sales Returns', 'Returned garments and credit note approvals'],
  };
  const [title, subtitle] = titles[activeSub] || titles.hub;

  return (
    <div className="space-y-5">
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {activeSub === 'customers' && (
              <Button size="sm" onClick={() => setModalOpen('customer')}>
                <Plus size={15} /> Add Buyer
              </Button>
            )}
            {activeSub === 'quotation' && (
              <Button size="sm" onClick={() => setModalOpen('quote')}>
                <Plus size={15} /> New Quotation
              </Button>
            )}
            {(activeSub === 'hub' || activeSub === 'sales-order') && (
              <Button size="sm" onClick={() => setModalOpen('order')}>
                <Plus size={15} /> New Sales Order
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Active Buyers" value={customers.length} sub="Export & local" tone="sky" />
        <KpiCard label="Order Book Qty" value={`${fmtNum(totalUnits)} pcs`} sub={`${salesOrders.length} active POs`} tone="blue" />
        <KpiCard label="Order Book Value" value={fmtBDT(totalOrderVal)} sub="FOB equivalent" tone="green" />
        <KpiCard label="Total Receivables" value={fmtBDT(totalReceivable)} sub="Pending LC / TT" tone="teal" />
      </div>

      {activeSub === 'hub' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Card className="xl:col-span-2" padding="p-0">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Active Buyer Orders</h3>
              <button type="button" onClick={() => onChangeSub('sales-order')} className="text-xs font-medium text-blue-700 hover:underline cursor-pointer">
                Manage orders
              </button>
            </div>
            <DataTable
              columns={[
                { key: 'id', label: 'Order', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
                { key: 'customer', label: 'Buyer & Style', render: (r) => <div><div className="font-medium text-slate-800">{r.customer}</div><div className="text-xs text-slate-500">{r.style}</div></div> },
                { key: 'qty', label: 'Qty', align: 'right', render: (r) => `${fmtNum(r.qty)} pcs` },
                { key: 'totalBdt', label: 'Value', align: 'right', render: (r) => fmtBDT(r.totalBdt) },
                { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              ]}
              rows={salesOrders}
            />
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Quick Navigation</h3>
            <div className="grid grid-cols-1 gap-2">
              {[
                { id: 'customers', label: 'Customer Ledger' },
                { id: 'quotation', label: 'Sales Quotations' },
                { id: 'sales-invoice', label: 'Sales Invoices (Print)' },
                { id: 'receipt-voucher', label: 'Export LC Receipts' },
                { id: 'delivery-order', label: 'Delivery Orders' },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onChangeSub(l.id)}
                  className="text-left px-3.5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition cursor-pointer"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeSub === 'customers' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'ID', nowrap: true },
              { key: 'name', label: 'Buyer Name', render: (r) => <div><div className="font-medium text-slate-900">{r.name}</div><div className="text-xs text-slate-500">{r.type} · {r.country}</div></div> },
              { key: 'contact', label: 'Contact', render: (r) => <div><div>{r.contact}</div><div className="text-xs text-slate-500">{r.email}</div></div> },
              { key: 'creditLimit', label: 'Credit Limit', align: 'right', render: (r) => fmtBDT(r.creditLimit) },
              { key: 'receivable', label: 'Receivable', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.receivable)}</span> },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={customers}
          />
        </Card>
      )}

      {activeSub === 'voucher-types' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Code', nowrap: true },
              { key: 'name', label: 'Voucher Type', render: (r) => <span className="font-medium text-slate-900">{r.name}</span> },
              { key: 'prefix', label: 'Prefix' },
              { key: 'mode', label: 'Billing Mode' },
            ]}
            rows={SALES_VOUCHER_TYPES}
          />
        </Card>
      )}

      {activeSub === 'quotation' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Quote ID', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'customer', label: 'Buyer' },
              { key: 'style', label: 'Garment Style' },
              { key: 'qty', label: 'Qty', align: 'right', render: (r) => `${fmtNum(r.qty)} pcs` },
              { key: 'fobUsd', label: 'FOB / pc', align: 'right', render: (r) => fmtUSD(r.fobUsd) },
              { key: 'totalUsd', label: 'Total USD', align: 'right', render: (r) => <span className="font-semibold">{fmtUSD(r.totalUsd, 0)}</span> },
              { key: 'validity', label: 'Valid Until', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={quotations}
          />
        </Card>
      )}

      {activeSub === 'sales-order' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'SO No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'customer', label: 'Buyer & Style', render: (r) => <div><div className="font-medium text-slate-900">{r.customer}</div><div className="text-xs text-slate-500">{r.style} · {r.colorSize}</div></div> },
              { key: 'qty', label: 'Qty', align: 'right', render: (r) => `${fmtNum(r.qty)} pcs` },
              { key: 'fobUsd', label: 'FOB / pc', align: 'right', render: (r) => fmtUSD(r.fobUsd) },
              { key: 'totalBdt', label: 'Value (BDT)', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.totalBdt)}</span> },
              { key: 'shipDate', label: 'Ex-Factory', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={salesOrders}
          />
        </Card>
      )}

      {activeSub === 'receipt-voucher' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'RV No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'customer', label: 'Buyer' },
              { key: 'invoiceRef', label: 'Invoice Ref', nowrap: true },
              { key: 'method', label: 'Method' },
              { key: 'amount', label: 'Amount', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.amount)}</span> },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={receiptVouchers}
          />
        </Card>
      )}

      {(activeSub === 'delivery-order' || activeSub === 'sales-challan') && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: activeSub === 'sales-challan' ? 'Challan No' : 'DO No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'orderRef', label: 'Order Ref', nowrap: true },
              { key: 'customer', label: 'Buyer' },
              { key: 'item', label: 'Garment' },
              { key: 'qty', label: 'Qty / Cartons', align: 'right', render: (r) => `${fmtNum(r.qty)} pcs (${r.cartons} ctn)` },
              { key: 'vehicle', label: 'Vehicle', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={deliveryOrders}
          />
        </Card>
      )}

      {activeSub === 'sales-invoice' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Invoice', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'customer', label: 'Buyer', render: (r) => <div><div className="font-medium text-slate-800">{r.customer}</div><div className="text-xs text-slate-500">{r.item}</div></div> },
              { key: 'qty', label: 'Qty', align: 'right', render: (r) => `${fmtNum(r.qty)} pcs` },
              { key: 'total', label: 'Total', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.total)}</span> },
              { key: 'mode', label: 'Mode', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              {
                key: 'print',
                label: 'Preview',
                align: 'right',
                render: (r) => (
                  <Button size="xs" variant="secondary" onClick={() => setPrintInv(r)}>
                    <Printer size={12} /> View
                  </Button>
                ),
              },
            ]}
            rows={salesInvoices}
          />
        </Card>
      )}

      {activeSub === 'sales-return' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Return No', nowrap: true },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'customer', label: 'Buyer' },
              { key: 'item', label: 'Item' },
              { key: 'qty', label: 'Qty', align: 'right', render: (r) => `${fmtNum(r.qty)} pcs` },
              { key: 'reason', label: 'Reason' },
              { key: 'amount', label: 'Amount', align: 'right', render: (r) => fmtBDT(r.amount) },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={salesReturns}
          />
        </Card>
      )}

      {/* Modals */}
      <Modal
        open={modalOpen === 'customer'}
        onClose={() => setModalOpen(null)}
        title="Add Buyer / Customer"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddCustomer}>Save Buyer</Button></>}
      >
        <form onSubmit={handleAddCustomer} className="space-y-3.5">
          <Input label="Buyer Company Name" required value={cusForm.name} onChange={(e) => setCusForm({ ...cusForm, name: e.target.value })} placeholder="e.g. C&A Sourcing GmbH" />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Type" value={cusForm.type} onChange={(e) => setCusForm({ ...cusForm, type: e.target.value })}>
              <option>Export Buyer</option><option>Local Buyer</option>
            </Select>
            <Input label="Country" value={cusForm.country} onChange={(e) => setCusForm({ ...cusForm, country: e.target.value })} />
          </div>
          <Input label="Contact Person" value={cusForm.contact} onChange={(e) => setCusForm({ ...cusForm, contact: e.target.value })} />
          <Input label="Email" type="email" value={cusForm.email} onChange={(e) => setCusForm({ ...cusForm, email: e.target.value })} />
        </form>
      </Modal>

      <Modal
        open={modalOpen === 'quote'}
        onClose={() => setModalOpen(null)}
        title="New Sales Quotation"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddQuote}>Create Quote</Button></>}
      >
        <form onSubmit={handleAddQuote} className="space-y-3.5">
          <Select label="Buyer" value={quoteForm.customer} onChange={(e) => setQuoteForm({ ...quoteForm, customer: e.target.value })}>
            {customers.map((c) => <option key={c.id}>{c.name}</option>)}
          </Select>
          <Input label="Garment Style" required value={quoteForm.style} onChange={(e) => setQuoteForm({ ...quoteForm, style: e.target.value })} placeholder="e.g. Women's Linen Blend Shirt" />
          <div className="grid grid-cols-3 gap-3">
            <Input label="Quantity (PCS)" type="number" value={quoteForm.qty} onChange={(e) => setQuoteForm({ ...quoteForm, qty: e.target.value })} />
            <Input label="FOB Price ($)" type="number" step="0.01" value={quoteForm.fobUsd} onChange={(e) => setQuoteForm({ ...quoteForm, fobUsd: e.target.value })} />
            <Input label="Valid Until" type="date" value={quoteForm.validity} onChange={(e) => setQuoteForm({ ...quoteForm, validity: e.target.value })} />
          </div>
        </form>
      </Modal>

      <Modal
        open={modalOpen === 'order'}
        onClose={() => setModalOpen(null)}
        title="New Buyer Sales Order"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddOrder}>Create Order</Button></>}
      >
        <form onSubmit={handleAddOrder} className="space-y-3.5">
          <Select label="Buyer" value={orderForm.customer} onChange={(e) => setOrderForm({ ...orderForm, customer: e.target.value })}>
            {customers.map((c) => <option key={c.id}>{c.name}</option>)}
          </Select>
          <Input label="Garment Style" required value={orderForm.style} onChange={(e) => setOrderForm({ ...orderForm, style: e.target.value })} placeholder="e.g. Men's Chino Trousers" />
          <Input label="Color & Size Ratio" value={orderForm.colorSize} onChange={(e) => setOrderForm({ ...orderForm, colorSize: e.target.value })} />
          <div className="grid grid-cols-3 gap-3">
            <Input label="Qty (PCS)" type="number" value={orderForm.qty} onChange={(e) => setOrderForm({ ...orderForm, qty: e.target.value })} />
            <Input label="FOB ($/pc)" type="number" step="0.01" value={orderForm.fobUsd} onChange={(e) => setOrderForm({ ...orderForm, fobUsd: e.target.value })} />
            <Input label="Ex-Factory Date" type="date" value={orderForm.shipDate} onChange={(e) => setOrderForm({ ...orderForm, shipDate: e.target.value })} />
          </div>
        </form>
      </Modal>

      {/* Printable Commercial Invoice Preview */}
      <Modal
        open={Boolean(printInv)}
        onClose={() => setPrintInv(null)}
        title={`Invoice Preview — ${printInv?.id || ''}`}
        maxWidth="max-w-xl"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPrintInv(null)}>Close</Button>
            <Button onClick={() => window.print()}><Printer size={14} /> Print Invoice</Button>
          </>
        }
      >
        {printInv && (
          <div className="space-y-5 text-sm">
            <div className="flex justify-between items-start pb-4 border-b border-slate-200">
              <div>
                <div className="font-bold text-slate-900 text-base">{company.name}</div>
                <div className="text-xs text-slate-500 max-w-xs mt-0.5">{company.address}</div>
                <div className="text-xs text-slate-500 mt-0.5">BIN: {company.bin} · {company.epbReg}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Commercial Invoice</div>
                <div className="font-semibold text-slate-900 mt-0.5">{printInv.id}</div>
                <div className="text-xs text-slate-500">{printInv.date}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-400 uppercase font-semibold">Bill To</span>
                <div className="font-semibold text-slate-900 mt-1 text-sm">{printInv.customer}</div>
                <div className="text-slate-500">Order Ref: {printInv.orderRef}</div>
              </div>
              <div className="text-right">
                <span className="text-slate-400 uppercase font-semibold">Settlement Mode</span>
                <div className="font-medium text-slate-900 mt-1">{printInv.mode}</div>
                <div className="mt-1"><Badge>{printInv.status}</Badge></div>
              </div>
            </div>
            <table className="w-full text-xs border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-50 text-slate-500 uppercase">
                <tr>
                  <th className="px-3 py-2 text-left">Description</th>
                  <th className="px-3 py-2 text-right">Qty</th>
                  <th className="px-3 py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-200">
                  <td className="px-3 py-2.5 font-medium text-slate-800">{printInv.item}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmtNum(printInv.qty)} pcs</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmtBDT(printInv.subtotal)}</td>
                </tr>
              </tbody>
            </table>
            <div className="flex justify-end">
              <div className="w-60 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600"><span>Subtotal</span><span className="tabular-nums">{fmtBDT(printInv.subtotal)}</span></div>
                <div className="flex justify-between text-slate-600"><span>VAT</span><span className="tabular-nums">{fmtBDT(printInv.vat)}</span></div>
                <div className="flex justify-between font-bold text-slate-900 text-sm pt-2 border-t border-slate-200"><span>Total</span><span className="tabular-nums">{fmtBDT(printInv.total)}</span></div>
                <div className="flex justify-between text-emerald-700"><span>Received</span><span className="tabular-nums">{fmtBDT(printInv.received)}</span></div>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 border-t border-slate-100 pt-3">{company.invoiceFooter}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
