import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Bell,
  Building2,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { NAV_ITEMS, DEFAULT_SUB, findNavTitle } from '../../data/navConfig';
import { useErp } from '../../context/ErpContext';

export default function AppShell({ activeModule, activeSub, onNavigate, children }) {
  const { toast, company, activityLog } = useErp();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState({ [activeModule]: true, lc: true });
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    setExpanded((prev) => ({ ...prev, [activeModule]: true }));
  }, [activeModule]);

  const { moduleLabel, subLabel } = findNavTitle(activeModule, activeSub);

  const handleSelectModule = (item) => {
    if (item.children && item.children.length > 0) {
      if (collapsed) {
        setCollapsed(false);
        setExpanded((prev) => ({ ...prev, [item.id]: true }));
      } else {
        setExpanded((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
      }
      if (activeModule !== item.id) {
        onNavigate(item.id, DEFAULT_SUB[item.id] || item.children.find((c) => c.id)?.id);
      }
    } else {
      onNavigate(item.id, null);
      setMobileOpen(false);
    }
  };

  const handleSelectSub = (moduleId, subId) => {
    onNavigate(moduleId, subId);
    setMobileOpen(false);
  };

  const renderSidebarContent = (isMobile = false) => {
    const isCollapsed = isMobile ? false : collapsed;
    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-sky-100 via-[#e6f4fe] to-sky-100/90 border-r border-sky-200/80">
        {/* Brand */}
        <div
          className={`flex items-center h-16 px-4 border-b border-sky-200/70 shrink-0 ${
            isCollapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              onNavigate('dashboard', null);
              setMobileOpen(false);
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-emerald-500 text-white flex items-center justify-center font-bold text-[10px] tracking-tight shadow-sm shrink-0">
              MRM
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 tracking-tight truncate">
                  {company.shortName}
                </div>
                <div className="text-[10px] font-semibold text-sky-600 tracking-widest uppercase">
                  Garments ERP
                </div>
              </div>
            )}
          </button>

          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const hasChildren = Boolean(item.children?.length);
            const isActive = activeModule === item.id;
            const isOpen = expanded[item.id];

            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelectModule(item)}
                  title={isCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-all cursor-pointer ${
                    isCollapsed ? 'justify-center' : 'justify-between'
                  } ${
                    isActive
                      ? hasChildren
                        ? 'bg-white/85 text-sky-900 font-semibold border border-sky-200 shadow-xs'
                        : 'bg-gradient-to-r from-sky-600 to-teal-500 text-white font-medium shadow-sm'
                      : 'text-sky-950/80 hover:bg-white/60 hover:text-sky-900 font-medium border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      size={17}
                      strokeWidth={isActive ? 2 : 1.75}
                      className={
                        isActive && !hasChildren
                          ? 'text-white shrink-0'
                          : isActive
                          ? 'text-sky-600 shrink-0'
                          : 'text-slate-400 shrink-0'
                      }
                    />
                    {!isCollapsed && (
                      <span className="truncate">{item.shortLabel || item.label}</span>
                    )}
                  </div>
                  {!isCollapsed && hasChildren && (
                    <span className={isActive ? 'text-sky-500 shrink-0' : 'text-slate-400 shrink-0'}>
                      {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </span>
                  )}
                </button>

                {!isCollapsed && hasChildren && isOpen && (
                  <div className="mt-1 ml-[19px] pl-3 border-l border-sky-200/80 space-y-0.5 pb-1">
                    {item.children.map((sub, idx) => {
                      if (sub.heading) {
                        return (
                          <div
                            key={`heading-${idx}`}
                            className="px-2 pt-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-sky-600/70"
                          >
                            {sub.heading}
                          </div>
                        );
                      }
                      const subActive = isActive && activeSub === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleSelectSub(item.id, sub.id)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-md text-[12.5px] transition-all cursor-pointer truncate ${
                            subActive
                              ? 'bg-sky-600 text-white font-medium shadow-xs'
                              : 'text-sky-950/75 hover:bg-white/65 hover:text-sky-900'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom collapse / unit info */}
        <div className="border-t border-sky-200/70 p-3 shrink-0">
          {!isCollapsed && (
            <div className="mb-2 px-2.5 py-2 rounded-lg bg-white/75 border border-sky-200/70">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-900">
                <Building2 size={13} className="text-sky-600" />
                <span className="truncate">{company.factoryUnit}</span>
              </div>
              <div className="text-[10px] text-emerald-700 mt-0.5 font-medium">
                Interactive Demo Mode
              </div>
            </div>
          )}
          {!isMobile && (
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-sky-800 hover:bg-sky-50 transition cursor-pointer ${
                isCollapsed ? 'justify-center' : ''
              }`}
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
              {!isCollapsed && <span>Collapse</span>}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex text-slate-900">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block sticky top-0 h-screen shrink-0 transition-[width] duration-200 no-print ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-sky-950/30 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-xl">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/85 backdrop-blur-md border-b border-sky-100 px-4 sm:px-6 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="font-medium text-sky-700/80 truncate hidden sm:inline">
                {moduleLabel}
              </span>
              {subLabel && (
                <>
                  <span className="text-sky-200 hidden sm:inline">/</span>
                  <span className="font-semibold text-slate-900 truncate">{subLabel}</span>
                </>
              )}
              {!subLabel && (
                <span className="font-semibold text-slate-900 truncate sm:hidden">
                  {moduleLabel}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200/80">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              FY 2026–27
            </span>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-lg text-slate-500 hover:text-sky-700 hover:bg-sky-50 transition cursor-pointer"
                aria-label="Recent activity"
              >
                <Bell size={18} strokeWidth={1.75} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-sky-500 ring-2 ring-white" />
              </button>
              {notifOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setNotifOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-sky-100 rounded-xl shadow-lg z-20 overflow-hidden">
                    <div className="px-4 py-3 border-b border-sky-50 bg-sky-50/50 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">Recent Activity</span>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          onNavigate('settings', 'activity-log');
                        }}
                        className="text-[11px] font-medium text-sky-700 hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                      {activityLog.slice(0, 5).map((log) => (
                        <div key={log.id} className="px-4 py-2.5 hover:bg-sky-50/30">
                          <div className="text-xs font-medium text-slate-800">{log.action}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5 flex items-center justify-between">
                            <span className="text-sky-700 font-medium">{log.module}</span>
                            <span>{log.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-sky-100">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-100 to-emerald-100 text-sky-800 border border-sky-200 flex items-center justify-center text-xs font-semibold">
                MR
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="text-xs font-semibold text-slate-900">Mahmudul Rahman</div>
                <div className="text-[11px] text-slate-500">Managing Director</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-900 text-white text-xs font-medium shadow-lg border border-sky-700 no-print">
          {toast.type === 'info' ? (
            <Info size={15} className="text-sky-300" />
          ) : (
            <CheckCircle2 size={15} className="text-emerald-300" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
