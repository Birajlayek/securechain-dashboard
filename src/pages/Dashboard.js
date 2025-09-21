import React from 'react';
import StatCard from '../components/StatCard';
import BarChart from '../components/BarChart';
import DoughnutChart from '../components/DoughnutChart';
import { Icons } from '../components/Icons';

const Dashboard = ({ setActiveTab, allShipments, pendingShipments, setLedgerFilter }) => {
    const verifiedCount = allShipments.filter(s => s.status === 'Verified').length;
    const disputedCount = allShipments.filter(s => s.status === 'Disputed').length;
    const protectionRate = allShipments.length > 0 ? `${((verifiedCount / allShipments.length) * 100).toFixed(1)}%` : '100%';

    const handleDisputedClick = () => {
        setLedgerFilter('Disputed');
        setActiveTab('shipment-ledger');
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Verified Shipments" value={verifiedCount} icon={<Icons.CheckCircle />} color={{ bg: 'bg-green-100', text: 'text-green-600' }} />
                <StatCard title="Pending Verifications" value={pendingShipments.length} icon={<Icons.Clock />} color={{ bg: 'bg-blue-100', text: 'text-blue-600' }} onClick={() => setActiveTab('new-verification')} />
                <StatCard title="Disputed Cases" value={disputedCount} icon={<Icons.AlertTriangle />} color={{ bg: 'bg-red-100', text: 'text-red-600' }} onClick={handleDisputedClick} />
                <StatCard title="Fraud Protection Rate" value={protectionRate} icon={<Icons.ShieldCheck />} color={{ bg: 'bg-yellow-100', text: 'text-yellow-600' }} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4">Weekly Activity</h3>
                    <BarChart shipments={allShipments} />
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg flex flex-col">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4">Shipment Status Overview</h3>
                    <DoughnutChart shipments={allShipments} setActiveTab={setActiveTab} setLedgerFilter={setLedgerFilter} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;