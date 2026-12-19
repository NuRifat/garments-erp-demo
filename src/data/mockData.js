export const INITIAL_COMPANY = {
  name: 'MRM Fashion Wear',
  shortName: 'MRM Fashion Wear',
  factoryUnit: 'Gazipur Unit-1 (Knit & Woven)',
  address: 'Plot 14, BSCIC Industrial Area, Konabari, Gazipur-1700, Bangladesh',
  phone: '+880 2-9294810',
  email: 'info@mrmfashionwear.com',
  website: 'www.mrmfashionwear.com',
  bin: '002481920-0102',
  epbReg: 'EPB/BGMEA-4821',
  currency: 'BDT',
  exchangeRate: 119.5,
  invoiceFooter: 'Thank you for your business. Export proceeds to be realized through designated LC bank.',
  fiscalYear: 'FY 2026–27',
};

export const INITIAL_DEPARTMENTS = [
  'Merchandising',
  'Cutting',
  'Sewing Line A',
  'Sewing Line B',
  'Finishing & Packing',
  'Quality Control (QC)',
  'Store & Inventory',
  'Commercial & LC',
  'Accounts & Finance',
  'HR & Admin',
  'Transport',
];

export const INITIAL_EMPLOYEES = [
  { id: 'EMP-101', name: 'Nusrat Jahan', role: 'Senior Merchandiser', department: 'Merchandising', phone: '01711-234890', salary: 68000, joinDate: '2022-03-14', shift: 'General (9–6)', status: 'Active' },
  { id: 'EMP-102', name: 'Kamrul Hasan', role: 'Production Manager', department: 'Sewing Line A', phone: '01715-890123', salary: 92000, joinDate: '2020-07-01', shift: 'Morning (8–5)', status: 'Active' },
  { id: 'EMP-103', name: 'Sadia Afrin', role: 'QC Inspector', department: 'Quality Control (QC)', phone: '01819-442211', salary: 28000, joinDate: '2023-01-10', shift: 'Morning (8–5)', status: 'Active' },
  { id: 'EMP-104', name: 'Rafiqul Islam', role: 'Cutting Master', department: 'Cutting', phone: '01912-331144', salary: 42000, joinDate: '2021-05-20', shift: 'Morning (8–5)', status: 'Active' },
  { id: 'EMP-105', name: 'Momena Begum', role: 'Senior Sewing Operator', department: 'Sewing Line A', phone: '01678-554433', salary: 16500, joinDate: '2022-09-05', shift: 'Morning (8–5)', status: 'Active' },
  { id: 'EMP-106', name: 'Shafiqur Rahman', role: 'Commercial Officer (LC)', department: 'Commercial & LC', phone: '01718-776655', salary: 58000, joinDate: '2021-11-12', shift: 'General (9–6)', status: 'Active' },
  { id: 'EMP-107', name: 'Tanvir Ahmed', role: 'Store Keeper', department: 'Store & Inventory', phone: '01730-998877', salary: 26000, joinDate: '2023-04-02', shift: 'Morning (8–5)', status: 'Active' },
  { id: 'EMP-108', name: 'Farhana Yasmin', role: 'Accounts Executive', department: 'Accounts & Finance', phone: '01712-665544', salary: 45000, joinDate: '2022-06-18', shift: 'General (9–6)', status: 'Active' },
  { id: 'EMP-109', name: 'Jashim Uddin', role: 'Finishing Supervisor', department: 'Finishing & Packing', phone: '01814-223344', salary: 34000, joinDate: '2021-02-09', shift: 'Evening (2–10)', status: 'Active' },
  { id: 'EMP-110', name: 'Rina Akter', role: 'Sewing Operator', department: 'Sewing Line B', phone: '01920-112299', salary: 14800, joinDate: '2024-01-15', shift: 'Morning (8–5)', status: 'On Leave' },
  { id: 'EMP-111', name: 'Imran Hossain', role: 'Fleet Coordinator', department: 'Transport', phone: '01755-884422', salary: 36000, joinDate: '2022-10-01', shift: 'General (9–6)', status: 'Active' },
  { id: 'EMP-112', name: 'Shamima Nasrin', role: 'HR Officer', department: 'HR & Admin', phone: '01719-330011', salary: 40000, joinDate: '2023-03-01', shift: 'General (9–6)', status: 'Active' },
];

export const INITIAL_ATTENDANCE = [
  { id: 'ATT-1', empId: 'EMP-101', name: 'Nusrat Jahan', department: 'Merchandising', date: '2026-12-19', checkIn: '08:54', checkOut: '18:10', otHours: 0, status: 'Present' },
  { id: 'ATT-2', empId: 'EMP-102', name: 'Kamrul Hasan', department: 'Sewing Line A', date: '2026-12-19', checkIn: '07:52', checkOut: '19:00', otHours: 2, status: 'Present' },
  { id: 'ATT-3', empId: 'EMP-103', name: 'Sadia Afrin', department: 'Quality Control (QC)', date: '2026-12-19', checkIn: '08:18', checkOut: '17:30', otHours: 0.5, status: 'Late' },
  { id: 'ATT-4', empId: 'EMP-104', name: 'Rafiqul Islam', department: 'Cutting', date: '2026-12-19', checkIn: '07:58', checkOut: '18:00', otHours: 1, status: 'Present' },
  { id: 'ATT-5', empId: 'EMP-105', name: 'Momena Begum', department: 'Sewing Line A', date: '2026-12-19', checkIn: '07:55', checkOut: '19:00', otHours: 2, status: 'Present' },
  { id: 'ATT-6', empId: 'EMP-106', name: 'Shafiqur Rahman', department: 'Commercial & LC', date: '2026-12-19', checkIn: '09:05', checkOut: '18:20', otHours: 0, status: 'Present' },
  { id: 'ATT-7', empId: 'EMP-107', name: 'Tanvir Ahmed', department: 'Store & Inventory', date: '2026-12-19', checkIn: '—', checkOut: '—', otHours: 0, status: 'Absent' },
  { id: 'ATT-8', empId: 'EMP-108', name: 'Farhana Yasmin', department: 'Accounts & Finance', date: '2026-12-19', checkIn: '08:59', checkOut: '18:05', otHours: 0, status: 'Present' },
  { id: 'ATT-9', empId: 'EMP-109', name: 'Jashim Uddin', department: 'Finishing & Packing', date: '2026-12-19', checkIn: '13:55', checkOut: '22:00', otHours: 0, status: 'Present' },
  { id: 'ATT-10', empId: 'EMP-110', name: 'Rina Akter', department: 'Sewing Line B', date: '2026-12-19', checkIn: '—', checkOut: '—', otHours: 0, status: 'On Leave' },
];

export const INITIAL_LEAVES = [
  { id: 'LV-201', empId: 'EMP-110', name: 'Rina Akter', department: 'Sewing Line B', type: 'Sick Leave', from: '2026-12-18', to: '2026-12-20', days: 3, reason: 'Fever and rest advised', status: 'Approved' },
  { id: 'LV-202', empId: 'EMP-103', name: 'Sadia Afrin', department: 'Quality Control (QC)', type: 'Casual Leave', from: '2026-12-24', to: '2026-12-25', days: 2, reason: 'Family program', status: 'Pending' },
  { id: 'LV-203', empId: 'EMP-105', name: 'Momena Begum', department: 'Sewing Line A', type: 'Earned Leave', from: '2026-12-28', to: '2026-12-30', days: 3, reason: 'Personal travel to village', status: 'Pending' },
  { id: 'LV-204', empId: 'EMP-107', name: 'Tanvir Ahmed', department: 'Store & Inventory', type: 'Casual Leave', from: '2026-12-19', to: '2026-12-19', days: 1, reason: 'Urgent bank work', status: 'Rejected' },
];

export const INITIAL_LOANS = [
  { id: 'LN-01', empId: 'EMP-104', name: 'Rafiqul Islam', department: 'Cutting', amount: 40000, paid: 25000, monthlyEmi: 5000, issuedDate: '2026-07-01', status: 'Active' },
  { id: 'LN-02', empId: 'EMP-109', name: 'Jashim Uddin', department: 'Finishing & Packing', amount: 25000, paid: 25000, monthlyEmi: 5000, issuedDate: '2026-05-01', status: 'Settled' },
  { id: 'LN-03', empId: 'EMP-105', name: 'Momena Begum', department: 'Sewing Line A', amount: 15000, paid: 6000, monthlyEmi: 3000, issuedDate: '2026-10-01', status: 'Active' },
];

