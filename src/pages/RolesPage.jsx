import React, { useState } from 'react';
import { ShieldCheck, Plus, Check } from 'lucide-react';
import { useErp } from '../context/ErpContext';
import {
  Card,
  Badge,
  Button,
  SectionHeader,
  Modal,
  Input,
} from '../components/ui/Primitives';

const MODULES = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'hr', label: 'HR & Employees' },
  { key: 'merchandise', label: 'Merchandise' },
  { key: 'production', label: 'Production' },
  { key: 'purchases', label: 'Purchases' },
  { key: 'lc', label: 'Letters of Credit' },
  { key: 'inventory', label: 'Inventory' },
  { key: 'accounting', label: 'Accounting' },
  { key: 'sales', label: 'Sales' },
  { key: 'transport', label: 'Transport & Fleet' },
  { key: 'settings', label: 'Settings' },
];

const ACTIONS = ['view', 'create', 'edit', 'approve'];

export default function RolesPage() {
  const { roles, setRoles, notify, logAction } = useErp();
  const [selectedId, setSelectedId] = useState(roles[0]?.id);
  const [modalOpen, setModalOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleDesc, setNewRoleDesc] = useState('');

  const selected = roles.find((r) => r.id === selectedId) || roles[0];

  const togglePermission = (modKey, actKey) => {
    setRoles((prev) =>
      prev.map((r) => {
        if (r.id !== selected.id) return r;
        const curr = Boolean(r.permissions?.[modKey]?.[actKey]);
        return {
          ...r,
          permissions: {
            ...r.permissions,
            [modKey]: {
              ...r.permissions[modKey],
              [actKey]: !curr,
            },
          },
        };
      })
    );
    notify(`Updated ${modKey} · ${actKey} for ${selected.name}`);
  };

  const handleCreateRole = (e) => {
    e.preventDefault();
    if (!newRoleName.trim()) return;
    const basePerms = {};
    MODULES.forEach((m) => {
      basePerms[m.key] = { view: m.key === 'dashboard', create: false, edit: false, approve: false };
    });
    const created = {
      id: `ROLE-${Date.now()}`,
      name: newRoleName.trim(),
      description: newRoleDesc.trim() || 'Custom factory access role.',
      users: 0,
      permissions: basePerms,
    };
    setRoles((prev) => [...prev, created]);
    setSelectedId(created.id);
    logAction('Roles & Perms', `Created role ${created.name}`);
    notify(`Role "${created.name}" created`);
    setNewRoleName('');
    setNewRoleDesc('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Roles & Permissions"
        subtitle="Control module-level access for factory, merchandising, and finance teams"
        actions={
          <Button size="sm" onClick={() => setModalOpen(true)}>
            <Plus size={15} /> Create Role
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Role List */}
        <Card className="lg:col-span-4 space-y-2" padding="p-3">
          {roles.map((role) => {
            const active = role.id === selected.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedId(role.id)}
                className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-sky-600 to-teal-500 text-white border-sky-600 shadow-sm'
                    : 'bg-white text-slate-800 border-sky-100 hover:bg-sky-50/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold flex items-center gap-2">
                    <ShieldCheck size={15} className={active ? 'text-slate-300' : 'text-slate-500'} />
                    {role.name}
                  </span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-md font-medium ${
                      active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {role.users} users
                  </span>
                </div>
                <p className={`text-xs mt-1.5 leading-relaxed ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                  {role.description}
                </p>
              </button>
            );
          })}
        </Card>

        {/* Permission Matrix */}
        <Card className="lg:col-span-8" padding="p-0">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">{selected.name} — Access Matrix</h3>
              <p className="text-xs text-slate-500">Click any checkbox to toggle permission immediately</p>
            </div>
            <Badge tone="neutral">{selected.users} assigned</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-2.5 text-left font-semibold">Module</th>
                  {ACTIONS.map((a) => (
                    <th key={a} className="px-4 py-2.5 text-center font-semibold">{a}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MODULES.map((m) => (
                  <tr key={m.key} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3 font-medium text-slate-800">{m.label}</td>
                    {ACTIONS.map((act) => {
                      const granted = Boolean(selected.permissions?.[m.key]?.[act]);
                      return (
                        <td key={act} className="px-4 py-3 text-center">
                          <button
                            type="button"
                            onClick={() => togglePermission(m.key, act)}
                            className={`w-6 h-6 rounded-md border inline-flex items-center justify-center transition cursor-pointer ${
                              granted
                                ? 'bg-sky-600 border-sky-600 text-white'
                                : 'bg-white border-slate-300 text-transparent hover:border-sky-400'
                            }`}
                            aria-label={`Toggle ${m.label} ${act}`}
                          >
                            <Check size={13} strokeWidth={2.5} />
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Custom Role"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateRole}>Create Role</Button>
          </>
        }
      >
        <form onSubmit={handleCreateRole} className="space-y-3.5">
          <Input
            label="Role Name"
            required
            value={newRoleName}
            onChange={(e) => setNewRoleName(e.target.value)}
            placeholder="e.g. Floor Supervisor"
          />
          <Input
            label="Short Description"
            value={newRoleDesc}
            onChange={(e) => setNewRoleDesc(e.target.value)}
            placeholder="What responsibilities does this role cover?"
          />
        </form>
      </Modal>
    </div>
  );
}
