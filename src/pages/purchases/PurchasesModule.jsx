import React, { useState, useMemo } from 'react';
import { Plus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useErp } from '../../context/ErpContext';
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
  fmtBDT,
  fmtNum,
} from '../../components/ui/Primitives';

const VOUCHER_TYPES = [
  { id: 'VT-P1', name: 'Local Raw Material Purchase', prefix: 'PO-L', numbering: 'Auto (Yearly)', active: 'Active' },
  { id: 'VT-P2', name: 'Import Fabric / Yarn Purchase (LC)', prefix: 'PO-I', numbering: 'Auto (Yearly)', active: 'Active' },
  { id: 'VT-P3', name: 'Trims & Accessories Requisition', prefix: 'PR-T', numbering: 'Auto (Monthly)', active: 'Active' },
  { id: 'VT-P4', name: 'Packaging & Carton Purchase', prefix: 'PO-PKG', numbering: 'Manual / Auto', active: 'Active' },
];

export default function PurchasesModule({ activeSub }) {
  const {
    suppliers,
    setSuppliers,
    purchaseReqs,
    setPurchaseReqs,
    purchaseOrders,
    setPurchaseOrders,
    grns,
    setGrns,
    purchaseInvoices,
    purchaseReturns,
    supplierPayments,
    setSupplierPayments,
    warehouses,
    notify,
    logAction,
  } = useErp();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(null); // 'supplier' | 'pr' | 'po' | 'payment'
  const [supForm, setSupForm] = useState({ name: '', category: 'Yarn & Knit Fabric', contact: '', phone: '', country: 'Bangladesh' });
  const [poForm, setPoForm] = useState({ supplier: suppliers[0]?.name || '', item: '', qty: '', unit: 'KG', amount: '', deliveryDate: '2026-12-30' });
  const [prForm, setPrForm] = useState({ dept: 'Merchandising', item: '', qty: '', unit: 'KG', estAmount: '', buyerOrder: 'SO-2610' });
  const [payForm, setPayForm] = useState({ supplier: suppliers[0]?.name || '', method: 'Bank Transfer (DBBL)', ref: '', amount: '' });

  const q = search.toLowerCase();

  const totalPayable = suppliers.reduce((s, x) => s + x.balance, 0);
  const openPos = purchaseOrders.filter((p) => p.status !== 'Received').length;
  const totalPoVal = purchaseOrders.reduce((s, x) => s + x.amount, 0);

  const handleAddSupplier = (e) => {
    e.preventDefault();
    if (!supForm.name.trim()) return;
    const item = { id: `SUP-0${suppliers.length + 1}`, ...supForm, balance: 0, status: 'Active' };
    setSuppliers((prev) => [item, ...prev]);
    logAction('Purchases', `Added supplier ${item.name}`);
    notify(`Supplier ${item.name} added`);
    setSupForm({ name: '', category: 'Yarn & Knit Fabric', contact: '', phone: '', country: 'Bangladesh' });
    setModalOpen(null);
  };

  const handleAddPR = (e) => {
    e.preventDefault();
    if (!prForm.item.trim()) return;
    const item = {
      id: `PR-2026-0${85 + purchaseReqs.length}`,
      date: '2026-12-19',
      ...prForm,
      qty: Number(prForm.qty) || 500,
      estAmount: Number(prForm.estAmount) || 120000,
      status: 'Pending',
    };
    setPurchaseReqs((prev) => [item, ...prev]);
    logAction('Purchases', `Created requisition ${item.id} for ${item.item}`);
    notify(`Requisition ${item.id} created`);
    setModalOpen(null);
  };

  const convertPrToPo = (pr) => {
    const newPo = {
      id: `PO-2026-${119 + purchaseOrders.length}`,
      date: '2026-12-19',
      supplier: suppliers[0]?.name || 'Square Textiles Ltd.',
      item: pr.item,
      qty: pr.qty,
      unit: pr.unit,
      amount: pr.estAmount,
      deliveryDate: '2027-01-05',
      status: 'Issued',
    };
    setPurchaseOrders((prev) => [newPo, ...prev]);
    setPurchaseReqs((prev) => prev.map((r) => (r.id === pr.id ? { ...r, status: 'Converted' } : r)));
    logAction('Purchases', `Converted ${pr.id} to ${newPo.id}`);
    notify(`Converted ${pr.id} → ${newPo.id}`);
  };

  const handleAddPO = (e) => {
    e.preventDefault();
    if (!poForm.item.trim()) return;
    const newPo = {
      id: `PO-2026-${119 + purchaseOrders.length}`,
      date: '2026-12-19',
      ...poForm,
      qty: Number(poForm.qty) || 1000,
      amount: Number(poForm.amount) || 250000,
      status: 'Issued',
    };
    setPurchaseOrders((prev) => [newPo, ...prev]);
    logAction('Purchases', `Issued PO ${newPo.id} to ${newPo.supplier}`);
    notify(`Purchase Order ${newPo.id} issued`);
    setModalOpen(null);
  };

  const receivePo = (po) => {
    const newGrn = {
      id: `GRN-${404 + grns.length}`,
      date: '2026-12-19',
      poRef: po.id,
      supplier: po.supplier,
      warehouse: warehouses[0]?.name || 'Main Fabric Godown',
      item: po.item,
      receivedQty: po.qty,
      unit: po.unit,
      status: 'Received',
    };
    setGrns((prev) => [newGrn, ...prev]);
    setPurchaseOrders((prev) => prev.map((p) => (p.id === po.id ? { ...p, status: 'Received' } : p)));
    logAction('Purchases', `Received ${po.id} as ${newGrn.id}`);
    notify(`Received inventory (${newGrn.id})`);
  };

  const handleAddPayment = (e) => {
    e.preventDefault();
    if (!payForm.amount) return;
    const pv = {
      id: `PV-${904 + supplierPayments.length}`,
      date: '2026-12-19',
      supplier: payForm.supplier,
      method: payForm.method,
      ref: payForm.ref || `TXN-${Math.floor(10000 + Math.random() * 89999)}`,
      amount: Number(payForm.amount),
      status: 'Posted',
    };
    setSupplierPayments((prev) => [pv, ...prev]);
    logAction('Purchases', `Posted payment ${pv.id} (${fmtBDT(pv.amount)})`);
    notify(`Payment voucher ${pv.id} posted`);
    setModalOpen(null);
  };

  const titles = {
    suppliers: ['Suppliers', 'Fabric mills, yarn spinners, trims, and packaging vendors'],
    'voucher-types': ['Purchase Voucher Types', 'Document numbering and procurement series'],
    requisitions: ['Purchase Requisitions', 'Internal material requests from Cutting, Sewing & Merchandising'],
    orders: ['Purchase Orders', 'Confirmed raw material orders issued to suppliers'],
    grn: ['Receive Inventory (GRN)', 'Goods received notes logged into factory godowns'],
    invoices: ['Purchase Invoices', 'Supplier bills, VAT breakdown, and payment status'],
    returns: ['Purchase Returns', 'Defective fabric, shade mismatch, and trim returns'],
    payments: ['Payment Vouchers', 'Supplier settlements via bank, cheque, or BEFTN'],
  };
  const [title, subtitle] = titles[activeSub] || titles.orders;

  return (
    <div className="space-y-5">
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {activeSub === 'suppliers' && (
              <Button size="sm" onClick={() => setModalOpen('supplier')}>
                <Plus size={15} /> Add Supplier
              </Button>
            )}
            {activeSub === 'requisitions' && (
              <Button size="sm" onClick={() => setModalOpen('pr')}>
                <Plus size={15} /> New Requisition
              </Button>
            )}
            {activeSub === 'orders' && (
              <Button size="sm" onClick={() => setModalOpen('po')}>
                <Plus size={15} /> New Purchase Order
              </Button>
            )}
            {activeSub === 'payments' && (
              <Button size="sm" onClick={() => setModalOpen('payment')}>
                <Plus size={15} /> New Payment
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Active Suppliers" value={suppliers.length} sub="Local & overseas mills" tone="sky" />
        <KpiCard label="Open POs" value={openPos} sub="Awaiting delivery" tone="blue" />
        <KpiCard label="PO Value (Active)" value={fmtBDT(totalPoVal)} sub="Raw materials" tone="teal" />
        <KpiCard label="Supplier Payable" value={fmtBDT(totalPayable)} sub="Outstanding balance" tone="green" />
      </div>

      {activeSub === 'suppliers' && (
        <Card padding="p-0">
          <div className="p-4 border-b border-slate-100">
            <SearchInput value={search} onChange={setSearch} placeholder="Search suppliers or category..." className="sm:w-72" />
          </div>
          <DataTable
            columns={[
              { key: 'id', label: 'ID', nowrap: true },
              { key: 'name', label: 'Supplier Name', render: (r) => <div><div className="font-medium text-slate-900">{r.name}</div><div className="text-xs text-slate-500">{r.category}</div></div> },
              { key: 'contact', label: 'Contact', render: (r) => <div><div>{r.contact}</div><div className="text-xs text-slate-500">{r.phone}</div></div> },
              { key: 'country', label: 'Country', nowrap: true },
              { key: 'balance', label: 'Payable', align: 'right', render: (r) => <span className="font-medium">{fmtBDT(r.balance)}</span> },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={suppliers.filter((s) => !q || s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q))}
          />
        </Card>
      )}

      {activeSub === 'voucher-types' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Code', nowrap: true },
              { key: 'name', label: 'Voucher Type', render: (r) => <span className="font-medium text-slate-900">{r.name}</span> },
              { key: 'prefix', label: 'Prefix', nowrap: true },
              { key: 'numbering', label: 'Numbering', nowrap: true },
              { key: 'active', label: 'Status', render: (r) => <Badge>{r.active}</Badge> },
            ]}
            rows={VOUCHER_TYPES}
          />
        </Card>
      )}

      {activeSub === 'requisitions' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'PR No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'dept', label: 'Dept / Order', render: (r) => <div><div>{r.dept}</div><div className="text-xs text-slate-500">Order: {r.buyerOrder}</div></div> },
              { key: 'item', label: 'Raw Material' },
              { key: 'qty', label: 'Qty', align: 'right', nowrap: true, render: (r) => `${fmtNum(r.qty)} ${r.unit}` },
              { key: 'estAmount', label: 'Est. Cost', align: 'right', render: (r) => fmtBDT(r.estAmount) },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              {
                key: 'action',
                label: 'Action',
                align: 'right',
                render: (r) =>
                  r.status !== 'Converted' ? (
                    <Button size="xs" variant="secondary" onClick={() => convertPrToPo(r)}>
                      To PO <ArrowRight size={12} />
                    </Button>
                  ) : (
                    <span className="text-xs text-slate-400">Converted</span>
                  ),
              },
            ]}
            rows={purchaseReqs}
          />
        </Card>
      )}

      {activeSub === 'orders' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'PO No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'supplier', label: 'Supplier', render: (r) => <div><div className="font-medium text-slate-800">{r.supplier}</div><div className="text-xs text-slate-500">{r.item}</div></div> },
              { key: 'qty', label: 'Qty', align: 'right', nowrap: true, render: (r) => `${fmtNum(r.qty)} ${r.unit}` },
              { key: 'amount', label: 'Amount', align: 'right', render: (r) => <span className="font-medium">{fmtBDT(r.amount)}</span> },
              { key: 'deliveryDate', label: 'Expected', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              {
                key: 'action',
                label: 'Action',
                align: 'right',
                render: (r) =>
                  r.status !== 'Received' ? (
                    <Button size="xs" variant="secondary" onClick={() => receivePo(r)}>
                      <CheckCircle2 size={12} /> Receive GRN
                    </Button>
                  ) : (
                    <span className="text-xs text-slate-400">Logged</span>
                  ),
              },
            ]}
            rows={purchaseOrders}
          />
        </Card>
      )}

      {activeSub === 'grn' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'GRN No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'poRef', label: 'PO Ref', nowrap: true },
              { key: 'supplier', label: 'Supplier' },
              { key: 'item', label: 'Material' },
              { key: 'warehouse', label: 'Store' },
              { key: 'receivedQty', label: 'Received', align: 'right', nowrap: true, render: (r) => `${fmtNum(r.receivedQty)} ${r.unit}` },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={grns}
          />
        </Card>
      )}

      {activeSub === 'invoices' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Invoice', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'supplier', label: 'Supplier' },
              { key: 'poRef', label: 'PO Ref', nowrap: true },
              { key: 'subtotal', label: 'Subtotal', align: 'right', render: (r) => fmtBDT(r.subtotal) },
              { key: 'vat', label: 'VAT', align: 'right', render: (r) => fmtBDT(r.vat) },
              { key: 'total', label: 'Total', align: 'right', render: (r) => <span className="font-medium">{fmtBDT(r.total)}</span> },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={purchaseInvoices}
          />
        </Card>
      )}

      {activeSub === 'returns' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Return ID', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'supplier', label: 'Supplier' },
              { key: 'item', label: 'Item & Defect' },
              { key: 'qty', label: 'Qty', align: 'right', nowrap: true, render: (r) => `${fmtNum(r.qty)} ${r.unit}` },
              { key: 'amount', label: 'Credit Value', align: 'right', render: (r) => fmtBDT(r.amount) },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={purchaseReturns}
          />
        </Card>
      )}

      {activeSub === 'payments' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Voucher No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'supplier', label: 'Supplier' },
              { key: 'method', label: 'Method' },
              { key: 'ref', label: 'Reference', nowrap: true },
              { key: 'amount', label: 'Amount', align: 'right', render: (r) => <span className="font-semibold">{fmtBDT(r.amount)}</span> },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={supplierPayments}
          />
        </Card>
      )}

      {/* Modals */}
      <Modal
        open={modalOpen === 'supplier'}
        onClose={() => setModalOpen(null)}
        title="Add Supplier"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddSupplier}>Save Supplier</Button></>}
      >
        <form onSubmit={handleAddSupplier} className="space-y-3.5">
          <Input label="Supplier / Mill Name" required value={supForm.name} onChange={(e) => setSupForm({ ...supForm, name: e.target.value })} placeholder="e.g. Envoy Textiles Ltd." />
          <Select label="Category" value={supForm.category} onChange={(e) => setSupForm({ ...supForm, category: e.target.value })}>
            <option>Yarn & Knit Fabric</option>
            <option>Denim Fabric</option>
            <option>Zippers & Sliders</option>
            <option>Sewing Thread</option>
            <option>Woven Labels & Hangtags</option>
            <option>Export Cartons & Polybags</option>
          </Select>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Contact Person" value={supForm.contact} onChange={(e) => setSupForm({ ...supForm, contact: e.target.value })} />
            <Input label="Phone" value={supForm.phone} onChange={(e) => setSupForm({ ...supForm, phone: e.target.value })} />
          </div>
          <Input label="Country" value={supForm.country} onChange={(e) => setSupForm({ ...supForm, country: e.target.value })} />
        </form>
      </Modal>

      <Modal
        open={modalOpen === 'pr'}
        onClose={() => setModalOpen(null)}
        title="New Purchase Requisition"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddPR}>Submit PR</Button></>}
      >
        <form onSubmit={handleAddPR} className="space-y-3.5">
          <Input label="Raw Material Description" required value={prForm.item} onChange={(e) => setPrForm({ ...prForm, item: e.target.value })} placeholder="e.g. 2x2 Rib Collar Fabric (Navy)" />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Department" value={prForm.dept} onChange={(e) => setPrForm({ ...prForm, dept: e.target.value })}>
              <option>Merchandising</option><option>Cutting</option><option>Sewing Line A</option><option>Finishing & Packing</option>
            </Select>
            <Input label="Buyer Order Ref" value={prForm.buyerOrder} onChange={(e) => setPrForm({ ...prForm, buyerOrder: e.target.value })} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Input label="Qty" type="number" value={prForm.qty} onChange={(e) => setPrForm({ ...prForm, qty: e.target.value })} />
            <Select label="Unit" value={prForm.unit} onChange={(e) => setPrForm({ ...prForm, unit: e.target.value })}>
              <option>KG</option><option>YDS</option><option>MTR</option><option>PCS</option><option>Cone</option>
            </Select>
            <Input label="Est. BDT" type="number" value={prForm.estAmount} onChange={(e) => setPrForm({ ...prForm, estAmount: e.target.value })} />
          </div>
        </form>
      </Modal>

      <Modal
        open={modalOpen === 'po'}
        onClose={() => setModalOpen(null)}
        title="Create Purchase Order"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddPO}>Issue PO</Button></>}
      >
        <form onSubmit={handleAddPO} className="space-y-3.5">
          <Select label="Supplier" value={poForm.supplier} onChange={(e) => setPoForm({ ...poForm, supplier: e.target.value })}>
            {suppliers.map((s) => <option key={s.id}>{s.name}</option>)}
          </Select>
          <Input label="Item / Material" required value={poForm.item} onChange={(e) => setPoForm({ ...poForm, item: e.target.value })} placeholder="e.g. 100% Cotton Pique Fabric 220 GSM" />
          <div className="grid grid-cols-3 gap-3">
            <Input label="Qty" type="number" value={poForm.qty} onChange={(e) => setPoForm({ ...poForm, qty: e.target.value })} />
            <Select label="Unit" value={poForm.unit} onChange={(e) => setPoForm({ ...poForm, unit: e.target.value })}>
              <option>KG</option><option>YDS</option><option>MTR</option><option>PCS</option><option>Cone</option>
            </Select>
            <Input label="Amount (BDT)" type="number" value={poForm.amount} onChange={(e) => setPoForm({ ...poForm, amount: e.target.value })} />
          </div>
          <Input label="Expected Delivery" type="date" value={poForm.deliveryDate} onChange={(e) => setPoForm({ ...poForm, deliveryDate: e.target.value })} />
        </form>
      </Modal>

      <Modal
        open={modalOpen === 'payment'}
        onClose={() => setModalOpen(null)}
        title="New Supplier Payment Voucher"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddPayment}>Post Payment</Button></>}
      >
        <form onSubmit={handleAddPayment} className="space-y-3.5">
          <Select label="Supplier" value={payForm.supplier} onChange={(e) => setPayForm({ ...payForm, supplier: e.target.value })}>
            {suppliers.map((s) => <option key={s.id}>{s.name}</option>)}
          </Select>
          <Select label="Payment Method" value={payForm.method} onChange={(e) => setPayForm({ ...payForm, method: e.target.value })}>
            <option>Bank Transfer (DBBL)</option>
            <option>BEFTN (City Bank)</option>
            <option>Cheque (Brac Bank)</option>
            <option>Factory Cash</option>
          </Select>
          <Input label="Cheque / Transaction Ref" value={payForm.ref} onChange={(e) => setPayForm({ ...payForm, ref: e.target.value })} placeholder="e.g. BEF-91022" />
          <Input label="Amount (BDT)" type="number" required value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} />
        </form>
      </Modal>
    </div>
  );
}
