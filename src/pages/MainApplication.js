import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToasts } from '../context/ToastContext';
import { initialShipments, initialPendingShipments } from '../lib/mockData';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { ShipmentDetailModal } from '../components/Modal';
import { Icons } from '../components/Icons';

// Dynamically import pages for code splitting
const Dashboard = React.lazy(() => import('./Dashboard'));
const NewVerification = React.lazy(() => import('./NewVerification'));
const ShipmentLedger = React.lazy(() => import('./ShipmentLedger'));
const Settings = React.lazy(() => import('./Settings'));


const MainApplication = () => {
    const { user, logout, updateUser } = useAuth();
    const addToast = useToasts();

    const [activeTab, setActiveTab] = useState('dashboard');
    const [allShipments, setAllShipments] = useState([]);
    const [pendingShipmentsState, setPendingShipmentsState] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedShipment, setSelectedShipment] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasUnreadNotifications, setHasUnreadNotifications] = useState(false);
    const [ledgerFilter, setLedgerFilter] = useState('All');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const savedShipments = localStorage.getItem("secureChainShipments");
        const shipments = savedShipments ? JSON.parse(savedShipments) : initialShipments;
        setAllShipments(shipments);

        const savedPending = localStorage.getItem("secureChainPending");
        setPendingShipmentsState(savedPending ? JSON.parse(savedPending) : initialPendingShipments);

        if (shipments.some(s => s.status === 'Disputed')) {
            setHasUnreadNotifications(true);
        }

        setIsLoading(false);
    }, []);

    const handleLogout = () => {
        logout();
        addToast("You have been logged out.", "success");
    };

    const addVerifiedShipment = (newShipment) => {
        const updatedShipments = [newShipment, ...allShipments];
        setAllShipments(updatedShipments);
        localStorage.setItem("secureChainShipments", JSON.stringify(updatedShipments));
    };

    const removePendingShipment = (orderId) => {
        const updatedPending = pendingShipmentsState.filter(p => p.orderId !== orderId);
        setPendingShipmentsState(updatedPending);
        localStorage.setItem("secureChainPending", JSON.stringify(updatedPending));
    };

    const openShipmentDetails = (shipment) => {
        setSelectedShipment(shipment);
        setIsModalOpen(true);
    };

    const renderContent = () => {
        if (isLoading) return <div className="flex items-center justify-center h-full"><Icons.Loader /></div>;
        switch (activeTab) {
            case 'dashboard': return <Dashboard setActiveTab={setActiveTab} allShipments={allShipments} pendingShipments={pendingShipmentsState} setLedgerFilter={setLedgerFilter} />;
            case 'new-verification': return <NewVerification setActiveTab={setActiveTab} addVerifiedShipment={addVerifiedShipment} pendingShipments={pendingShipmentsState} removePendingShipment={removePendingShipment} />;
            case 'shipment-ledger': return <ShipmentLedger allShipments={allShipments} openShipmentDetails={openShipmentDetails} initialFilterStatus={ledgerFilter} onFilterClear={() => setLedgerFilter("All")} />;
            case 'settings': return <Settings user={user} setUser={updateUser} />;
            default: return <Dashboard setActiveTab={setActiveTab} allShipments={allShipments} />;
        }
    };

    return (
        <>
            <div className="flex h-screen bg-gray-50 overflow-hidden">
                {/* Mobile Sidebar */}
                <div className={`fixed inset-0 z-30 bg-black bg-opacity-50 sm:hidden ${isSidebarOpen ? 'block' : 'hidden'}`} onClick={() => setIsSidebarOpen(false)}></div>
                <div className={`fixed sm:relative z-40 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0 transition-transform duration-300`}>
                    <Sidebar user={user} activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} onLogout={handleLogout} />
                </div>

                <div className="flex-1 flex flex-col">
                    <Header
                        activeTab={activeTab}
                        allShipments={allShipments}
                        setActiveTab={setActiveTab}
                        openShipmentDetails={openShipmentDetails}
                        hasUnreadNotifications={hasUnreadNotifications}
                        onNotificationsRead={() => setHasUnreadNotifications(false)}
                        onMenuClick={() => setIsSidebarOpen(true)}
                    />
                    <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8">
                        <React.Suspense fallback={<div className="flex items-center justify-center h-full"><Icons.Loader /></div>}>
                            {renderContent()}
                        </React.Suspense>
                    </main>
                </div>
            </div>
            <ShipmentDetailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} shipment={selectedShipment} />
        </>
    );
};

export default MainApplication;