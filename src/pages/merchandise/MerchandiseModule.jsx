import React, { useState } from 'react';
import { Plus, CheckCircle2, ArrowRight, Scissors, Calculator, Layers, CalendarClock } from 'lucide-react';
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

const SAMPLE_FLOW = ['Proto', 'Fit Sample', 'PP Sample', 'Approved'];

export default function MerchandiseModule({ activeSub }) {
  const {
    styles,
    setStyles,
    costings,
    setCostings,
    samples,
    setSamples,
    tnaItems,
    setTnaItems,
    bookings,
    setBookings,
    customers,
    suppliers,
    notify,
    logAction,
  } = useErp();

  const [modalOpen, setModalOpen] = useState(null); // 'style' | 'costing' | 'booking'
  const [styleForm, setStyleForm] = useState({
    buyer: customers[0]?.name || '',
    styleName: '',
    season: 'SS-27',
    fabric: '100% Cotton Single Jersey 180 GSM',
    targetFob: '4.50',
    estQty: '15000',
    merchandiser: 'Nusrat Jahan',
  });
  const [costForm, setCostForm] = useState({
    styleName: '',
    buyer: customers[0]?.name || '',
    fabricCost: '2.10',
    trimCost: '0.45',
    cmCost: '0.95',
    washPrint: '0.30',
    commercial: '0.18',
    profitPct: '12',
    qty: '15000',
  });
  const [bookForm, setBookForm] = useState({
    orderRef: 'SO-2610',
    style: styles[0]?.styleName || '',
    item: '',
    requiredQty: '2500',
    unit: 'KG',
    supplier: suppliers[0]?.name || '',
    targetDate: '2026-12-28',
  });

  const calcFob = (c) => {
    const base =
      Number(c.fabricCost || 0) +
      Number(c.trimCost || 0) +
      Number(c.cmCost || 0) +
      Number(c.washPrint || 0) +
      Number(c.commercial || 0);
    return base * (1 + Number(c.profitPct || 0) / 100);
  };

  const liveFob = calcFob(costForm);

  const handleAddStyle = (e) => {
    e.preventDefault();
    if (!styleForm.styleName.trim()) return;
    const item = {
      id: `STY-${507 + styles.length}`,
      ...styleForm,
      targetFob: Number(styleForm.targetFob) || 4.5,
      estQty: Number(styleForm.estQty) || 10000,
      status: 'Inquiry',
    };
    setStyles((prev) => [item, ...prev]);
    logAction('Merchandise', `Added style ${item.id} — ${item.styleName}`);
    notify(`Style ${item.id} added`);
    setModalOpen(null);
  };

  const handleAddCosting = (e) => {
    e.preventDefault();
    if (!costForm.styleName.trim()) return;
    const item = {
      id: `CST-${205 + costings.length}`,
      styleId: `STY-NEW`,
      styleName: costForm.styleName,
      buyer: costForm.buyer,
      fabricCost: Number(costForm.fabricCost) || 0,
      trimCost: Number(costForm.trimCost) || 0,
      cmCost: Number(costForm.cmCost) || 0,
      washPrint: Number(costForm.washPrint) || 0,
      commercial: Number(costForm.commercial) || 0,
      profitPct: Number(costForm.profitPct) || 0,
      qty: Number(costForm.qty) || 10000,
      status: 'Pending',
    };
    setCostings((prev) => [item, ...prev]);
    logAction('Merchandise', `Created FOB costing ${item.id} (${fmtUSD(calcFob(item))}/pc)`);
    notify(`Costing sheet ${item.id} saved`);
    setModalOpen(null);
  };

  const advanceSample = (smp) => {
    const idx = SAMPLE_FLOW.indexOf(smp.status);
    const next = idx >= 0 && idx < SAMPLE_FLOW.length - 1 ? SAMPLE_FLOW[idx + 1] : 'Approved';
    setSamples((prev) =>
      prev.map((s) =>
        s.id === smp.id ? { ...s, stage: next, status: next, sentDate: '2026-12-19' } : s
      )
    );
    logAction('Merchandise', `Advanced sample ${smp.id} to ${next}`);
    notify(`Sample ${smp.id} → ${next}`);
  };

  const markTnaDone = (row) => {
    setTnaItems((prev) => prev.map((t) => (t.id === row.id ? { ...t, status: 'Done' } : t)));
    notify(`Milestone "${row.milestone}" marked Done`);
  };

  const handleAddBooking = (e) => {
    e.preventDefault();
    if (!bookForm.item.trim()) return;
    const item = {
      id: `BK-${704 + bookings.length}`,
      ...bookForm,
      requiredQty: Number(bookForm.requiredQty) || 1000,
      status: 'Booked',
    };
    setBookings((prev) => [item, ...prev]);
    logAction('Merchandise', `Created booking ${item.id} for ${item.item}`);
    notify(`Material booking ${item.id} created`);
    setModalOpen(null);
  };

  const titles = {
    styles: ['Style & Tech Pack', 'Buyer inquiries, garment specs, fabrics, and target FOB prices'],
    costing: ['FOB Costing Sheet', 'Pre-costing breakdown across fabric, trims, CM, wash & profit margin'],
    samples: ['Sample Tracking', 'Follow Proto, Fit, and PP sample approvals with buyers'],
    tna: ['TNA Calendar', 'Time & Action milestones from fabric booking to final shipment'],
    booking: ['Fabric & Trim Booking', 'Calculate and book raw materials linked to buyer orders'],
  };
  const [title, subtitle] = titles[activeSub] || titles.styles;

  const totalEstUnits = styles.reduce((s, x) => s + x.estQty, 0);
  const avgFob =
    costings.length > 0
      ? costings.reduce((s, c) => s + calcFob(c), 0) / costings.length
      : 0;

  return (
    <div className="space-y-5">
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {activeSub === 'styles' && (
              <Button size="sm" onClick={() => setModalOpen('style')}>
                <Plus size={15} /> Add Style
              </Button>
            )}
            {activeSub === 'costing' && (
              <Button size="sm" onClick={() => setModalOpen('costing')}>
                <Plus size={15} /> New Costing
              </Button>
            )}
            {activeSub === 'booking' && (
              <Button size="sm" onClick={() => setModalOpen('booking')}>
                <Plus size={15} /> New Booking
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Active Styles" value={styles.length} sub="SS-27 & AW-26" icon={Scissors} tone="sky" />
        <KpiCard label="Est. Pipeline Qty" value={`${fmtNum(totalEstUnits)} pcs`} sub="Across buyer styles" icon={Layers} tone="blue" />
        <KpiCard label="Avg. Costed FOB" value={fmtUSD(avgFob)} sub="Per piece (USD)" icon={Calculator} tone="green" />
        <KpiCard label="Pending Samples" value={samples.filter((s) => s.status !== 'Approved').length} sub="Awaiting approval" icon={CalendarClock} tone="teal" />
      </div>

      {activeSub === 'styles' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Style ID', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              {
                key: 'styleName',
                label: 'Style & Fabric',
                render: (r) => (
                  <div>
                    <div className="font-medium text-slate-900">{r.styleName}</div>
                    <div className="text-xs text-slate-500">{r.fabric}</div>
                  </div>
                ),
              },
              { key: 'buyer', label: 'Buyer' },
              { key: 'season', label: 'Season', nowrap: true, render: (r) => <Badge tone="info">{r.season}</Badge> },
              { key: 'estQty', label: 'Est. Qty', align: 'right', render: (r) => `${fmtNum(r.estQty)} pcs` },
              { key: 'targetFob', label: 'Target FOB', align: 'right', render: (r) => fmtUSD(r.targetFob) },
              { key: 'merchandiser', label: 'Owner', nowrap: true },
              { key: 'status', label: 'Stage', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={styles}
          />
        </Card>
      )}

      {activeSub === 'costing' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Sheet', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              { key: 'styleName', label: 'Style / Buyer', render: (r) => <div><div className="font-medium text-slate-900">{r.styleName}</div><div className="text-xs text-slate-500">{r.buyer} · {fmtNum(r.qty)} pcs</div></div> },
              { key: 'fabricCost', label: 'Fabric', align: 'right', render: (r) => fmtUSD(r.fabricCost) },
              { key: 'trimCost', label: 'Trims', align: 'right', render: (r) => fmtUSD(r.trimCost) },
              { key: 'cmCost', label: 'CM', align: 'right', render: (r) => fmtUSD(r.cmCost) },
              { key: 'washPrint', label: 'Wash/Print', align: 'right', render: (r) => fmtUSD(r.washPrint) },
              { key: 'profitPct', label: 'Margin', align: 'right', render: (r) => <span className="text-emerald-700 font-medium">{r.profitPct}%</span> },
              {
                key: 'fob',
                label: 'Final FOB',
                align: 'right',
                render: (r) => {
                  const f = calcFob(r);
                  return (
                    <div>
                      <div className="font-semibold text-slate-900">{fmtUSD(f)}</div>
                      <div className="text-[11px] text-slate-400">{fmtBDT(f * 119.5)}</div>
                    </div>
                  );
                },
              },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={costings}
          />
        </Card>
      )}

      {activeSub === 'samples' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Sample ID', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              { key: 'buyer', label: 'Buyer / Style', render: (r) => <div><div className="font-medium text-slate-900">{r.buyer}</div><div className="text-xs text-slate-500">{r.styleId}</div></div> },
              { key: 'stage', label: 'Stage', nowrap: true, render: (r) => <Badge tone="info">{r.stage}</Badge> },
              { key: 'dueDate', label: 'Due Date', nowrap: true },
              { key: 'feedback', label: 'Buyer Comment' },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              {
                key: 'action',
                label: 'Action',
                align: 'right',
                render: (r) =>
                  r.status !== 'Approved' ? (
                    <Button size="xs" variant="secondary" onClick={() => advanceSample(r)}>
                      Next <ArrowRight size={12} />
                    </Button>
                  ) : (
                    <span className="text-xs text-emerald-600 font-medium">Done</span>
                  ),
              },
            ]}
            rows={samples}
          />
        </Card>
      )}

      {activeSub === 'tna' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'orderRef', label: 'Order', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.orderRef}</span> },
              { key: 'buyer', label: 'Buyer' },
              { key: 'milestone', label: 'Milestone', render: (r) => <span className="font-medium text-slate-900">{r.milestone}</span> },
              { key: 'planDate', label: 'Plan Date', nowrap: true },
              { key: 'owner', label: 'Responsible', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              {
                key: 'action',
                label: 'Update',
                align: 'right',
                render: (r) =>
                  r.status !== 'Done' ? (
                    <Button size="xs" variant="secondary" onClick={() => markTnaDone(r)}>
                      <CheckCircle2 size={12} /> Done
                    </Button>
                  ) : (
                    <span className="text-xs text-emerald-600 font-medium">Completed</span>
                  ),
              },
            ]}
            rows={tnaItems}
          />
        </Card>
      )}

      {activeSub === 'booking' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Booking ID', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              { key: 'orderRef', label: 'Order Ref', nowrap: true },
              { key: 'style', label: 'Style' },
              { key: 'item', label: 'Booked Material' },
              { key: 'requiredQty', label: 'Qty', align: 'right', nowrap: true, render: (r) => `${fmtNum(r.requiredQty)} ${r.unit}` },
              { key: 'supplier', label: 'Supplier' },
              { key: 'targetDate', label: 'In-House Target', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={bookings}
          />
        </Card>
      )}

      {/* Modals */}
      <Modal
        open={modalOpen === 'style'}
        onClose={() => setModalOpen(null)}
        title="Add Buyer Style / Inquiry"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddStyle}>Save Style</Button></>}
      >
        <form onSubmit={handleAddStyle} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Select label="Buyer" value={styleForm.buyer} onChange={(e) => setStyleForm({ ...styleForm, buyer: e.target.value })}>
            {customers.map((c) => <option key={c.id}>{c.name}</option>)}
          </Select>
          <Input label="Season" value={styleForm.season} onChange={(e) => setStyleForm({ ...styleForm, season: e.target.value })} />
          <Input label="Style Name" required value={styleForm.styleName} onChange={(e) => setStyleForm({ ...styleForm, styleName: e.target.value })} placeholder="e.g. Women's Oversized Hoodie" className="sm:col-span-2" />
          <Input label="Fabric Spec" value={styleForm.fabric} onChange={(e) => setStyleForm({ ...styleForm, fabric: e.target.value })} className="sm:col-span-2" />
          <Input label="Target FOB (USD)" type="number" step="0.01" value={styleForm.targetFob} onChange={(e) => setStyleForm({ ...styleForm, targetFob: e.target.value })} />
          <Input label="Estimated Qty (PCS)" type="number" value={styleForm.estQty} onChange={(e) => setStyleForm({ ...styleForm, estQty: e.target.value })} />
        </form>
      </Modal>

      <Modal
        open={modalOpen === 'costing'}
        onClose={() => setModalOpen(null)}
        title="New Garment FOB Costing Sheet"
        subtitle="Real-time USD & BDT FOB calculation"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddCosting}>Save Costing</Button></>}
      >
        <form onSubmit={handleAddCosting} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Style Name" required value={costForm.styleName} onChange={(e) => setCostForm({ ...costForm, styleName: e.target.value })} placeholder="e.g. Classic Pique Polo" />
            <Select label="Buyer" value={costForm.buyer} onChange={(e) => setCostForm({ ...costForm, buyer: e.target.value })}>
              {customers.map((c) => <option key={c.id}>{c.name}</option>)}
            </Select>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Input label="Fabric ($/pc)" type="number" step="0.01" value={costForm.fabricCost} onChange={(e) => setCostForm({ ...costForm, fabricCost: e.target.value })} />
            <Input label="Trims ($/pc)" type="number" step="0.01" value={costForm.trimCost} onChange={(e) => setCostForm({ ...costForm, trimCost: e.target.value })} />
            <Input label="CM Cost ($/pc)" type="number" step="0.01" value={costForm.cmCost} onChange={(e) => setCostForm({ ...costForm, cmCost: e.target.value })} />
            <Input label="Wash / Print ($)" type="number" step="0.01" value={costForm.washPrint} onChange={(e) => setCostForm({ ...costForm, washPrint: e.target.value })} />
            <Input label="Commercial ($)" type="number" step="0.01" value={costForm.commercial} onChange={(e) => setCostForm({ ...costForm, commercial: e.target.value })} />
            <Input label="Profit Margin (%)" type="number" value={costForm.profitPct} onChange={(e) => setCostForm({ ...costForm, profitPct: e.target.value })} />
          </div>
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-sky-50 to-emerald-50 border border-sky-100 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">Calculated FOB / pc</div>
              <div className="text-xs text-slate-500">Order Qty: {fmtNum(costForm.qty)} pcs</div>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold text-slate-900 tabular-nums">{fmtUSD(liveFob)}</div>
              <div className="text-xs font-medium text-emerald-700 tabular-nums">{fmtBDT(liveFob * 119.5)}</div>
            </div>
          </div>
        </form>
      </Modal>

      <Modal
        open={modalOpen === 'booking'}
        onClose={() => setModalOpen(null)}
        title="New Fabric / Trim Booking"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddBooking}>Confirm Booking</Button></>}
      >
        <form onSubmit={handleAddBooking} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Order Ref" value={bookForm.orderRef} onChange={(e) => setBookForm({ ...bookForm, orderRef: e.target.value })} />
            <Input label="Target In-house Date" type="date" value={bookForm.targetDate} onChange={(e) => setBookForm({ ...bookForm, targetDate: e.target.value })} />
          </div>
          <Input label="Style" value={bookForm.style} onChange={(e) => setBookForm({ ...bookForm, style: e.target.value })} />
          <Input label="Material to Book" required value={bookForm.item} onChange={(e) => setBookForm({ ...bookForm, item: e.target.value })} placeholder="e.g. 2x2 Rib Collar Fabric (Navy)" />
          <div className="grid grid-cols-3 gap-3">
            <Input label="Qty" type="number" value={bookForm.requiredQty} onChange={(e) => setBookForm({ ...bookForm, requiredQty: e.target.value })} />
            <Select label="Unit" value={bookForm.unit} onChange={(e) => setBookForm({ ...bookForm, unit: e.target.value })}>
              <option>KG</option><option>YDS</option><option>MTR</option><option>PCS</option>
            </Select>
            <Select label="Supplier" value={bookForm.supplier} onChange={(e) => setBookForm({ ...bookForm, supplier: e.target.value })}>
              {suppliers.map((s) => <option key={s.id}>{s.name}</option>)}
            </Select>
          </div>
        </form>
      </Modal>
    </div>
  );
}
