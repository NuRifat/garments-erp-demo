import React, { useState } from 'react';
import {
  Plus,
  ArrowRight,
  Factory,
  Scissors,
  ShieldCheck,
  PackageCheck,
  Check,
  Gauge,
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
  RecordDetailModal,
  fmtNum,
} from '../../components/ui/Primitives';

const PROD_STAGES = ['Cutting', 'Sewing', 'Washing', 'QC', 'Finishing', 'Packing', 'Completed'];

function StageStrip({ stage }) {
  const at = PROD_STAGES.indexOf(stage);
  return (
    <ol className="flex items-center overflow-x-auto py-1">
      {PROD_STAGES.map((st, i) => {
        const done = i < at || stage === 'Completed';
        const current = i === at && stage !== 'Completed';
        const lit = done || current;
        return (
          <li key={st} className="flex-1 min-w-[60px] relative text-center">
            {i > 0 && (
              <span
                className={`absolute top-2.5 right-1/2 w-full h-0.5 ${
                  lit ? 'bg-sky-500' : 'bg-slate-200'
                }`}
              />
            )}
            <span
              className={`relative z-10 inline-flex items-center justify-center w-5 h-5 rounded-full text-[9px] font-bold border-2 ${
                done
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : current
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'bg-white border-slate-200 text-slate-400'
              }`}
            >
              {done ? <Check size={10} strokeWidth={3} /> : i + 1}
            </span>
            <div
              className={`text-[10px] mt-1 whitespace-nowrap ${
                current ? 'font-semibold text-sky-700' : done ? 'font-medium text-emerald-700' : 'text-slate-400'
              }`}
            >
              {st}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function ProductionModule({ activeSub = 'overview' }) {
  const {
    productionBatches,
    setProductionBatches,
    cuttingLogs,
    setCuttingLogs,
    sewingLines,
    qcLogs,
    setQcLogs,
    finishingLogs,
    customers,
    notify,
    logAction,
  } = useErp();

  const [modalOpen, setModalOpen] = useState(null); // 'batch' | 'cutting' | 'qc'
  const [selectedBatch, setSelectedBatch] = useState(null);

  const [batchForm, setBatchForm] = useState({
    orderRef: 'SO-2615',
    buyer: customers[0]?.name || '',
    style: '',
    line: 'Sewing Line A',
    targetQty: '10000',
    supervisor: 'Kamrul Hasan',
    dueDate: '2027-01-25',
  });

  const [cutForm, setCutForm] = useState({
    batchId: productionBatches[0]?.id || '',
    fabricIssued: '1,200 KG',
    markerRatio: '1:2:2:1 (S–XL)',
    layCount: '40',
    cutQty: '2400',
    wastagePct: '2.9',
  });

  const [qcForm, setQcForm] = useState({
    batchId: productionBatches[0]?.id || '',
    stage: 'Inline Sewing QC',
    inspected: '300',
    passed: '290',
    rework: '8',
    rejected: '2',
  });

  const advanceBatch = (batch) => {
    const idx = PROD_STAGES.indexOf(batch.stage);
    if (idx < 0 || idx >= PROD_STAGES.length - 1) return;
    const next = PROD_STAGES[idx + 1];
    setProductionBatches((prev) =>
      prev.map((b) =>
        b.id === batch.id
          ? {
              ...b,
              stage: next,
              status: next,
              completedQty: next === 'Completed' ? b.targetQty : b.completedQty,
            }
          : b
      )
    );
    logAction('Production', `Moved batch ${batch.id} to ${next}`);
    notify(`${batch.id} → ${next}`);
  };

  const handleAddBatch = (e) => {
    e.preventDefault();
    if (!batchForm.style.trim()) return;
    const b = {
      id: `PRD-${2606 + productionBatches.length}`,
      ...batchForm,
      targetQty: Number(batchForm.targetQty) || 5000,
      completedQty: 0,
      stage: 'Cutting',
      startDate: '2026-12-19',
      efficiencyPct: 75,
      status: 'Cutting',
    };
    setProductionBatches((prev) => [b, ...prev]);
    logAction('Production', `Started batch ${b.id} (${b.style})`);
    notify(`Batch ${b.id} added to Cutting`);
    setModalOpen(null);
  };

  const handleAddCut = (e) => {
    e.preventDefault();
    const batch = productionBatches.find((b) => b.id === cutForm.batchId);
    const row = {
      id: `CUT-${404 + cuttingLogs.length}`,
      date: '2026-12-19',
      batchId: cutForm.batchId,
      style: batch?.style || 'Garment Style',
      fabricIssued: cutForm.fabricIssued,
      markerRatio: cutForm.markerRatio,
      layCount: Number(cutForm.layCount) || 0,
      cutQty: Number(cutForm.cutQty) || 0,
      wastagePct: Number(cutForm.wastagePct) || 0,
      master: 'Rafiqul Islam',
      status: 'Completed',
    };
    setCuttingLogs((prev) => [row, ...prev]);
    logAction('Production', `Logged cutting ${row.id} (${row.cutQty} pcs)`);
    notify(`Cutting log ${row.id} saved`);
    setModalOpen(null);
  };

  const handleAddQc = (e) => {
    e.preventDefault();
    const inspected = Number(qcForm.inspected) || 1;
    const passed = Number(qcForm.passed) || 0;
    const rework = Number(qcForm.rework) || 0;
    const rejected = Number(qcForm.rejected) || 0;
    const defectRatePct = Number((((rework + rejected) / inspected) * 100).toFixed(1));
    const row = {
      id: `QC-${804 + qcLogs.length}`,
      date: '2026-12-19',
      batchId: qcForm.batchId,
      stage: qcForm.stage,
      inspected,
      passed,
      rework,
      rejected,
      defectRatePct,
      inspector: 'Sadia Afrin',
      status: defectRatePct <= 5 ? 'Passed' : 'Rework',
    };
    setQcLogs((prev) => [row, ...prev]);
    logAction('Production', `Recorded QC ${row.id} (${row.status})`);
    notify(`QC inspection ${row.id} recorded`);
    setModalOpen(null);
  };

  const totalTarget = productionBatches.reduce((s, b) => s + b.targetQty, 0);
  const totalDone = productionBatches.reduce((s, b) => s + b.completedQty, 0);
  const avgEff = Math.round(
    sewingLines.reduce((s, l) => s + l.efficiencyPct, 0) / sewingLines.length
  );
  const totalCartons = finishingLogs.reduce((s, f) => s + f.cartonsPacked, 0);

  const lineChartData = sewingLines.map((l) => ({
    name: l.line.replace('Sewing ', ''),
    target: l.dailyTarget,
    output: l.dailyOutput,
  }));

  const titles = {
    overview: ['Production Floor', 'Full RMG production lifecycle from Cutting to Packing & Dispatch'],
    cutting: ['Cutting Floor', 'Fabric lay counts, marker ratios, cut quantities, and wastage %'],
    sewing: ['Sewing Lines', 'Live line targets, daily output, operator counts, and efficiency %'],
    qc: ['Quality Control (QC)', 'Inline and Final AQL 2.5 inspections with pass/rework tracking'],
    finishing: ['Finishing & Packing', 'Ironing, polybagging, carton counts, and shipment readiness'],
  };
  const [title, subtitle] = titles[activeSub] || titles.overview;

  return (
    <div className="space-y-5">
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {activeSub === 'cutting' && (
              <Button size="sm" variant="accent" onClick={() => setModalOpen('cutting')}>
                <Plus size={15} /> Log Cutting
              </Button>
            )}
            {activeSub === 'qc' && (
              <Button size="sm" variant="accent" onClick={() => setModalOpen('qc')}>
                <Plus size={15} /> Log QC Check
              </Button>
            )}
            <Button size="sm" onClick={() => setModalOpen('batch')}>
              <Plus size={15} /> New Batch
            </Button>
          </>
        }
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Active Batches" value={productionBatches.length} sub="Cutting to Packing" icon={Factory} tone="sky" />
        <KpiCard label="Output Progress" value={`${fmtNum(totalDone)} pcs`} sub={`Target: ${fmtNum(totalTarget)} pcs`} icon={Scissors} tone="blue" />
        <KpiCard label="Avg. Line Efficiency" value={`${avgEff}%`} sub="4 sewing lines" icon={Gauge} tone="green" />
        <KpiCard label="Cartons Packed" value={fmtNum(totalCartons)} sub="Ready for dispatch" icon={PackageCheck} tone="teal" />
      </div>

      {/* Overview */}
      {activeSub === 'overview' && (
        <div className="space-y-4">
          <div className="space-y-3">
            {productionBatches.map((b) => {
              const pct = b.targetQty > 0 ? Math.min(100, Math.round((b.completedQty / b.targetQty) * 100)) : 0;
              const idx = PROD_STAGES.indexOf(b.stage);
              const canNext = idx >= 0 && idx < PROD_STAGES.length - 1;
              return (
                <Card
                  key={b.id}
                  className="space-y-3 hover:border-sky-300 transition cursor-pointer"
                >
                  <div
                    className="flex flex-col md:flex-row md:items-start md:justify-between gap-3"
                    onClick={() => setSelectedBatch(b)}
                  >
                    <div>
                      <div className="flex items-center flex-wrap gap-2">
                        <span className="text-base font-bold text-slate-900">{b.id}</span>
                        <Badge tone="info">{b.orderRef}</Badge>
                        <Badge>{b.stage}</Badge>
                        <span className="text-xs text-slate-500">{b.line}</span>
                      </div>
                      <div className="text-sm font-medium text-slate-800 mt-1">
                        {b.style} <span className="text-slate-400">·</span>{' '}
                        <span className="text-slate-500 font-normal">{b.buyer}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <Button size="xs" variant="secondary" onClick={() => setSelectedBatch(b)}>
                        Details
                      </Button>
                      {canNext && (
                        <Button size="xs" variant="accent" onClick={() => advanceBatch(b)}>
                          {PROD_STAGES[idx + 1]} <ArrowRight size={12} />
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="px-2 py-1.5 rounded-xl bg-sky-50/45 border border-sky-100/80">
                    <StageStrip stage={b.stage} />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
                    <div>
                      <span className="text-slate-500">Supervisor</span>
                      <div className="font-semibold text-slate-900">{b.supervisor}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Efficiency</span>
                      <div className="font-semibold text-emerald-700 tabular-nums">{b.efficiencyPct}%</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Due Date</span>
                      <div className="font-semibold text-slate-900">{b.dueDate}</div>
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-500">
                        <span>Progress</span>
                        <span className="font-semibold text-sky-700 tabular-nums">{pct}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-100 mt-1 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Cutting */}
      {activeSub === 'cutting' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Cut ID', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'batchId', label: 'Batch & Style', render: (r) => <div><div className="font-medium text-slate-900">{r.style}</div><div className="text-xs text-slate-500">{r.batchId}</div></div> },
              { key: 'fabricIssued', label: 'Fabric Issued', nowrap: true },
              { key: 'markerRatio', label: 'Marker Ratio', nowrap: true },
              { key: 'layCount', label: 'Lays', align: 'right' },
              { key: 'cutQty', label: 'Cut Qty', align: 'right', render: (r) => <span className="font-semibold">{fmtNum(r.cutQty)} pcs</span> },
              { key: 'wastagePct', label: 'Wastage', align: 'right', render: (r) => <Badge tone={r.wastagePct > 3.2 ? 'warning' : 'success'}>{r.wastagePct}%</Badge> },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={cuttingLogs}
          />
        </Card>
      )}

      {/* Sewing Lines */}
      {activeSub === 'sewing' && (
        <div className="space-y-4">
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Daily Target vs. Actual Output (PCS)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={lineChartData} margin={{ top: 5, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0f2fe" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #bae6fd', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="target" name="Daily Target" fill="#bae6fd" radius={[4, 4, 0, 0]} maxBarSize={32} />
                  <Bar dataKey="output" name="Actual Output" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card padding="p-0">
            <DataTable
              columns={[
                { key: 'line', label: 'Line', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.line}</span> },
                { key: 'style', label: 'Running Style' },
                { key: 'operators', label: 'Operators', align: 'right' },
                { key: 'dailyTarget', label: 'Daily Target', align: 'right', render: (r) => fmtNum(r.dailyTarget) },
                { key: 'dailyOutput', label: 'Output', align: 'right', render: (r) => <span className="font-semibold text-slate-900">{fmtNum(r.dailyOutput)}</span> },
                { key: 'efficiencyPct', label: 'Efficiency', align: 'right', render: (r) => <Badge tone={r.efficiencyPct >= 80 ? 'success' : 'warning'}>{r.efficiencyPct}%</Badge> },
                { key: 'supervisor', label: 'Supervisor', nowrap: true },
                { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              ]}
              rows={sewingLines}
            />
          </Card>
        </div>
      )}

      {/* QC */}
      {activeSub === 'qc' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'QC ID', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'batchId', label: 'Batch', nowrap: true },
              { key: 'stage', label: 'Check Stage', render: (r) => <Badge tone="info">{r.stage}</Badge> },
              { key: 'inspected', label: 'Inspected', align: 'right' },
              { key: 'passed', label: 'Passed', align: 'right', render: (r) => <span className="text-emerald-700 font-semibold">{r.passed}</span> },
              { key: 'rework', label: 'Rework', align: 'right' },
              { key: 'rejected', label: 'Reject', align: 'right' },
              { key: 'defectRatePct', label: 'Defect %', align: 'right', render: (r) => <Badge tone={r.defectRatePct <= 5 ? 'success' : 'danger'}>{r.defectRatePct}%</Badge> },
              { key: 'status', label: 'Result', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={qcLogs}
          />
        </Card>
      )}

      {/* Finishing & Packing */}
      {activeSub === 'finishing' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Ref', nowrap: true, render: (r) => <span className="font-semibold text-sky-800">{r.id}</span> },
              { key: 'batchId', label: 'Batch & Style', render: (r) => <div><div className="font-medium text-slate-900">{r.style}</div><div className="text-xs text-slate-500">{r.batchId}</div></div> },
              { key: 'ironed', label: 'Ironed', align: 'right', render: (r) => fmtNum(r.ironed) },
              { key: 'polybagged', label: 'Polybagged', align: 'right', render: (r) => fmtNum(r.polybagged) },
              { key: 'cartonsPacked', label: 'Cartons Packed', align: 'right', render: (r) => <span className="font-semibold">{r.cartonsPacked} / {r.targetCartons}</span> },
              { key: 'supervisor', label: 'Supervisor', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={finishingLogs}
          />
        </Card>
      )}

      {/* Batch Detail Card Modal */}
      <RecordDetailModal
        record={selectedBatch}
        onClose={() => setSelectedBatch(null)}
        title={selectedBatch ? `${selectedBatch.id} — ${selectedBatch.style}` : ''}
      />

      {/* New Batch Modal */}
      <Modal
        open={modalOpen === 'batch'}
        onClose={() => setModalOpen(null)}
        title="Start New Production Batch"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddBatch}>Create Batch</Button></>}
      >
        <form onSubmit={handleAddBatch} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input label="Order Ref" value={batchForm.orderRef} onChange={(e) => setBatchForm({ ...batchForm, orderRef: e.target.value })} />
          <Select label="Buyer" value={batchForm.buyer} onChange={(e) => setBatchForm({ ...batchForm, buyer: e.target.value })}>
            {customers.map((c) => <option key={c.id}>{c.name}</option>)}
          </Select>
          <Input label="Garment Style" required value={batchForm.style} onChange={(e) => setBatchForm({ ...batchForm, style: e.target.value })} placeholder="e.g. Heavyweight Polo Shirt" className="sm:col-span-2" />
          <Select label="Assign Line" value={batchForm.line} onChange={(e) => setBatchForm({ ...batchForm, line: e.target.value })}>
            <option>Sewing Line A</option><option>Sewing Line B</option><option>Sewing Line C</option><option>Sewing Line D</option>
          </Select>
          <Input label="Target Qty (PCS)" type="number" value={batchForm.targetQty} onChange={(e) => setBatchForm({ ...batchForm, targetQty: e.target.value })} />
          <Input label="Supervisor" value={batchForm.supervisor} onChange={(e) => setBatchForm({ ...batchForm, supervisor: e.target.value })} />
          <Input label="Target Completion" type="date" value={batchForm.dueDate} onChange={(e) => setBatchForm({ ...batchForm, dueDate: e.target.value })} />
        </form>
      </Modal>

      {/* Cutting Modal */}
      <Modal
        open={modalOpen === 'cutting'}
        onClose={() => setModalOpen(null)}
        title="Log Cutting Output"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddCut}>Save Cut Log</Button></>}
      >
        <form onSubmit={handleAddCut} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Select label="Batch" value={cutForm.batchId} onChange={(e) => setCutForm({ ...cutForm, batchId: e.target.value })} className="sm:col-span-2">
            {productionBatches.map((b) => <option key={b.id} value={b.id}>{b.id} — {b.style}</option>)}
          </Select>
          <Input label="Fabric Issued" value={cutForm.fabricIssued} onChange={(e) => setCutForm({ ...cutForm, fabricIssued: e.target.value })} />
          <Input label="Marker Ratio" value={cutForm.markerRatio} onChange={(e) => setCutForm({ ...cutForm, markerRatio: e.target.value })} />
          <Input label="Lay Count" type="number" value={cutForm.layCount} onChange={(e) => setCutForm({ ...cutForm, layCount: e.target.value })} />
          <Input label="Cut Qty (PCS)" type="number" value={cutForm.cutQty} onChange={(e) => setCutForm({ ...cutForm, cutQty: e.target.value })} />
          <Input label="Wastage (%)" type="number" step="0.1" value={cutForm.wastagePct} onChange={(e) => setCutForm({ ...cutForm, wastagePct: e.target.value })} className="sm:col-span-2" />
        </form>
      </Modal>

      {/* QC Modal */}
      <Modal
        open={modalOpen === 'qc'}
        onClose={() => setModalOpen(null)}
        title="Log QC Inspection"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddQc}>Save Inspection</Button></>}
      >
        <form onSubmit={handleAddQc} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Select label="Batch" value={qcForm.batchId} onChange={(e) => setQcForm({ ...qcForm, batchId: e.target.value })}>
            {productionBatches.map((b) => <option key={b.id} value={b.id}>{b.id}</option>)}
          </Select>
          <Select label="Stage" value={qcForm.stage} onChange={(e) => setQcForm({ ...qcForm, stage: e.target.value })}>
            <option>Inline Sewing QC</option><option>Mid-Line Check</option><option>Final AQL 2.5</option>
          </Select>
          <Input label="Inspected PCS" type="number" value={qcForm.inspected} onChange={(e) => setQcForm({ ...qcForm, inspected: e.target.value })} />
          <Input label="Passed PCS" type="number" value={qcForm.passed} onChange={(e) => setQcForm({ ...qcForm, passed: e.target.value })} />
          <Input label="Rework PCS" type="number" value={qcForm.rework} onChange={(e) => setQcForm({ ...qcForm, rework: e.target.value })} />
          <Input label="Rejected PCS" type="number" value={qcForm.rejected} onChange={(e) => setQcForm({ ...qcForm, rejected: e.target.value })} />
        </form>
      </Modal>
    </div>
  );
}
