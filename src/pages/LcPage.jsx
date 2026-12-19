import React, { useState } from 'react';
import { Plus, Ship } from 'lucide-react';
import { useErp } from '../context/ErpContext';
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
  fmtUSD,
  fmtBDT,
} from '../components/ui/Primitives';

export default function LcPage() {
  const { lcs, setLcs, suppliers, notify, logAction } = useErp();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({
    lcType: 'Back-to-Back (Import)',
    bank: 'City Bank PLC — Gulshan Br.',
    supplier: suppliers[4]?.name || 'Zhejiang Rongsheng Textile',
    item: '',
    hsCode: '5209.42.00',
    masterLc: 'EXP-HM-2026-881',
    amountUsd: '',
    port: 'Chattogram Sea Port',
    shipmentDate: '2027-01-18',
    expiryDate: '2027-02-28',
  });

  const totalUsd = lcs.reduce((s, l) => s + l.amountUsd, 0);
  const openCount = lcs.filter((l) => l.status === 'Open' || l.status === 'In Transit').length;

  const handleOpenLc = (e) => {
    e.preventDefault();
    if (!form.item.trim() || !form.amountUsd) return;
    const newLc = {
      id: `LC-2026-0${426 + lcs.length}`,
      ...form,
      amountUsd: Number(form.amountUsd),
      exchangeRate: 119.5,
      openDate: '2026-12-19',
      status: 'Open',
    };
    setLcs((prev) => [newLc, ...prev]);
    logAction('Letters of Credit', `Opened ${newLc.id} for ${fmtUSD(newLc.amountUsd)}`);
    notify(`LC ${newLc.id} opened successfully`);
    setModalOpen(false);
    setForm({ ...form, item: '', amountUsd: '' });
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Letters of Credit (LC)"
        subtitle="Back-to-Back, Sight, and Local LCs linked to master export orders"
        actions={
          <Button size="sm" onClick={() => setModalOpen(true)}>
            <Plus size={15} /> Open New LC
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Total LCs" value={lcs.length} sub="Import & Local B2B" icon={Ship} />
        <KpiCard label="Active / In Transit" value={openCount} sub="Tracking shipment" />
        <KpiCard label="Total Exposure (USD)" value={fmtUSD(totalUsd, 0)} sub="@ ৳119.50 / USD" />
        <KpiCard label="Total Exposure (BDT)" value={fmtBDT(totalUsd * 119.5)} sub="Approx. equivalent" />
      </div>

      <Card padding="p-0">
        <DataTable
          onRowClick={(row) => setSelected(row)}
          columns={[
            {
              key: 'id',
              label: 'LC Number',
              nowrap: true,
              render: (r) => (
                <div>
                  <div className="font-semibold text-slate-900">{r.id}</div>
                  <div className="text-[11px] text-slate-500">{r.lcType}</div>
                </div>
              ),
            },
            {
              key: 'supplier',
              label: 'Beneficiary & Goods',
              render: (r) => (
                <div>
                  <div className="font-medium text-slate-800">{r.supplier}</div>
                  <div className="text-xs text-slate-500">{r.item}</div>
                </div>
              ),
            },
            { key: 'bank', label: 'Issuing Bank' },
            { key: 'masterLc', label: 'Master LC', nowrap: true },
            {
              key: 'amountUsd',
              label: 'Value',
              align: 'right',
              nowrap: true,
              render: (r) => (
                <div>
                  <div className="font-semibold text-slate-900">{fmtUSD(r.amountUsd, 0)}</div>
                  <div className="text-[11px] text-slate-400">{fmtBDT(r.amountUsd * r.exchangeRate)}</div>
                </div>
              ),
            },
            { key: 'shipmentDate', label: 'Ship Deadline', nowrap: true },
            { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
          ]}
          rows={lcs}
        />
      </Card>

      {/* Open LC Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Open Import / Back-to-Back LC"
        maxWidth="max-w-xl"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={handleOpenLc}>Open LC</Button></>}
      >
        <form onSubmit={handleOpenLc} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Select label="LC Type" value={form.lcType} onChange={(e) => setForm({ ...form, lcType: e.target.value })}>
            <option>Back-to-Back (Import)</option>
            <option>Local B2B LC</option>
            <option>Sight LC (Import)</option>
          </Select>
          <Input label="Issuing Bank" value={form.bank} onChange={(e) => setForm({ ...form, bank: e.target.value })} />
          <Select label="Supplier / Beneficiary" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })}>
            {suppliers.map((s) => <option key={s.id}>{s.name}</option>)}
          </Select>
          <Input label="Master Export LC Ref" value={form.masterLc} onChange={(e) => setForm({ ...form, masterLc: e.target.value })} />
          <Input label="Goods Description" required value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} placeholder="e.g. Stretch Twill Fabric (15,000 yds)" className="sm:col-span-2" />
          <Input label="HS Code" value={form.hsCode} onChange={(e) => setForm({ ...form, hsCode: e.target.value })} />
          <Input label="LC Value (USD)" type="number" required value={form.amountUsd} onChange={(e) => setForm({ ...form, amountUsd: e.target.value })} placeholder="35000" />
          <Input label="Port of Entry" value={form.port} onChange={(e) => setForm({ ...form, port: e.target.value })} className="sm:col-span-2" />
          <Input label="Latest Shipment Date" type="date" value={form.shipmentDate} onChange={(e) => setForm({ ...form, shipmentDate: e.target.value })} />
          <Input label="LC Expiry Date" type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} />
        </form>
      </Modal>

      {/* LC Details Modal */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.id} — ${selected.lcType}` : ''}
        subtitle={selected?.bank}
        footer={
          selected && selected.status !== 'Settled' ? (
            <>
              <Button variant="secondary" onClick={() => setSelected(null)}>Close</Button>
              <Button
                onClick={() => {
                  setLcs((prev) => prev.map((l) => (l.id === selected.id ? { ...l, status: 'Settled' } : l)));
                  notify(`${selected.id} marked as Settled`);
                  setSelected(null);
                }}
              >
                Mark Settled
              </Button>
            </>
          ) : (
            <Button variant="secondary" onClick={() => setSelected(null)}>Close</Button>
          )
        }
      >
        {selected && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              ['Beneficiary', selected.supplier],
              ['Master Export LC', selected.masterLc],
              ['Goods', selected.item],
              ['HS Code', selected.hsCode],
              ['Value (USD)', fmtUSD(selected.amountUsd)],
              ['Value (BDT)', fmtBDT(selected.amountUsd * selected.exchangeRate)],
              ['Port', selected.port],
              ['Open Date', selected.openDate],
              ['Shipment Deadline', selected.shipmentDate],
              ['Expiry Date', selected.expiryDate],
            ].map(([k, v]) => (
              <div key={k} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <div className="text-[11px] text-slate-500">{k}</div>
                <div className="font-medium text-slate-900 mt-0.5">{v}</div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