export const INITIAL_HOLIDAYS = [
  { id: 'H-1', date: '2026-12-16', title: 'Victory Day', type: 'Public Holiday' },
  { id: 'H-2', date: '2026-12-25', title: 'Christmas Day', type: 'Public Holiday' },
  { id: 'H-3', date: '2027-02-21', title: 'International Mother Language Day', type: 'Public Holiday' },
  { id: 'H-4', date: '2027-03-26', title: 'Independence Day', type: 'Public Holiday' },
];

export const INITIAL_ROLES = [
  {
    id: 'ROLE-ADMIN',
    name: 'Super Admin',
    description: 'Full access to every factory, commercial, and financial module.',
    users: 2,
    permissions: {
      dashboard: { view: true, create: true, edit: true, approve: true },
      hr: { view: true, create: true, edit: true, approve: true },
      purchases: { view: true, create: true, edit: true, approve: true },
      lc: { view: true, create: true, edit: true, approve: true },
      inventory: { view: true, create: true, edit: true, approve: true },
      accounting: { view: true, create: true, edit: true, approve: true },
      sales: { view: true, create: true, edit: true, approve: true },
      transport: { view: true, create: true, edit: true, approve: true },
      settings: { view: true, create: true, edit: true, approve: true },
    },
  },
  {
    id: 'ROLE-MERCH',
    name: 'Merchandiser',
    description: 'Manages buyer quotations, sales orders, fabric PRs, and shipment follow-ups.',
    users: 5,
    permissions: {
      dashboard: { view: true, create: false, edit: false, approve: false },
      hr: { view: false, create: false, edit: false, approve: false },
      purchases: { view: true, create: true, edit: true, approve: false },
      lc: { view: true, create: false, edit: false, approve: false },
      inventory: { view: true, create: false, edit: false, approve: false },
      accounting: { view: false, create: false, edit: false, approve: false },
      sales: { view: true, create: true, edit: true, approve: false },
      transport: { view: true, create: false, edit: false, approve: false },
      settings: { view: false, create: false, edit: false, approve: false },
    },
  },
  {
    id: 'ROLE-STORE',
    name: 'Store Officer',
    description: 'Handles GRN receiving, fabric/trim stock ledger, and warehouse transfers.',
    users: 4,
    permissions: {
      dashboard: { view: true, create: false, edit: false, approve: false },
      hr: { view: false, create: false, edit: false, approve: false },
      purchases: { view: true, create: true, edit: false, approve: false },
      lc: { view: false, create: false, edit: false, approve: false },
      inventory: { view: true, create: true, edit: true, approve: true },
      accounting: { view: false, create: false, edit: false, approve: false },
      sales: { view: false, create: false, edit: false, approve: false },
      transport: { view: true, create: false, edit: false, approve: false },
      settings: { view: false, create: false, edit: false, approve: false },
    },
  },
  {
    id: 'ROLE-ACC',
    name: 'Accounts Manager',
    description: 'Full access to vouchers, ledgers, bank reco, P&L, and supplier payments.',
    users: 3,
    permissions: {
      dashboard: { view: true, create: false, edit: false, approve: false },
      hr: { view: true, create: false, edit: false, approve: true },
      purchases: { view: true, create: false, edit: false, approve: true },
      lc: { view: true, create: false, edit: false, approve: true },
      inventory: { view: true, create: false, edit: false, approve: false },
      accounting: { view: true, create: true, edit: true, approve: true },
      sales: { view: true, create: false, edit: false, approve: true },
      transport: { view: true, create: false, edit: false, approve: false },
      settings: { view: false, create: false, edit: false, approve: false },
    },
  },
  {
    id: 'ROLE-COMM',
    name: 'Commercial / LC Officer',
    description: 'Opens Back-to-Back LCs, tracks shipments, and manages export documentation.',
    users: 2,
    permissions: {
      dashboard: { view: true, create: false, edit: false, approve: false },
      hr: { view: false, create: false, edit: false, approve: false },
      purchases: { view: true, create: true, edit: true, approve: false },
      lc: { view: true, create: true, edit: true, approve: true },
      inventory: { view: true, create: false, edit: false, approve: false },
      accounting: { view: true, create: false, edit: false, approve: false },
      sales: { view: true, create: true, edit: true, approve: false },
      transport: { view: true, create: true, edit: false, approve: false },
      settings: { view: false, create: false, edit: false, approve: false },
    },
  },
];

export const INITIAL_SUPPLIERS = [
  { id: 'SUP-01', name: 'Square Textiles Ltd.', category: 'Yarn & Knit Fabric', contact: 'Ashraf Ali', phone: '01711-001122', country: 'Bangladesh', balance: 1450000, status: 'Active' },
  { id: 'SUP-02', name: 'Ha-Meem Denim Mill', category: 'Denim Fabric', contact: 'Ziaul Haque', phone: '01712-334455', country: 'Bangladesh', balance: 980000, status: 'Active' },
  { id: 'SUP-03', name: 'YKK Bangladesh Pte Ltd.', category: 'Zippers & Sliders', contact: 'Kenji Sato', phone: '01713-556677', country: 'Bangladesh', balance: 320000, status: 'Active' },
  { id: 'SUP-04', name: 'Coats Bangladesh Ltd.', category: 'Sewing Thread', contact: 'Rezaul Karim', phone: '01714-778899', country: 'Bangladesh', balance: 185000, status: 'Active' },
  { id: 'SUP-05', name: 'Zhejiang Rongsheng Textile', category: 'Polyester & Interlining', contact: 'Wei Chen', phone: '+86 571-889012', country: 'China', balance: 2150000, status: 'Active' },
  { id: 'SUP-06', name: 'Avery Dennison BD', category: 'Woven Labels & Hangtags', contact: 'Nadia Islam', phone: '01716-223311', country: 'Bangladesh', balance: 95000, status: 'Active' },
  { id: 'SUP-07', name: 'Bengal Poly & Packaging', category: 'Export Cartons & Polybags', contact: 'Monir Hossain', phone: '01718-445566', country: 'Bangladesh', balance: 142000, status: 'Active' },
];

export const INITIAL_PURCHASE_REQS = [
  { id: 'PR-2026-081', date: '2026-12-16', dept: 'Merchandising', item: '100% Cotton Single Jersey 180 GSM', qty: 4500, unit: 'KG', estAmount: 2475000, buyerOrder: 'SO-2610', status: 'Pending' },
  { id: 'PR-2026-082', date: '2026-12-15', dept: 'Cutting', item: '12oz Indigo Stretch Denim Fabric', qty: 3200, unit: 'YDS', estAmount: 1216000, buyerOrder: 'SO-2611', status: 'Approved' },
  { id: 'PR-2026-083', date: '2026-12-14', dept: 'Finishing & Packing', item: '5-Ply Export Master Cartons', qty: 2000, unit: 'PCS', estAmount: 220000, buyerOrder: 'SO-2610', status: 'Converted' },
  { id: 'PR-2026-084', date: '2026-12-12', dept: 'Sewing Line A', item: 'YKK #5 Brass Metal Zippers (7")', qty: 18000, unit: 'PCS', estAmount: 432000, buyerOrder: 'SO-2611', status: 'Approved' },
];

export const INITIAL_PURCHASE_ORDERS = [
  { id: 'PO-2026-114', date: '2026-12-17', supplier: 'Square Textiles Ltd.', item: '100% Cotton Single Jersey 180 GSM', qty: 4500, unit: 'KG', amount: 2430000, deliveryDate: '2026-12-26', status: 'Issued' },
  { id: 'PO-2026-115', date: '2026-12-15', supplier: 'YKK Bangladesh Pte Ltd.', item: 'YKK #5 Brass Metal Zippers (7")', qty: 18000, unit: 'PCS', amount: 428000, deliveryDate: '2026-12-22', status: 'Partial' },
  { id: 'PO-2026-116', date: '2026-12-13', supplier: 'Coats Bangladesh Ltd.', item: '40/2 Spun Polyester Sewing Thread', qty: 1200, unit: 'Cone', amount: 216000, deliveryDate: '2026-12-18', status: 'Received' },
  { id: 'PO-2026-117', date: '2026-12-12', supplier: 'Bengal Poly & Packaging', item: '5-Ply Export Master Cartons', qty: 2000, unit: 'PCS', amount: 210000, deliveryDate: '2026-12-20', status: 'Received' },
  { id: 'PO-2026-118', date: '2026-12-10', supplier: 'Zhejiang Rongsheng Textile', item: 'Fusible Interlining & Pocketing', qty: 8000, unit: 'MTR', amount: 960000, deliveryDate: '2027-01-05', status: 'In Transit' },
];

