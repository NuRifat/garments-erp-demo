import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useErp } from '../context/ErpContext';
import {
  Card,
  Button,
  DataTable,
  SectionHeader,
  Input,
  Textarea,
  Badge,
} from '../components/ui/Primitives';

export default function SettingsPage({ activeSub }) {
  const { company, setCompany, activityLog, notify, logAction } = useErp();
  const [draft, setDraft] = useState(company);

  const handleSave = (e) => {
    e.preventDefault();
    setCompany(draft);
    logAction('Settings', `Updated company profile for ${draft.name}`);
    notify('Company settings saved');
  };

  if (activeSub === 'activity-log') {
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Activity Log"
          subtitle="Audit trail of recent actions across all ERP modules"
        />
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'time', label: 'Time', nowrap: true, render: (r) => <span className="text-xs text-slate-500">{r.time}</span> },
              { key: 'user', label: 'User', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.user}</span> },
              { key: 'module', label: 'Module', render: (r) => <Badge tone="neutral">{r.module}</Badge> },
              { key: 'action', label: 'Action' },
            ]}
            rows={activityLog}
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Company & CMS Settings"
        subtitle="Manage branding, factory details, currency, and invoice footer"
        actions={
          <Button size="sm" onClick={handleSave}>
            <Save size={15} /> Save Changes
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Company Name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="sm:col-span-2" />
            <Input label="Short Brand Name" value={draft.shortName} onChange={(e) => setDraft({ ...draft, shortName: e.target.value })} />
            <Input label="Factory Unit" value={draft.factoryUnit} onChange={(e) => setDraft({ ...draft, factoryUnit: e.target.value })} />
            <Input label="Email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
            <Input label="Phone" value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
            <Input label="BIN / VAT Reg" value={draft.bin} onChange={(e) => setDraft({ ...draft, bin: e.target.value })} />
            <Input label="EPB / BGMEA Reg" value={draft.epbReg} onChange={(e) => setDraft({ ...draft, epbReg: e.target.value })} />
            <Input label="USD Exchange Rate (BDT)" type="number" step="0.1" value={draft.exchangeRate} onChange={(e) => setDraft({ ...draft, exchangeRate: Number(e.target.value) })} />
            <Input label="Fiscal Year" value={draft.fiscalYear} onChange={(e) => setDraft({ ...draft, fiscalYear: e.target.value })} />
            <Textarea label="Factory Address" value={draft.address} onChange={(e) => setDraft({ ...draft, address: e.target.value })} className="sm:col-span-2" />
            <Textarea label="Commercial Invoice Footer" value={draft.invoiceFooter} onChange={(e) => setDraft({ ...draft, invoiceFooter: e.target.value })} className="sm:col-span-2" />
          </form>
        </Card>

        <Card className="h-fit">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Branding Preview</h3>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-500 to-emerald-500 text-white flex items-center justify-center font-semibold text-sm shadow-sm">
                LC
              </div>
              <div>
                <div className="font-semibold text-slate-900 text-sm">{draft.name}</div>
                <div className="text-xs text-slate-500">{draft.factoryUnit}</div>
              </div>
            </div>
            <div className="text-xs text-slate-600 leading-relaxed">{draft.address}</div>
            <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200">
              {draft.email} · {draft.phone}
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            Changes update the sidebar brand and printable invoice header immediately.
          </p>
        </Card>
      </div>
    </div>
  );
}
