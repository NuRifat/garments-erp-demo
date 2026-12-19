import React, { useEffect, useState } from 'react';
import { X, Search, Printer } from 'lucide-react';

export const fmtBDT = (val, decimals = 0) => {
  const n = Number(val || 0);
  if (Number.isNaN(n)) return '৳0';
  return `৳${n.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

export const fmtUSD = (val, decimals = 2) => {
  const n = Number(val || 0);
  if (Number.isNaN(n)) return '$0.00';
  return `$${n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

export const fmtNum = (val) => {
  const n = Number(val || 0);
  if (Number.isNaN(n)) return '0';
  return n.toLocaleString('en-IN');
};

const humanizeKey = (key = '') =>
  String(key)
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

const formatDetailVal = (key, val) => {
  if (val === null || val === undefined || val === '') return '—';
  if (typeof val === 'boolean') return val ? 'Yes' : 'No';
  if (typeof val === 'object') return JSON.stringify(val);
  const k = key.toLowerCase();
  if (typeof val === 'number') {
    if (k.includes('usd') || k.includes('fob') || (k.includes('cost') && val < 20)) return fmtUSD(val);
    if (
      k.includes('salary') ||
      k.includes('amount') ||
      k.includes('total') ||
      k.includes('balance') ||
      k.includes('paid') ||
      k.includes('receivable') ||
      k.includes('credit') ||
      k.includes('price') ||
      k.includes('bdt') ||
      k.includes('cost') ||
      k.includes('emi') ||
      k.includes('vat') ||
      k.includes('value')
    ) {
      return fmtBDT(val);
    }
    if (k.includes('pct') || k.includes('rate') || k.includes('eff')) return `${val}%`;
    return fmtNum(val);
  }
  return String(val);
};

const initialsOf = (name = '') =>
  String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('') || 'MR';

export function Card({ children, className = '', padding = 'p-5' }) {
  return (
    <div
      className={`bg-white border border-sky-100/90 rounded-xl shadow-[0_1px_3px_rgba(14,116,144,0.05)] ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

const KPI_TONES = {
  sky: {
    card: 'bg-gradient-to-br from-sky-50 to-sky-100/70 border-sky-200/90 border-t-sky-400',
    wrap: 'bg-white/85 text-sky-600 border-sky-200/80',
    label: 'text-sky-900/70',
  },
  blue: {
    card: 'bg-gradient-to-br from-blue-50 to-blue-100/65 border-blue-200/90 border-t-blue-400',
    wrap: 'bg-white/85 text-blue-600 border-blue-200/80',
    label: 'text-blue-900/70',
  },
  green: {
    card: 'bg-gradient-to-br from-emerald-50 to-emerald-100/65 border-emerald-200/90 border-t-emerald-400',
    wrap: 'bg-white/85 text-emerald-600 border-emerald-200/80',
    label: 'text-emerald-900/70',
  },
  teal: {
    card: 'bg-gradient-to-br from-teal-50 to-teal-100/65 border-teal-200/90 border-t-teal-400',
    wrap: 'bg-white/85 text-teal-600 border-teal-200/80',
    label: 'text-teal-900/70',
  },
};

export function KpiCard({ label, value, sub, icon: Icon, trend, trendUp = true, tone = 'sky' }) {
  const t = KPI_TONES[tone] || KPI_TONES.sky;
  return (
    <div
      className={`border border-t-2 ${t.card} rounded-xl p-4 sm:p-5 shadow-[0_1px_4px_rgba(14,116,144,0.06)] flex flex-col justify-between gap-3`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`text-xs font-semibold tracking-wide uppercase ${t.label}`}>
          {label}
        </span>
        {Icon && (
          <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 shadow-xs ${t.wrap}`}>
            <Icon size={16} strokeWidth={1.85} />
          </div>
        )}
      </div>
      <div>
        <div className="text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
          {value}
        </div>
        {(sub || trend) && (
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 flex-wrap">
            {trend && (
              <span
                className={`font-semibold tabular-nums ${
                  trendUp ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {trend}
              </span>
            )}
            {sub && <span>{sub}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

const BADGE_STYLES = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-rose-50 text-rose-700 border-rose-200',
  info: 'bg-sky-50 text-sky-700 border-sky-200',
  dark: 'bg-sky-700 text-white border-sky-700',
};

export function statusTone(status = '') {
  const s = String(status).toUpperCase();
  if (
    [
      'APPROVED',
      'PAID',
      'RECEIVED',
      'COMPLETED',
      'ACTIVE',
      'PRESENT',
      'POSTED',
      'DELIVERED',
      'SETTLED',
      'AVAILABLE',
      'VALID',
      'CONFIRMED',
      'DISPATCHED',
      'REALIZED',
      'IN STOCK',
      'FINAL',
      'DONE',
      'ON TRACK',
      'CLOSED',
      'PROFIT',
      'PASSED',
      'READY',
      'PACKED',
    ].some((k) => s.includes(k))
  )
    return 'success';
  if (
    [
      'PENDING',
      'DRAFT',
      'PARTIAL',
      'IN TRANSIT',
      'OPEN',
      'LATE',
      'LOW',
      'EXPIRING',
      'DUE',
      'MAINTENANCE',
      'PLANNED',
      'HALF DAY',
      'PROCESSING',
      'AMENDED',
      'ISSUED',
      'QUOTED',
      'CUSTOMS',
      'PORT',
      'FIT SAMPLE',
      'PROTO',
      'AT RISK',
      'WASHING',
      'FINISHING',
      'REWORK',
      'CUTTING',
    ].some((k) => s.includes(k))
  )
    return 'warning';
  if (
    [
      'REJECTED',
      'CANCELLED',
      'OVERDUE',
      'ABSENT',
      'EXPIRED',
      'OUT OF STOCK',
      'VOID',
      'INACTIVE',
      'RETURNED',
      'RETIRED',
      'DELAYED',
      'LOSS',
      'FAILED',
      'HOLD',
    ].some((k) => s.includes(k))
  )
    return 'danger';
  if (
    [
      'ON TRIP',
      'ON LEAVE',
      'SHIPPED',
      'CONVERTED',
      'RECONCILED',
      'RUNNING',
      'PP SAMPLE',
      'SIZE SET',
      'BOOKED',
      'INQUIRY',
      'SEWING',
      'QC',
      'PACKING',
    ].some((k) => s.includes(k))
  )
    return 'info';
  return 'neutral';
}

export function Badge({ children, tone, className = '' }) {
  const resolved = tone || statusTone(children);
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border whitespace-nowrap ${
        BADGE_STYLES[resolved] || BADGE_STYLES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-sky-600 text-white hover:bg-sky-700 border border-sky-600 shadow-xs disabled:opacity-50',
    accent:
      'bg-emerald-600 text-white hover:bg-emerald-700 border border-emerald-600 shadow-xs disabled:opacity-50',
    secondary:
      'bg-white text-slate-700 hover:bg-sky-50 hover:text-sky-800 hover:border-sky-200 border border-slate-200 shadow-xs disabled:opacity-50',
    ghost:
      'bg-transparent text-slate-600 hover:bg-sky-50 hover:text-sky-800 border border-transparent',
    danger:
      'bg-white text-rose-700 hover:bg-rose-50 border border-rose-200 disabled:opacity-50',
  };
  const sizes = {
    xs: 'px-2 py-1 text-xs rounded-md gap-1',
    sm: 'px-2.5 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-3.5 py-2 text-sm rounded-lg gap-2',
  };
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-medium transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({ label, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      {label && (
        <span className="block text-xs font-medium text-slate-600 mb-1">
          {label}
        </span>
      )}
      <input
        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400 transition"
        {...props}
      />
    </label>
  );
}

export function Select({ label, children, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      {label && (
        <span className="block text-xs font-medium text-slate-600 mb-1">
          {label}
        </span>
      )}
      <select
        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400 transition"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function Textarea({ label, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      {label && (
        <span className="block text-xs font-medium text-slate-600 mb-1">
          {label}
        </span>
      )}
      <textarea
        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400 transition"
        rows={3}
        {...props}
      />
    </label>
  );
}

export function SearchInput({ value, onChange, placeholder = 'Search...', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search
        size={15}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-500/70 pointer-events-none"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-sky-200/80 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400"
      />
    </div>
  );
}

export function SectionHeader({ title, subtitle, actions, showPrint = true }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-2 flex-wrap no-print">
        {showPrint && (
          <Button size="sm" variant="secondary" onClick={() => window.print()} title="Print this view">
            <Printer size={14} /> Print
          </Button>
        )}
        {actions}
      </div>
    </div>
  );
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto border-b border-sky-100 pb-px no-print">
      {tabs.map((t) => {
        const isActive = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={`px-3 py-2 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
              isActive
                ? 'border-sky-600 text-sky-700'
                : 'border-transparent text-slate-500 hover:text-sky-700 hover:border-sky-200'
            }`}
          >
            {t.label}
            {t.count !== undefined && (
              <span className={`ml-1.5 text-[11px] tabular-nums ${isActive ? 'text-sky-500' : 'text-slate-400'}`}>
                {t.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Modal({ open, onClose, title, subtitle, children, footer, maxWidth = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sky-950/30 backdrop-blur-[2px]">
      <div
        className={`w-full ${maxWidth} bg-white rounded-2xl border border-sky-100 shadow-xl flex flex-col max-h-[90vh]`}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-sky-100/80 bg-gradient-to-r from-sky-50/70 to-emerald-50/40 rounded-t-2xl">
          <div>
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-sky-700 hover:bg-white cursor-pointer no-print"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-5 py-4 overflow-y-auto flex-1">{children}</div>
        {footer && (
          <div className="px-5 py-3.5 border-t border-sky-100/80 bg-sky-50/40 rounded-b-2xl flex items-center justify-end gap-2 no-print">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function RecordDetailModal({ record, onClose, title }) {
  if (!record) return null;
  const heading =
    title ||
    record.name ||
    record.styleName ||
    record.item ||
    record.regNo ||
    record.supplier ||
    record.customer ||
    record.title ||
    record.id ||
    'Record Details';
  const sub = record.role || record.department || record.category || record.type || record.buyer || record.route || record.id || '';
  const entries = Object.entries(record).filter(([k]) => k !== 'permissions');

  return (
    <Modal
      open={Boolean(record)}
      onClose={onClose}
      title={heading}
      subtitle={sub ? `MRM Fashion Wear · ${sub}` : 'MRM Fashion Wear · Detail Card'}
      maxWidth="max-w-xl"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button onClick={() => window.print()}>
            <Printer size={14} /> Print Card
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {/* Card header */}
        <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-gradient-to-r from-sky-50 to-emerald-50 border border-sky-100">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white font-bold text-sm flex items-center justify-center shadow-sm shrink-0">
            {initialsOf(heading)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-slate-900 truncate">{heading}</div>
            <div className="text-xs text-slate-500 truncate mt-0.5">
              {record.id ? `${record.id} · ` : ''}
              {sub}
            </div>
          </div>
          {record.status && <Badge>{record.status}</Badge>}
        </div>

        {/* Fields grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {entries.map(([key, val]) => (
            <div
              key={key}
              className="px-3 py-2.5 rounded-lg bg-slate-50/80 border border-sky-100/70"
            >
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-sky-900/60">
                {humanizeKey(key)}
              </div>
              <div className="text-sm font-medium text-slate-900 mt-0.5 break-words tabular-nums">
                {key === 'status' ? <Badge>{String(val)}</Badge> : formatDetailVal(key, val)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}

export function DataTable({
  columns,
  rows,
  emptyText = 'No records found.',
  onRowClick,
  keyField = 'id',
  autoDetail = true,
}) {
  const [detailRecord, setDetailRecord] = useState(null);

  const handleRowClick = (e, row) => {
    if (e.target.closest('button, a, input, select, textarea')) return;
    if (onRowClick) {
      onRowClick(row);
    } else if (autoDetail) {
      setDetailRecord(row);
    }
  };

  const clickable = Boolean(onRowClick || autoDetail);

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="border-b border-sky-100 bg-sky-50/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-sky-900/70 whitespace-nowrap ${
                    col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                  }`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-sm text-slate-400"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr
                  key={row[keyField] ?? idx}
                  onClick={(e) => handleRowClick(e, row)}
                  className={`transition-colors ${
                    clickable ? 'hover:bg-sky-50/60 cursor-pointer' : 'hover:bg-sky-50/35'
                  }`}
                  title={clickable ? 'Click to view details' : undefined}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3 text-slate-700 align-middle ${
                        col.align === 'right' ? 'text-right tabular-nums' : col.align === 'center' ? 'text-center' : 'text-left'
                      } ${col.nowrap ? 'whitespace-nowrap' : ''}`}
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!onRowClick && autoDetail && (
        <RecordDetailModal
          record={detailRecord}
          onClose={() => setDetailRecord(null)}
        />
      )}
    </>
  );
}