export const INITIAL_GRNS = [
  { id: 'GRN-401', date: '2026-12-18', poRef: 'PO-2026-116', supplier: 'Coats Bangladesh Ltd.', warehouse: 'Accessories Store', item: '40/2 Spun Polyester Sewing Thread', receivedQty: 1200, unit: 'Cone', status: 'Received' },
  { id: 'GRN-402', date: '2026-12-18', poRef: 'PO-2026-117', supplier: 'Bengal Poly & Packaging', warehouse: 'Main Fabric Godown', item: '5-Ply Export Master Cartons', receivedQty: 2000, unit: 'PCS', status: 'Received' },
  { id: 'GRN-403', date: '2026-12-17', poRef: 'PO-2026-115', supplier: 'YKK Bangladesh Pte Ltd.', warehouse: 'Accessories Store', item: 'YKK #5 Brass Metal Zippers (7")', receivedQty: 10000, unit: 'PCS', status: 'Partial' },
];

export const INITIAL_PURCHASE_INVOICES = [
  { id: 'PINV-311', date: '2026-12-18', supplier: 'Coats Bangladesh Ltd.', poRef: 'PO-2026-116', subtotal: 216000, vat: 10800, total: 226800, paid: 226800, status: 'Paid' },
  { id: 'PINV-312', date: '2026-12-18', supplier: 'Bengal Poly & Packaging', poRef: 'PO-2026-117', subtotal: 210000, vat: 10500, total: 220500, paid: 78500, status: 'Partial' },
  { id: 'PINV-313', date: '2026-12-11', supplier: 'Square Textiles Ltd.', poRef: 'PO-2026-109', subtotal: 1450000, vat: 0, total: 1450000, paid: 0, status: 'Overdue' },
];

export const INITIAL_PURCHASE_RETURNS = [
  { id: 'PRET-09', date: '2026-12-14', supplier: 'Ha-Meem Denim Mill', item: '12oz Indigo Denim (Shade Mismatch)', qty: 180, unit: 'YDS', amount: 68400, status: 'Returned' },
  { id: 'PRET-10', date: '2026-12-08', supplier: 'Avery Dennison BD', item: 'Woven Main Labels (Print Defect)', qty: 1500, unit: 'PCS', amount: 12000, status: 'Settled' },
];

export const INITIAL_SUPPLIER_PAYMENTS = [
  { id: 'PV-901', date: '2026-12-18', supplier: 'Coats Bangladesh Ltd.', method: 'Bank Transfer (DBBL)', ref: 'TXN-88412', amount: 226800, status: 'Posted' },
  { id: 'PV-902', date: '2026-12-17', supplier: 'Bengal Poly & Packaging', method: 'Cheque (Brac Bank)', ref: 'CHQ-40219', amount: 78500, status: 'Posted' },
  { id: 'PV-903', date: '2026-12-12', supplier: 'YKK Bangladesh Pte Ltd.', method: 'BEFTN (City Bank)', ref: 'BEF-90344', amount: 195000, status: 'Posted' },
];

export const INITIAL_LCS = [
  {
    id: 'LC-2026-0412',
    lcType: 'Back-to-Back (Import)',
    proformaInvoice: 'PI-RS-2026-88',
    bank: 'City Bank PLC — Gulshan Br.',
    supplier: 'Zhejiang Rongsheng Textile',
    item: 'Fusible Interlining & Polyester Twill',
    hsCode: '5903.90.00',
    masterLc: 'EXP-HM-2026-881',
    quantity: 12000,
    receivedQty: 4500,
    unit: 'MTR',
    amountUsd: 48500,
    exchangeRate: 119.5,
    openDate: '2026-11-22',
    shipmentDate: '2026-12-28',
    expiryDate: '2027-01-25',
    port: 'Chattogram Sea Port',
    status: 'PORT_ARRIVED',
    bankPaid: true,
    freightCost: 245000,
    customsDuty: 412000,
    cnfAndPort: 148000,
    bankCharges: 64500,
    overheadCost: 42000,
    realizedSales: 4820000,
    closingStockValue: 2650000,
  },
  {
    id: 'LC-2026-0419',
    lcType: 'Local B2B LC',
    proformaInvoice: 'PI-SQ-2026-104',
    bank: 'BRAC Bank — Motijheel',
    supplier: 'Square Textiles Ltd.',
    item: '40s Combed Cotton Yarn',
    hsCode: '5205.23.00',
    masterLc: 'EXP-ZARA-2026-304',
    quantity: 22000,
    receivedQty: 14000,
    unit: 'KG',
    amountUsd: 62000,
    exchangeRate: 119.5,
    openDate: '2026-12-01',
    shipmentDate: '2026-12-20',
    expiryDate: '2027-02-15',
    port: 'Gazipur Factory Gate',
    status: 'SHIPPED',
    bankPaid: false,
    freightCost: 92000,
    customsDuty: 0,
    cnfAndPort: 28000,
    bankCharges: 58000,
    overheadCost: 31000,
    realizedSales: 6240000,
    closingStockValue: 2150000,
  },
  {
    id: 'LC-2026-0398',
    lcType: 'Sight LC (Import)',
    proformaInvoice: 'PI-YKK-2026-51',
    bank: 'Dutch-Bangla Bank PLC',
    supplier: 'YKK Japan / HK',
    item: 'Concealed & Brass Metal Zippers',
    hsCode: '9607.11.00',
    masterLc: 'EXP-MS-2026-512',
    quantity: 45000,
    receivedQty: 45000,
    unit: 'PCS',
    amountUsd: 19400,
    exchangeRate: 119.0,
    openDate: '2026-10-18',
    shipmentDate: '2026-11-30',
    expiryDate: '2026-12-28',
    port: 'Dhaka Airport (Air Cargo)',
    status: 'CLOSED',
    bankPaid: true,
    freightCost: 118000,
    customsDuty: 194000,
    cnfAndPort: 54000,
    bankCharges: 32500,
    overheadCost: 18500,
    realizedSales: 3190000,
    closingStockValue: 0,
  },
  {
    id: 'LC-2026-0425',
    lcType: 'Back-to-Back (Import)',
    proformaInvoice: 'PI-TT-2026-29',
    bank: 'Eastern Bank PLC',
    supplier: 'TexTech Dyes & Chemicals',
    item: 'Reactive Dyes & Softener Auxiliaries',
    hsCode: '3204.16.00',
    masterLc: 'EXP-NEXT-2026-719',
    quantity: 8500,
    receivedQty: 0,
    unit: 'KG',
    amountUsd: 24800,
    exchangeRate: 119.5,
    openDate: '2026-12-10',
    shipmentDate: '2027-01-08',
    expiryDate: '2027-02-20',
    port: 'Chattogram Sea Port',
    status: 'OPENED',
    bankPaid: false,
    freightCost: 135000,
    customsDuty: 248000,
    cnfAndPort: 68000,
    bankCharges: 41000,
    overheadCost: 22000,
    realizedSales: 0,
    closingStockValue: 3477600,
  },
  {
    id: 'LC-2026-0404',
    lcType: 'Back-to-Back (Import)',
    proformaInvoice: 'PI-HD-2026-73',
    bank: 'City Bank PLC — Gulshan Br.',
    supplier: 'Arvind Denim Mill (India)',
    item: '12oz Indigo Stretch Denim Fabric',
    hsCode: '5209.42.00',
    masterLc: 'EXP-ZARA-2026-309',
    quantity: 16000,
    receivedQty: 16000,
    unit: 'YDS',
    amountUsd: 44000,
    exchangeRate: 119.2,
    openDate: '2026-11-04',
    shipmentDate: '2026-12-06',
    expiryDate: '2027-01-12',
    port: 'Benapole Land Port',
    status: 'RECEIVED',
    bankPaid: true,
    freightCost: 165000,
    customsDuty: 392000,
    cnfAndPort: 94000,
    bankCharges: 52000,
    overheadCost: 36000,
    realizedSales: 6580000,
    closingStockValue: 640000,
  },
];

