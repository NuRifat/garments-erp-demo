import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Scissors,
  Factory,
  ShoppingCart,
  Ship,
  Boxes,
  Landmark,
  Receipt,
  Truck,
  Settings,
} from 'lucide-react';

// Matches img1 + img3 (LC 5 subsections) + new Merchandise section. Outlet remains excluded.
export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    id: 'hr',
    label: 'HR & Employee Management',
    shortLabel: 'HR & Employees',
    icon: Users,
    children: [
      { id: 'attendance', label: 'Attendance' },
      { id: 'attendance-summary', label: 'Attendance Summary' },
      { id: 'leaves', label: 'Leave Requests' },
      { id: 'payroll', label: 'Payroll' },
      { id: 'loans', label: 'Employee Loans' },
      { id: 'employees', label: 'Employees' },
      { id: 'setup', label: 'Setup' },
    ],
  },
  {
    id: 'roles',
    label: 'Roles & Perms',
    icon: ShieldCheck,
  },
  {
    id: 'merchandise',
    label: 'Merchandise',
    icon: Scissors,
    children: [
      { id: 'styles', label: 'Style & Tech Pack' },
      { id: 'costing', label: 'FOB Costing Sheet' },
      { id: 'samples', label: 'Sample Tracking' },
      { id: 'tna', label: 'TNA Calendar' },
      { id: 'booking', label: 'Fabric & Trim Booking' },
    ],
  },
  {
    id: 'production',
    label: 'Production',
    icon: Factory,
    children: [
      { id: 'overview', label: 'Production Floor' },
      { id: 'cutting', label: 'Cutting' },
      { id: 'sewing', label: 'Sewing Lines' },
      { id: 'qc', label: 'Quality Control (QC)' },
      { id: 'finishing', label: 'Finishing & Packing' },
    ],
  },
  {
    id: 'purchases',
    label: 'Purchases',
    icon: ShoppingCart,
    children: [
      { id: 'suppliers', label: 'Suppliers' },
      { id: 'voucher-types', label: 'Voucher Types' },
      { id: 'requisitions', label: 'Purchase Requisitions' },
      { id: 'orders', label: 'Purchase Orders' },
      { id: 'grn', label: 'Receive Inventory (GRN)' },
      { id: 'invoices', label: 'Purchase Invoices' },
      { id: 'returns', label: 'Purchase Returns' },
      { id: 'payments', label: 'Payment Vouchers' },
    ],
  },
  {
    id: 'lc',
    label: 'Letters of Credit',
    icon: Ship,
    children: [
      { id: 'import-lcs', label: 'Import LCs' },
      { id: 'expenses', label: 'LC Expenses & Bank' },
      { id: 'report', label: 'LC Report' },
      { id: 'profit-loss', label: 'Profit & Loss' },
      { id: 'final-account', label: 'Final Account' },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: Boxes,
    children: [
      { id: 'products', label: 'Products' },
      { id: 'categories', label: 'Categories' },
      { id: 'warehouses', label: 'Warehouses' },
      { id: 'stock', label: 'Current Stock' },
      { id: 'transfers', label: 'Stock Transfer' },
      { id: 'opening-stock', label: 'Opening Stock' },
      { id: 'ledger', label: 'Stock Ledger' },
      { id: 'movement-report', label: 'Movement Report' },
    ],
  },
  {
    id: 'accounting',
    label: 'Accounting',
    icon: Landmark,
    children: [
      { id: 'overview', label: 'Overview' },
      { id: 'vouchers', label: 'Vouchers' },
      { id: 'cash-bank', label: 'Cash & Bank Book' },
      { id: 'ledger', label: 'Ledger' },
      { id: 'party-details', label: 'Party Transactions' },
      { id: 'trial-balance', label: 'Trial Balance' },
      { id: 'profit-loss', label: 'Profit & Loss' },
      { id: 'balance-sheet', label: 'Balance Sheet' },
      { id: 'bank-reco', label: 'Bank Reconciliation' },
      { id: 'reports', label: 'Reports' },
      { id: 'accounts', label: 'Chart of Accounts' },
      { id: 'books', label: 'Years & Opening' },
    ],
  },
  {
    id: 'sales',
    label: 'Sales',
    icon: Receipt,
    children: [
      { id: 'hub', label: 'Sales Dashboard' },
      { heading: 'Masters' },
      { id: 'customers', label: 'Customer Ledger' },
      { id: 'voucher-types', label: 'Voucher Types' },
      { heading: 'Transactions' },
      { id: 'quotation', label: 'Sales Quotation' },
      { id: 'sales-order', label: 'Sales Order' },
      { id: 'receipt-voucher', label: 'Receipt Voucher' },
      { id: 'delivery-order', label: 'Delivery Order' },
      { id: 'sales-challan', label: 'Sales Challan' },
      { id: 'sales-invoice', label: 'Sales Invoice' },
      { id: 'sales-return', label: 'Sales Return' },
    ],
  },
  {
    id: 'transport',
    label: 'Transport & Fleet',
    icon: Truck,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    children: [
      { id: 'cms', label: 'Company & CMS' },
      { id: 'activity-log', label: 'Activity Log' },
    ],
  },
];

export const DEFAULT_SUB = {
  hr: 'employees',
  merchandise: 'styles',
  production: 'overview',
  purchases: 'orders',
  lc: 'import-lcs',
  inventory: 'stock',
  accounting: 'overview',
  sales: 'hub',
  settings: 'cms',
};

export function findNavTitle(moduleId, subId) {
  const mod = NAV_ITEMS.find((m) => m.id === moduleId);
  if (!mod) return { moduleLabel: 'Dashboard', subLabel: '' };
  const sub = mod.children?.find((c) => c.id === subId);
  return {
    moduleLabel: mod.label,
    subLabel: sub?.label || '',
  };
}
