import React, { useState, useMemo } from 'react';
import { Plus, ArrowRightLeft } from 'lucide-react';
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

export default function InventoryModule({ activeSub }) {
  const {
    products,
    setProducts,
    categories,
    warehouses,
    stockTransfers,
    setStockTransfers,
    stockLedger,
    setStockLedger,
    notify,
    logAction,
  } = useErp();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(null); // 'product' | 'transfer'
  const [prodForm, setProdForm] = useState({
    sku: '',
    name: '',
    category: 'Knit Fabrics',
    type: 'Raw Material',
    unit: 'KG',
    stock: '',
    reorder: '',
    unitPrice: '',
    warehouse: warehouses[0]?.name || 'Main Fabric Godown',
  });
  const [trfForm, setTrfForm] = useState({
    item: products[0]?.name || '',
    qty: '',
    from: 'Main Fabric Godown',
    to: 'Cutting Floor (Unit-1)',
  });

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return products.filter((p) => {
      if (typeFilter !== 'All' && p.type !== typeFilter) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    });
  }, [products, search, typeFilter]);

  const rawValue = products.filter((p) => p.type === 'Raw Material').reduce((s, p) => s + p.stock * p.unitPrice, 0);
  const fgValue = products.filter((p) => p.type === 'Finished Goods').reduce((s, p) => s + p.stock * p.unitPrice, 0);
  const lowCount = products.filter((p) => p.stock <= p.reorder).length;

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!prodForm.name.trim()) return;
    const item = {
      id: `PRD-${Date.now()}`,
      sku: prodForm.sku || `SKU-${Math.floor(100 + Math.random() * 899)}`,
      name: prodForm.name.trim(),
      category: prodForm.category,
      type: prodForm.type,
      unit: prodForm.unit,
      stock: Number(prodForm.stock) || 0,
      reorder: Number(prodForm.reorder) || 100,
      unitPrice: Number(prodForm.unitPrice) || 0,
      warehouse: prodForm.warehouse,
    };
    setProducts((prev) => [item, ...prev]);
    logAction('Inventory', `Added item ${item.name} (${item.sku})`);
    notify(`Added ${item.name} to inventory`);
    setModalOpen(null);
  };

  const handleTransfer = (e) => {
    e.preventDefault();
    const prod = products.find((p) => p.name === trfForm.item);
    const qty = Number(trfForm.qty) || 0;
    if (!prod || qty <= 0) return;
    const trf = {
      id: `STR-${304 + stockTransfers.length}`,
      date: '2026-12-19',
      item: prod.name,
      qty,
      unit: prod.unit,
      from: trfForm.from,
      to: trfForm.to,
      status: 'Completed',
    };
    setStockTransfers((prev) => [trf, ...prev]);
    setStockLedger((prev) => [
      { id: `SL-${Date.now()}`, date: '2026-12-19', ref: trf.id, item: prod.name, type: 'OUT', qty, balance: Math.max(0, prod.stock - qty), warehouse: trfForm.from },
      ...prev,
    ]);
    logAction('Inventory', `Transferred ${qty} ${prod.unit} of ${prod.name}`);
    notify(`Stock transfer ${trf.id} completed`);
    setModalOpen(null);
  };

  const titles = {
    products: ['Products Catalog', 'Raw materials (fabric, yarn, trims, packing) and finished garments'],
    categories: ['Categories', 'Material groups for store valuation and reporting'],
    warehouses: ['Warehouses & Godowns', 'Storage capacity and live utilization across factory units'],
    stock: ['Current Stock', 'Live inventory levels with automatic reorder alerts'],
    transfers: ['Stock Transfers', 'Inter-warehouse and store-to-floor material issues'],
    'opening-stock': ['Opening Stock', 'Fiscal year opening balances by SKU and store'],
    ledger: ['Stock Ledger', 'Chronological IN/OUT movement history'],
    'movement-report': ['Movement Report', 'Summary of material consumption and finished dispatches'],
  };
  const [title, subtitle] = titles[activeSub] || titles.stock;

  return (
    <div className="space-y-5">
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {(activeSub === 'products' || activeSub === 'stock') && (
              <Button size="sm" onClick={() => setModalOpen('product')}>
                <Plus size={15} /> Add Item
              </Button>
            )}
            <Button size="sm" variant="secondary" onClick={() => setModalOpen('transfer')}>
              <ArrowRightLeft size={15} /> Transfer Stock
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Total SKUs" value={products.length} sub="Raw + Finished goods" tone="sky" />
        <KpiCard label="Raw Material Value" value={fmtBDT(rawValue)} sub="Fabric, yarn & trims" tone="blue" />
        <KpiCard label="Finished Goods Value" value={fmtBDT(fgValue)} sub="Ready for dispatch" tone="green" />
        <KpiCard label="Low Stock Alerts" value={lowCount} sub="At or below reorder" tone="teal" />
      </div>

      {(activeSub === 'products' || activeSub === 'stock' || activeSub === 'opening-stock') && (
        <Card padding="p-0">
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <SearchInput value={search} onChange={setSearch} placeholder="Search SKU, fabric, garment..." className="sm:w-72" />
            <div className="inline-flex bg-slate-100 rounded-lg p-0.5 self-start">
              {['All', 'Raw Material', 'Finished Goods'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer transition ${
                    typeFilter === t ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <DataTable
            columns={[
              { key: 'sku', label: 'SKU', nowrap: true, render: (r) => <span className="font-mono text-xs text-slate-500">{r.sku}</span> },
              { key: 'name', label: 'Item Name', render: (r) => <div><div className="font-medium text-slate-900">{r.name}</div><div className="text-xs text-slate-500">{r.category} · {r.warehouse}</div></div> },
              { key: 'type', label: 'Type', render: (r) => <Badge tone={r.type === 'Finished Goods' ? 'info' : 'neutral'}>{r.type}</Badge> },
              { key: 'stock', label: 'On Hand', align: 'right', nowrap: true, render: (r) => <span className="font-semibold text-slate-900">{fmtNum(r.stock)} {r.unit}</span> },
              { key: 'unitPrice', label: 'Unit Rate', align: 'right', render: (r) => fmtBDT(r.unitPrice) },
              { key: 'val', label: 'Stock Value', align: 'right', render: (r) => fmtBDT(r.stock * r.unitPrice) },
              { key: 'status', label: 'Status', render: (r) => <Badge tone={r.stock <= r.reorder ? 'warning' : 'success'}>{r.stock <= r.reorder ? 'Low Stock' : 'In Stock'}</Badge> },
            ]}
            rows={filtered}
          />
        </Card>
      )}

      {activeSub === 'categories' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.name).length;
            const value = products.filter((p) => p.category === c.name).reduce((s, p) => s + p.stock * p.unitPrice, 0);
            return (
              <Card key={c.id}>
                <div className="flex items-center justify-between mb-2">
                  <Badge tone={c.group === 'Finished Goods' ? 'info' : 'neutral'}>{c.group}</Badge>
                  <span className="text-xs text-slate-400">{count} SKUs</span>
                </div>
                <h3 className="text-base font-semibold text-slate-900">{c.name}</h3>
                <div className="text-sm font-medium text-slate-600 mt-2 tabular-nums">
                  Valuation: {fmtBDT(value)}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {activeSub === 'warehouses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {warehouses.map((w) => (
            <Card key={w.id}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{w.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{w.location}</p>
                </div>
                <Badge tone="neutral">{w.type}</Badge>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-slate-600 mb-1.5">
                  <span>Capacity: {w.capacity}</span>
                  <span className="font-semibold text-slate-900">{w.utilization}% used</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full" style={{ width: `${w.utilization}%` }} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeSub === 'transfers' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Transfer ID', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'item', label: 'Material' },
              { key: 'qty', label: 'Qty', align: 'right', nowrap: true, render: (r) => `${fmtNum(r.qty)} ${r.unit}` },
              { key: 'from', label: 'From' },
              { key: 'to', label: 'To' },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={stockTransfers}
          />
        </Card>
      )}

      {(activeSub === 'ledger' || activeSub === 'movement-report') && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'ref', label: 'Ref No', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.ref}</span> },
              { key: 'item', label: 'Item' },
              { key: 'warehouse', label: 'Warehouse' },
              { key: 'type', label: 'Direction', render: (r) => <Badge tone={r.type === 'IN' ? 'success' : 'warning'}>{r.type}</Badge> },
              { key: 'qty', label: 'Qty', align: 'right', render: (r) => fmtNum(r.qty) },
              { key: 'balance', label: 'Balance', align: 'right', render: (r) => <span className="font-semibold">{fmtNum(r.balance)}</span> },
            ]}
            rows={stockLedger}
          />
        </Card>
      )}

      {/* Add Product Modal */}
      <Modal
        open={modalOpen === 'product'}
        onClose={() => setModalOpen(null)}
        title="Add Inventory Item"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddProduct}>Save Item</Button></>}
      >
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input label="SKU" value={prodForm.sku} onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })} placeholder="e.g. FAB-PIQ-220" />
          <Select label="Type" value={prodForm.type} onChange={(e) => setProdForm({ ...prodForm, type: e.target.value })}>
            <option>Raw Material</option><option>Finished Goods</option>
          </Select>
          <Input label="Item Name" required value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} placeholder="e.g. Pique Knit Fabric 220 GSM" className="sm:col-span-2" />
          <Select label="Category" value={prodForm.category} onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}>
            {categories.map((c) => <option key={c.id}>{c.name}</option>)}
          </Select>
          <Select label="Unit" value={prodForm.unit} onChange={(e) => setProdForm({ ...prodForm, unit: e.target.value })}>
            <option>KG</option><option>YDS</option><option>MTR</option><option>PCS</option><option>Cone</option><option>Gross</option><option>SET</option>
          </Select>
          <Input label="Opening Stock" type="number" value={prodForm.stock} onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })} />
          <Input label="Reorder Level" type="number" value={prodForm.reorder} onChange={(e) => setProdForm({ ...prodForm, reorder: e.target.value })} />
          <Input label="Unit Rate (BDT)" type="number" value={prodForm.unitPrice} onChange={(e) => setProdForm({ ...prodForm, unitPrice: e.target.value })} />
          <Select label="Warehouse" value={prodForm.warehouse} onChange={(e) => setProdForm({ ...prodForm, warehouse: e.target.value })}>
            {warehouses.map((w) => <option key={w.id}>{w.name}</option>)}
          </Select>
        </form>
      </Modal>

      {/* Transfer Stock Modal */}
      <Modal
        open={modalOpen === 'transfer'}
        onClose={() => setModalOpen(null)}
        title="Transfer Stock"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleTransfer}>Confirm Transfer</Button></>}
      >
        <form onSubmit={handleTransfer} className="space-y-3.5">
          <Select label="Item" value={trfForm.item} onChange={(e) => setTrfForm({ ...trfForm, item: e.target.value })}>
            {products.map((p) => <option key={p.id}>{p.name}</option>)}
          </Select>
          <Input label="Transfer Quantity" type="number" required value={trfForm.qty} onChange={(e) => setTrfForm({ ...trfForm, qty: e.target.value })} placeholder="250" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="From Store" value={trfForm.from} onChange={(e) => setTrfForm({ ...trfForm, from: e.target.value })} />
            <Input label="To Floor / Store" value={trfForm.to} onChange={(e) => setTrfForm({ ...trfForm, to: e.target.value })} />
          </div>
        </form>
      </Modal>
    </div>
  );
}