export const INITIAL_LC_EXPENSES = [
  { id: 'LCX-101', date: '2026-12-18', lcId: 'LC-2026-0412', head: 'Customs Duty & AIT', bankOrVendor: 'Chattogram Customs House', amount: 412000, status: 'Paid' },
  { id: 'LCX-102', date: '2026-12-16', lcId: 'LC-2026-0412', head: 'Sea Freight & BL Release', bankOrVendor: 'Maersk Line BD', amount: 245000, status: 'Paid' },
  { id: 'LCX-103', date: '2026-12-14', lcId: 'LC-2026-0419', head: 'LC Opening Commission & Swift', bankOrVendor: 'BRAC Bank — Motijheel', amount: 58000, status: 'Paid' },
  { id: 'LCX-104', date: '2026-12-12', lcId: 'LC-2026-0412', head: 'C&F & Port Demurrage', bankOrVendor: 'PortLink C&F Agents', amount: 148000, status: 'Due' },
  { id: 'LCX-105', date: '2026-12-09', lcId: 'LC-2026-0404', head: 'Customs Duty & VAT', bankOrVendor: 'Benapole Customs', amount: 392000, status: 'Paid' },
  { id: 'LCX-106', date: '2026-12-07', lcId: 'LC-2026-0425', head: 'Marine Insurance Cover', bankOrVendor: 'Green Delta Insurance', amount: 41000, status: 'Due' },
  { id: 'LCX-107', date: '2026-11-30', lcId: 'LC-2026-0398', head: 'Air Cargo Freight', bankOrVendor: 'DHL Global Forwarding', amount: 118000, status: 'Paid' },
];

export const INITIAL_STYLES = [
  { id: 'STY-501', buyer: 'H&M Sourcing (Sweden)', styleName: "Men's Crewneck Basic Tee", season: 'SS-27', fabric: '100% Cotton Single Jersey 180 GSM', targetFob: 3.45, estQty: 30000, merchandiser: 'Nusrat Jahan', status: 'Confirmed' },
  { id: 'STY-502', buyer: 'Zara / Inditex Group', styleName: 'Slim Fit Indigo Stretch Jeans', season: 'SS-27', fabric: '12oz Indigo Stretch Denim', targetFob: 9.40, estQty: 16000, merchandiser: 'Nusrat Jahan', status: 'PP Sample' },
  { id: 'STY-503', buyer: 'Marks & Spencer PLC', styleName: 'Oxford Long-Sleeve Woven Shirt', season: 'AW-26', fabric: '100% Cotton Oxford 135 GSM', targetFob: 7.50, estQty: 12000, merchandiser: 'Sadia Afrin', status: 'Running' },
  { id: 'STY-504', buyer: 'Next PLC', styleName: 'Heavyweight Pique Polo Shirt', season: 'SS-27', fabric: 'Cotton Pique 220 GSM', targetFob: 5.45, estQty: 14000, merchandiser: 'Nusrat Jahan', status: 'Fit Sample' },
  { id: 'STY-505', buyer: 'Target Sourcing Services', styleName: 'Fleece Pullover Hoodie', season: 'AW-26', fabric: 'Brushed CVC Fleece 300 GSM', targetFob: 10.75, estQty: 10000, merchandiser: 'Kamrul Hasan', status: 'Confirmed' },
  { id: 'STY-506', buyer: 'Aarong Lifestyle (Local)', styleName: 'Kids Cotton Jogger Set', season: 'SS-27', fabric: 'French Terry 240 GSM', targetFob: 6.20, estQty: 3500, merchandiser: 'Sadia Afrin', status: 'Inquiry' },
];

export const INITIAL_COSTINGS = [
  { id: 'CST-201', styleId: 'STY-501', styleName: "Men's Crewneck Basic Tee", buyer: 'H&M Sourcing', fabricCost: 1.62, trimCost: 0.34, cmCost: 0.78, washPrint: 0.22, commercial: 0.14, profitPct: 11, qty: 30000, status: 'Approved' },
  { id: 'CST-202', styleId: 'STY-502', styleName: 'Slim Fit Indigo Stretch Jeans', buyer: 'Zara / Inditex', fabricCost: 4.35, trimCost: 0.92, cmCost: 1.95, washPrint: 0.85, commercial: 0.32, profitPct: 12, qty: 16000, status: 'Pending' },
  { id: 'CST-203', styleId: 'STY-503', styleName: 'Oxford Long-Sleeve Woven Shirt', buyer: 'Marks & Spencer', fabricCost: 3.40, trimCost: 0.68, cmCost: 1.85, washPrint: 0.35, commercial: 0.28, profitPct: 13, qty: 12000, status: 'Approved' },
  { id: 'CST-204', styleId: 'STY-505', styleName: 'Fleece Pullover Hoodie', buyer: 'Target Sourcing', fabricCost: 5.10, trimCost: 0.98, cmCost: 2.30, washPrint: 0.72, commercial: 0.38, profitPct: 13, qty: 10000, status: 'Approved' },
];

export const INITIAL_SAMPLES = [
  { id: 'SMP-11', styleId: 'STY-501', buyer: 'H&M Sourcing', stage: 'PP Sample', dueDate: '2026-12-22', sentDate: '2026-12-16', feedback: 'Approved with minor stitch tension note', status: 'Approved' },
  { id: 'SMP-12', styleId: 'STY-502', buyer: 'Zara / Inditex', stage: 'PP Sample', dueDate: '2026-12-24', sentDate: '2026-12-18', feedback: 'Awaiting buyer wash-shade comment', status: 'Pending' },
  { id: 'SMP-13', styleId: 'STY-504', buyer: 'Next PLC', stage: 'Fit Sample', dueDate: '2026-12-26', sentDate: '—', feedback: 'Collar rib dyeing in progress', status: 'Fit Sample' },
  { id: 'SMP-14', styleId: 'STY-506', buyer: 'Aarong Lifestyle', stage: 'Proto', dueDate: '2026-12-29', sentDate: '—', feedback: 'Pattern grading completed', status: 'Proto' },
];

export const INITIAL_TNA = [
  { id: 'TNA-1', orderRef: 'SO-2610', buyer: 'H&M Sourcing', milestone: 'Yarn & Fabric In-house', planDate: '2026-12-22', owner: 'Tanvir Ahmed', status: 'On Track' },
  { id: 'TNA-2', orderRef: 'SO-2610', buyer: 'H&M Sourcing', milestone: 'Cutting Start (Line A)', planDate: '2026-12-26', owner: 'Rafiqul Islam', status: 'Planned' },
  { id: 'TNA-3', orderRef: 'SO-2611', buyer: 'Zara / Inditex', milestone: 'PP Sample Approval', planDate: '2026-12-20', owner: 'Nusrat Jahan', status: 'At Risk' },
  { id: 'TNA-4', orderRef: 'SO-2612', buyer: 'Marks & Spencer', milestone: 'Final Buyer Inspection (AQL)', planDate: '2026-12-17', owner: 'Sadia Afrin', status: 'Done' },
  { id: 'TNA-5', orderRef: 'SO-2613', buyer: 'Target Sourcing', milestone: 'Packing & Carton Ready', planDate: '2026-12-21', owner: 'Jashim Uddin', status: 'On Track' },
];

export const INITIAL_BOOKINGS = [
  { id: 'BK-701', orderRef: 'SO-2610', style: "Men's Crewneck Basic Tee", item: 'Cotton Single Jersey 180 GSM', requiredQty: 6900, unit: 'KG', supplier: 'Square Textiles Ltd.', targetDate: '2026-12-24', status: 'Booked' },
  { id: 'BK-702', orderRef: 'SO-2611', style: 'Slim Fit Indigo Jeans', item: 'YKK #5 Brass Metal Zippers', requiredQty: 16500, unit: 'PCS', supplier: 'YKK Bangladesh Pte Ltd.', targetDate: '2026-12-22', status: 'Received' },
  { id: 'BK-703', orderRef: 'SO-2613', style: 'Fleece Pullover Hoodie', item: '5-Ply Export Master Cartons', requiredQty: 420, unit: 'PCS', supplier: 'Bengal Poly & Packaging', targetDate: '2026-12-21', status: 'Pending' },
];

