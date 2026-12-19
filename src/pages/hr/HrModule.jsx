import React, { useState, useMemo } from 'react';
import { Plus, Check, X, Download } from 'lucide-react';
import { useErp } from '../../context/ErpContext';
import { INITIAL_DEPARTMENTS } from '../../data/mockData';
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
} from '../../components/ui/Primitives';

export default function HrModule({ activeSub, onChangeSub }) {
  const {
    employees,
    setEmployees,
    attendance,
    setAttendance,
    leaves,
    setLeaves,
    loans,
    setLoans,
    holidays,
    setHolidays,
    notify,
    logAction,
  } = useErp();

  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(null); // 'employee' | 'loan' | 'holiday'

  const [empForm, setEmpForm] = useState({
    name: '',
    role: '',
    department: 'Sewing Line A',
    phone: '',
    salary: '',
    shift: 'Morning (8–5)',
  });

  const [loanForm, setLoanForm] = useState({
    empId: employees[0]?.id || '',
    amount: '',
    monthlyEmi: '',
  });

  const [holidayForm, setHolidayForm] = useState({
    date: '',
    title: '',
    type: 'Public Holiday',
  });

  const filteredEmployees = useMemo(() => {
    const q = search.toLowerCase();
    return employees.filter((e) => {
      if (deptFilter !== 'All' && e.department !== deptFilter) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q)
      );
    });
  }, [employees, search, deptFilter]);

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!empForm.name.trim()) return;
    const newEmp = {
      id: `EMP-${113 + employees.length}`,
      name: empForm.name.trim(),
      role: empForm.role.trim() || 'Sewing Operator',
      department: empForm.department,
      phone: empForm.phone || '01700-000000',
      salary: Number(empForm.salary) || 15000,
      joinDate: '2026-12-19',
      shift: empForm.shift,
      status: 'Active',
    };
    setEmployees((prev) => [newEmp, ...prev]);
    logAction('HR', `Added employee ${newEmp.name} (${newEmp.id})`);
    notify(`Employee ${newEmp.name} added`);
    setEmpForm({ name: '', role: '', department: 'Sewing Line A', phone: '', salary: '', shift: 'Morning (8–5)' });
    setModalOpen(null);
  };

  const toggleAttendance = (rowId, nextStatus) => {
    setAttendance((prev) =>
      prev.map((a) => (a.id === rowId ? { ...a, status: nextStatus } : a))
    );
    notify(`Attendance updated to ${nextStatus}`);
  };

  const handleLeaveDecision = (leaveId, status) => {
    setLeaves((prev) => prev.map((l) => (l.id === leaveId ? { ...l, status } : l)));
    logAction('HR', `Marked leave ${leaveId} as ${status}`);
    notify(`Leave request ${status.toLowerCase()}`);
  };

  const handleAddLoan = (e) => {
    e.preventDefault();
    const emp = employees.find((x) => x.id === loanForm.empId);
    if (!emp || !loanForm.amount) return;
    const newLoan = {
      id: `LN-${String(loans.length + 1).padStart(2, '0')}`,
      empId: emp.id,
      name: emp.name,
      department: emp.department,
      amount: Number(loanForm.amount),
      paid: 0,
      monthlyEmi: Number(loanForm.monthlyEmi) || Math.round(Number(loanForm.amount) / 6),
      issuedDate: '2026-12-19',
      status: 'Active',
    };
    setLoans((prev) => [newLoan, ...prev]);
    logAction('HR', `Issued loan ${newLoan.id} to ${emp.name}`);
    notify(`Loan recorded for ${emp.name}`);
    setLoanForm({ empId: employees[0]?.id || '', amount: '', monthlyEmi: '' });
    setModalOpen(null);
  };

  const handleAddHoliday = (e) => {
    e.preventDefault();
    if (!holidayForm.title || !holidayForm.date) return;
    setHolidays((prev) => [...prev, { id: `H-${Date.now()}`, ...holidayForm }]);
    notify('Holiday added to HR calendar');
    setHolidayForm({ date: '', title: '', type: 'Public Holiday' });
    setModalOpen(null);
  };

  const totalPayroll = employees.reduce((sum, e) => sum + e.salary, 0);
  const presentCount = attendance.filter((a) => a.status === 'Present').length;
  const lateCount = attendance.filter((a) => a.status === 'Late').length;
  const absentCount = attendance.filter((a) => a.status === 'Absent').length;
  const pendingLeaves = leaves.filter((l) => l.status === 'Pending').length;

  const summaryByDept = useMemo(() => {
    const map = {};
    attendance.forEach((a) => {
      if (!map[a.department]) {
        map[a.department] = { department: a.department, total: 0, present: 0, late: 0, absent: 0, leave: 0, ot: 0 };
      }
      map[a.department].total += 1;
      if (a.status === 'Present') map[a.department].present += 1;
      if (a.status === 'Late') map[a.department].late += 1;
      if (a.status === 'Absent') map[a.department].absent += 1;
      if (a.status === 'On Leave') map[a.department].leave += 1;
      map[a.department].ot += Number(a.otHours || 0);
    });
    return Object.values(map);
  }, [attendance]);

  const titleMap = {
    attendance: ['Daily Attendance', 'Track factory floor, line, and office attendance'],
    'attendance-summary': ['Attendance Summary', 'Department-wise attendance & overtime snapshot'],
    leaves: ['Leave Requests', 'Approve or reject employee leave applications'],
    payroll: ['Monthly Payroll', 'Salary sheet with overtime estimate for December 2026'],
    loans: ['Employee Loans & Advances', 'Track staff advances and monthly EMI deductions'],
    employees: ['Employees Directory', 'Manage garments staff, operators, and merchandisers'],
    setup: ['HR Setup', 'Factory shifts, weekend rules, and public holiday calendar'],
  };

  const [title, subtitle] = titleMap[activeSub] || titleMap.employees;

  return (
    <div className="space-y-5">
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            {activeSub === 'employees' && (
              <Button size="sm" onClick={() => setModalOpen('employee')}>
                <Plus size={15} /> Add Employee
              </Button>
            )}
            {activeSub === 'loans' && (
              <Button size="sm" onClick={() => setModalOpen('loan')}>
                <Plus size={15} /> Issue Loan
              </Button>
            )}
            {activeSub === 'setup' && (
              <Button size="sm" onClick={() => setModalOpen('holiday')}>
                <Plus size={15} /> Add Holiday
              </Button>
            )}
            {activeSub === 'payroll' && (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => notify('Payroll sheet exported (demo CSV)', 'info')}
              >
                <Download size={15} /> Export Sheet
              </Button>
            )}
          </>
        }
      />

      {/* Quick KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Total Employees" value={employees.length} sub="Active workforce" tone="sky" />
        <KpiCard label="Present Today" value={presentCount + lateCount} sub={`${lateCount} late · ${absentCount} absent`} tone="green" />
        <KpiCard label="Pending Leaves" value={pendingLeaves} sub="Awaiting approval" tone="blue" />
        <KpiCard label="Monthly Payroll" value={fmtBDT(totalPayroll)} sub="Basic + gross estimate" tone="teal" />
      </div>

      {/* Sub-views */}
      {activeSub === 'employees' && (
        <Card padding="p-0">
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search name, ID, role..."
              className="sm:w-72"
            />
            <Select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="sm:w-52"
            >
              <option value="All">All Departments</option>
              {INITIAL_DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </Select>
          </div>
          <DataTable
            columns={[
              { key: 'id', label: 'ID', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              {
                key: 'name',
                label: 'Employee',
                render: (r) => (
                  <div>
                    <div className="font-medium text-slate-900">{r.name}</div>
                    <div className="text-xs text-slate-500">{r.role}</div>
                  </div>
                ),
              },
              { key: 'department', label: 'Department', nowrap: true },
              { key: 'shift', label: 'Shift', nowrap: true },
              { key: 'phone', label: 'Phone', nowrap: true },
              { key: 'salary', label: 'Salary', align: 'right', nowrap: true, render: (r) => fmtBDT(r.salary) },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={filteredEmployees}
          />
        </Card>
      )}

      {activeSub === 'attendance' && (
        <Card padding="p-0">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Date: <strong className="text-slate-800">19 Dec 2026</strong></span>
            <span>Click status buttons to toggle attendance in real time</span>
          </div>
          <DataTable
            columns={[
              { key: 'empId', label: 'ID', nowrap: true, render: (r) => <span className="font-medium">{r.empId}</span> },
              {
                key: 'name',
                label: 'Employee',
                render: (r) => (
                  <div>
                    <div className="font-medium text-slate-900">{r.name}</div>
                    <div className="text-xs text-slate-500">{r.department}</div>
                  </div>
                ),
              },
              { key: 'checkIn', label: 'In', nowrap: true },
              { key: 'checkOut', label: 'Out', nowrap: true },
              { key: 'otHours', label: 'OT (hrs)', align: 'right', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              {
                key: 'actions',
                label: 'Quick Mark',
                align: 'right',
                render: (r) => (
                  <div className="inline-flex gap-1">
                    {['Present', 'Late', 'Absent'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => toggleAttendance(r.id, st)}
                        className={`px-2 py-0.5 text-[11px] rounded border cursor-pointer transition ${
                          r.status === st
                            ? 'bg-sky-600 text-white border-sky-600'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {st[0]}
                      </button>
                    ))}
                  </div>
                ),
              },
            ]}
            rows={attendance}
          />
        </Card>
      )}

      {activeSub === 'attendance-summary' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'department', label: 'Department', render: (r) => <span className="font-medium text-slate-900">{r.department}</span> },
              { key: 'total', label: 'Staff', align: 'right' },
              { key: 'present', label: 'Present', align: 'right' },
              { key: 'late', label: 'Late', align: 'right' },
              { key: 'absent', label: 'Absent', align: 'right' },
              { key: 'leave', label: 'On Leave', align: 'right' },
              { key: 'ot', label: 'Total OT (hrs)', align: 'right' },
            ]}
            rows={summaryByDept}
            keyField="department"
          />
        </Card>
      )}

      {activeSub === 'leaves' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Ref', nowrap: true, render: (r) => <span className="font-medium">{r.id}</span> },
              {
                key: 'name',
                label: 'Employee',
                render: (r) => (
                  <div>
                    <div className="font-medium text-slate-900">{r.name}</div>
                    <div className="text-xs text-slate-500">{r.department}</div>
                  </div>
                ),
              },
              { key: 'type', label: 'Type', nowrap: true },
              { key: 'from', label: 'Dates', nowrap: true, render: (r) => `${r.from} → ${r.to} (${r.days}d)` },
              { key: 'reason', label: 'Reason' },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
              {
                key: 'action',
                label: 'Action',
                align: 'right',
                render: (r) =>
                  r.status === 'Pending' ? (
                    <div className="inline-flex gap-1.5">
                      <Button size="xs" variant="secondary" onClick={() => handleLeaveDecision(r.id, 'Approved')}>
                        <Check size={12} /> Approve
                      </Button>
                      <Button size="xs" variant="danger" onClick={() => handleLeaveDecision(r.id, 'Rejected')}>
                        <X size={12} /> Reject
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">Processed</span>
                  ),
              },
            ]}
            rows={leaves}
          />
        </Card>
      )}

      {activeSub === 'payroll' && (
        <Card padding="p-0">
          <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>Pay Period: <strong className="text-slate-900">December 2026</strong></span>
            <span>Estimated Net Disbursement: <strong className="text-slate-900 tabular-nums">{fmtBDT(totalPayroll + 48500)}</strong></span>
          </div>
          <DataTable
            columns={[
              { key: 'id', label: 'ID', nowrap: true },
              { key: 'name', label: 'Employee', render: (r) => <span className="font-medium text-slate-900">{r.name}</span> },
              { key: 'department', label: 'Department', nowrap: true },
              { key: 'salary', label: 'Gross Salary', align: 'right', render: (r) => fmtBDT(r.salary) },
              { key: 'ot', label: 'OT Allowance', align: 'right', render: (r) => fmtBDT(r.department.includes('Sewing') || r.department === 'Cutting' ? 4200 : 0) },
              { key: 'net', label: 'Net Payable', align: 'right', render: (r) => <span className="font-semibold text-slate-900">{fmtBDT(r.salary + (r.department.includes('Sewing') || r.department === 'Cutting' ? 4200 : 0))}</span> },
              { key: 'status', label: 'Status', render: () => <Badge tone="info">Ready</Badge> },
            ]}
            rows={employees}
          />
        </Card>
      )}

      {activeSub === 'loans' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Loan ID', nowrap: true, render: (r) => <span className="font-medium">{r.id}</span> },
              { key: 'name', label: 'Employee', render: (r) => <div><div className="font-medium text-slate-900">{r.name}</div><div className="text-xs text-slate-500">{r.department}</div></div> },
              { key: 'amount', label: 'Principal', align: 'right', render: (r) => fmtBDT(r.amount) },
              { key: 'paid', label: 'Paid', align: 'right', render: (r) => fmtBDT(r.paid) },
              { key: 'due', label: 'Balance', align: 'right', render: (r) => <span className="font-medium">{fmtBDT(r.amount - r.paid)}</span> },
              { key: 'monthlyEmi', label: 'Monthly EMI', align: 'right', render: (r) => fmtBDT(r.monthlyEmi) },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={loans}
          />
        </Card>
      )}

      {activeSub === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Shift & Weekend Configuration</h3>
            <div className="space-y-3 text-sm">
              {[
                { name: 'General Shift (Office & Merchandising)', time: '09:00 AM – 06:00 PM' },
                { name: 'Morning Shift (Cutting & Sewing)', time: '08:00 AM – 05:00 PM' },
                { name: 'Evening Shift (Finishing & Packing)', time: '02:00 PM – 10:00 PM' },
                { name: 'Weekly Holiday (Weekend)', time: 'Friday' },
              ].map((s) => (
                <div key={s.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-slate-700 font-medium text-xs sm:text-sm">{s.name}</span>
                  <Badge tone="neutral">{s.time}</Badge>
                </div>
              ))}
            </div>
          </Card>
          <Card padding="p-0">
            <div className="px-5 py-3.5 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900">Holiday Calendar</h3>
            </div>
            <DataTable
              columns={[
                { key: 'date', label: 'Date', nowrap: true },
                { key: 'title', label: 'Holiday', render: (r) => <span className="font-medium text-slate-900">{r.title}</span> },
                { key: 'type', label: 'Type', render: (r) => <Badge tone="neutral">{r.type}</Badge> },
              ]}
              rows={holidays}
            />
          </Card>
        </div>
      )}

      {/* Add Employee Modal */}
      <Modal
        open={modalOpen === 'employee'}
        onClose={() => setModalOpen(null)}
        title="Add New Employee"
        subtitle="Register factory operator, supervisor, or office staff"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button>
            <Button onClick={handleAddEmployee}>Save Employee</Button>
          </>
        }
      >
        <form onSubmit={handleAddEmployee} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Full Name"
            required
            value={empForm.name}
            onChange={(e) => setEmpForm({ ...empForm, name: e.target.value })}
            placeholder="e.g. Ayesha Siddika"
            className="sm:col-span-2"
          />
          <Input
            label="Designation / Role"
            value={empForm.role}
            onChange={(e) => setEmpForm({ ...empForm, role: e.target.value })}
            placeholder="e.g. Sewing Operator"
          />
          <Select
            label="Department"
            value={empForm.department}
            onChange={(e) => setEmpForm({ ...empForm, department: e.target.value })}
          >
            {INITIAL_DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </Select>
          <Input
            label="Phone"
            value={empForm.phone}
            onChange={(e) => setEmpForm({ ...empForm, phone: e.target.value })}
            placeholder="017XX-XXXXXX"
          />
          <Input
            label="Monthly Gross Salary (BDT)"
            type="number"
            value={empForm.salary}
            onChange={(e) => setEmpForm({ ...empForm, salary: e.target.value })}
            placeholder="18000"
          />
          <Select
            label="Shift"
            value={empForm.shift}
            onChange={(e) => setEmpForm({ ...empForm, shift: e.target.value })}
            className="sm:col-span-2"
          >
            <option>Morning (8–5)</option>
            <option>General (9–6)</option>
            <option>Evening (2–10)</option>
          </Select>
        </form>
      </Modal>

      {/* Add Loan Modal */}
      <Modal
        open={modalOpen === 'loan'}
        onClose={() => setModalOpen(null)}
        title="Issue Employee Loan"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button>
            <Button onClick={handleAddLoan}>Record Loan</Button>
          </>
        }
      >
        <form onSubmit={handleAddLoan} className="space-y-3.5">
          <Select
            label="Employee"
            value={loanForm.empId}
            onChange={(e) => setLoanForm({ ...loanForm, empId: e.target.value })}
          >
            {employees.map((e) => (
              <option key={e.id} value={e.id}>{e.name} — {e.department}</option>
            ))}
          </Select>
          <Input
            label="Loan Amount (BDT)"
            type="number"
            value={loanForm.amount}
            onChange={(e) => setLoanForm({ ...loanForm, amount: e.target.value })}
            placeholder="20000"
          />
          <Input
            label="Monthly EMI Deduction (BDT)"
            type="number"
            value={loanForm.monthlyEmi}
            onChange={(e) => setLoanForm({ ...loanForm, monthlyEmi: e.target.value })}
            placeholder="4000"
          />
        </form>
      </Modal>

      {/* Add Holiday Modal */}
      <Modal
        open={modalOpen === 'holiday'}
        onClose={() => setModalOpen(null)}
        title="Add Public Holiday"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button>
            <Button onClick={handleAddHoliday}>Add Holiday</Button>
          </>
        }
      >
        <form onSubmit={handleAddHoliday} className="space-y-3.5">
          <Input
            label="Date"
            type="date"
            value={holidayForm.date}
            onChange={(e) => setHolidayForm({ ...holidayForm, date: e.target.value })}
          />
          <Input
            label="Holiday Title"
            value={holidayForm.title}
            onChange={(e) => setHolidayForm({ ...holidayForm, title: e.target.value })}
            placeholder="e.g. Eid-ul-Fitr"
          />
          <Select
            label="Type"
            value={holidayForm.type}
            onChange={(e) => setHolidayForm({ ...holidayForm, type: e.target.value })}
          >
            <option>Public Holiday</option>
            <option>Factory Holiday</option>
          </Select>
        </form>
      </Modal>
    </div>
  );
}
