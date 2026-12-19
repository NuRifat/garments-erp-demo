import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  INITIAL_COMPANY,
  INITIAL_EMPLOYEES,
  INITIAL_ATTENDANCE,
  INITIAL_LEAVES,
  INITIAL_LOANS,
  INITIAL_HOLIDAYS,
  INITIAL_ROLES,
  INITIAL_SUPPLIERS,
  INITIAL_PURCHASE_REQS,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_GRNS,
  INITIAL_PURCHASE_INVOICES,
  INITIAL_PURCHASE_RETURNS,
  INITIAL_SUPPLIER_PAYMENTS,
  INITIAL_LCS,
  INITIAL_LC_EXPENSES,
  INITIAL_STYLES,
  INITIAL_COSTINGS,
  INITIAL_SAMPLES,
  INITIAL_TNA,
  INITIAL_BOOKINGS,
  INITIAL_PRODUCTION_BATCHES,
  INITIAL_CUTTING_LOGS,
  INITIAL_SEWING_LINES,
  INITIAL_QC_LOGS,
  INITIAL_FINISHING_LOGS,
  INITIAL_CATEGORIES,
  INITIAL_WAREHOUSES,
  INITIAL_PRODUCTS,
  INITIAL_STOCK_TRANSFERS,
  INITIAL_STOCK_LEDGER,
  INITIAL_CUSTOMERS,
  INITIAL_QUOTATIONS,
  INITIAL_SALES_ORDERS,
  INITIAL_SALES_INVOICES,
  INITIAL_RECEIPT_VOUCHERS,
  INITIAL_DELIVERY_ORDERS,
  INITIAL_SALES_RETURNS,
  INITIAL_ACCOUNTS,
  INITIAL_VOUCHERS,
  INITIAL_VEHICLES,
  INITIAL_DRIVERS,
  INITIAL_TRIPS,
  INITIAL_REPAIRS,
  INITIAL_ACTIVITY_LOG,
} from '../data/mockData';

const ErpContext = createContext(null);

export function ErpProvider({ children }) {
  const [company, setCompany] = useState(INITIAL_COMPANY);
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [attendance, setAttendance] = useState(INITIAL_ATTENDANCE);
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);
  const [loans, setLoans] = useState(INITIAL_LOANS);
  const [holidays, setHolidays] = useState(INITIAL_HOLIDAYS);
  const [roles, setRoles] = useState(INITIAL_ROLES);

  const [styles, setStyles] = useState(INITIAL_STYLES);
  const [costings, setCostings] = useState(INITIAL_COSTINGS);
  const [samples, setSamples] = useState(INITIAL_SAMPLES);
  const [tnaItems, setTnaItems] = useState(INITIAL_TNA);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);

  const [productionBatches, setProductionBatches] = useState(INITIAL_PRODUCTION_BATCHES);
  const [cuttingLogs, setCuttingLogs] = useState(INITIAL_CUTTING_LOGS);
  const [sewingLines, setSewingLines] = useState(INITIAL_SEWING_LINES);
  const [qcLogs, setQcLogs] = useState(INITIAL_QC_LOGS);
  const [finishingLogs, setFinishingLogs] = useState(INITIAL_FINISHING_LOGS);

  const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS);
  const [purchaseReqs, setPurchaseReqs] = useState(INITIAL_PURCHASE_REQS);
  const [purchaseOrders, setPurchaseOrders] = useState(INITIAL_PURCHASE_ORDERS);
  const [grns, setGrns] = useState(INITIAL_GRNS);
  const [purchaseInvoices, setPurchaseInvoices] = useState(INITIAL_PURCHASE_INVOICES);
  const [purchaseReturns, setPurchaseReturns] = useState(INITIAL_PURCHASE_RETURNS);
  const [supplierPayments, setSupplierPayments] = useState(INITIAL_SUPPLIER_PAYMENTS);

  const [lcs, setLcs] = useState(INITIAL_LCS);
  const [lcExpenses, setLcExpenses] = useState(INITIAL_LC_EXPENSES);

  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [warehouses, setWarehouses] = useState(INITIAL_WAREHOUSES);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [stockTransfers, setStockTransfers] = useState(INITIAL_STOCK_TRANSFERS);
  const [stockLedger, setStockLedger] = useState(INITIAL_STOCK_LEDGER);

  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [quotations, setQuotations] = useState(INITIAL_QUOTATIONS);
  const [salesOrders, setSalesOrders] = useState(INITIAL_SALES_ORDERS);
  const [salesInvoices, setSalesInvoices] = useState(INITIAL_SALES_INVOICES);
  const [receiptVouchers, setReceiptVouchers] = useState(INITIAL_RECEIPT_VOUCHERS);
  const [deliveryOrders, setDeliveryOrders] = useState(INITIAL_DELIVERY_ORDERS);
  const [salesReturns, setSalesReturns] = useState(INITIAL_SALES_RETURNS);

  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [vouchers, setVouchers] = useState(INITIAL_VOUCHERS);

  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [drivers, setDrivers] = useState(INITIAL_DRIVERS);
  const [trips, setTrips] = useState(INITIAL_TRIPS);
  const [repairs, setRepairs] = useState(INITIAL_REPAIRS);

  const [activityLog, setActivityLog] = useState(INITIAL_ACTIVITY_LOG);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  }, []);

  const logAction = useCallback((module, action) => {
    const entry = {
      id: `ACT-${Date.now()}`,
      time: 'Just now',
      user: 'Mahmudul Rahman',
      module,
      action,
    };
    setActivityLog((prev) => [entry, ...prev]);
  }, []);

  const value = {
    company,
    setCompany,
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
    roles,
    setRoles,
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
    productionBatches,
    setProductionBatches,
    cuttingLogs,
    setCuttingLogs,
    sewingLines,
    setSewingLines,
    qcLogs,
    setQcLogs,
    finishingLogs,
    setFinishingLogs,
    suppliers,
    setSuppliers,
    purchaseReqs,
    setPurchaseReqs,
    purchaseOrders,
    setPurchaseOrders,
    grns,
    setGrns,
    purchaseInvoices,
    setPurchaseInvoices,
    purchaseReturns,
    setPurchaseReturns,
    supplierPayments,
    setSupplierPayments,
    lcs,
    setLcs,
    lcExpenses,
    setLcExpenses,
    categories,
    setCategories,
    warehouses,
    setWarehouses,
    products,
    setProducts,
    stockTransfers,
    setStockTransfers,
    stockLedger,
    setStockLedger,
    customers,
    setCustomers,
    quotations,
    setQuotations,
    salesOrders,
    setSalesOrders,
    salesInvoices,
    setSalesInvoices,
    receiptVouchers,
    setReceiptVouchers,
    deliveryOrders,
    setDeliveryOrders,
    salesReturns,
    setSalesReturns,
    accounts,
    setAccounts,
    vouchers,
    setVouchers,
    vehicles,
    setVehicles,
    drivers,
    setDrivers,
    trips,
    setTrips,
    repairs,
    setRepairs,
    activityLog,
    logAction,
    toast,
    notify,
  };

  return <ErpContext.Provider value={value}>{children}</ErpContext.Provider>;
}

export function useErp() {
  const ctx = useContext(ErpContext);
  if (!ctx) throw new Error('useErp must be used inside ErpProvider');
  return ctx;
}