export const INITIAL_CATEGORIES = [
  { id: 'CAT-1', name: 'Knit Fabrics', group: 'Raw Material', count: 2 },
  { id: 'CAT-2', name: 'Woven Fabrics', group: 'Raw Material', count: 2 },
  { id: 'CAT-3', name: 'Yarn', group: 'Raw Material', count: 1 },
  { id: 'CAT-4', name: 'Trims & Accessories', group: 'Raw Material', count: 4 },
  { id: 'CAT-5', name: 'Packaging', group: 'Raw Material', count: 2 },
  { id: 'CAT-6', name: 'Finished Garments', group: 'Finished Goods', count: 6 },
];

export const INITIAL_WAREHOUSES = [
  { id: 'WH-1', name: 'Main Fabric Godown', location: 'Gazipur Unit-1, Ground Floor', type: 'Raw Material', capacity: '85 MT', utilization: 78 },
  { id: 'WH-2', name: 'Accessories & Trims Store', location: 'Gazipur Unit-1, Block B', type: 'Trims & Labels', capacity: '120 Racks', utilization: 64 },
  { id: 'WH-3', name: 'Bonded Warehouse', location: 'Gazipur Unit-1, Customs Zone', type: 'Duty-Free Import', capacity: '60 MT', utilization: 52 },
  { id: 'WH-4', name: 'Finished Goods Depot', location: 'Gazipur Unit-2, Dispatch Bay', type: 'Finished Goods', capacity: '95,000 PCS', utilization: 71 },
];

export const INITIAL_PRODUCTS = [
  { id: 'RM-101', sku: 'FAB-SJ-180', name: 'Cotton Single Jersey (180 GSM)', category: 'Knit Fabrics', type: 'Raw Material', unit: 'KG', stock: 3420, reorder: 1000, unitPrice: 540, warehouse: 'Main Fabric Godown' },
  { id: 'RM-102', sku: 'FAB-FLC-300', name: 'Brushed Fleece Fabric (300 GSM)', category: 'Knit Fabrics', type: 'Raw Material', unit: 'KG', stock: 820, reorder: 900, unitPrice: 680, warehouse: 'Main Fabric Godown' },
  { id: 'RM-103', sku: 'FAB-DNM-12', name: '12oz Indigo Stretch Denim', category: 'Woven Fabrics', type: 'Raw Material', unit: 'YDS', stock: 6150, reorder: 2000, unitPrice: 380, warehouse: 'Bonded Warehouse' },
  { id: 'RM-104', sku: 'FAB-OXF-135', name: 'Oxford Woven Shirting (Cotton)', category: 'Woven Fabrics', type: 'Raw Material', unit: 'YDS', stock: 2900, reorder: 1000, unitPrice: 290, warehouse: 'Main Fabric Godown' },
  { id: 'RM-105', sku: 'YRN-40C', name: '40s Combed Cotton Yarn', category: 'Yarn', type: 'Raw Material', unit: 'KG', stock: 4100, reorder: 1500, unitPrice: 410, warehouse: 'Bonded Warehouse' },
  { id: 'RM-106', sku: 'TRM-ZIP-5', name: 'YKK #5 Brass Metal Zippers (7")', category: 'Trims & Accessories', type: 'Raw Material', unit: 'PCS', stock: 12400, reorder: 5000, unitPrice: 24, warehouse: 'Accessories & Trims Store' },
  { id: 'RM-107', sku: 'TRM-BTN-4H', name: 'Resin 4-Hole Shirt Buttons', category: 'Trims & Accessories', type: 'Raw Material', unit: 'Gross', stock: 380, reorder: 500, unitPrice: 115, warehouse: 'Accessories & Trims Store' },
  { id: 'RM-108', sku: 'TRM-THR-40', name: '40/2 Spun Polyester Sewing Thread', category: 'Trims & Accessories', type: 'Raw Material', unit: 'Cone', stock: 1650, reorder: 400, unitPrice: 180, warehouse: 'Accessories & Trims Store' },
  { id: 'RM-109', sku: 'TRM-LBL-WV', name: 'Woven Main Labels & Care Tags', category: 'Trims & Accessories', type: 'Raw Material', unit: 'PCS', stock: 48000, reorder: 10000, unitPrice: 6.5, warehouse: 'Accessories & Trims Store' },
  { id: 'RM-110', sku: 'PKG-CTN-5P', name: '5-Ply Export Master Cartons', category: 'Packaging', type: 'Raw Material', unit: 'PCS', stock: 2650, reorder: 800, unitPrice: 105, warehouse: 'Main Fabric Godown' },
  { id: 'RM-111', sku: 'PKG-PLY-LD', name: 'LDPE Garment Polybags (Clear)', category: 'Packaging', type: 'Raw Material', unit: 'PCS', stock: 54000, reorder: 15000, unitPrice: 3.2, warehouse: 'Accessories & Trims Store' },
  { id: 'FG-201', sku: 'TSH-CRW-M', name: "Men's Basic Crewneck T-Shirt", category: 'Finished Garments', type: 'Finished Goods', unit: 'PCS', stock: 18500, reorder: 5000, unitPrice: 410, warehouse: 'Finished Goods Depot' },
  { id: 'FG-202', sku: 'PLO-HVY-M', name: 'Heavyweight Pique Polo Shirt', category: 'Finished Garments', type: 'Finished Goods', unit: 'PCS', stock: 9200, reorder: 3000, unitPrice: 640, warehouse: 'Finished Goods Depot' },
  { id: 'FG-203', sku: 'JNS-SLM-M', name: 'Slim Fit Indigo Denim Jeans', category: 'Finished Garments', type: 'Finished Goods', unit: 'PCS', stock: 6800, reorder: 2000, unitPrice: 1120, warehouse: 'Finished Goods Depot' },
  { id: 'FG-204', sku: 'SHT-OXF-M', name: 'Oxford Long-Sleeve Woven Shirt', category: 'Finished Garments', type: 'Finished Goods', unit: 'PCS', stock: 5400, reorder: 1500, unitPrice: 890, warehouse: 'Finished Goods Depot' },
  { id: 'FG-205', sku: 'HOD-FLC-U', name: 'Fleece Pullover Hoodie (300 GSM)', category: 'Finished Garments', type: 'Finished Goods', unit: 'PCS', stock: 4100, reorder: 1200, unitPrice: 1280, warehouse: 'Finished Goods Depot' },
  { id: 'FG-206', sku: 'JGR-KID-S', name: 'Kids Cotton Jogger Set', category: 'Finished Garments', type: 'Finished Goods', unit: 'SET', stock: 7300, reorder: 2000, unitPrice: 740, warehouse: 'Finished Goods Depot' },
];

export const INITIAL_STOCK_TRANSFERS = [
  { id: 'STR-301', date: '2026-12-18', item: 'Cotton Single Jersey (180 GSM)', qty: 650, unit: 'KG', from: 'Main Fabric Godown', to: 'Cutting Floor (Unit-1)', status: 'Completed' },
  { id: 'STR-302', date: '2026-12-17', item: '12oz Indigo Stretch Denim', qty: 900, unit: 'YDS', from: 'Bonded Warehouse', to: 'Main Fabric Godown', status: 'Completed' },
  { id: 'STR-303', date: '2026-12-16', item: 'YKK #5 Brass Metal Zippers (7")', qty: 4000, unit: 'PCS', from: 'Accessories & Trims Store', to: 'Sewing Line B', status: 'Completed' },
];

export const INITIAL_STOCK_LEDGER = [
  { id: 'SL-1', date: '2026-12-18', ref: 'GRN-401', item: '40/2 Spun Polyester Sewing Thread', type: 'IN', qty: 1200, balance: 1650, warehouse: 'Accessories & Trims Store' },
  { id: 'SL-2', date: '2026-12-18', ref: 'STR-301', item: 'Cotton Single Jersey (180 GSM)', type: 'OUT', qty: 650, balance: 3420, warehouse: 'Main Fabric Godown' },
  { id: 'SL-3', date: '2026-12-18', ref: 'GRN-402', item: '5-Ply Export Master Cartons', type: 'IN', qty: 2000, balance: 2650, warehouse: 'Main Fabric Godown' },
  { id: 'SL-4', date: '2026-12-17', ref: 'CH-702', item: "Men's Basic Crewneck T-Shirt", type: 'OUT', qty: 3500, balance: 18500, warehouse: 'Finished Goods Depot' },
  { id: 'SL-5', date: '2026-12-17', ref: 'GRN-403', item: 'YKK #5 Brass Metal Zippers (7")', type: 'IN', qty: 10000, balance: 12400, warehouse: 'Accessories & Trims Store' },
];

