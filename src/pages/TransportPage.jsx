import React, { useState } from 'react';
import { Plus, Route, Truck, Users, Wrench } from 'lucide-react';
import { useErp } from '../context/ErpContext';
import {
  Card,
  KpiCard,
  Badge,
  Button,
  DataTable,
  SectionHeader,
  Tabs,
  Modal,
  Input,
  Select,
  fmtBDT,
} from '../components/ui/Primitives';

export default function TransportPage() {
  const {
    vehicles,
    setVehicles,
    drivers,
    trips,
    setTrips,
    repairs,
    notify,
    logAction,
  } = useErp();

  const [tab, setTab] = useState('trips');
  const [modalOpen, setModalOpen] = useState(null); // 'trip' | 'vehicle'
  const [tripForm, setTripForm] = useState({
    vehicle: vehicles[1]?.regNo || '',
    driver: drivers[1]?.name || '',
    route: 'Gazipur Factory → Chattogram Port (ICD)',
    cargo: '',
    challan: '',
    cost: '',
  });
  const [vehForm, setVehForm] = useState({
    regNo: '',
    type: 'Covered Van (15 Ton)',
    brand: 'Hino',
    driver: drivers[0]?.name || '',
  });

  const handlePlanTrip = (e) => {
    e.preventDefault();
    if (!tripForm.cargo.trim()) return;
    const t = {
      id: `TRP-${905 + trips.length}`,
      date: '2026-12-19',
      ...tripForm,
      challan: tripForm.challan || 'DO-704',
      cost: Number(tripForm.cost) || 22000,
      status: 'Planned',
    };
    setTrips((prev) => [t, ...prev]);
    logAction('Transport', `Planned trip ${t.id} (${t.vehicle})`);
    notify(`Trip ${t.id} scheduled`);
    setModalOpen(null);
  };

  const handleAddVehicle = (e) => {
    e.preventDefault();
    if (!vehForm.regNo.trim()) return;
    const v = {
      id: `VH-${vehicles.length + 1}`,
      ...vehForm,
      status: 'Available',
      fitnessExpiry: '2027-12-01',
      taxExpiry: '2027-11-15',
      insuranceExpiry: '2027-12-20',
    };
    setVehicles((prev) => [...prev, v]);
    logAction('Transport', `Added vehicle ${v.regNo}`);
    notify(`Vehicle ${v.regNo} added to fleet`);
    setModalOpen(null);
  };

  const totalTripCost = trips.reduce((s, t) => s + t.cost, 0);
  const totalRepairCost = repairs.reduce((s, r) => s + r.cost, 0);

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Transport & Fleet"
        subtitle="Covered vans, container trailers, port dispatches, and renewal tracking"
        actions={
          <>
            <Button size="sm" variant="secondary" onClick={() => setModalOpen('vehicle')}>
              <Plus size={15} /> Add Vehicle
            </Button>
            <Button size="sm" onClick={() => setModalOpen('trip')}>
              <Route size={15} /> Plan Trip
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Total Fleet" value={vehicles.length} sub={`${vehicles.filter((v) => v.status === 'Available').length} available`} icon={Truck} tone="sky" />
        <KpiCard label="Active Drivers" value={drivers.filter((d) => d.status === 'Active').length} sub="Licensed drivers" icon={Users} tone="blue" />
        <KpiCard label="Trips (This Month)" value={trips.length} sub={`${trips.filter((t) => t.status === 'In Transit').length} in transit`} icon={Route} tone="teal" />
        <KpiCard label="Fleet Spend" value={fmtBDT(totalTripCost + totalRepairCost)} sub="Fuel, tolls & repairs" icon={Wrench} tone="green" />
      </div>

      <Tabs
        active={tab}
        onChange={setTab}
        tabs={[
          { id: 'trips', label: 'Trips', count: trips.length },
          { id: 'vehicles', label: 'Vehicles', count: vehicles.length },
          { id: 'drivers', label: 'Drivers', count: drivers.length },
          { id: 'repairs', label: 'Repairs', count: repairs.length },
          { id: 'renewals', label: 'Renewals Due' },
          { id: 'report', label: 'Monthly Report' },
        ]}
      />

      {tab === 'trips' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Trip ID', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.id}</span> },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'vehicle', label: 'Vehicle & Driver', render: (r) => <div><div className="font-medium text-slate-800">{r.vehicle}</div><div className="text-xs text-slate-500">{r.driver}</div></div> },
              { key: 'route', label: 'Route' },
              { key: 'cargo', label: 'Cargo / Challan', render: (r) => <div><div className="text-xs text-slate-800">{r.cargo}</div><div className="text-[11px] text-slate-400">Ref: {r.challan}</div></div> },
              { key: 'cost', label: 'Trip Cost', align: 'right', render: (r) => fmtBDT(r.cost) },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={trips}
          />
        </Card>
      )}

      {tab === 'vehicles' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'regNo', label: 'Registration No', nowrap: true, render: (r) => <span className="font-semibold text-slate-900">{r.regNo}</span> },
              { key: 'type', label: 'Vehicle Type' },
              { key: 'brand', label: 'Brand' },
              { key: 'driver', label: 'Assigned Driver' },
              { key: 'fitnessExpiry', label: 'Fitness Exp.', nowrap: true },
              { key: 'taxExpiry', label: 'Tax Token Exp.', nowrap: true },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={vehicles}
          />
        </Card>
      )}

      {tab === 'drivers' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'ID', nowrap: true },
              { key: 'name', label: 'Driver Name', render: (r) => <span className="font-medium text-slate-900">{r.name}</span> },
              { key: 'phone', label: 'Phone', nowrap: true },
              { key: 'license', label: 'License No', nowrap: true },
              { key: 'assignedVehicle', label: 'Assigned Vehicle', nowrap: true },
              { key: 'tripsThisMonth', label: 'Trips (Month)', align: 'right' },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={drivers}
          />
        </Card>
      )}

      {tab === 'repairs' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'id', label: 'Ref', nowrap: true },
              { key: 'date', label: 'Date', nowrap: true },
              { key: 'vehicle', label: 'Vehicle', nowrap: true, render: (r) => <span className="font-medium text-slate-900">{r.vehicle}</span> },
              { key: 'garage', label: 'Workshop' },
              { key: 'work', label: 'Work Done' },
              { key: 'cost', label: 'Cost', align: 'right', render: (r) => fmtBDT(r.cost) },
              { key: 'status', label: 'Status', render: (r) => <Badge>{r.status}</Badge> },
            ]}
            rows={repairs}
          />
        </Card>
      )}

      {tab === 'renewals' && (
        <Card padding="p-0">
          <DataTable
            columns={[
              { key: 'regNo', label: 'Vehicle', render: (r) => <span className="font-semibold text-slate-900">{r.regNo}</span> },
              { key: 'fitnessExpiry', label: 'Fitness', render: (r) => <Badge tone={r.fitnessExpiry < '2027-01-15' ? 'warning' : 'success'}>{r.fitnessExpiry}</Badge> },
              { key: 'taxExpiry', label: 'Tax Token', render: (r) => <Badge tone={r.taxExpiry < '2027-01-15' ? 'warning' : 'success'}>{r.taxExpiry}</Badge> },
              { key: 'insuranceExpiry', label: 'Insurance', render: (r) => <Badge tone={r.insuranceExpiry < '2027-01-20' ? 'warning' : 'success'}>{r.insuranceExpiry}</Badge> },
            ]}
            rows={vehicles}
          />
        </Card>
      )}

      {tab === 'report' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card><div className="text-xs text-slate-500">Total Trip Expenses</div><div className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">{fmtBDT(totalTripCost)}</div></Card>
          <Card><div className="text-xs text-slate-500">Total Maintenance & Repairs</div><div className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">{fmtBDT(totalRepairCost)}</div></Card>
          <Card><div className="text-xs text-slate-500">On-Time Dispatch Rate</div><div className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">96.4%</div></Card>
        </div>
      )}

      <Modal
        open={modalOpen === 'trip'}
        onClose={() => setModalOpen(null)}
        title="Plan Delivery / Import Trip"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handlePlanTrip}>Schedule Trip</Button></>}
      >
        <form onSubmit={handlePlanTrip} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <Select label="Vehicle" value={tripForm.vehicle} onChange={(e) => setTripForm({ ...tripForm, vehicle: e.target.value })}>
              {vehicles.map((v) => <option key={v.id}>{v.regNo}</option>)}
            </Select>
            <Select label="Driver" value={tripForm.driver} onChange={(e) => setTripForm({ ...tripForm, driver: e.target.value })}>
              {drivers.map((d) => <option key={d.id}>{d.name}</option>)}
            </Select>
          </div>
          <Input label="Route" value={tripForm.route} onChange={(e) => setTripForm({ ...tripForm, route: e.target.value })} />
          <Input label="Cargo Description" required value={tripForm.cargo} onChange={(e) => setTripForm({ ...tripForm, cargo: e.target.value })} placeholder="e.g. 165 Cartons · Fleece Hoodies (SO-2613)" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Challan / DO Ref" value={tripForm.challan} onChange={(e) => setTripForm({ ...tripForm, challan: e.target.value })} />
            <Input label="Est. Trip Cost (BDT)" type="number" value={tripForm.cost} onChange={(e) => setTripForm({ ...tripForm, cost: e.target.value })} />
          </div>
        </form>
      </Modal>

      <Modal
        open={modalOpen === 'vehicle'}
        onClose={() => setModalOpen(null)}
        title="Add Fleet Vehicle"
        footer={<><Button variant="secondary" onClick={() => setModalOpen(null)}>Cancel</Button><Button onClick={handleAddVehicle}>Add Vehicle</Button></>}
      >
        <form onSubmit={handleAddVehicle} className="space-y-3.5">
          <Input label="Registration Number" required value={vehForm.regNo} onChange={(e) => setVehForm({ ...vehForm, regNo: e.target.value })} placeholder="e.g. DM-TA-19-3302" />
          <Select label="Type" value={vehForm.type} onChange={(e) => setVehForm({ ...vehForm, type: e.target.value })}>
            <option>Covered Van (15 Ton)</option><option>Container Trailer (40ft)</option><option>Covered Van (7 Ton)</option><option>Pickup Truck (3 Ton)</option>
          </Select>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Brand" value={vehForm.brand} onChange={(e) => setVehForm({ ...vehForm, brand: e.target.value })} />
            <Select label="Driver" value={vehForm.driver} onChange={(e) => setVehForm({ ...vehForm, driver: e.target.value })}>
              {drivers.map((d) => <option key={d.id}>{d.name}</option>)}
            </Select>
          </div>
        </form>
      </Modal>
    </div>
  );
}
