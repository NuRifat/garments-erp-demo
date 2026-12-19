import React, { useEffect } from 'react';
import { X, Search } from 'lucide-react';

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

export function Card({ children, className = '', padding = 'p-5' }) {
  return (
    <div
      className={`bg-white border border-slate-200/90 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

export function KpiCard({ label, value, sub, icon: Icon, trend, trendUp = true }) {
  return (
    <div className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-medium text-slate-500 tracking-wide uppercase">
          {label}
        </span>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
            <Icon size={16} strokeWidth={1.75} />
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
                className={`font-medium tabular-nums ${
                  trendUp ? 'text-emerald-700' : 'text-rose-700'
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
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  warning: 'bg-amber-50 text-amber-800 border-amber-200/80',
  danger: 'bg-rose-50 text-rose-700 border-rose-200/80',
  info: 'bg-blue-50 text-blue-700 border-blue-200/80',
  dark: 'bg-slate-900 text-white border-slate-900',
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
      'CLOSED',
    ].some((k) => s.includes(k))
  )
    return 'danger';
  if (['ON TRIP', 'ON LEAVE', 'SHIPPED', 'CONVERTED', 'RECONCILED', 'RUNNING'].some((k) => s.includes(k)))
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
      'bg-slate-900 text-white hover:bg-slate-800 border border-slate-900 shadow-xs disabled:opacity-50',
    accent:
      'bg-blue-700 text-white hover:bg-blue-800 border border-blue-700 shadow-xs disabled:opacity-50',
    secondary:
      'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-xs disabled:opacity-50',
    ghost:
      'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent',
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
        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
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
        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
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
        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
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
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400"
      />
    </div>
  );
}

export function SectionHeader({ title, subtitle, actions }) {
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
      {actions && (
        <div className="flex items-center gap-2 flex-wrap">{actions}</div>
      )}
    </div>
  );
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 pb-px no-print">
      {tabs.map((t) => {
        const isActive = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={`px-3 py-2 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
              isActive
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
          >
            {t.label}
            {t.count !== undefined && (
              <span className="ml-1.5 text-[11px] text-slate-400 tabular-nums">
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]">
      <div
        className={`w-full ${maxWidth} bg-white rounded-2xl border border-slate-200 shadow-xl flex flex-col max-h-[90vh]`}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-5 py-4 overflow-y-auto flex-1">{children}</div>
        {footer && (
          <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/70 rounded-b-2xl flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function DataTable({ columns, rows, emptyText = 'No records found.', onRowClick, keyField = 'id' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/70">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap ${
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
                onClick={() => onRowClick?.(row)}
                className={`transition-colors ${
                  onRowClick ? 'hover:bg-slate-50 cursor-pointer' : 'hover:bg-slate-50/60'
                }`}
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
  );
}