export const INITIAL_CUSTOMERS = [
  { id: 'CUS-01', name: 'H&M Sourcing (Sweden)', type: 'Export Buyer', country: 'Sweden', contact: 'Erik Lindqvist', email: 'sourcing@hm-demo.com', creditLimit: 25000000, receivable: 8420000, status: 'Active' },
  { id: 'CUS-02', name: 'Zara / Inditex Group', type: 'Export Buyer', country: 'Spain', contact: 'Elena Morales', email: 'buy@inditex-demo.com', creditLimit: 30000000, receivable: 11250000, status: 'Active' },
  { id: 'CUS-03', name: 'Marks & Spencer PLC', type: 'Export Buyer', country: 'United Kingdom', contact: 'Oliver Bennett', email: 'apparel@ms-demo.co.uk', creditLimit: 18000000, receivable: 3680000, status: 'Active' },
  { id: 'CUS-04', name: 'Next PLC', type: 'Export Buyer', country: 'United Kingdom', contact: 'Sophie Turner', email: 'orders@next-demo.co.uk', creditLimit: 15000000, receivable: 0, status: 'Active' },
  { id: 'CUS-05', name: 'Target Sourcing Services', type: 'Export Buyer', country: 'USA', contact: 'Daniel Kim', email: 'bd-desk@target-demo.com', creditLimit: 22000000, receivable: 5140000, status: 'Active' },
  { id: 'CUS-06', name: 'Aarong Lifestyle (Local)', type: 'Local Buyer', country: 'Bangladesh', contact: 'Tamanna Chowdhury', email: 'procurement@aarong-demo.com', creditLimit: 5000000, receivable: 780000, status: 'Active' },
];

export const INITIAL_QUOTATIONS = [
  { id: 'QT-2026-091', date: '2026-12-16', customer: 'H&M Sourcing (Sweden)', style: "Men's Crewneck Tee (180 GSM)", qty: 25000, fobUsd: 3.45, totalUsd: 86250, validity: '2027-01-10', status: 'Quoted' },
  { id: 'QT-2026-092', date: '2026-12-14', customer: 'Next PLC', style: 'Heavyweight Pique Polo', qty: 14000, fobUsd: 5.40, totalUsd: 75600, validity: '2027-01-05', status: 'Approved' },
  { id: 'QT-2026-093', date: '2026-12-11', customer: 'Target Sourcing Services', style: 'Fleece Pullover Hoodie', qty: 12000, fobUsd: 10.75, totalUsd: 129000, validity: '2026-12-30', status: 'Converted' },
];

export const INITIAL_SALES_ORDERS = [
  { id: 'SO-2610', date: '2026-12-12', customer: 'H&M Sourcing (Sweden)', style: "Men's Basic Crewneck T-Shirt", colorSize: 'Black/White/Navy · S–XXL', qty: 30000, fobUsd: 3.42, totalBdt: 12260700, shipDate: '2027-01-18', status: 'Processing' },
  { id: 'SO-2611', date: '2026-12-10', customer: 'Zara / Inditex Group', style: 'Slim Fit Indigo Denim Jeans', colorSize: 'Indigo/Stone · 28–38', qty: 16000, fobUsd: 9.35, totalBdt: 17877200, shipDate: '2027-01-25', status: 'Confirmed' },
  { id: 'SO-2612', date: '2026-12-06', customer: 'Marks & Spencer PLC', style: 'Oxford Long-Sleeve Woven Shirt', colorSize: 'Sky/White · M–XL', qty: 12000, fobUsd: 7.45, totalBdt: 10683300, shipDate: '2026-12-28', status: 'Shipped' },
  { id: 'SO-2613', date: '2026-12-02', customer: 'Target Sourcing Services', style: 'Fleece Pullover Hoodie (300 GSM)', colorSize: 'Charcoal/Olive · S–XL', qty: 10000, fobUsd: 10.70, totalBdt: 12786500, shipDate: '2026-12-24', status: 'Processing' },
  { id: 'SO-2614', date: '2026-11-28', customer: 'Aarong Lifestyle (Local)', style: 'Kids Cotton Jogger Set', colorSize: 'Assorted · 2Y–10Y', qty: 3500, fobUsd: 6.20, totalBdt: 2593150, shipDate: '2026-12-20', status: 'Delivered' },
];

export const INITIAL_SALES_INVOICES = [
  { id: 'INV-8812', date: '2026-12-15', orderRef: 'SO-2612', customer: 'Marks & Spencer PLC', item: 'Oxford Long-Sleeve Woven Shirt', qty: 12000, subtotal: 10683300, vat: 0, total: 10683300, received: 7003300, mode: 'Export LC', status: 'Partial' },
  { id: 'INV-8813', date: '2026-12-11', orderRef: 'SO-2614', customer: 'Aarong Lifestyle (Local)', item: 'Kids Cotton Jogger Set', qty: 3500, subtotal: 2593150, vat: 194486, total: 2787636, received: 2007636, mode: 'Bank Transfer', status: 'Partial' },
  { id: 'INV-8808', date: '2026-12-04', orderRef: 'SO-2604', customer: 'Next PLC', item: 'Heavyweight Pique Polo Shirt', qty: 9500, subtotal: 6080000, vat: 0, total: 6080000, received: 6080000, mode: 'Export LC', status: 'Paid' },
  { id: 'INV-8805', date: '2026-11-27', orderRef: 'SO-2601', customer: 'Zara / Inditex Group', item: 'Slim Fit Indigo Denim Jeans', qty: 10000, subtotal: 11250000, vat: 0, total: 11250000, received: 0, mode: 'Export LC', status: 'Pending' },
];

export const INITIAL_RECEIPT_VOUCHERS = [
  { id: 'RV-501', date: '2026-12-16', customer: 'Next PLC', invoiceRef: 'INV-8808', method: 'Export LC Realization (City Bank)', amount: 6080000, status: 'Realized' },
  { id: 'RV-502', date: '2026-12-15', customer: 'Marks & Spencer PLC', invoiceRef: 'INV-8812', method: 'TT / Swift Transfer', amount: 7003300, status: 'Realized' },
  { id: 'RV-503', date: '2026-12-12', customer: 'Aarong Lifestyle (Local)', invoiceRef: 'INV-8813', method: 'Cheque (BRAC Bank)', amount: 2007636, status: 'Realized' },
];

export const INITIAL_DELIVERY_ORDERS = [
  { id: 'DO-701', date: '2026-12-18', orderRef: 'SO-2612', customer: 'Marks & Spencer PLC', item: 'Oxford Long-Sleeve Woven Shirt', qty: 12000, cartons: 240, vehicle: 'DM-TA-14-8821', status: 'Dispatched' },
  { id: 'DO-702', date: '2026-12-17', orderRef: 'SO-2614', customer: 'Aarong Lifestyle (Local)', item: 'Kids Cotton Jogger Set', qty: 3500, cartons: 88, vehicle: 'DM-DA-11-4402', status: 'Delivered' },
  { id: 'DO-703', date: '2026-12-19', orderRef: 'SO-2613', customer: 'Target Sourcing Services', item: 'Fleece Pullover Hoodie (300 GSM)', qty: 5000, cartons: 165, vehicle: 'DM-TA-18-9904', status: 'Pending' },
];

export const INITIAL_SALES_RETURNS = [
  { id: 'SRET-14', date: '2026-12-09', customer: 'Aarong Lifestyle (Local)', item: 'Kids Cotton Jogger Set', qty: 120, reason: 'Minor packaging moisture', amount: 88800, status: 'Approved' },
];

