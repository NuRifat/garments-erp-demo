import React, { useState, useCallback } from 'react';
import { ErpProvider } from './context/ErpContext';
import AppShell from './components/layout/AppShell';
import { DEFAULT_SUB } from './data/navConfig';
import DashboardPage from './pages/DashboardPage';
import HrModule from './pages/hr/HrModule';
import RolesPage from './pages/RolesPage';
import MerchandiseModule from './pages/merchandise/MerchandiseModule';
import ProductionModule from './pages/production/ProductionModule';
import PurchasesModule from './pages/purchases/PurchasesModule';
import LcPage from './pages/LcPage';
import InventoryModule from './pages/inventory/InventoryModule';
import AccountingModule from './pages/accounting/AccountingModule';
import SalesModule from './pages/sales/SalesModule';
import TransportPage from './pages/TransportPage';
import SettingsPage from './pages/SettingsPage';

function ErpRouter() {
  const [route, setRoute] = useState({ module: 'dashboard', sub: null });

  const handleNavigate = useCallback((moduleId, subId) => {
    setRoute({
      module: moduleId,
      sub: subId ?? DEFAULT_SUB[moduleId] ?? null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const changeSub = useCallback((subId) => {
    setRoute((prev) => ({ ...prev, sub: subId }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (route.module) {
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} />;
      case 'hr':
        return <HrModule activeSub={route.sub || 'employees'} onChangeSub={changeSub} />;
      case 'roles':
        return <RolesPage />;
      case 'merchandise':
        return <MerchandiseModule activeSub={route.sub || 'styles'} />;
      case 'production':
        return <ProductionModule activeSub={route.sub || 'overview'} />;
      case 'purchases':
        return <PurchasesModule activeSub={route.sub || 'orders'} />;
      case 'lc':
        return <LcPage activeSub={route.sub || 'import-lcs'} />;
      case 'inventory':
        return <InventoryModule activeSub={route.sub || 'stock'} />;
      case 'accounting':
        return <AccountingModule activeSub={route.sub || 'overview'} />;
      case 'sales':
        return <SalesModule activeSub={route.sub || 'hub'} onChangeSub={changeSub} />;
      case 'transport':
        return <TransportPage />;
      case 'settings':
        return <SettingsPage activeSub={route.sub || 'cms'} />;
      default:
        return <DashboardPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AppShell
      activeModule={route.module}
      activeSub={route.sub}
      onNavigate={handleNavigate}
    >
      {renderPage()}
    </AppShell>
  );
}

export default function App() {
  return (
    <ErpProvider>
      <ErpRouter />
    </ErpProvider>
  );
}