export const INITIAL_ACCOUNTS = [
  { code: '1010', name: 'Petty Cash (Factory)', group: 'Asset', subGroup: 'Cash & Bank', balance: 385000 },
  { code: '1020', name: 'Dutch-Bangla Bank PLC — Current', group: 'Asset', subGroup: 'Cash & Bank', balance: 14250000 },
  { code: '1030', name: 'City Bank PLC — Export/LC Account', group: 'Asset', subGroup: 'Cash & Bank', balance: 28640000 },
  { code: '1040', name: 'BRAC Bank PLC — Payroll Account', group: 'Asset', subGroup: 'Cash & Bank', balance: 8410000 },
  { code: '1100', name: 'Accounts Receivable (Buyers)', group: 'Asset', subGroup: 'Current Asset', balance: 29270000 },
  { code: '1200', name: 'Raw Material & WIP Inventory', group: 'Asset', subGroup: 'Inventory', balance: 19840000 },
  { code: '1210', name: 'Finished Goods Inventory', group: 'Asset', subGroup: 'Inventory', balance: 31450000 },
  { code: '2010', name: 'Accounts Payable (Suppliers)', group: 'Liability', subGroup: 'Current Liability', balance: 5122000 },
  { code: '2020', name: 'Back-to-Back LC Liability', group: 'Liability', subGroup: 'Current Liability', balance: 16480000 },
  { code: '2030', name: 'Accrued Salary & Overtime', group: 'Liability', subGroup: 'Current Liability', balance: 3850000 },
  { code: '3010', name: 'Paid-Up Share Capital', group: 'Equity', subGroup: 'Capital', balance: 80000000 },
  { code: '3020', name: 'Retained Earnings', group: 'Equity', subGroup: 'Reserves', balance: 26793000 },
  { code: '4010', name: 'Export Garment Sales (RMG)', group: 'Income', subGroup: 'Revenue', balance: 58420000 },
  { code: '4020', name: 'Local Market Sales', group: 'Income', subGroup: 'Revenue', balance: 4850000 },
  { code: '5010', name: 'Fabric & Yarn Consumption', group: 'Expense', subGroup: 'COGS', balance: 29450000 },
  { code: '5020', name: 'Trims, Accessories & Packaging', group: 'Expense', subGroup: 'COGS', balance: 6280000 },
  { code: '5030', name: 'Factory Wages & Overtime', group: 'Expense', subGroup: 'Direct Labor', balance: 11240000 },
  { code: '5040', name: 'Utilities, Freight & Overheads', group: 'Expense', subGroup: 'Operating Expense', balance: 4890000 },
];

export const INITIAL_VOUCHERS = [
  { id: 'JV-2026-412', date: '2026-12-18', type: 'Payment', debitAccount: 'Accounts Payable (Suppliers)', creditAccount: 'Dutch-Bangla Bank PLC — Current', party: 'Coats Bangladesh Ltd.', amount: 226800, narration: 'Thread invoice PINV-311 settlement', status: 'Posted' },
  { id: 'JV-2026-413', date: '2026-12-16', type: 'Receipt', debitAccount: 'City Bank PLC — Export/LC Account', creditAccount: 'Accounts Receivable (Buyers)', party: 'Next PLC', amount: 6080000, narration: 'Export LC realization for INV-8808', status: 'Posted' },
  { id: 'JV-2026-414', date: '2026-12-15', type: 'Journal', debitAccount: 'Factory Wages & Overtime', creditAccount: 'Accrued Salary & Overtime', party: 'Factory Payroll', amount: 3850000, narration: 'December payroll provision (Lines A–B)', status: 'Posted' },
  { id: 'JV-2026-415', date: '2026-12-14', type: 'Contra', debitAccount: 'Petty Cash (Factory)', creditAccount: 'BRAC Bank PLC — Payroll Account', party: 'Internal Transfer', amount: 250000, narration: 'Factory petty cash replenishment', status: 'Posted' },
  { id: 'JV-2026-416', date: '2026-12-12', type: 'Payment', debitAccount: 'Utilities, Freight & Overheads', creditAccount: 'Dutch-Bangla Bank PLC — Current', party: 'DESCO Power Ltd.', amount: 465000, narration: 'November factory electricity bill', status: 'Pending' },
];

export const INITIAL_VEHICLES = [
  { id: 'VH-1', regNo: 'DM-TA-14-8821', type: 'Covered Van (15 Ton)', brand: 'Hino', driver: 'Abdul Karim', status: 'On Trip', fitnessExpiry: '2027-04-12', taxExpiry: '2027-01-10', insuranceExpiry: '2027-06-30' },
  { id: 'VH-2', regNo: 'DM-TA-18-9904', type: 'Container Trailer (40ft)', brand: 'Tata', driver: 'Mizanur Rahman', status: 'Available', fitnessExpiry: '2027-08-20', taxExpiry: '2027-02-15', insuranceExpiry: '2027-03-05' },
  { id: 'VH-3', regNo: 'DM-DA-11-4402', type: 'Covered Van (7 Ton)', brand: 'Isuzu', driver: 'Habib Mia', status: 'Available', fitnessExpiry: '2026-12-29', taxExpiry: '2027-05-10', insuranceExpiry: '2027-01-14' },
  { id: 'VH-4', regNo: 'DM-MA-13-2218', type: 'Pickup Truck (3 Ton)', brand: 'Mitsubishi', driver: 'Sohel Rana', status: 'Maintenance', fitnessExpiry: '2027-03-22', taxExpiry: '2026-12-24', insuranceExpiry: '2027-04-18' },
];

export const INITIAL_DRIVERS = [
  { id: 'DRV-1', name: 'Abdul Karim', phone: '01711-552211', license: 'DL-DH-88412', assignedVehicle: 'DM-TA-14-8821', tripsThisMonth: 11, status: 'Active' },
  { id: 'DRV-2', name: 'Mizanur Rahman', phone: '01812-663322', license: 'DL-DH-77301', assignedVehicle: 'DM-TA-18-9904', tripsThisMonth: 8, status: 'Active' },
  { id: 'DRV-3', name: 'Habib Mia', phone: '01913-774433', license: 'DL-GZ-55209', assignedVehicle: 'DM-DA-11-4402', tripsThisMonth: 14, status: 'Active' },
  { id: 'DRV-4', name: 'Sohel Rana', phone: '01714-885544', license: 'DL-GZ-91044', assignedVehicle: 'DM-MA-13-2218', tripsThisMonth: 6, status: 'On Leave' },
];

export const INITIAL_TRIPS = [
  { id: 'TRP-901', date: '2026-12-19', vehicle: 'DM-TA-14-8821', driver: 'Abdul Karim', route: 'Gazipur Factory → Chattogram Port (ICD)', cargo: '240 Cartons · Oxford Woven Shirts (SO-2612)', challan: 'DO-701', cost: 28500, status: 'In Transit' },
  { id: 'TRP-902', date: '2026-12-17', vehicle: 'DM-DA-11-4402', driver: 'Habib Mia', route: 'Gazipur Factory → Aarong Warehouse, Uttara', cargo: '88 Cartons · Kids Jogger Set (SO-2614)', challan: 'DO-702', cost: 8200, status: 'Completed' },
  { id: 'TRP-903', date: '2026-12-19', vehicle: 'DM-TA-18-9904', driver: 'Mizanur Rahman', route: 'Chattogram Port → Gazipur Bonded Store', cargo: 'Imported Interlining & Twill (LC-0412)', challan: 'LC-2026-0412', cost: 34000, status: 'Planned' },
  { id: 'TRP-904', date: '2026-12-14', vehicle: 'DM-TA-14-8821', driver: 'Abdul Karim', route: 'Gazipur Factory → Hazrat Shahjalal Cargo', cargo: '65 Cartons · Sample & Express Export', challan: 'DO-698', cost: 11500, status: 'Completed' },
];

export const INITIAL_REPAIRS = [
  { id: 'REP-12', date: '2026-12-16', vehicle: 'DM-MA-13-2218', garage: 'Gazipur Motors & Workshop', work: 'Brake pad replacement & engine oil service', cost: 18400, status: 'In Progress' },
  { id: 'REP-11', date: '2026-12-08', vehicle: 'DM-TA-14-8821', garage: 'Uttara Truck Service', work: 'Rear tyre rotation & air filter', cost: 12200, status: 'Completed' },
];

export const INITIAL_ACTIVITY_LOG = [
  { id: 'ACT-1', time: '2 min ago', user: 'Mahmudul Rahman', module: 'Dashboard', action: 'Viewed monthly export performance overview' },
  { id: 'ACT-2', time: '24 min ago', user: 'Shafiqur Rahman', module: 'Letters of Credit', action: 'Updated shipment schedule for LC-2026-0412' },
  { id: 'ACT-3', time: '1 hr ago', user: 'Tanvir Ahmed', module: 'Inventory', action: 'Recorded GRN-401 for 1,200 cones of sewing thread' },
  { id: 'ACT-4', time: '2 hrs ago', user: 'Nusrat Jahan', module: 'Sales', action: 'Created quotation QT-2026-091 for H&M Sourcing' },
  { id: 'ACT-5', time: '4 hrs ago', user: 'Farhana Yasmin', module: 'Accounting', action: 'Posted payment voucher JV-2026-412 (৳226,800)' },
  { id: 'ACT-6', time: 'Yesterday', user: 'Shamima Nasrin', module: 'HR', action: 'Approved sick leave request LV-201 for Rina Akter' },
];

export const REVENUE_CHART_DATA = [
  { month: 'Jul', sales: 8.2, purchase: 5.1, expense: 1.8 },
  { month: 'Aug', sales: 9.4, purchase: 5.8, expense: 1.9 },
  { month: 'Sep', sales: 8.9, purchase: 5.4, expense: 2.0 },
  { month: 'Oct', sales: 10.6, purchase: 6.3, expense: 2.1 },
  { month: 'Nov', sales: 11.8, purchase: 7.0, expense: 2.2 },
  { month: 'Dec', sales: 12.6, purchase: 7.4, expense: 2.3 },
];

export const LINE_PRODUCTION_DATA = [
  { name: 'T-Shirts', output: 18500 },
  { name: 'Polo', output: 9200 },
  { name: 'Denim', output: 6800 },
  { name: 'Shirts', output: 5400 },
  { name: 'Hoodies', output: 4100 },
  { name: 'Kids Set', output: 7300 },
];

export const INITIAL_PRODUCTION_BATCHES = [
  {
    id: 'PRD-2601',
    orderRef: 'SO-2610',
    buyer: 'H&M Sourcing (Sweden)',
    style: "Men's Basic Crewneck T-Shirt",
    line: 'Sewing Line A',
    targetQty: 30000,
    completedQty: 18500,
    stage: 'Sewing',
    startDate: '2026-12-10',
    dueDate: '2027-01-12',
    supervisor: 'Kamrul Hasan',
    efficiencyPct: 78,
    status: 'Sewing',
  },
  {
    id: 'PRD-2602',
    orderRef: 'SO-2611',
    buyer: 'Zara / Inditex Group',
    style: 'Slim Fit Indigo Denim Jeans',
    line: 'Sewing Line B',
    targetQty: 16000,
    completedQty: 4200,
    stage: 'Cutting',
    startDate: '2026-12-15',
    dueDate: '2027-01-20',
    supervisor: 'Rafiqul Islam',
    efficiencyPct: 72,
    status: 'Cutting',
  },
  {
    id: 'PRD-2603',
    orderRef: 'SO-2612',
    buyer: 'Marks & Spencer PLC',
    style: 'Oxford Long-Sleeve Woven Shirt',
    line: 'Sewing Line C',
    targetQty: 12000,
    completedQty: 12000,
    stage: 'Packing',
    startDate: '2026-11-28',
    dueDate: '2026-12-25',
    supervisor: 'Jashim Uddin',
    efficiencyPct: 86,
    status: 'Packing',
  },
  {
    id: 'PRD-2604',
    orderRef: 'SO-2613',
    buyer: 'Target Sourcing Services',
    style: 'Fleece Pullover Hoodie (300 GSM)',
    line: 'Sewing Line A',
    targetQty: 10000,
    completedQty: 7900,
    stage: 'QC',
    startDate: '2026-12-03',
    dueDate: '2026-12-23',
    supervisor: 'Sadia Afrin',
    efficiencyPct: 81,
    status: 'QC',
  },
  {
    id: 'PRD-2605',
    orderRef: 'SO-2614',
    buyer: 'Aarong Lifestyle (Local)',
    style: 'Kids Cotton Jogger Set',
    line: 'Sewing Line D',
    targetQty: 3500,
    completedQty: 3500,
    stage: 'Completed',
    startDate: '2026-11-20',
    dueDate: '2026-12-18',
    supervisor: 'Jashim Uddin',
    efficiencyPct: 89,
    status: 'Completed',
  },
];

export const INITIAL_CUTTING_LOGS = [
  { id: 'CUT-401', date: '2026-12-19', batchId: 'PRD-2601', style: "Men's Crewneck T-Shirt", fabricIssued: '2,450 KG', markerRatio: '1:2:2:1 (S–XL)', layCount: 64, cutQty: 4200, wastagePct: 2.8, master: 'Rafiqul Islam', status: 'Completed' },
  { id: 'CUT-402', date: '2026-12-19', batchId: 'PRD-2602', style: 'Slim Fit Indigo Jeans', fabricIssued: '1,900 YDS', markerRatio: '1:2:2:2:1 (28–36)', layCount: 48, cutQty: 1850, wastagePct: 3.4, master: 'Rafiqul Islam', status: 'Cutting' },
  { id: 'CUT-403', date: '2026-12-17', batchId: 'PRD-2604', style: 'Fleece Pullover Hoodie', fabricIssued: '1,620 KG', markerRatio: '1:2:2:1 (S–XL)', layCount: 40, cutQty: 2600, wastagePct: 3.1, master: 'Rafiqul Islam', status: 'Completed' },
];

export const INITIAL_SEWING_LINES = [
  { id: 'SLN-A', line: 'Sewing Line A', style: "Men's Basic Crewneck T-Shirt", operators: 38, hourlyTarget: 180, dailyTarget: 1440, dailyOutput: 1310, efficiencyPct: 78, supervisor: 'Kamrul Hasan', status: 'Running' },
  { id: 'SLN-B', line: 'Sewing Line B', style: 'Slim Fit Indigo Denim Jeans', operators: 42, hourlyTarget: 110, dailyTarget: 880, dailyOutput: 760, efficiencyPct: 72, supervisor: 'Rina Akter', status: 'Running' },
  { id: 'SLN-C', line: 'Sewing Line C', style: 'Oxford Long-Sleeve Woven Shirt', operators: 34, hourlyTarget: 120, dailyTarget: 960, dailyOutput: 910, efficiencyPct: 86, supervisor: 'Momena Begum', status: 'Running' },
  { id: 'SLN-D', line: 'Sewing Line D', style: 'Kids Cotton Jogger Set', operators: 28, hourlyTarget: 140, dailyTarget: 1120, dailyOutput: 1095, efficiencyPct: 89, supervisor: 'Jashim Uddin', status: 'Completed' },
];

export const INITIAL_QC_LOGS = [
  { id: 'QC-801', date: '2026-12-19', batchId: 'PRD-2604', stage: 'Final AQL 2.5', inspected: 315, passed: 304, rework: 8, rejected: 3, defectRatePct: 3.5, inspector: 'Sadia Afrin', status: 'Passed' },
  { id: 'QC-802', date: '2026-12-19', batchId: 'PRD-2601', stage: 'Inline Sewing QC', inspected: 500, passed: 482, rework: 14, rejected: 4, defectRatePct: 3.6, inspector: 'Sadia Afrin', status: 'Passed' },
  { id: 'QC-803', date: '2026-12-18', batchId: 'PRD-2602', stage: 'Mid-Line Check', inspected: 200, passed: 179, rework: 16, rejected: 5, defectRatePct: 10.5, inspector: 'Sadia Afrin', status: 'Rework' },
];

export const INITIAL_FINISHING_LOGS = [
  { id: 'FIN-301', date: '2026-12-19', batchId: 'PRD-2603', style: 'Oxford Long-Sleeve Shirt', ironed: 12000, polybagged: 11600, cartonsPacked: 232, targetCartons: 240, supervisor: 'Jashim Uddin', status: 'Packing' },
  { id: 'FIN-302', date: '2026-12-18', batchId: 'PRD-2605', style: 'Kids Cotton Jogger Set', ironed: 3500, polybagged: 3500, cartonsPacked: 88, targetCartons: 88, supervisor: 'Jashim Uddin', status: 'Packed' },
  { id: 'FIN-303', date: '2026-12-18', batchId: 'PRD-2604', style: 'Fleece Pullover Hoodie', ironed: 6400, polybagged: 5900, cartonsPacked: 118, targetCartons: 200, supervisor: 'Jashim Uddin', status: 'Finishing' },
];
